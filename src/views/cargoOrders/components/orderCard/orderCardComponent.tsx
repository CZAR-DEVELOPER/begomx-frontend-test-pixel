import fclIcon from "../../../../assets/icons/fcl_icon.svg";
import ftlIcon from "../../../../assets/icons/ftl_icon.svg";
import pickupIcon from "../../../../assets/icons/pickup_icon.svg";
import dropoffIcon from "../../../../assets/icons/dropoff_icon.svg";
import resumeIcon from "../../../../assets/icons/resume_icon.svg";

import { useNavigate } from "react-router-dom";

import "./orderCardStyle.css";

import CardComponent from "../../../../components/card/cardComponent";

function OrderCardComponent() {
  return (
    <div className="mb-[40px]">
      <p className="font-['Inter'] mb-[20px] ">
        <span className="text-[#969798] text-[17.6px] font-[500]">Order </span>
        <span className="text-[17.3px] font-[600]"> #12345</span>
      </p>

      <CardComponent>
        <div className="flex flex-row items-center justify-between align-start h-[50px] border-b-[0.6px] border-[#606364] w-full">
          <FclIconComponent />
          <OrderStatusComponent />
        </div>

        <div className="w-full">
          <OrderDetailsComponent />
        </div>

        <div className="w-full">
          <OrderActionButtons>

          </OrderActionButtons>
        </div>
      </CardComponent>
    </div>
  );
}

export default OrderCardComponent;

//HELPERS

function FclIconComponent() {
  return (
    <>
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
    </>
  );
}

function FtlIconComponent() {
  return (
    <>
      <div className="flex flex-row">
        <div className="w-[55px] flex justify-end self-start">
          <img
            src={ftlIcon}
            alt="FTL Icon"
            className="w-[39.36px] h-[11.83px] mr-[9px]! mt-[17px]!"
          />
        </div>

        <span className="mt-[17px] self-start text-[15.5px] font-[800] leading-none">
          FTL
        </span>
      </div>
    </>
  );
}

function OrderStatusComponent() {
  return (
    <div className="flex flex-row mr-[20px] self-start mt-[15px] ">
      <div className="blue-dot-bg"></div>

      <span className="text-[10px] leading-none ml-[7px]">In Progress</span>
    </div>
  );
}

function OrderDetailsComponent() {
  return (
    <div className="flex justify-between">

      {/*Pickup and dropoff detals*/}
      <div className="my-[30px]">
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

          <div className="flex flex-col w-full leading-none">
            {/* Pickup Details */}
            <small className="text-[7.9px] font-[800] text-[#535455]">
              Pickup
            </small>
            <p className="text-[15.5px] font-[800] mt-[8px]">New York</p>
            <p className="text-[12.6px] font-[500] text-[#909192] mt-[4px]">
              {" "}
              25 moratda street
            </p>

            {/* Dropoff Details */}
            <small className="text-[7.9px] font-[800] text-[#535455] mt-[20px]">
              Dropoff
            </small>
            <p className="text-[15.5px] font-[800] mt-[8px]">Los Angeles</p>
            <p className="text-[12.6px] font-[500] text-[#909192] mt-[4px]">
              {" "}
              123 main street
            </p>
          </div>
        </div>
      </div>

      {/* Date and status */}
      <div className="mt-[30px] mr-[18px] text-right">
        {/*Pickup date*/}
        <small className="block font-[800] text-[10.6px] text-[#696A6B] mt-[18px] leading-none">1/04/23</small>
        <p className="mt-[0px] text-[12.2px] font-[500] leading-none">10:45</p>

        {/*Dropoff date*/}
        <small className="block font-[800] text-[10.6px] text-[#696A6B] mt-[40px] leading-none">1/04/23</small>
        <p className="mt-[0px] text-[12.2px] font-[500] leading-none">10:45</p>

      
      </div>
    </div>
  );
}


function OrderActionButtons() {
  const navigate = useNavigate();

  return (
    <div className="font-['Inter'] flex justify-between items-center">

      {/* Pickup*/}

  <button
      className={`flex items-center justify-center gap-2 w-[189px] h-[45px] bg-[#FFEE00] rounded-tl-none rounded-tr-[30px] rounded-br-[30px] rounded-bl-[19px] shadow-[inset_-4px_-4px_4px_0px_#C2B500] backdrop-blur-[70px] text-black cursor-pointer transition-transform duration-200 active:scale-[0.96]`}
    >
      <span className="text-[12.3px] font-[500]">Its time for pickup</span>
    </button>
   

    {/* Resume button */}
      <button
      onClick={() => navigate("/orders/7804GNZ")}
      className={`align-self-end flex items-center justify-center gap-2 w-[130px] h-[45px] bg-[#FFEE00] rounded-tl-[30px] rounded-tr-none rounded-br-[16px] rounded-bl-[30px] shadow-[inset_-4px_-4px_4px_0px_#C2B500] backdrop-blur-[70px] text-black cursor-pointer transition-transform duration-200 active:scale-[0.96] `}
    >
      <span className="text-[12.3px] font-[500]">Resume</span>
      <img src={resumeIcon} className="w-[21px] h-[16px]" />
    </button>

    </div>
    
  );
}