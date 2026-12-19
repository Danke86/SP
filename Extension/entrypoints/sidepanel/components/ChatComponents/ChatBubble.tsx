import type { Message } from "../../types/Message";

type ChatBubbleProps = {
  message: Message;
};

export function ChatBubble({ message }: ChatBubbleProps) {
  if (message.sender == null) {
    return null;
  }
  if (message.sender == "assistant") {
    return (
      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-xs font-semibold text-emerald-300">
          {`N`}
        </div>
        <div className="flex max-w-[85%] flex-col gap-1.5">
          <div className="text-xs font-medium text-slate-400">
            {`Navi   `}
            <span className="ml-1 font-normal text-slate-500">
              {message.dateSent.toLocaleTimeString([], {
                hour: "numeric",
                minute: "2-digit",
              })}
            </span>
          </div>
          <div className="rounded-2xl rounded-tl-md border border-emerald-500/10 bg-emerald-950/50 px-4 py-3 text-sm leading-6 text-slate-200">
            {message.content}
          </div>
        </div>
      </div>
    );
  }
  if (message.sender == "user") {
    return (
      <div className="flex flex-col items-end gap-1.5">
        <div className="text-xs font-medium text-slate-400">
          {`You`}{" "}
          <span className="ml-1 font-normal text-slate-500">
            {message.dateSent.toLocaleTimeString([], {
              hour: "numeric",
              minute: "2-digit",
            })}
          </span>
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-emerald-700 px-4 py-3 text-sm leading-6 text-white shadow-lg shadow-emerald-950/30">
          {message.content}
        </div>
      </div>
    );
  }
}
