import MapThumbnail from "./MapThumbnail.jsx";
import FilterSection from "./FilterSection.jsx";
import AmenityFilterGroup from "./AmenityFilterGroup.jsx";
import { DEPARTURE_DATE_OPTIONS, DURATION_OPTIONS, TOUR_OPERATOR_OPTIONS, STAR_OPTIONS, BUDGET_MAX } from "../../data.js";

export default function FilterPanel({ filters, setFilters, hasActiveFilters, onClear }) {
  return (
    <div className="w-64 shrink-0 rounded-lg border border-neutral-200 bg-white">
      <div className="flex items-center justify-between border-b border-neutral-100 px-4 py-3">
        <p className="text-sm font-semibold text-neutral-900">Refine results</p>
        {hasActiveFilters ? (
          <button type="button" onClick={onClear} className="text-xs font-medium text-brand-600 hover:text-brand-700">
            Clear filters
          </button>
        ) : null}
      </div>

      <div className="px-4 pt-3">
        <MapThumbnail />
      </div>

      <FilterSection
        title="Departure date"
        type="radio"
        options={DEPARTURE_DATE_OPTIONS.map((d) => ({ value: d.date, label: d.date, fromPrice: d.fromPrice }))}
        selected={filters.departureDate}
        onChange={(v) => setFilters({ departureDate: v })}
      />

      <FilterSection
        title="Duration"
        type="checkbox"
        allowCheckAll
        options={DURATION_OPTIONS.map((d) => ({ value: d.nights, label: `${d.nights} nights`, fromPrice: d.fromPrice }))}
        selected={filters.durations}
        onChange={(v) => setFilters({ durations: v })}
      />

      <FilterSection
        title="Tour operator"
        type="checkbox"
        allowCheckAll
        options={TOUR_OPERATOR_OPTIONS.map((code) => ({ value: code, label: code }))}
        selected={filters.tourOperators}
        onChange={(v) => setFilters({ tourOperators: v })}
      />

      <FilterSection
        title="Star rating"
        type="checkbox"
        allowCheckAll
        options={STAR_OPTIONS.map((s) => ({ value: s, label: `${s} stars` }))}
        selected={filters.starRatings}
        onChange={(v) => setFilters({ starRatings: v })}
      />

      <AmenityFilterGroup selected={filters.amenityIds} onChange={(v) => setFilters({ amenityIds: v })} />

      <div className="border-t border-neutral-100 px-4 py-3">
        <div className="flex items-center justify-between">
          <p className="text-xs font-semibold uppercase tracking-wide text-neutral-700">Budget</p>
          <span className="text-xs text-neutral-500">up to ${filters.maxBudget}</span>
        </div>
        <input
          type="range"
          min={0}
          max={BUDGET_MAX}
          step={50}
          value={filters.maxBudget}
          onChange={(e) => setFilters({ maxBudget: Number(e.target.value) })}
          className="mt-2 w-full accent-brand-600"
        />
      </div>
    </div>
  );
}
