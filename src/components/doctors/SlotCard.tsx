import { Link } from "react-router-dom";

import type { Slot } from "../../types/slot.types";

interface Props {
  slot: Slot;
  doctorId: string;
}

function SlotCard({ slot, doctorId }: Props) {
  return (
    <div
      className={`border rounded-xl p-4 ${
        slot.isAvailable
          ? "bg-green-50 border-green-300"
          : "bg-red-50 border-red-300"
      }`}
    >
      <p className="font-semibold">{slot.date}</p>

      <p className="text-gray-600 mt-1">{slot.time}</p>

      {slot.isAvailable ? (
        <Link
          to={`/book/${doctorId}?slotId=${slot.id}`}
          className="mt-4 block text-center bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition"
        >
          Book Slot
        </Link>
      ) : (
        <button
          disabled
          className="mt-4 w-full bg-gray-400 text-white py-2 rounded-lg cursor-not-allowed"
        >
          Unavailable
        </button>
      )}
    </div>
  );
}

export default SlotCard;
