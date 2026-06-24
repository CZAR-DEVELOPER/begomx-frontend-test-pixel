import { useState } from "react";

// Definimos los literales exactos para evitar errores de tipeo. NUNCA usamos 'any'.
type TabOption = "Upcoming" | "Completed" | "Past";

function TabsComponent() {
  //Manejador de estado
  const [activeTab, setActiveTab] = useState<TabOption>("Upcoming");

  //Listado de Tabs
  const tabs: TabOption[] = ["Upcoming", "Completed", "Past"];
  // Alineación de cada columna: 1ª start, 2ª center, 3ª end
  const aligns = ["justify-start", "justify-center", "justify-end pr-[12px]"];

  return (
    <div className="grid grid-cols-3 items-center w-full h-[36px] mt-[18px]">
      {tabs.map((tab, index) => {
        const isActive = activeTab === tab;

        return (
          <div key={tab} className={`flex ${aligns[index]}`}>
            <button
              onClick={() => setActiveTab(tab)}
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
