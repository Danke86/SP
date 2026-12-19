import { ChatBubble } from "./ChatComponents/ChatBubble";
import { ChatDate } from "./ChatComponents/ChatDate";
import { PreChat } from "./ChatComponents/PreChat";
import { ChatComposer } from "./ChatComponents/ChatComposer";
import { PageContext } from "./ChatComponents/PageContext";
import type { Message, msgTypeVariant, senderVariant } from "../types/Message";

function Chat() {
  const [currentMessage, setCurrentMessage] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      type: "chat",
      content: "Hi there! I’m ready to help.",
      dateSent: new Date(2026, 11, 17, 14, 41),
      sender: "assistant",
    },
    {
      id: "2",
      type: "chat",
      content: "Summarize the key points on this page.",
      dateSent: new Date(2026, 11, 17, 14, 42),
      sender: "user",
    },
    {
      id: "3",
      type: "chat",
      content: "Hello goboa",
      dateSent: new Date(2026, 11, 17, 14, 42),
      sender: "user",
    },
    {
      id: "4",
      type: "chat",
      content: "TUMMY.",
      dateSent: new Date(2026, 11, 17, 14, 42),
      sender: "user",
    },
  ]);

  function addMessage(
    type: msgTypeVariant,
    sender: senderVariant,
    content: string,
  ) {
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
    <>
      <div className="chat-history-scroll flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-5">
        {/* AI Warning */}
        <PreChat />
        {/* Chat Date */}
        <ChatDate />
        {/* ChatBubble */}
        {messages.map((msg) => (
          <ChatBubble key={msg.id} message={msg} />
        ))}
      </div>
      <PageContext />
      <ChatComposer
        currentMessage={currentMessage}
        addMessage={addMessage}
        setCurrentMessage={setCurrentMessage}
      />
    </>
  );
}

export default Chat;
