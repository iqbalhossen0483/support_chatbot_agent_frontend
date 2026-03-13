import { type Message, MessageRole } from "@/types/chat.types";
import { cn, formatTime } from "@/lib/utils";
import Badge from "@/components/ui/Badge";
import MarkdownContent from "@/components/ui/MarkdownContent";

interface MessageBubbleProps {
  message: Message;
}

export default function MessageBubble({ message }: MessageBubbleProps) {
  const { role, content, createdAt } = message;

  if (role === MessageRole.System) {
    return (
      <div className="flex justify-center px-4 py-2">
        <div className="rounded-lg bg-chat-system-light px-4 py-2 text-center text-xs text-chat-system">
          {content}
        </div>
      </div>
    );
  }

  const isUser = role === MessageRole.User;
  const isAgent = role === MessageRole.Agent;

  return (
    <div
      className={cn("flex px-4 py-1.5", isUser ? "justify-end" : "justify-start")}
    >
      <div
        className={cn(
          "max-w-[80%] rounded-2xl px-4 py-2.5",
          isUser && "rounded-br-sm bg-chat-bubble-user text-white",
          role === MessageRole.Assistant &&
            "rounded-bl-sm bg-chat-bubble-assistant text-gray-800",
          isAgent && "rounded-bl-sm bg-chat-agent-light text-gray-800"
        )}
      >
        {isAgent && (
          <div className="mb-1">
            <Badge variant="info">Agent</Badge>
          </div>
        )}

        <MarkdownContent
          content={content}
          className={cn(isUser && "markdown-body-user")}
        />

        <p
          className={cn(
            "mt-1 text-[10px]",
            isUser ? "text-right text-indigo-200" : "text-gray-400"
          )}
        >
          {formatTime(createdAt)}
        </p>
      </div>
    </div>
  );
}
