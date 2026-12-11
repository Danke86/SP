function ChatComposer() {
  return (
    <div className="flex shrink-0 flex-col gap-2 border-t border-white/10 bg-[#0a1813] px-4 py-3">
      <div className="flex flex-col gap-2 rounded-2xl border border-white/10 bg-slate-800/80 p-2.5 shadow-xl shadow-black/10">
        <div className="min-h-10 px-1 pt-0.5 text-sm leading-5 text-slate-400">
          Type a message or give a command...
        </div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-white/10 text-lg text-slate-400">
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
            <div className="text-xs text-slate-500">Enter to send</div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-emerald-600 shadow-lg shadow-emerald-950/40">
              <img src="/mic/128.png" alt="" className="h-5 w-5 object-contain" />
            </div>
            <div className="flex h-9 items-center justify-center rounded-xl bg-emerald-700 px-4 text-sm font-semibold text-white shadow-lg shadow-emerald-950/30">
              Send
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ChatComposer;
