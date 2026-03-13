"use client";

import ChatWidget from "@/components/chat/ChatWidget";
import { config } from "@/config/config";

export default function Home() {
  const websiteId = config.testWebsiteId;
  const apiKey = config.testApiKey;

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50">
      <div className="text-center">
        <h1 className="mb-2 text-2xl font-semibold text-gray-800">
          Chat Widget Demo
        </h1>
        <p className="text-gray-500">
          Click the chat bubble in the bottom-right corner to start a
          conversation.
        </p>
      </div>

      <ChatWidget
        websiteId={websiteId}
        apiKey={apiKey}
        welcomeMessage="Hello! How can I help you today?"
      />
    </main>
  );
}
