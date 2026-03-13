"use client";

import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useChat } from "@/hooks/useChat";
import { DEFAULT_WELCOME_MESSAGE } from "@/lib/constants";
import ChatWindow from "@/components/chat/ChatWindow";

export default function ChatPage() {
  return (
    <Suspense
      fallback={
        <div className="flex h-screen items-center justify-center text-sm text-gray-400">
          Loading...
        </div>
      }
    >
      <ChatPageContent />
    </Suspense>
  );
}

function ChatPageContent() {
  const searchParams = useSearchParams();
  const [apiKey, setApiKeyState] = useState<string | null>(null);

  const websiteId = searchParams.get("websiteId") || "";
  const primaryColor = searchParams.get("primaryColor");
  const welcomeMessage =
    searchParams.get("welcomeMessage") || DEFAULT_WELCOME_MESSAGE;

  // Receive API key via postMessage for security
  useEffect(() => {
    const handler = (event: MessageEvent) => {
      if (event.data?.type === "chat-widget-config" && event.data.apiKey) {
        setApiKeyState(event.data.apiKey);
      }
    };
    window.addEventListener("message", handler);

    // Request config from parent
    window.parent.postMessage({ type: "chat-widget-ready" }, "*");

    return () => window.removeEventListener("message", handler);
  }, []);

  // Apply custom primary color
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
  }, [primaryColor]);

  if (!apiKey) {
    return (
      <div className="flex h-screen items-center justify-center text-sm text-gray-400">
        Initializing...
      </div>
    );
  }

  return (
    <ChatPageInner
      websiteId={websiteId}
      apiKey={apiKey}
      welcomeMessage={welcomeMessage}
    />
  );
}

function ChatPageInner({
  websiteId,
  apiKey,
  welcomeMessage,
}: {
  websiteId: string;
  apiKey: string;
  welcomeMessage: string;
}) {
  const chat = useChat({ websiteId, apiKey });

  return (
    <div className="h-screen w-screen">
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
        onClose={() =>
          window.parent.postMessage({ type: "chat-widget-close" }, "*")
        }
        onNewChat={chat.startNewChat}
      />
    </div>
  );
}
