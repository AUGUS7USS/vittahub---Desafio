"use client";

import { Search } from "lucide-react";
import Image from "next/image";

export default function Hero() {
  return (
    <section className="w-full min-h-screen bg-black flex flex-col items-center justify-center text-center px-8 relative overflow-hidden">

      <div className="absolute inset-0 z-0 pointer-events-none">
        <Image
          src="/icons/Container.png" 
          alt="Background"
          fill
          priority
          className="object-cover object-center scale-105 grayscale brightness-90 contrast-110" 
        />
        
        <div className="absolute inset-0 z-10 bg-gradient-radial from-[#333333]/30 via-transparent to-black" />
        <div className="absolute inset-0 z-10 bg-gradient-to-b from-black/60 via-transparent to-black/90" />
      </div>

      <div className="relative z-20 flex flex-col items-center w-full max-w-[1280px] py-20">
        <p className="text-vital-green text-xs font-bold tracking-[0.3em] mb-6 font-manrope opacity-90 drop-shadow-sm">
          REDE DE SAÚDE PREMIUM
        </p>

        <h1 className="text-white text-5xl md:text-[80px] font-bold font-plus-jakarta leading-[1.1] max-w-[1000px] mb-14 tracking-tighter drop-shadow-lg">
          Encontre o cuidado que <br />
          <span className="text-vital-green">pulsa com a vida.</span>
        </h1>

        <div className="w-full max-w-[650px] bg-white rounded-full p-2 flex items-center shadow-[0_20px_50px_rgba(0,0,0,0.5)] border border-white/20 group">
          <div className="flex items-center flex-1 px-5 gap-3">
            <Search className="text-zinc-400 w-[22px] h-[22px] stroke-[2.5px]" />
            <input 
              type="text" 
              placeholder="Buscar por nome da clínica, especialidade ou localização..." 
              className="w-full bg-transparent outline-none text-zinc-800 font-manrope text-sm placeholder:text-zinc-400 py-3"
            />
          </div>
          <button className="bg-[#0a4c28] text-white px-10 py-3.5 rounded-full font-medium text-sm hover:brightness-110 transition-all active:scale-95 shadow-lg shadow-[#0a4c28]/20 cursor-pointer">
            Buscar
          </button>
        </div>
        
      </div>
    </section>
  );
}