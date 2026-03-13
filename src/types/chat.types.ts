export enum MessageRole {
  User = "user",
  Assistant = "assistant",
  Agent = "agent",
  System = "system",
}

export enum ConversationStatus {
  Active = "active",
  Escalated = "escalated",
  Resolved = "resolved",
  Expired = "expired",
}

export enum ConnectionStatus {
  Connecting = "connecting",
  Connected = "connected",
  Disconnected = "disconnected",
  Error = "error",
}

export enum EscalationState {
  None = "none",
  Connecting = "connecting",
  Connected = "connected",
  Resolved = "resolved",
}

export interface Source {
  title: string;
  url: string;
  chunkId?: string;
}

export interface Message {
  id: string;
  role: MessageRole;
  content: string;
  confidenceScore?: number;
  sources?: Source[];
  createdAt: string;
}

export interface Conversation {
  id: string;
  status: ConversationStatus;
  createdAt: string;
  messages: Message[];
}

export interface CreateConversationPayload {
  websiteId: string;
  sessionId: string;
  visitorMetadata?: Record<string, unknown>;
}

export interface WidgetConfig {
  websiteId: string;
  apiKey: string;
  position?: "bottom-right" | "bottom-left";
  primaryColor?: string;
  welcomeMessage?: string;
}

// Socket payloads
export interface AiTokenPayload {
  content: string;
}

export interface AiMetadataPayload {
  confidenceScore: number;
  sources: Source[];
}

export interface AiDonePayload {
  messageId: string;
}

export interface AiEscalationPayload {
  escalationId: string;
  message: string;
}

export interface AgentJoinedPayload {
  agentName: string;
}

export interface AgentMessagePayload {
  content: string;
}

export interface SocketErrorPayload {
  message: string;
}
