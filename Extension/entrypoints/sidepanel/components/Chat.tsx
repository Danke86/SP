import { ChatBubble } from "./ChatComponents/ChatBubble";
import { ChatDate } from "./ChatComponents/ChatDate";
import { PreChat } from "./ChatComponents/PreChat";
import { ChatComposer } from "./ChatComponents/ChatComposer";
import { PageContext } from "./ChatComponents/PageContext";
import { useMessages } from "../provider/useMessages";
import { ms } from "date-fns/locale";

function Chat() {
  const [currentMessage, setCurrentMessage] = useState("");
  const { messages, addMessage } = useMessages();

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
