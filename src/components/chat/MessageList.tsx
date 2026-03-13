"use client";

import { useEffect, useRef } from "react";
import { type Message } from "@/types/chat.types";
import MessageBubble from "./MessageBubble";
import TypingIndicator from "./TypingIndicator";
import StreamingMessage from "./StreamingMessage";

interface MessageListProps {
  messages: Message[];
  streamingContent: string;
  isStreaming: boolean;
  isWaitingForResponse: boolean;
  welcomeMessage: string;
}

export default function MessageList({
  messages,
  streamingContent,
  isStreaming,
  isWaitingForResponse,
  welcomeMessage,
}: MessageListProps) {
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, streamingContent, isStreaming, isWaitingForResponse]);

  return (
    <div className="chat-scrollbar flex-1 overflow-y-auto py-4">
      {messages.length === 0 && !isStreaming && (
        <div className="flex justify-center px-4 py-8">
          <div className="max-w-[80%] rounded-2xl bg-chat-bubble-assistant px-4 py-3 text-center text-sm text-gray-600">
            {welcomeMessage}
          </div>
        </div>
      )}

      {messages.map((msg) => (
        <MessageBubble key={msg.id} message={msg} />
      ))}

      {(isWaitingForResponse || (isStreaming && !streamingContent)) && <TypingIndicator />}
      {isStreaming && streamingContent && (
        <StreamingMessage content={streamingContent} />
      )}

      <div ref={bottomRef} />
    </div>
  );
}
