import pickupIcon from "../../../../assets/icons/pickup_inverted_icon.svg";

import type { FC } from "react";
import CardComponent from "../../../../components/card/cardComponent";
import type {
  OrderDestination,
  OrderDetailModel,
} from "../../../../models/orderDetailModel";

// --- INTERFACES ---
interface DetailsCardComponentProps {
  order: OrderDetailModel;
  selectedIndex: number;
  onSelect: (index: number) => void;
}

// --- MAIN COMPONENT ---
export const DetailsCardComponent: FC<DetailsCardComponentProps> = ({
  order,
  selectedIndex,
  onSelect,
}) => {
  const pickup = order.destinations[0];
  const dropoff = order.destinations[1];

  return (
    <CardComponent className="mt-[30px] w-[427px]! @3xl:w-full! min-h-[350px] px-[40px] py-[24px]  overflow-hidden flex flex-col">
      <CardHeaderComponent
        reference={order.referenceNumber}
        orderNumber={order.orderNumber}
      />

      <div className="flex flex-col mt-[25px]">
        <DestinationRow
          type="PICKUP"
          destination={pickup}
          selected={selectedIndex === 0}
          onSelect={() => onSelect(0)}
          showConnector
        />
        <DestinationRow
          type="DROPOFF"
          destination={dropoff}
          selected={selectedIndex === 1}
          onSelect={() => onSelect(1)}
        />
      </div>
    </CardComponent>
  );
};

export default DetailsCardComponent;

// --- HELPERS ---

const CardHeaderComponent: FC<{ reference: string; orderNumber: string }> = ({
  reference,
  orderNumber,
}) => {
  return (
    <div className="flex flex-col">
      <span className="text-[13.1px] font-[600] mb-[4px] text-[#EDEDED]">
        Referencia {reference}
      </span>
      <span className="text-[#FFFFFF] text-[17.5px] font-[600] tracking-wide">
        Order #{orderNumber}
      </span>
    </div>
  );
};

const DestinationRow: FC<{
  type: "PICKUP" | "DROPOFF";
  destination: OrderDestination;
  selected: boolean;
  onSelect: () => void;
  showConnector?: boolean;
}> = ({ type, destination, selected, onSelect, showConnector = false }) => {
  const city = destination.address.split(",")[0];
  const accepted = destination.status > 0;

  return (
    <div className="flex flex-row">
      {/* Columna del ícono (switch) + conector */}
      <div className="w-[50px] shrink-0 flex flex-col items-center mr-[20px]">
        <SwitchIcon selected={selected} onClick={onSelect} type={type} />
        {showConnector && (
          <div className="w-[1.5px] flex-1 bg-[linear-gradient(180deg,#FFFFFF_0%,rgba(255,255,255,0)_100%)] opacity-50 my-[12px]" />
        )}
      </div>

      {/* Info */}
      <div
        onClick={onSelect}
        className={`flex flex-col min-w-0 pr-[20px] pb-[28px] cursor-pointer transition-opacity ${
          selected ? "opacity-100" : "opacity-60"
        }`}
      >
        <small className="text-[11.2px] font-[700] text-[#4C4D4E] tracking-[0.5px] mb-[4px]">
          {type}
        </small>
        <p className="text-[18px] font-[700] text-white leading-tight mb-[6px]">
          {city}
        </p>
        <p className="text-[14.5px] font-[500] text-[#7B7D7E] mb-[8px]">
          {destination.address}
        </p>
        <StatusBadge label={destination.statusLabel} accepted={accepted} />
      </div>
    </div>
  );
};

const SwitchIcon: FC<{
  selected: boolean;
  onClick: () => void;
  type: "PICKUP" | "DROPOFF";
}> = ({ selected, onClick, type }) => {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={`Mostrar ${type.toLowerCase()}`}
      className="cursor-pointer shrink-0"
    >
      {selected ? (
        <div className="flex items-center justify-center w-[40.26px] h-[40.26px] border border-[#FFFF00] rounded-4xl">
          <div className="flex items-center justify-center w-[32px] h-[32px] bg-brand rounded-4xl">
            <img src={pickupIcon} />
          </div>
        </div>
      ) : (
        <div className="w-[35px] h-[35px] rounded-full bg-[#0E151A] flex items-center justify-center shadow-[inset_0px_4px_10px_rgba(0,0,0,0.5)]">
          <div className="w-[26px] h-[26px] rounded-full border-[1.5px] border-[#2A2D30]"></div>
        </div>
      )}
    </button>
  );
};

const StatusBadge: FC<{ label: string; accepted: boolean }> = ({
  label,
  accepted,
}) => {
  return (
    <div className="flex items-center px-[8px] bg-surface h-[21px] min-w-[90px] rounded-full w-max ">
      <div className="flex flex-row items-center">
        <div
          className={`w-[10px] h-[10px] rounded-full ${
            accepted ? "bg-blue" : "bg-[#696A6B]"
          }`}
        ></div>

        <span
          className={`text-[11px] font-[600] leading-none ml-[8px] ${
            accepted ? "text-[#D1D5DB]" : "text-[#969798]"
          }`}
        >
          {label}
        </span>
      </div>
    </div>
  );
};
