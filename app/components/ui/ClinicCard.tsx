"use client";

import { MapPin, ArrowRight } from "lucide-react";

interface ClinicCardProps {
  image: string;
  name: string;
  location: string;
  price: string;
}

export default function ClinicCard({ image, name, location, price }: ClinicCardProps) {
    return(
        <div className="bg-white rounded-[40px] p-0 shadow-xl shadow-zinc-200/50 border border-zinc-100 overflow-hidden flex flex-col w-full max-w-[350px]">
            <div className="relative w-full h-[240px]">
                <img 
                    src={image} 
                    alt={name} 
                    className="object-cover"
                />
            </div>
            
            <div className="p-8 flex flex-col gap-4">
                <div className="space-y-1">
                    <h1 className="text-zinc-900 font-bold text-xl leading-tight font-plus-jakarta">
                        {name}
                    </h1>
          
                    <div className="flex items-center gap-1 text-zinc-400">
                        <MapPin className="w-3 h-3" />
                        <span className="text-xs font-medium font-manrope">{location}</span>
                    </div>
                </div>

                <div className="w-full h-[1px] bg-zinc-100 my-2" />

                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                        <span className="text-vital-dark-green font-manrope font-bold text-lg">$$ {price}</span>
                    </div>

                    <div className="flex items-center gap-1 text-vital-dark-green font-bold text-sm hover:gap-2 transition-all cursor-pointer font-manrope group/link">
                        Ver Detalhes
                        <ArrowRight className="w-4 h-4 transition-transform group-hover/link:translate-x-1" />
                    </div>
                </div>
            </div>
        </div> 
  );    
}