import type { FC } from "react";
import checkmarkIcon from "../../../../assets/icons/checkmark_icon.svg";
import avatarImg from "../../../../assets/images/avatar.png";
import CardComponent from "../../../../components/card/cardComponent";
import type { OrderDetailModel } from "../../../../models/orderDetailModel";

// --- TYPES ---
type StepState = "done" | "pending";

interface Step {
  label: string;
  state: StepState;
}

interface TrackCardProps {
  order: OrderDetailModel;
  onTrack?: () => void;
}

// --- MAIN COMPONENT ---
const TrackCardComponent: FC<TrackCardProps> = ({ order, onTrack }) => {
  const steps: Step[] = [
    ...order.statusList.pickup,
    ...order.statusList.dropoff,
  ].map((s) => ({ label: s.label, state: s.active ? "done" : "pending" }));

  const canTrack = order.status >= 3;

  const handleTrack = () => {
    if (!canTrack) return;
    console.log("Track Order");
    onTrack?.();
  };

  const avatar = order.driver.thumbnail || avatarImg;
  const time = formatTime(order.startDate);

  return (
    <div className="relative w-full ">
      {/* Avatar sobrepuesto al top */}
      <div className="absolute left-1/2 -translate-x-1/2 -top-[0px] z-10 w-[90px] h-[90px] rounded-full overflow-hidden">
        <img src={avatar} alt="" className="w-full h-full object-cover rounded-full" />
      </div>

      <CardComponent className="overflow-hidden rounded-[24px] mt-[60px]">
        {/* Contenido */}
        <div className="px-[34px] pt-[60px] ">
          <p className="text-center text-[19.9px] font-[800] text-white">{time}</p>

          <TimelineComponent steps={steps} />
        </div>

        {/* Botón inferior full-bleed */}
        <button
          type="button"
          onClick={handleTrack}
          disabled={!canTrack}
          className={`mt-auto w-full h-[68px] text-[20px] font-[800] shadow-[inset_0_-5px_6px_-2px_#C2B500] ${
            canTrack
              ? "bg-brand text-black cursor-pointer"
              : "bg-[#2A2D30] text-[#5C5E60] cursor-not-allowed shadow-none"
          }`}
        >
          Track Order
        </button>
      </CardComponent>
    </div>
  );
};

export default TrackCardComponent;

// --- HELPERS ---

function formatTime(ms: number): string {
  return new Date(ms).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
    hour12: true,
  });
}

const TimelineComponent: FC<{ steps: Step[] }> = ({ steps }) => {
  return (
    <div className="flex flex-col mt-[36px] mb-[40px]">
      {steps.map((step, i) => {
        const isLast = i === steps.length - 1;
        const nextDone = !isLast && steps[i + 1].state === "done";

        return (
          <div key={`${step.label}-${i}`} className="flex items-center gap-[18px] h-[52px]">
            {/* Columna del círculo + conector */}
            <div className="relative flex justify-center w-[34px] shrink-0">
              {!isLast && (
                <span
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 w-[3px] h-[52px] ${
                    nextDone ? "bg-brand" : "bg-[#3F4244]"
                  }`}
                />
              )}
              <StepCircle state={step.state} />
            </div>

            {/* Etiqueta */}
            <span
              className={`text-[15.4px] font-[800] leading-none ${
                step.state === "done" ? "text-white" : "text-[#5C5E60]"
              }`}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
};

const StepCircle: FC<{ state: StepState }> = ({ state }) => {
  if (state === "pending") {
    return (
      <div className="relative z-10 flex items-center justify-center w-[28.3px] h-[28.3px] rounded-full  bg-[#D9D9D933]">
        <div className="w-[12px] h-[12px] rounded-full bg-[#6E7072]" />
      </div>
    );
  }

  return (
    <div className="relative z-10 flex items-center justify-center w-[28.3px] h-[28.3px] rounded-full bg-brand">
      <img src={checkmarkIcon} alt="" className="w-[13px] h-[10px]" />
    </div>
  );
};
