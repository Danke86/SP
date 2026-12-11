function ChatHistory() {
  return (
    <div className="chat-history-scroll flex min-h-0 flex-1 flex-col gap-6 overflow-y-auto px-5 py-5">
      <div className="text-center text-[10px] leading-4 text-slate-500">
        AI can make mistakes. Check important information.
      </div>

      <div className="flex justify-center">
        <div className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] font-medium text-slate-400">
          TODAY
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-xs font-semibold text-emerald-300">
          N
        </div>
        <div className="flex max-w-[85%] flex-col gap-1.5">
          <div className="text-xs font-medium text-slate-400">
            Navi <span className="ml-1 font-normal text-slate-500">2:41 PM</span>
          </div>
          <div className="rounded-2xl rounded-tl-md border border-emerald-500/10 bg-emerald-950/50 px-4 py-3 text-sm leading-6 text-slate-200">
            Hi there! I’m ready to help. Ask me to summarize a page, find something, or take an action for you.
          </div>
        </div>
      </div>

      <div className="flex flex-col items-end gap-1.5">
        <div className="text-xs font-medium text-slate-400">
          You <span className="ml-1 font-normal text-slate-500">2:42 PM</span>
        </div>
        <div className="max-w-[85%] rounded-2xl rounded-tr-md bg-emerald-700 px-4 py-3 text-sm leading-6 text-white shadow-lg shadow-emerald-950/30">
          Summarize the key points on this page.
        </div>
      </div>

      <div className="flex items-start gap-3">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-xs font-semibold text-emerald-300">
          N
        </div>
        <div className="flex max-w-[85%] flex-col gap-1.5">
          <div className="text-xs font-medium text-slate-400">
            Navi <span className="ml-1 font-normal text-slate-500">2:42 PM</span>
          </div>
          <div className="rounded-2xl rounded-tl-md border border-emerald-500/10 bg-emerald-950/50 px-4 py-3 text-sm leading-6 text-slate-200">
            I can do that. Share a page or ask me about the content you’re viewing.
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatHistory;
