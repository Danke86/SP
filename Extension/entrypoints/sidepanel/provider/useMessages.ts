import { createContext, useContext } from "react";
import type { Message, msgTypeVariant, senderVariant } from "../types/Message";

type MessageContextValue = {
  messages: Message[];
  addMessage: (
    type: msgTypeVariant,
    content: string,
    dateSent: Date,
    sender?: senderVariant,
    status?: number,
  ) => void;

};

export const MessageContext = createContext<MessageContextValue | null>(null);

export function useMessages() {
  const messageContext = useContext(MessageContext);
  if (messageContext == null) {
    throw new Error("Null Context");
  }

  return messageContext;
}