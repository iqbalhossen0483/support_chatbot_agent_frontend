"use client";

import { useEffect, useRef, useCallback } from "react";
import { io, type Socket } from "socket.io-client";
import { WS_URL } from "@/lib/constants";
import { useChatStore } from "@/stores/chatStore";
import {
  ConnectionStatus,
  EscalationState,
  type AiTokenPayload,
  type AiMetadataPayload,
  type AiDonePayload,
  type AiEscalationPayload,
  type AgentJoinedPayload,
  type AgentMessagePayload,
  type SocketErrorPayload,
  MessageRole,
} from "@/types/chat.types";

export function useSocket(apiKey: string) {
  const socketRef = useRef<Socket | null>(null);
  const store = useChatStore;

  useEffect(() => {
    const socket = io(`${WS_URL}/chat`, {
      auth: { apiKey },
      transports: ["websocket", "polling"],
      reconnection: true,
      reconnectionAttempts: 10,
      reconnectionDelay: 1000,
    });

    socketRef.current = socket;

    socket.on("connect", () => {
      store.getState().setConnectionStatus(ConnectionStatus.Connected);
      // Auto-rejoin conversation room on reconnect
      const convId = store.getState().conversationId;
      if (convId) {
        socket.emit("join:conversation", { conversationId: convId });
      }
    });

    socket.on("disconnect", () => {
      store.getState().setConnectionStatus(ConnectionStatus.Disconnected);
    });

    socket.on("connect_error", () => {
      store.getState().setConnectionStatus(ConnectionStatus.Error);
    });

    socket.on("ai:token", (payload: AiTokenPayload) => {
      store.getState().appendStreamToken(payload.content);
    });

    socket.on("ai:metadata", (payload: AiMetadataPayload) => {
      store.getState().setPendingMetadata({
        confidenceScore: payload.confidenceScore,
        sources: payload.sources,
      });
    });

    socket.on("ai:done", (payload: AiDonePayload) => {
      store.getState().finalizeStream(payload.messageId);
    });

    socket.on("ai:escalation", (payload: AiEscalationPayload) => {
      store.getState().setEscalation(EscalationState.Connecting);
      store.getState().addMessage({
        id: payload.escalationId,
        role: MessageRole.System,
        content: payload.message,
        createdAt: new Date().toISOString(),
      });
    });

    socket.on("agent:joined", (payload: AgentJoinedPayload) => {
      store.getState().setEscalation(EscalationState.Connected, payload.agentName);
    });

    socket.on("agent:message", (payload: AgentMessagePayload) => {
      store.getState().addMessage({
        id: crypto.randomUUID(),
        role: MessageRole.Agent,
        content: payload.content,
        createdAt: new Date().toISOString(),
      });
    });

    socket.on("conversation:resolved", () => {
      store.getState().setEscalation(EscalationState.Resolved);
    });

    socket.on("error", (payload: SocketErrorPayload) => {
      store.getState().setError(payload.message);
      store.getState().setStreaming(false);
    });

    return () => {
      socket.disconnect();
      socketRef.current = null;
    };
  }, [apiKey, store]);

  const joinConversation = useCallback((conversationId: string) => {
    socketRef.current?.emit("join:conversation", { conversationId });
  }, []);

  const sendMessage = useCallback(
    (conversationId: string, content: string) => {
      socketRef.current?.emit("visitor:message", {
        conversationId,
        content,
      });
    },
    []
  );

  return { sendMessage, joinConversation };
}
