/**
 * Stylised Sky Bridge product visual, built in HTML/CSS (no screenshots).
 * It illustrates the 9-digit ID + password panel and the Connect panel, with the
 * emergency-hotkey badge instead of any connected-user indicator. Digits are shown as
 * empty slots on purpose: it is a drawing, not a real ID.
 */
function Slots({ count, groups = 3 }: { count: number; groups?: number }) {
  const per = Math.ceil(count / groups);
  return (
    <div className="flex w-full max-w-[13rem] gap-1.5" aria-hidden="true">
      {Array.from({ length: groups }).map((_, g) => (
        <div key={g} className="flex flex-1 gap-[3px]">
          {Array.from({ length: per }).map((__, i) => (
            <span key={i} className="h-6 min-w-0 flex-1 rounded-[4px] bg-white/10" />
          ))}
        </div>
      ))}
    </div>
  );
}

export function VattVisual() {
  return (
    <div
      role="img"
      aria-label="Illustration of the Sky Bridge app: your 9-digit ID and password on the left, a Connect panel on the right, and a badge for the Ctrl+Shift+F12 emergency disconnect hotkey. The host shows no connected-user indicator."
      className="relative mx-auto w-full max-w-xl"
    >
      {/* No connected-user indicator on the host; control is the emergency hotkey. */}
      <div className="absolute -top-4 left-1/2 z-10 flex -translate-x-1/2 items-center gap-3 whitespace-nowrap rounded-full bg-vatt-ink-2 py-1.5 pl-3.5 pr-3.5 text-xs font-medium text-white ring-1 ring-white/15 shadow-lg">
        <span className="h-2 w-2 rounded-full bg-vatt" />
        Emergency disconnect: Ctrl + Shift + F12
      </div>

      <div className="overflow-hidden rounded-2xl border border-white/10 bg-vatt-ink text-white shadow-2xl">
        {/* Window chrome */}
        <div className="flex items-center gap-2 border-b border-white/10 px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
          <span className="ml-3 text-xs font-medium tracking-wide text-white/60">Sky Bridge</span>
        </div>

        <div className="grid gap-px bg-white/10 sm:grid-cols-2">
          <div className="bg-vatt-ink p-5">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/55">Your ID</p>
            <div className="mt-3">
              <Slots count={9} />
            </div>
            <p className="mt-5 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/55">Password</p>
            <div className="mt-3 flex gap-1.5">
              {Array.from({ length: 8 }).map((_, i) => (
                <span key={i} className="h-2 w-2 rounded-full bg-white/60" />
              ))}
            </div>
            <p className="mt-5 text-xs leading-relaxed text-white/55">You approve every connection.</p>
          </div>

          <div className="bg-vatt-ink-2 p-5">
            <p className="text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-white/55">Connect</p>
            <div className="mt-3 rounded-lg border border-white/15 px-3 py-2.5">
              <Slots count={9} />
            </div>
            <div className="mt-4 flex items-center justify-center rounded-lg bg-vatt py-2.5 text-sm font-semibold text-vatt-ink">
              Connect
            </div>
            <div className="mt-4 flex items-center gap-2 text-xs text-white/55">
              <svg viewBox="0 0 16 16" className="h-3.5 w-3.5" fill="none">
                <rect x="3" y="7" width="10" height="7" rx="1.5" stroke="currentColor" strokeWidth="1.5" />
                <path d="M5.5 7V5a2.5 2.5 0 015 0v2" stroke="currentColor" strokeWidth="1.5" />
              </svg>
              End-to-end encrypted
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
