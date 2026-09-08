import { MapPin, Star } from "lucide-react";
import RankingBadge from "./RankingBadge.jsx";
import ReviewScore from "./ReviewScore.jsx";
import AmenityIcon from "../shared/AmenityIcon.jsx";
import MarqueeText from "../shared/MarqueeText.jsx";
import { AMENITIES } from "../../data.js";

export default function CompactHotelCard({ hotel, isSelected, onSelect }) {
  // Always the same relative order across every card (AMENITIES' own fixed
  // order), not whatever order this hotel's amenityIds happens to list.
  const orderedAmenities = AMENITIES.filter((a) => hotel.amenityIds.includes(a.id)).slice(0, 9);

  return (
    <button
      type="button"
      onClick={() => onSelect(hotel.id)}
      className={`overflow-hidden rounded-lg border bg-white text-left transition-colors duration-150 ${
        isSelected ? "border-warning-500 ring-1 ring-warning-500" : "border-neutral-200 hover:border-neutral-300"
      }`}
    >
      <div className="relative h-40 w-full">
        <img src={hotel.photoUrl} alt={hotel.photoAlt} className="h-full w-full object-cover" />
        <div className="absolute left-2 top-2">
          <RankingBadge rank={hotel.rankingRank} outOf={hotel.rankingOutOf} />
        </div>
      </div>

      <div className="flex items-start justify-between gap-2 p-3">
        <div className="min-w-0 flex-1">
          <div className="flex min-w-0 items-center gap-1.5">
            <span
              title={`${hotel.stars} stars`}
              className="inline-flex shrink-0 items-center gap-0.5 rounded-sm border border-neutral-200 bg-neutral-50 px-1 py-0.5 text-xs font-semibold text-neutral-900"
            >
              <Star size={12} strokeWidth={1.5} className="fill-warning-500 text-warning-500" aria-hidden="true" />
              {hotel.stars}
            </span>
            <MarqueeText text={hotel.name} className="min-w-0 flex-1 font-semibold text-neutral-900" />
          </div>

          <p className="mt-1 flex items-center gap-1 text-sm text-neutral-600">
            <MapPin size={14} strokeWidth={1.75} aria-hidden="true" />
            {hotel.area}, {hotel.country}
          </p>

          <div className="mt-1">
            <ReviewScore score={hotel.reviewScore} count={hotel.reviewCount} />
          </div>
        </div>

        {/* justify-end applies per wrapped line, so a full row of 3 tiles
            unchanged while any incomplete last row shifts to the right edge
            instead of leaving empty slots that read as "missing" icons.
            Width is deliberately wider than the exact 3-icon minimum (80px =
            3*24px icons + 2*4px gaps) so sub-pixel rounding can't tip a row
            into wrapping after only 2 — 96px still safely excludes a 4th
            icon (108px), so wrapping still happens at exactly 3 per row. */}
        <div className="flex w-24 shrink-0 flex-wrap justify-end gap-1">
          {orderedAmenities.map((amenity) => (
            <AmenityIcon key={amenity.id} amenity={amenity} />
          ))}
        </div>
      </div>
    </button>
  );
}
