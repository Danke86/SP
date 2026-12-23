import { type ReactNode } from "react";
import type { Message, msgTypeVariant, senderVariant } from "../types/Message";
import { MessageContext } from "./useMessages";
import { useLocalStorage } from "../hooks/useLocalStorage";

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  // const [messages, setMessages] = useState<Message[]>([]);
  const [messages, setMessages] = useLocalStorage<Message[]>("messages", []);

  // Maximum number of messages in history
  const MAX_MESSAGES = 20;

  // Add a message into the list
  function addMessage(
    type: msgTypeVariant,
    content: string,
    dateSent: Date,
    sender?: senderVariant,
    status?: number,
  ) {
    setMessages((curr) =>
      [
        ...curr,
        {
          id: crypto.randomUUID(),
          type,
          content,
          dateSent,
          ...(sender != null ? { sender } : {}),
          ...(status != null ? { status } : {}),
        },
      ].slice(-MAX_MESSAGES),
    );
  }

  return (
    <MessageContext value={{ messages, addMessage }}>{children}</MessageContext>
  );
}
