import MarkdownContent from "@/components/ui/MarkdownContent";

interface StreamingMessageProps {
  content: string;
}

export default function StreamingMessage({ content }: StreamingMessageProps) {
  if (!content) return null;

  return (
    <div className="flex items-start gap-2 px-4 py-2">
      <div className="max-w-[80%] rounded-2xl rounded-bl-sm bg-chat-bubble-assistant px-4 py-3">
        <div className="streaming-cursor">
          <MarkdownContent content={content} />
        </div>
      </div>
    </div>
  );
}
