import { Search } from "lucide-react";

export default function MapThumbnail() {
  return (
    <div className="relative h-24 w-full overflow-hidden rounded-sm border border-neutral-200 bg-gradient-to-br from-brand-50 to-neutral-100">
      <div className="absolute inset-0 flex items-center justify-center text-neutral-400">
        <Search size={20} strokeWidth={1.75} aria-hidden="true" />
      </div>
      <span className="absolute bottom-1.5 left-2 text-[11px] font-medium text-neutral-600">Map view</span>
    </div>
  );
}
