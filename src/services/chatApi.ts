import api from "./api";
import type {
  Conversation,
  CreateConversationPayload,
  Message,
} from "@/types/chat.types";

interface RawConversation {
  id: string;
  status: string;
  created_at?: string;
  createdAt?: string;
  messages?: RawMessage[];
}

interface RawMessage {
  id: string;
  role: string;
  content: string;
  confidence_score?: number;
  confidenceScore?: number;
  metadata?: { sources?: Array<{ title: string; url: string; chunkId?: string }> };
  created_at?: string;
  createdAt?: string;
}

function mapMessage(raw: RawMessage): Message {
  return {
    id: raw.id,
    role: raw.role as Message["role"],
    content: raw.content,
    confidenceScore: raw.confidence_score ?? raw.confidenceScore,
    sources: raw.metadata?.sources,
    createdAt: raw.created_at ?? raw.createdAt ?? new Date().toISOString(),
  };
}

function mapConversation(raw: RawConversation): Conversation {
  return {
    id: raw.id,
    status: raw.status as Conversation["status"],
    createdAt: raw.created_at ?? raw.createdAt ?? new Date().toISOString(),
    messages: (raw.messages ?? []).map(mapMessage),
  };
}

export async function createConversation(
  payload: CreateConversationPayload
): Promise<Conversation> {
  const { data } = await api.post("/chat/conversations", payload);
  return mapConversation(data);
}

export async function getConversation(id: string): Promise<Conversation> {
  const { data } = await api.get(`/chat/conversations/${id}`);
  return mapConversation(data);
}
