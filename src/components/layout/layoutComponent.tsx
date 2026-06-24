import { useState } from 'react';
import type { ReactNode } from 'react';

interface LayoutComponentProps{
    children?: ReactNode;
}

function LayoutComponent({children}: LayoutComponentProps){
    const [responsive, setResponsive] = useState(false);

    return(
        <div className="flex flex-col items-center gap-4 w-full mt-2">
            {/* Toggle Pixel Perfect / Responsive */}
            <div className="inline-flex items-center rounded-full bg-gray-900 p-1 text-sm">
                <button
                    type="button"
                    onClick={() => setResponsive(false)}
                    className={`px-4 py-1.5 rounded-full cursor-pointer transition-colors ${
                        !responsive ? "bg-brand text-black" : "text-white"
                    }`}
                >
                    Pixel Perfect
                </button>
                <button
                    type="button"
                    onClick={() => setResponsive(true)}
                    className={`px-4 py-1.5 rounded-full cursor-pointer transition-colors ${
                        responsive ? "bg-brand text-black" : "text-white"
                    }`}
                >
                    Responsive
                </button>
            </div>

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









