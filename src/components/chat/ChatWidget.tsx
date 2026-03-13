"use client";

import { useState, useEffect } from "react";
import { useChat } from "@/hooks/useChat";
import { cn } from "@/lib/utils";
import { DEFAULT_WELCOME_MESSAGE } from "@/lib/constants";
import ChatWindow from "./ChatWindow";

interface ChatWidgetProps {
  websiteId: string;
  apiKey: string;
  position?: "bottom-right" | "bottom-left";
  primaryColor?: string;
  welcomeMessage?: string;
}

export default function ChatWidget({
  websiteId,
  apiKey,
  position = "bottom-right",
  primaryColor,
  welcomeMessage = DEFAULT_WELCOME_MESSAGE,
}: ChatWidgetProps) {
  const [isOpen, setIsOpen] = useState(false);
  const chat = useChat({ websiteId, apiKey });

  // Apply custom primary color via CSS custom properties
  useEffect(() => {
    if (primaryColor) {
      document.documentElement.style.setProperty("--chat-primary", primaryColor);
      document.documentElement.style.setProperty(
        "--chat-bubble-user",
        primaryColor
      );
      document.documentElement.style.setProperty(
        "--chat-header-bg",
        primaryColor
      );
    }
    return () => {
      if (primaryColor) {
        document.documentElement.style.removeProperty("--chat-primary");
        document.documentElement.style.removeProperty("--chat-bubble-user");
        document.documentElement.style.removeProperty("--chat-header-bg");
      }
    };
  }, [primaryColor]);

  const positionClasses =
    position === "bottom-left" ? "left-5 bottom-5" : "right-5 bottom-5";

  return (
    <div className={cn("fixed z-[99999]", positionClasses)}>
      {/* Chat Window */}
      {isOpen && (
        <div className="mb-4">
          <ChatWindow
            messages={chat.messages}
            streamingContent={chat.streamingContent}
            isStreaming={chat.isStreaming}
            isWaitingForResponse={chat.isWaitingForResponse}
            connectionStatus={chat.connectionStatus}
            escalation={chat.escalation}
            escalationAgentName={chat.escalationAgentName}
            error={chat.error}
            welcomeMessage={welcomeMessage}
            onSend={chat.sendMessage}
            onClose={() => setIsOpen(false)}
            onNewChat={chat.startNewChat}
          />
        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "flex h-14 w-14 items-center justify-center rounded-full bg-chat-primary text-white shadow-lg transition-all hover:bg-chat-primary-hover hover:scale-110",
          isOpen && "rotate-0"
        )}
      >
        {isOpen ? (
          <svg
            width="24"
            height="24"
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
        ) : (
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm0 14H6l-2 2V4h16v12z" />
          </svg>
        )}
      </button>
    </div>
  );
}
