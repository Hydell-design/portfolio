import { ArrowUpDown } from "lucide-react";
import { SORT_OPTIONS } from "../../data.js";

export default function ResultsToolbar({ sort, onSortChange }) {
  return (
    <div className="relative inline-block">
      <select
        value={sort}
        onChange={(e) => onSortChange(e.target.value)}
        aria-label="Sort by"
        className="appearance-none rounded-sm border border-neutral-300 py-1 pl-2 pr-7 text-sm text-neutral-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
      >
        {SORT_OPTIONS.map((opt) => (
          <option key={opt.id} value={opt.id}>
            {opt.label}
          </option>
        ))}
      </select>
      <ArrowUpDown
        size={14}
        strokeWidth={1.75}
        aria-hidden="true"
        className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 text-neutral-500"
      />
    </div>
  );
}
