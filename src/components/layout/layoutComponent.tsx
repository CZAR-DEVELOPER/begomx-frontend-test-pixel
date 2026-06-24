import { useState } from 'react';
import type { ReactNode } from 'react';

interface LayoutComponentProps{
    children?: ReactNode;
}

function LayoutComponent({children}: LayoutComponentProps){
    const [responsive, setResponsive] = useState(false);

    return(
        <div className="flex flex-col items-center gap-4 w-full">
            {/* Toggle Pixel Perfect / Responsive */}
            <button
                type="button"
                onClick={() => setResponsive((r) => !r)}
                className="px-4 py-2 rounded-full bg-black text-[#FFEE00] text-md cursor-pointer"
            >
                {responsive ? "Responsive" : "Pixel Perfect"}
            </button>

            <div
                className={`border-16 border-gray-900 rounded-4xl bg-black text-white flex flex-col overflow-hidden h-[782px] ${
                    responsive ? "w-full max-w-[1500px] h-[600px]" : "w-[440px]"
                }`}
            >
                {/* Barra superior negra fija (notch) */}
                <div className="h-[65px] shrink-0 bg-black"></div>

                {/* Área de scroll */}
                <div className="flex-1 overflow-scroll px-[35px]">
                    {children}
                </div>
            </div>
        </div>
    )
}

export default LayoutComponent;









