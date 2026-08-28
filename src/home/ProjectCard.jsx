const AREA_CLASS = {
  a: "[grid-area:a]",
  b: "[grid-area:b]",
  c: "[grid-area:c]",
  d: "[grid-area:d]",
  e: "[grid-area:e]",
};

export default function ProjectCard({ href, gradient, eyebrow, title, area, featured }) {
  return (
    <li className={AREA_CLASS[area]}>
      <a href={href} className="group relative flex h-full flex-col overflow-hidden rounded-xl bg-surface shadow-sm transition-[transform,box-shadow] duration-300 hover:z-2 hover:scale-[1.02] hover:shadow-md focus-within:z-2 focus-within:scale-[1.02] focus-within:shadow-md">
        <div
          className="min-h-[140px] flex-1 transition-transform duration-300 group-hover:scale-[1.06] group-focus-within:scale-[1.06]"
          style={{ background: `var(${gradient})` }}
        />
        <div className="border-t border-border px-8 py-4">
          <p className="text-[0.85rem] font-semibold uppercase tracking-[0.08em] text-accent">{eyebrow}</p>
          <h3 className={`mt-1 font-bold ${featured ? "text-[1.4rem]" : "text-[1.1rem]"}`}>{title}</h3>
          <span className="mt-1 block translate-y-1 text-[0.9rem] font-semibold text-accent opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100">
            View project →
          </span>
        </div>
      </a>
    </li>
  );
}
