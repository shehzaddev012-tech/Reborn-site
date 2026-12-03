export const principles = [
  {
    title: "Speed",
    body: "Software should respond the moment you ask, even on a slow connection.",
  },
  {
    title: "Privacy and consent by default",
    body: "Your data stays yours, and nothing happens on your computer without your say.",
  },
  {
    title: "Honesty",
    body: "We say what our products do and what they do not, with no invented numbers.",
  },
  {
    title: "Simplicity",
    body: "Fewer steps, fewer settings, no sign-up where none is needed.",
  },
];

export function PrinciplesGrid() {
  return (
    <ol className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
      {principles.map((p, i) => (
        <li key={p.title} className="bg-surface p-6 sm:p-7">
          <span className="font-display text-sm text-accent" aria-hidden="true">
            {String(i + 1).padStart(2, "0")}
          </span>
          <h3 className="mt-3 text-lg font-semibold">{p.title}</h3>
          <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{p.body}</p>
        </li>
      ))}
    </ol>
  );
}
