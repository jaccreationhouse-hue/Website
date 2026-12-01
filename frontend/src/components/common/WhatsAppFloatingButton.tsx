import React, { useState } from "react";
import { MessageCircle } from "lucide-react";
import { COMPANY_INFO } from "@/data/company.data";

export function WhatsAppFloatingButton() {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <aside
      aria-label="Direct WhatsApp Contact"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-3 select-none"
    >
      {/* Tooltip Label on Hover */}
      <div
        className={`hidden sm:flex items-center px-3 py-1.5 rounded-full bg-black border border-zinc-700 text-xs font-sans font-medium uppercase tracking-wider text-zinc-300 shadow-[0_4px_20px_rgba(0,0,0,0.8)] transition-all duration-300 pointer-events-none ${
          isHovered ? "opacity-100 translate-x-0" : "opacity-0 translate-x-2"
        }`}
      >
        <span>Chat on WhatsApp: {COMPANY_INFO.phone}</span>
      </div>

      {/* Floating Action Button */}
      <a
        href={COMPANY_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        aria-label="Chat with JAC MediaLand IT Solutions on WhatsApp"
        className="relative group w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[#25D366] text-white hover:bg-[#20bd5a] border border-emerald-400 flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-[0_8px_30px_rgba(37,211,102,0.4)]"
      >
        {/* Pulsing indicator ring */}
        <span className="absolute inset-0 rounded-full border border-white/20 animate-ping opacity-75 pointer-events-none" />

        <MessageCircle className="w-5 h-5 sm:w-6 sm:h-6 transition-transform duration-200 group-hover:scale-110" />

        {/* Small White Indicator Dot */}
        <span className="absolute top-1 right-1 w-2.5 h-2.5 rounded-full bg-white border-2 border-black" />
      </a>
    </aside>
  );
}

