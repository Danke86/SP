import type { msgTypeVariant, senderVariant } from "../../types/Message";
import { Button } from "./Button";
import type { SubmitEvent } from "react";

type ChatComposerProps = {
  currentMessage: string;
  setCurrentMessage: (message: string) => void;
  addMessage: (
    type: msgTypeVariant,
    content: string,
    dateSent: Date,
    sender?: senderVariant,
    status?: number,
  ) => void;
};

export function ChatComposer({
  currentMessage,
  setCurrentMessage,
  addMessage,
}: ChatComposerProps) {
  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();

    // remove empty string
    if (currentMessage.trim() == "") return null;

    addMessage("chat", currentMessage, new Date(), "user");
    setCurrentMessage("");
  }

  return (
    <form
      onSubmit={handleSubmit}
      onKeyDown={(e) => {
        if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) {
          e.preventDefault();
          e.currentTarget.requestSubmit();
        }
      }}
      className="flex shrink-0 flex-col gap-2 border-t border-white/10 bg-[#0a1813] px-4 py-3"
    >
      <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-800/80 p-2.5 shadow-xl shadow-black/10">
        {/* Main text field */}
        <div className="min-h-10 px-1 text-sm leading-5 text-slate-400">
          <textarea
            rows={1}
            value={currentMessage}
            onChange={(e) => setCurrentMessage(e.target.value)}
            placeholder="Type a message or give a command..."
            aria-label="Type a message or give a command"
            className="min-h-10 w-full resize-none overflow-hidden leading-5 field-sizing:content bg-transparent px-1 text-sm text-slate-200 outline-none placeholder:text-slate-400"
          />
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-lg text-slate-400">
              {/* Replace this, plus sign */}
              <svg
                aria-hidden="true"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth="1.8"
              >
                <path strokeLinecap="round" d="M12 5v14M5 12h14" />
              </svg>
            </div>
            {/* Hey Navi */}
            <div className="text-xs text-slate-500 select-none">
              Say "Hey Navi"
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Mic Button */}
            <Button
              variant="primary"
              className="flex h-9 w-9 items-center justify-center rounded-full shadow-lg shadow-emerald-950/40"
            >
              <img
                src="/mic/128.png"
                alt="Activate Voice"
                className="h-5 w-5 object-contain"
              />
            </Button>
            {/* Send Button */}
            <Button
              type="submit"
              variant="primary"
              className="flex h-9 items-center justify-center rounded-xl px-4 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30 "
            >
              Send
            </Button>
          </div>
        </div>
      </div>
    </form>
  );
}
