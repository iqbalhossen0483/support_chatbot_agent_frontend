"use client";

import { useCallback, useEffect, useRef } from "react";
import { useChatStore } from "@/stores/chatStore";
import { useSocket } from "./useSocket";
import { setApiKey } from "@/services/api";
import { createConversation } from "@/services/chatApi";
import { generateSessionId } from "@/lib/utils";
import { MessageRole } from "@/types/chat.types";

interface UseChatOptions {
  websiteId: string;
  apiKey: string;
}

export function useChat({ websiteId, apiKey }: UseChatOptions) {
  const {
    conversationId,
    messages,
    streamingContent,
    isStreaming,
    connectionStatus,
    escalation,
    escalationAgentName,
    error,
    setConversationId,
    addMessage,
    setError,
    reset,
  } = useChatStore();

  const { sendMessage: socketSendMessage, joinConversation } =
    useSocket(apiKey);
  const creatingRef = useRef(false);

  useEffect(() => {
    setApiKey(apiKey);
  }, [apiKey]);

  const sendMessage = useCallback(
    async (content: string) => {
      const trimmed = content.trim();
      if (!trimmed) return;

      // Optimistic UI: show user message immediately
      const tempId = crypto.randomUUID();
      addMessage({
        id: tempId,
        role: MessageRole.User,
        content: trimmed,
        createdAt: new Date().toISOString(),
      });

      try {
        let convId = conversationId;

        // Lazy conversation creation on first message
        if (!convId) {
          if (creatingRef.current) return;
          creatingRef.current = true;
          try {
            const sessionId = generateSessionId();
            const conversation = await createConversation({
              websiteId,
              sessionId,
            });
            convId = conversation.id;
            setConversationId(convId);
            joinConversation(convId);
          } finally {
            creatingRef.current = false;
          }
        }

        socketSendMessage(convId, trimmed);
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to send message"
        );
      }
    },
    [
      conversationId,
      addMessage,
      setConversationId,
      joinConversation,
      socketSendMessage,
      websiteId,
      setError,
    ]
  );

  const startNewChat = useCallback(() => {
    reset();
  }, [reset]);

  return {
    messages,
    streamingContent,
    isStreaming,
    connectionStatus,
    escalation,
    escalationAgentName,
    error,
    sendMessage,
    startNewChat,
  };
}
