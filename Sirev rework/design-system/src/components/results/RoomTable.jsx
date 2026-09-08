import { useState } from "react";
import RoomTableRow from "./RoomTableRow.jsx";
import ViewMonthModal from "./ViewMonthModal.jsx";
import { ROOM_TABLE_GRID_COLUMNS } from "./roomRowGrid.js";
import { getMatchingRooms } from "../../selectors.js";

const HEADERS = [
  "Tier",
  "Room details",
  "Operator",
  "Dates",
  "Departures",
  "Arrivals",
  "Bag",
  "Total/pax",
  "Total",
  "Select",
  "More options",
];

const LEFT_ALIGNED_HEADERS = new Set(["Tier", "Room details"]);

export default function RoomTable({ hotel, filters }) {
  const rooms = getMatchingRooms(hotel, filters);
  const [viewMonthRoom, setViewMonthRoom] = useState(null);

  return (
    <div className="border-t border-neutral-200 bg-white">
      <div className="overflow-x-auto">
        <div className="min-w-[1080px]">
          <div
            className="grid gap-2 bg-white px-3 py-2 text-xs font-semibold text-neutral-700"
            style={{ gridTemplateColumns: ROOM_TABLE_GRID_COLUMNS }}
          >
            {HEADERS.map((h) => (
              <span key={h} className={LEFT_ALIGNED_HEADERS.has(h) ? "" : "text-center"}>
                {h}
              </span>
            ))}
          </div>

          {rooms.map((room) => (
            <RoomTableRow key={room.id} room={room} onViewMonth={setViewMonthRoom} />
          ))}
        </div>
      </div>

      {viewMonthRoom ? (
        <ViewMonthModal hotel={hotel} initialRoom={viewMonthRoom} onClose={() => setViewMonthRoom(null)} />
      ) : null}
    </div>
  );
}
