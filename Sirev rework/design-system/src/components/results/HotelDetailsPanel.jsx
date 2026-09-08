import Modal from "../shared/Modal.jsx";
import RoomTable from "./RoomTable.jsx";

// Centered modal + dark overlay (reuses the shared Modal, same as
// ViewMonthModal) — closes via backdrop click or the X button, both already
// built into Modal. Only rendered while a hotel is selected.
export default function HotelDetailsPanel({ hotel, filters, onClose }) {
  return (
    <Modal onClose={onClose} className="w-full max-w-7xl max-h-[85vh] overflow-y-auto">
      <h2 className="mb-4 pr-8 font-semibold text-neutral-900">{hotel.name}</h2>
      <RoomTable hotel={hotel} filters={filters} />
    </Modal>
  );
}
