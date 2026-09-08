export default function AmenityIcon({ amenity, size = 16 }) {
  const { label, icon: Icon, textBadge } = amenity;

  if (!Icon) {
    return (
      <span
        title={label}
        aria-label={label}
        className="inline-flex h-6 min-w-6 items-center justify-center rounded-sm border border-neutral-200 bg-neutral-50 px-1 text-[10px] font-semibold text-neutral-700"
      >
        {textBadge}
      </span>
    );
  }

  return (
    <span
      title={label}
      aria-label={label}
      className="inline-flex h-6 w-6 items-center justify-center rounded-sm border border-neutral-200 bg-neutral-50 text-neutral-700"
    >
      <Icon size={size} strokeWidth={1.75} aria-hidden="true" />
    </span>
  );
}
