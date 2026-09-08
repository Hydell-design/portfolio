import { ArrowLeft } from "lucide-react";

export default function Breadcrumb() {
  return (
    <button type="button" className="flex items-center gap-1.5 text-sm font-medium text-black hover:text-neutral-700">
      <ArrowLeft size={16} strokeWidth={2} aria-hidden="true" />
      Back
    </button>
  );
}
