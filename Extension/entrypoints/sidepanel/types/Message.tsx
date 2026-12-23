export type msgTypeVariant = "chat" | "system" | "info" | "warning";

export type senderVariant = "user" | "assistant";

export type Message = {
  id: string; // UUID
  type: msgTypeVariant; // "chat", "system", "warning"
  content: string; // Text content
  dateSent: Date; // Date sent
  sender?: senderVariant; // sender (user, assistant)
  status?: number; // status
};
