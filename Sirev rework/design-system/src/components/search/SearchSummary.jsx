import { RotateCcw, Search } from "lucide-react";
import Button from "../shared/Button.jsx";
import { SEARCH_SUMMARY } from "../../data.js";

export default function SearchSummary({ onReset }) {
  return (
    <div className="rounded-lg border border-neutral-200 bg-white p-4">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Summary</p>
      <p className="mt-2 text-sm font-semibold text-neutral-900">
        {SEARCH_SUMMARY.origin} → {SEARCH_SUMMARY.destination}
      </p>
      <p className="mt-1 text-sm text-neutral-700">{SEARCH_SUMMARY.departureDate}</p>
      <p className="text-sm text-neutral-700">
        {SEARCH_SUMMARY.nights} nights · {SEARCH_SUMMARY.pax} adults, {SEARCH_SUMMARY.rooms} room
      </p>

      <label className="relative mt-3 block">
        <Search size={14} strokeWidth={1.75} aria-hidden="true" className="pointer-events-none absolute left-2.5 top-1/2 -translate-y-1/2 text-neutral-400" />
        <input
          type="text"
          placeholder="Other country"
          className="w-full rounded-sm border border-neutral-300 py-1.5 pl-8 pr-2 text-sm text-neutral-900 placeholder:text-neutral-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
        />
      </label>

      <div className="mt-3 border-t border-neutral-100 pt-3">
        <p className="text-xs font-semibold uppercase tracking-wide text-neutral-500">Options</p>
        <ul className="mt-1 space-y-0.5 text-sm text-neutral-700">
          {SEARCH_SUMMARY.appliedOptions.map((opt) => (
            <li key={opt}>- {opt}</li>
          ))}
        </ul>
      </div>

      <Button variant="secondary" onClick={onReset} className="mt-4 w-full">
        <RotateCcw size={14} strokeWidth={2} aria-hidden="true" />
        Reset search
      </Button>
    </div>
  );
}
