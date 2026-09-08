import { ChevronLeft, ChevronRight } from "lucide-react";

const PAGES = [1, 2, 3, 4, 5, 6, 7];

export default function Pagination({ page, onPageChange }) {
  return (
    <div className="flex items-center justify-center gap-1 py-2">
      <button
        type="button"
        disabled={page === 1}
        onClick={() => onPageChange(Math.max(1, page - 1))}
        className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 disabled:opacity-40"
        aria-label="Previous page"
      >
        <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
      </button>

      {PAGES.map((p) => (
        <button
          key={p}
          type="button"
          onClick={() => onPageChange(p)}
          className={`flex h-8 w-8 items-center justify-center rounded-full border text-sm font-medium ${
            p === page
              ? "border-brand-600 text-brand-600"
              : "border-transparent text-neutral-700 hover:bg-neutral-100"
          }`}
        >
          {p}
        </button>
      ))}

      <button
        type="button"
        disabled={page === PAGES.length}
        onClick={() => onPageChange(Math.min(PAGES.length, page + 1))}
        className="flex h-8 w-8 items-center justify-center rounded-full text-neutral-600 hover:bg-neutral-100 disabled:opacity-40"
        aria-label="Next page"
      >
        <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
      </button>

      {page !== 1 ? (
        <span className="ml-2 text-xs text-neutral-400">(page 1 results shown — demo data only)</span>
      ) : null}
    </div>
  );
}
