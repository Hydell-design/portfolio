import { AMENITIES } from "../../data.js";
import AmenityIcon from "../shared/AmenityIcon.jsx";

export default function AmenityFilterGroup({ selected, onChange }) {
  const toggle = (id) => {
    onChange(selected.includes(id) ? selected.filter((v) => v !== id) : [...selected, id]);
  };

  return (
    <div className="border-t border-neutral-100 px-4 py-3">
      <p className="text-xs font-semibold uppercase tracking-wide text-neutral-700">Amenities</p>
      <ul className="mt-2 space-y-1.5">
        {AMENITIES.map((amenity) => (
          <li key={amenity.id}>
            <label className="flex cursor-pointer items-center gap-2 text-sm text-neutral-700 hover:text-neutral-900">
              <input
                type="checkbox"
                checked={selected.includes(amenity.id)}
                onChange={() => toggle(amenity.id)}
                className="h-4 w-4 rounded-sm border-neutral-300 text-brand-600 focus:ring-2 focus:ring-brand-200"
              />
              <AmenityIcon amenity={amenity} size={14} />
              {amenity.label}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}
