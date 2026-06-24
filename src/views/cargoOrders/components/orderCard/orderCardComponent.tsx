import fclIcon from "../../../../assets/icons/fcl_icon.svg";
import ftlIcon from "../../../../assets/icons/ftl_icon.svg";
import pickupIcon from "../../../../assets/icons/pickup_icon.svg";
import dropoffIcon from "../../../../assets/icons/dropoff_icon.svg";
import resumeIcon from "../../../../assets/icons/resume_icon.svg";

import { useNavigate } from "react-router-dom";

import "./orderCardStyle.css";

import CardComponent from "../../../../components/card/cardComponent";
import type {
  Destination,
  OrderType,
  OrderUpcomingModel,
} from "../../../../models/orderUpcomingModel";

interface OrderCardComponentProps {
  order: OrderUpcomingModel;
}

function OrderCardComponent({ order }: OrderCardComponentProps) {
  const pickup = order.destinations[0];
  const dropoff = order.destinations[1];

  return (
    <div className="mb-[40px]">
      <p className="font-['Inter'] mb-[20px] ">
        <span className="text-[#969798] text-[17.6px] font-[500]">Order </span>
        <span className="text-[17.3px] font-[600]"> #{order.orderNumber}</span>
      </p>

      <CardComponent>
        <div className="flex flex-row items-center justify-between h-[50px] border-b-[0.6px] border-[#606364] w-full">
          <TypeIconComponent type={order.type} />
          <OrderStatusComponent
            label={order.statusLabel}
            colorClass={order.statusColorClass}
          />
        </div>

        <div className="w-full">
          <OrderRouteComponent pickup={pickup} dropoff={dropoff} />
        </div>

        <div className="w-full">
          <OrderActionButtons orderId={order.id} startDate={order.startDate} />
        </div>
      </CardComponent>
    </div>
  );
}

export default OrderCardComponent;

// --- HELPERS ---

// --- Formato de fecha/hora ---
function formatDate(ms: number): string {
  const d = new Date(ms);
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yy = String(d.getFullYear()).slice(-2);
  return `${dd}/${mm}/${yy}`;
}

function formatTime(ms: number): string {
  return new Date(ms).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
}

// --- Icono según tipo de servicio ---
function TypeIconComponent({ type }: { type: OrderType }) {
  return type === "FTL" ? <FtlIconComponent /> : <FclIconComponent />;
}

function FclIconComponent() {
  return (
    <div className="flex flex-row self-start">
      <div className="w-[55px] flex justify-end ">
        <img
          src={fclIcon}
          alt="FCL Icon"
          className="w-[26.53px] h-[14.28px] mr-[10px] mt-[14px]"
        />
      </div>

      <span className="mt-[13px] self-start text-[15.5px] font-[800] leading-none">
        FCL
      </span>
    </div>
  );
}

function FtlIconComponent() {
  return (
    <div className="flex flex-row">
      <div className="w-[55px] flex justify-end self-start">
        <img
          src={ftlIcon}
          alt="FTL Icon"
          className="w-[39.36px] h-[11.83px] mr-[9px]! mt-[9px]!"
        />
      </div>

      <span className="mt-[9px] self-start text-[15.5px] font-[800] leading-none">
        FTL
      </span>
    </div>
  );
}

function OrderStatusComponent({
  label,
  colorClass,
}: {
  label: string;
  colorClass: string;
}) {
  return (
    <div className="flex flex-row mr-[20px] self-start mt-[22px] ">
      <div className={colorClass}></div>
      <span className="text-[10px] leading-none ml-[7px]">{label}</span>
    </div>
  );
}

function OrderRouteComponent({
  pickup,
  dropoff,
}: {
  pickup: Destination;
  dropoff: Destination;
}) {
  return (
    <div className="flex justify-between">
      {/* Pickup and dropoff details */}
      <div className="my-[30px] flex-1 min-w-0">
        <div className="flex flex-row justify-between w-full ">
          <div className="w-[55px] shrink-0 flex flex-col items-end">
            <img
              src={pickupIcon}
              alt="Pickup Icon"
              className="w-[26.53px] h-[17.6px]  mr-[13.7px] mt-[18px]"
            />

            {/* Gradient line */}
            <div className="w-[1px] h-[41px] bg-[linear-gradient(180deg,#D9D9D9_0%,#0F1315_100%)] mr-[26px] my-[10px]"></div>
            <img
              src={dropoffIcon}
              alt="Dropoff Icon"
              className="w-[13.7px] h-[17.5px]  mr-[18px] "
            />
          </div>

          <div className="flex flex-col w-full leading-none min-w-0">
            {/* Pickup */}
            <small className="text-[7.9px] font-[800] text-[#535455]">Pickup</small>
            <p className="text-[15.5px] font-[800] mt-[8px] truncate">
              {pickup.address.split(",")[0]}
            </p>
            <p className="text-[12.6px] font-[500] text-[#909192] mt-[4px] line-clamp-2">
              {pickup.address}
            </p>

            {/* Dropoff */}
            <small className="text-[7.9px] font-[800] text-[#535455] mt-[20px] block">
              Dropoff
            </small>
            <p className="text-[15.5px] font-[800] mt-[8px] truncate">
              {dropoff.address.split(",")[0]}
            </p>
            <p className="text-[12.6px] font-[500] text-[#909192] mt-[4px] line-clamp-2">
              {dropoff.address}
            </p>
          </div>
        </div>
      </div>

      {/* Dates */}
      <div className="mt-[30px] mr-[18px] ml-[10px] text-right shrink-0">
        {/* Pickup date */}
        <small className="block font-[800] text-[10.6px] text-[#696A6B] mt-[18px] leading-none">
          {formatDate(pickup.startDate)}
        </small>
        <p className="mt-[0px] text-[12.2px] font-[500] leading-none">
          {formatTime(pickup.startDate)}
        </p>

        {/* Dropoff date */}
        <small className="block font-[800] text-[10.6px] text-[#696A6B] mt-[40px] leading-none">
          {formatDate(dropoff.startDate)}
        </small>
        <p className="mt-[0px] text-[12.2px] font-[500] leading-none">
          {formatTime(dropoff.startDate)}
        </p>
      </div>
    </div>
  );
}

function OrderActionButtons({
  orderId,
}: {
  orderId: string;
  startDate: number;
}) {
  const navigate = useNavigate();

  return (
    <div className="font-['Inter'] flex justify-between items-center">
      {/* Pickup */}
      <button
        className={`flex items-center justify-center gap-2 w-[189px] h-[45px] bg-brand rounded-tl-none rounded-tr-[30px] rounded-br-[30px] rounded-bl-[19px] shadow-[inset_-4px_-4px_4px_0px_#C2B500] backdrop-blur-[70px] text-black cursor-pointer transition-transform duration-200 active:scale-[0.96]`}
      >
        <span className="text-[12.3px] font-[500]">Its time for pickup</span>
      </button>

      {/* Resume button */}
      <button
        onClick={() => navigate(`/orders/${orderId}`)}
        className={`align-self-end flex items-center justify-center gap-2 w-[130px] h-[45px] bg-brand rounded-tl-[30px] rounded-tr-none rounded-br-[16px] rounded-bl-[30px] shadow-[inset_-4px_-4px_4px_0px_#C2B500] backdrop-blur-[70px] text-black cursor-pointer transition-transform duration-200 active:scale-[0.96] `}
      >
        <span className="text-[12.3px] font-[500]">Resume</span>
        <img src={resumeIcon} className="w-[21px] h-[16px]" />
      </button>
    </div>
  );
}
