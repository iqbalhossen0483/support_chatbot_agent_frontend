import { create } from "zustand";
import {
  type Message,
  type Source,
  MessageRole,
  ConnectionStatus,
  EscalationState,
} from "@/types/chat.types";

interface ChatState {
  conversationId: string | null;
  messages: Message[];
  streamingContent: string;
  isStreaming: boolean;
  connectionStatus: ConnectionStatus;
  escalation: EscalationState;
  escalationAgentName: string | null;
  pendingMetadata: { confidenceScore: number; sources: Source[] } | null;
  error: string | null;

  setConversationId: (id: string) => void;
  addMessage: (msg: Message) => void;
  setMessages: (msgs: Message[]) => void;
  appendStreamToken: (token: string) => void;
  setPendingMetadata: (meta: { confidenceScore: number; sources: Source[] }) => void;
  finalizeStream: (messageId: string) => void;
  setStreaming: (streaming: boolean) => void;
  setConnectionStatus: (status: ConnectionStatus) => void;
  setEscalation: (state: EscalationState, agentName?: string) => void;
  setError: (error: string | null) => void;
  reset: () => void;
}

const initialState = {
  conversationId: null,
  messages: [],
  streamingContent: "",
  isStreaming: false,
  connectionStatus: ConnectionStatus.Disconnected,
  escalation: EscalationState.None,
  escalationAgentName: null,
  pendingMetadata: null,
  error: null,
};

export const useChatStore = create<ChatState>((set, get) => ({
  ...initialState,

  setConversationId: (id) => set({ conversationId: id }),

  addMessage: (msg) =>
    set((state) => ({ messages: [...state.messages, msg] })),

  setMessages: (msgs) => set({ messages: msgs }),

  appendStreamToken: (token) =>
    set((state) => ({
      streamingContent: state.streamingContent + token,
      isStreaming: true,
    })),

  setPendingMetadata: (meta) => set({ pendingMetadata: meta }),

  finalizeStream: (messageId) => {
    const { streamingContent, pendingMetadata } = get();
    const assistantMessage: Message = {
      id: messageId,
      role: MessageRole.Assistant,
      content: streamingContent,
      confidenceScore: pendingMetadata?.confidenceScore,
      sources: pendingMetadata?.sources,
      createdAt: new Date().toISOString(),
    };
    set((state) => ({
      messages: [...state.messages, assistantMessage],
      streamingContent: "",
      isStreaming: false,
      pendingMetadata: null,
    }));
  },

  setStreaming: (streaming) => set({ isStreaming: streaming }),

  setConnectionStatus: (status) => set({ connectionStatus: status }),

  setEscalation: (state, agentName) =>
    set({
      escalation: state,
      escalationAgentName: agentName ?? null,
    }),

  setError: (error) => set({ error }),

  reset: () => set(initialState),
}));
