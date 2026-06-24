import pickupIcon from "../../../../assets/icons/pickup_inverted_icon.svg";

import type { FC } from "react";
import CardComponent from "../../../../components/card/cardComponent";

// --- INTERFACES ---
interface StatusBadgeProps {
  status: "Accepted" | "On hold";
}

interface LocationDetailProps {
  type: "PICKUP" | "DROPOFF";
  city: string;
  address: string;
  status: "Accepted" | "On hold";
}

// --- MAIN COMPONENT ---
export const DetailsCardComponent: FC = () => {
  return (
    <CardComponent className="mt-[30px] w-[427px]! min-h-[350px] px-[40px] py-[24px]  overflow-hidden flex flex-col">
      <CardHeaderComponent />

      <div className="flex flex-row mt-[25px] h-full">
        <TimelineComponent />
        <LocationsContainerComponent />
      </div>
    </CardComponent>
  );
};

export default DetailsCardComponent;

// --- HELPERS ---

const CardHeaderComponent: FC = () => {
  return (
    <div className="flex flex-col">
      <span className="text-[13.1px] font-[600] mb-[4px] text-[#EDEDED]">
        Referencia A1180
      </span>
      <span className="text-[#FFFFFF] text-[17.5px] font-[600] tracking-wide">
        Order #7804GNZ
      </span>
    </div>
  );
};

const TimelineComponent: FC = () => {
  return (
    <div className="w-[50px] flex flex-col items-center mr-[20px] shrink-0 ">
      {/* Icono Superior (Amarillo) */}

      <div className="flex items-center justify-center w-[40.26px] h-[40.26px] border-1 border-[#FFFF00] rounded-4xl">
        <div className="flex items-center justify-center w-[32px] h-[32px] bg-[#FFEE00] rounded-4xl">
          <img src={pickupIcon} />
        </div>
      </div>

      {/* Línea conectora con gradiente */}
      <div className="w-[1.5px] h-[72px] bg-[linear-gradient(180deg,#FFFFFF_0%,rgba(255,255,255,0)_100%)] opacity-50 mt-[12px] mb-[20px]"></div>

      {/* Switch Inferior (Oscuro) */}
      <button className="w-[35px] h-[35px] rounded-full bg-[#0E151A] flex items-center justify-center shadow-[inset_0px_4px_10px_rgba(0,0,0,0.5)]">
        <div className="w-[26px] h-[26px] rounded-full border-[1.5px] border-[#2A2D30]"></div>
      </button>
    </div>
  );
};

const LocationsContainerComponent: FC = () => {
  return (
    <div className="flex flex-col justify-between w-full h-[155px]">
      <LocationDetail
        type="PICKUP"
        city="New York"
        address="25 Mortada street, Gainalkes.."
        status="Accepted"
      />

      <LocationDetail
        type="DROPOFF"
        city="New York"
        address="1789 NJ-27, Edison, 08817.."
        status="On hold"
      />
    </div>
  );
};

const LocationDetail: FC<LocationDetailProps> = ({
  type,
  city,
  address,
  status,
}) => {
  return (
    <div className="flex flex-col w-full mb-[20px]">
      <small className="text-[11.2px] font-[700] text-[#4C4D4E] tracking-[0.5px] mb-[4px]">
        {type}
      </small>
      <p className="text-[18px] font-[700] text-white leading-none mb-[6px]">
        {city}
      </p>
      <p className="text-[14.5px] font-[500] text-[#7B7D7E] mb-[4px]">
        {address}
      </p>
      <StatusBadge status={status} />
    </div>
  );
};

const StatusBadge: FC<StatusBadgeProps> = ({ status }) => {
  const isAccepted = status === "Accepted";

  return (
    <div className="flex mt-0 items-center align-center px-[8px] bg-[#16191CFE] h-[21px] min-w-[90px] rounded-full w-max ">
      <div className="flex flex-row">
        <div
          className={`w-[10px] h-[10px] rounded-full ${
            isAccepted ? "bg-[#0A84FF]" : "bg-[#696A6B]"
          }`}
        ></div>

        {/* Texto */}
        <span
          className={`text-[11px] font-[600] leading-none ml-[8px] ${
            isAccepted ? "text-[#D1D5DB]" : "text-[#969798]"
          }`}
        >
          {status}
        </span>
      </div>
      {/* Dot de color */}
    </div>
  );
};
