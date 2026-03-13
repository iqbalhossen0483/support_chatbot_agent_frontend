import { EscalationState } from "@/types/chat.types";
import Spinner from "@/components/ui/Spinner";
import Button from "@/components/ui/Button";

interface EscalationBannerProps {
  state: EscalationState;
  agentName?: string | null;
  onNewChat?: () => void;
}

export default function EscalationBanner({
  state,
  agentName,
  onNewChat,
}: EscalationBannerProps) {
  if (state === EscalationState.None) return null;

  if (state === EscalationState.Connecting) {
    return (
      <div className="mx-4 mb-2 flex items-center gap-2 rounded-lg bg-yellow-50 px-3 py-2 text-sm text-yellow-700">
        <Spinner size={14} className="text-yellow-600" />
        <span>Connecting you to a support agent...</span>
      </div>
    );
  }

  if (state === EscalationState.Connected) {
    return (
      <div className="mx-4 mb-2 flex items-center gap-2 rounded-lg bg-green-50 px-3 py-2 text-sm text-green-700">
        <span className="h-2 w-2 rounded-full bg-green-500" />
        <span>
          {agentName ? `${agentName} has joined` : "Agent connected"}
        </span>
      </div>
    );
  }

  if (state === EscalationState.Resolved) {
    return (
      <div className="mx-4 mb-2 flex items-center justify-between rounded-lg bg-blue-50 px-3 py-2 text-sm text-blue-700">
        <span>This conversation has been resolved.</span>
        {onNewChat && (
          <Button variant="primary" onClick={onNewChat} className="text-xs px-3 py-1">
            New Chat
          </Button>
        )}
      </div>
    );
  }

  return null;
}
