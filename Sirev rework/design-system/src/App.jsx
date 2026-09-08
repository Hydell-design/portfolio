import { useMemo, useState } from "react";
import AppSidebar from "./components/layout/AppSidebar.jsx";
import Breadcrumb from "./components/search/Breadcrumb.jsx";
import SearchSummary from "./components/search/SearchSummary.jsx";
import FilterPanel from "./components/search/FilterPanel.jsx";
import ResultsToolbar from "./components/results/ResultsToolbar.jsx";
import CompactHotelCard from "./components/results/CompactHotelCard.jsx";
import HotelDetailsPanel from "./components/results/HotelDetailsPanel.jsx";
import Pagination from "./components/results/Pagination.jsx";
import { HOTELS, BUDGET_MAX, sortHotels } from "./data.js";
import { getMatchingRooms } from "./selectors.js";

const DEFAULT_FILTERS = {
  departureDate: null,
  durations: [],
  tourOperators: [],
  starRatings: [],
  amenityIds: [],
  maxBudget: BUDGET_MAX,
};

export default function App() {
  const [filters, setFiltersState] = useState(DEFAULT_FILTERS);
  const [sort, setSort] = useState("price-asc");
  const [page, setPage] = useState(1);
  const [selectedHotelId, setSelectedHotelId] = useState(null);

  const setFilters = (patch) => setFiltersState((prev) => ({ ...prev, ...patch }));

  const hasActiveFilters =
    filters.departureDate !== null ||
    filters.durations.length > 0 ||
    filters.tourOperators.length > 0 ||
    filters.starRatings.length > 0 ||
    filters.amenityIds.length > 0 ||
    filters.maxBudget < BUDGET_MAX;

  const filteredHotels = useMemo(() => {
    return HOTELS.filter((hotel) => {
      if (filters.starRatings.length && !filters.starRatings.includes(hotel.stars)) return false;
      if (filters.amenityIds.length && !filters.amenityIds.every((id) => hotel.amenityIds.includes(id))) return false;
      return getMatchingRooms(hotel, filters).length > 0;
    });
  }, [filters]);

  const sortedHotels = useMemo(() => sortHotels(filteredHotels, sort), [filteredHotels, sort]);
  const selectedHotel = sortedHotels.find((h) => h.id === selectedHotelId) ?? null;

  const resetSearch = () => {
    setFiltersState(DEFAULT_FILTERS);
    setSort("price-asc");
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      <div className="flex">
        <AppSidebar />
        <main className="flex-1 space-y-4 p-6">
          <Breadcrumb />

          <div className="flex gap-6">
            <div className="w-64 shrink-0 space-y-4">
              <SearchSummary onReset={resetSearch} />
              <FilterPanel
                filters={filters}
                setFilters={setFilters}
                hasActiveFilters={hasActiveFilters}
                onClear={() => setFiltersState(DEFAULT_FILTERS)}
              />
            </div>

            <div className="min-w-0 flex-1 space-y-4">
              <ResultsToolbar sort={sort} onSortChange={setSort} />

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {sortedHotels.map((hotel) => (
                  <CompactHotelCard
                    key={hotel.id}
                    hotel={hotel}
                    isSelected={hotel.id === selectedHotelId}
                    onSelect={(id) => setSelectedHotelId((prev) => (prev === id ? null : id))}
                  />
                ))}
                {sortedHotels.length === 0 ? (
                  <div className="col-span-full rounded-lg border border-neutral-200 bg-white p-8 text-center text-sm text-neutral-600">
                    No hotels match your current filters.
                  </div>
                ) : null}
              </div>

              <div className="flex items-center justify-between py-2.5">
                <p className="text-sm text-neutral-700">
                  Showing <span className="font-semibold text-neutral-900">{sortedHotels.length}</span> of 48 results
                </p>
                <Pagination page={page} onPageChange={setPage} />
              </div>
            </div>
          </div>
        </main>
      </div>

      {selectedHotel ? (
        <HotelDetailsPanel hotel={selectedHotel} filters={filters} onClose={() => setSelectedHotelId(null)} />
      ) : null}
    </div>
  );
}
