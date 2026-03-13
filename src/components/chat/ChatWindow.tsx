"use client";

import { cn } from "@/lib/utils";
import { ConnectionStatus, EscalationState } from "@/types/chat.types";
import ChatInput from "./ChatInput";
import EscalationBanner from "./EscalationBanner";
import MessageList from "./MessageList";

interface ChatWindowProps {
  messages: ReturnType<typeof import("@/hooks/useChat").useChat>["messages"];
  streamingContent: string;
  isStreaming: boolean;
  isWaitingForResponse: boolean;
  connectionStatus: ConnectionStatus;
  escalation: EscalationState;
  escalationAgentName: string | null;
  error: string | null;
  welcomeMessage: string;
  onSend: (content: string) => void;
  onClose: () => void;
  onNewChat: () => void;
}

export default function ChatWindow({
  messages,
  streamingContent,
  isStreaming,
  isWaitingForResponse,
  connectionStatus,
  escalation,
  escalationAgentName,
  error,
  welcomeMessage,
  onSend,
  onClose,
  onNewChat,
}: ChatWindowProps) {
  const isInputDisabled =
    isStreaming ||
    isWaitingForResponse ||
    escalation === EscalationState.Resolved;

  return (
    <div
      className={cn(
        "flex flex-col overflow-hidden rounded-2xl bg-white shadow-2xl",
        "h-130 w-95",
        "max-[480px]:fixed max-[480px]:inset-0 max-[480px]:h-full max-[480px]:w-full max-[480px]:rounded-none",
      )}
    >
      {/* Header */}
      <div className="flex items-center justify-between bg-chat-header-bg px-4 py-3 text-white">
        <div className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-full bg-white/20">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor">
              <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
            </svg>
          </div>
          <div>
            <h3 className="text-sm font-semibold">Chat Support</h3>
            <div className="flex items-center gap-1">
              <span
                className={cn(
                  "h-1.5 w-1.5 rounded-full",
                  connectionStatus === ConnectionStatus.Connected
                    ? "bg-green-400"
                    : connectionStatus === ConnectionStatus.Connecting
                      ? "bg-yellow-400"
                      : "bg-red-400",
                )}
              />
              <span className="text-[10px] opacity-80">
                {connectionStatus === ConnectionStatus.Connected
                  ? "Online"
                  : connectionStatus === ConnectionStatus.Connecting
                    ? "Connecting..."
                    : "Offline"}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={onClose}
          className="flex h-8 w-8 items-center justify-center rounded-full transition-colors hover:bg-white/20"
        >
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <line x1="18" y1="6" x2="6" y2="18" />
            <line x1="6" y1="6" x2="18" y2="18" />
          </svg>
        </button>
      </div>

      {/* Error bar */}
      {error && (
        <div className="bg-red-50 px-4 py-2 text-xs text-red-600">{error}</div>
      )}

      {/* Escalation banner */}
      <EscalationBanner
        state={escalation}
        agentName={escalationAgentName}
        onNewChat={onNewChat}
      />

      {/* Messages */}
      <MessageList
        messages={messages}
        streamingContent={streamingContent}
        isStreaming={isStreaming}
        isWaitingForResponse={isWaitingForResponse}
        welcomeMessage={welcomeMessage}
      />

      {/* Input */}
      <ChatInput onSend={onSend} disabled={isInputDisabled} />
    </div>
  );
}
