import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import Modal from "../shared/Modal.jsx";
import { TOUR_OPERATOR_MAP } from "../../data.js";
import {
  getMonthLabel,
  getFirstWeekday,
  getMonthDays,
  hasAvailability,
  getPriceTiers,
  TIER_COLORS,
  parseOutboundDate,
} from "../../monthAvailability.js";

const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

const SELECT_CLASSES =
  "rounded-sm border border-neutral-300 px-2 py-1 text-sm text-neutral-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200";

export default function ViewMonthModal({ hotel, initialRoom, onClose }) {
  const searched = parseOutboundDate(initialRoom.outboundDate);
  const [viewedYear, setViewedYear] = useState(searched.year);
  const [viewedMonth, setViewedMonth] = useState(searched.month);
  const [selectedOperator, setSelectedOperator] = useState(initialRoom.tourOperatorCode);
  const [selectedRoomId, setSelectedRoomId] = useState(initialRoom.id);
  const [pressedDay, setPressedDay] = useState(null);

  const operatorOptions = [...new Set(hotel.rooms.map((r) => r.tourOperatorCode))];

  // Stay duration is fixed upstream of this view (whichever room's "View month"
  // link was clicked) — only other room types at that same duration belong in
  // the Rooms dropdown, never a shorter/longer-stay variant.
  const roomsForOperator = hotel.rooms.filter(
    (r) =>
      r.tourOperatorCode === selectedOperator &&
      r.nights === initialRoom.nights &&
      hasAvailability(r, viewedYear, viewedMonth)
  );

  useEffect(() => {
    if (!roomsForOperator.some((r) => r.id === selectedRoomId)) {
      setSelectedRoomId(roomsForOperator[0]?.id ?? null);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedOperator, viewedYear, viewedMonth]);

  const selectedRoom = roomsForOperator.find((r) => r.id === selectedRoomId) ?? roomsForOperator[0];
  const monthDays = selectedRoom ? getMonthDays(selectedRoom, viewedYear, viewedMonth) : [];
  const firstWeekday = getFirstWeekday(viewedYear, viewedMonth);
  const isSearchedMonth = viewedYear === searched.year && viewedMonth === searched.month;
  const originalPrice = isSearchedMonth ? monthDays.find((d) => d.day === searched.day && d.available)?.price : undefined;
  const priceTiers = getPriceTiers(monthDays, originalPrice);

  const goToMonth = (delta) => {
    let month = viewedMonth + delta;
    let year = viewedYear;
    if (month < 0) {
      month = 11;
      year -= 1;
    } else if (month > 11) {
      month = 0;
      year += 1;
    }
    setViewedMonth(month);
    setViewedYear(year);
  };

  const handleSelectDay = (day) => {
    setPressedDay(day);
    setTimeout(() => setPressedDay(null), 500);
  };

  return (
    <Modal onClose={onClose} className="w-full max-w-3xl">
      <div className="mb-4 flex items-center justify-between pr-8">
        <div>
          <h2 className="text-lg font-semibold text-neutral-900">{hotel.name}</h2>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => goToMonth(-1)}
            aria-label="Previous month"
            className="flex h-7 w-7 items-center justify-center rounded-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700"
          >
            <ChevronLeft size={16} strokeWidth={2} aria-hidden="true" />
          </button>
          <p className="w-36 text-center text-sm font-medium text-neutral-700">{getMonthLabel(viewedYear, viewedMonth)}</p>
          <button
            type="button"
            onClick={() => goToMonth(1)}
            aria-label="Next month"
            className="flex h-7 w-7 items-center justify-center rounded-sm text-neutral-500 hover:bg-neutral-100 hover:text-neutral-700"
          >
            <ChevronRight size={16} strokeWidth={2} aria-hidden="true" />
          </button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-4">
        <label className="flex items-center gap-2 text-sm text-neutral-700">
          Tour Operator:
          <select
            value={selectedOperator}
            onChange={(e) => setSelectedOperator(e.target.value)}
            className={SELECT_CLASSES}
          >
            {operatorOptions.map((code) => (
              <option key={code} value={code}>
                {TOUR_OPERATOR_MAP[code]?.name ?? code}
              </option>
            ))}
          </select>
        </label>

        <label className="ml-auto flex items-center gap-2 text-sm text-neutral-700">
          Rooms:
          <select
            value={selectedRoom?.id ?? ""}
            onChange={(e) => setSelectedRoomId(e.target.value)}
            className={SELECT_CLASSES}
          >
            {roomsForOperator.map((r) => (
              <option key={r.id} value={r.id}>
                {r.name}
              </option>
            ))}
          </select>
        </label>
      </div>

      {selectedRoom ? (
        <div>
          <div className="grid grid-cols-7 gap-1.5 text-center text-xs font-semibold text-neutral-500">
            {WEEKDAYS.map((w) => (
              <div key={w}>{w}</div>
            ))}
          </div>

          <div className="mt-1.5 grid grid-cols-7 gap-1.5">
            {Array.from({ length: firstWeekday }).map((_, i) => (
              <div key={`pad-${i}`} />
            ))}

            {monthDays.map(({ day, available, price }) => {
              const isSearchedDay = isSearchedMonth && day === searched.day;
              const isPressed = pressedDay === day;

              if (!available) {
                return (
                  <div
                    key={day}
                    className={`cursor-not-allowed rounded-sm border border-neutral-200 bg-neutral-100 p-1.5 text-center ${
                      isSearchedDay ? "ring-2 ring-inset ring-warning-500" : ""
                    }`}
                  >
                    <p className="text-sm font-medium text-neutral-400">{String(day).padStart(2, "0")}</p>
                    <p className="mt-2 text-[10px] text-neutral-400">Sold out</p>
                  </div>
                );
              }

              const tier = priceTiers.get(day) ?? "none";

              return (
                <button
                  key={day}
                  type="button"
                  onClick={() => handleSelectDay(day)}
                  style={{ backgroundColor: TIER_COLORS[tier] ?? "white" }}
                  className={`rounded-sm border p-1.5 text-center text-neutral-900 transition-transform duration-100 border-neutral-200 hover:border-brand-300 ${
                    isSearchedDay ? "ring-2 ring-inset ring-warning-500" : ""
                  } ${isPressed ? "scale-95" : ""}`}
                >
                  <p className="text-sm font-semibold">{String(day).padStart(2, "0")}</p>
                  <p className="mt-1 text-xs font-bold">${price.toLocaleString()}</p>
                </button>
              );
            })}
          </div>
        </div>
      ) : (
        <p className="py-8 text-center text-sm text-neutral-600">No rooms available for this operator this month.</p>
      )}
    </Modal>
  );
}
