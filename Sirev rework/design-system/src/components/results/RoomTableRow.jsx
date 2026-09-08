import RoomTierBadge from "./RoomTierBadge.jsx";
import BagIncludedIcon from "./BagIncludedIcon.jsx";
import TourOperatorLogo from "./TourOperatorLogo.jsx";
import { ROOM_TABLE_GRID_COLUMNS } from "./roomRowGrid.js";

export default function RoomTableRow({ room, onViewMonth }) {
  const paxTitle = `Price before tax: $${room.priceBeforeTax}\nTaxes: $${room.taxes}`;
  const totalTitle = room.paxBreakdown.map((p) => `${p.label}: $${p.price}`).join("\n");

  return (
    <div
      className="grid items-center gap-2 border-t border-neutral-100 px-3 py-2.5 text-sm hover:bg-neutral-50"
      style={{ gridTemplateColumns: ROOM_TABLE_GRID_COLUMNS }}
    >
      <div>
        <RoomTierBadge tier={room.tier} />
      </div>

      <div className="min-w-0">
        <a href="#" className="font-medium text-brand-600 hover:text-brand-700 hover:underline">
          {room.name}
        </a>
      </div>

      <div className="flex items-center justify-center">
        <TourOperatorLogo code={room.tourOperatorCode} />
      </div>

      <div className="text-center text-xs text-neutral-700">
        <p>{room.outboundDate}</p>
        <p>{room.returnDate}</p>
      </div>

      <div className="text-center text-xs text-neutral-700">
        <p>{room.outboundDepartureTime}</p>
        <p>{room.returnDepartureTime}</p>
      </div>

      <div className="text-center text-xs text-neutral-700">
        <p>{room.outboundArrivalTime}</p>
        <p>{room.returnArrivalTime}</p>
      </div>

      <div className="flex items-center justify-center">
        <BagIncludedIcon included={room.freeBagIncluded} />
      </div>

      <div title={paxTitle} className="text-center">
        <span className="font-bold text-neutral-900">${room.total}</span>
      </div>

      <div title={totalTitle} className="text-center">
        <span className="font-bold text-neutral-900">${room.groupTotal}</span>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          className="rounded-sm bg-brand-100 px-3 py-1.5 text-xs font-medium text-brand-700 hover:bg-brand-200"
        >
          Select
        </button>
      </div>

      <div className="flex justify-center">
        <button
          type="button"
          onClick={() => onViewMonth(room)}
          className="text-xs font-medium text-brand-600 hover:text-brand-700 hover:underline"
        >
          View month
        </button>
      </div>
    </div>
  );
}
