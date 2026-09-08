import { Luggage, X } from "lucide-react";

const BADGE_CLASSES =
  "inline-flex h-7 w-7 items-center justify-center rounded-full border border-neutral-200 bg-neutral-50";

export default function BagIncludedIcon({ included }) {
  if (included == null) {
    return (
      <span title="Info not provided by airline" aria-label="Info not provided by airline" className={BADGE_CLASSES}>
        <span className="text-xs font-bold text-neutral-500" aria-hidden="true">
          ?
        </span>
      </span>
    );
  }

  if (included) {
    return (
      <span title="Luggage included" aria-label="Luggage included" className={BADGE_CLASSES}>
        <Luggage size={14} strokeWidth={1.75} className="text-black" aria-hidden="true" />
      </span>
    );
  }

  return (
    <span title="Luggage not included" aria-label="Luggage not included" className={BADGE_CLASSES}>
      <X size={14} strokeWidth={2} className="text-neutral-500" aria-hidden="true" />
    </span>
  );
}
