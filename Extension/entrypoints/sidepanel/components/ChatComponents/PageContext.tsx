export function PageContext() {
  return (
    <div className="mx-4 mb-2 flex shrink-0 items-center justify-between rounded-xl border border-emerald-400/15 bg-emerald-400/5 px-3 py-2">
      <div className="flex items-center gap-2.5">
        <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-emerald-400/10 text-base text-emerald-300">
          ✦
        </div>
        <div>
          <div className="text-xs font-semibold text-slate-200">
            Page context
          </div>
          <div className="mt-0.5 text-[11px] text-slate-400">
            Ready to use the current tab
          </div>
        </div>
      </div>
      <div className="rounded-full bg-emerald-400/10 px-2 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-300">
        Active
      </div>
    </div>
  );
}
