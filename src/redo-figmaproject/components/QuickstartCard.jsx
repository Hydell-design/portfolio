const ACCENT_CLASSES = {
  accent: "bg-upgrade-tint text-upgrade",
  warm: "bg-warm-tint text-warm",
};

export default function QuickstartCard({ Icon, accent, title, desc }) {
  return (
    <div className="relative h-[100px]">
      <div className="group absolute inset-x-0 top-0 z-1 flex max-h-[100px] items-start gap-3 overflow-hidden rounded-md border border-border bg-bg p-4 transition-[max-height,box-shadow] duration-[250ms] ease-out hover:z-5 hover:max-h-[320px] hover:overflow-visible hover:shadow-md">
        <div className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-sm ${ACCENT_CLASSES[accent]}`}>
          <Icon size={16} strokeWidth={1.8} />
        </div>
        <div className="flex min-w-0 flex-col gap-1">
          <h3 className="min-w-0 truncate text-sm font-semibold text-text group-hover:overflow-visible group-hover:text-clip group-hover:whitespace-normal">
            {title}
          </h3>
          <p className="line-clamp-2 text-xs text-text-muted group-hover:line-clamp-none">{desc}</p>
        </div>
      </div>
    </div>
  );
}
