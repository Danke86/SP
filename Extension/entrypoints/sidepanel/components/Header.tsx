function Header() {
  return (
    <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-emerald-700 px-5 py-3">
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-lg font-bold text-white">
          N
        </div>
        <div>
          <div className="text-sm font-semibold tracking-wide text-white">Navi</div>
          <div className="mt-0.5 text-xs text-emerald-100">Your AI assistant</div>
        </div>
      </div>
      <div className="flex items-center gap-2 rounded-full bg-white/15 px-3 py-1.5">
        <div className="h-2 w-2 rounded-full bg-emerald-300" />
        <div className="text-xs font-medium text-white">Ready</div>
      </div>
    </div>
  );
}

export default Header;
