import { type ReactNode } from "react";
import type { Message, msgTypeVariant, senderVariant } from "../types/Message";
import { MessageContext } from "./useMessages";

type AppProviderProps = {
  children: ReactNode;
};

export function AppProvider({ children }: AppProviderProps) {
  const [messages, setMessages] = useState<Message[]>([]);

  // Add a message into the list
  function addMessage(
    type: msgTypeVariant,
    content: string,
    dateSent: Date,
    sender?: senderVariant,
    status?: number,
  ) {
    // Status is null
    if (status == null) {
      setMessages((curr) => [
        ...curr,
        {
          id: crypto.randomUUID(),
          type: type,
          content: content,
          dateSent: new Date(),
        },
      ]);

      return null;
    }
    // if sender is null
    if (sender == null) {
      setMessages((curr) => [
        ...curr,
        {
          id: crypto.randomUUID(),
          type: type,
          content: content,
          dateSent: new Date(),
        },
      ]);

      return null;
    }

    // Sender is known
    setMessages((curr) => [
      ...curr,
      {
        id: crypto.randomUUID(),
        type: type,
        sender: sender,
        content: content,
        dateSent: new Date(),
      },
    ]);
  }

  return (
    <MessageContext value={{ messages, addMessage }}>{children}</MessageContext>
  );
}
