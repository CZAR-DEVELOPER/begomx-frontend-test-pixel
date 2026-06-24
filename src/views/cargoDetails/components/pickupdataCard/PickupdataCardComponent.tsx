import { useState } from "react";
import type { FC } from "react";
import chevronIcon from "../../../../assets/icons/chevron_icon.svg";
import type { OrderDestination } from "../../../../models/orderDetailModel";

// --- TYPES ---
interface PickupDataCardProps {
  destination: OrderDestination;
  title?: string;
  defaultOpen?: boolean;
}

// --- MAIN COMPONENT ---
const PickupdataCardComponent: FC<PickupDataCardProps> = ({
  destination,
  title = "Pickup Data",
  defaultOpen = false,
}) => {
  const [open, setOpen] = useState(defaultOpen);

  const date = formatLongDate(destination.startDate);
  const time = formatTime(destination.startDate);

  return (
    <div className="w-full text-white mt-[35px]">
      {/* Header (toggle) */}
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-expanded={open}
        className="flex items-center justify-between w-full px-[24px] py-[18px] rounded-[20px] border border-[#3A3D3F] bg-[#0E151A] cursor-pointer"
      >
        <span className="text-[16px] font-[600]">{title}</span>
        <img
          src={chevronIcon}
          alt=""
          className={`w-[14px] h-[9px] transition-transform duration-200 ${
            open ? "" : "rotate-180"
          }`}
        />
      </button>

      {/* Contenido colapsable */}
      {open && (
        <div className="px-[8px] pt-[28px] pb-[10px] flex flex-col">
          <p className="text-[15.3px] leading-[1.5] mb-[22px]">{destination.address}</p>

          <div className="flex items-center gap-[12px] mb-[22px]">
            <span className="text-[14.6px] font-[700]">{date}</span>
            <span className="text-[#6E7072] text-[15.5px]">•</span>
            <span className="text-[14.6px]">{time}</span>
          </div>

          <p className="text-[16.2px] mb-[22px]">{destination.contact.telephone}</p>
          <p className="text-[14.7px] mb-[22px]">{destination.contact.email}</p>
        </div>
      )}
    </div>
  );
};

export default PickupdataCardComponent;

// --- HELPERS ---

function formatLongDate(ms: number): string {
  return new Date(ms).toLocaleDateString("es-MX", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function formatTime(ms: number): string {
  return new Date(ms).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}
