export type TabOption = "Upcoming" | "Completed" | "Past";

interface TabsComponentProps {
  value: TabOption;
  onChange: (tab: TabOption) => void;
}

function TabsComponent({ value, onChange }: TabsComponentProps) {
  const tabs: TabOption[] = ["Upcoming", "Completed", "Past"];
  const aligns = ["justify-start", "justify-center", "justify-end pr-[12px]"];

  return (
    <div className="grid grid-cols-3 items-center w-full h-[36px] mt-[18px]">
      {tabs.map((tab, index) => {
        const isActive = value === tab;

        return (
          <div key={tab} className={`flex ${aligns[index]}`}>
            <button
              onClick={() => onChange(tab)}
              className={`text-[18px] font-[800] ${
                isActive ? "text-[#FFEA00]" : "text-white hover:opacity-75 cursor-pointer"
              }`}
            >
              <div>
                {tab}
                <div className={`w-[24px] h-[2px] bg-[#FFEA00] mt-[5.12px] rounded-full ${isActive ? "opacity-100" : "opacity-0"}`}>
                </div>
              </div>
            </button>
          </div>
        );
      })}
    </div>
  );
}

export default TabsComponent;
