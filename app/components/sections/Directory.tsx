"use client";

import ClinicCard from "../ui/ClinicCard";
import Banner from "../ui/Banner";
import { useState, useEffect } from "react";
import { getClinicas } from "@/services/api";
import { Clinica } from "@/types/clinica";

const categories = ["Todas as áreas", "Fisioterapia", "Cardiologia"]; 

export default function Directory() {
    const [activeFilter, setActiveFilter] = useState("Todas as áreas");
    const [clinics, setClinics] = useState<Clinica[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
    async function loadData() {
        try {
            const data = await getClinicas();
            setClinics(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false); 
        }
    }
    loadData();
}, []);

    return (
        <section className="w-full bg-[#F8F9FA] py-24 flex justify-center">
            <div className="max-w-[1280px] w-full px-8">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10 mb-16">
                    <div className="flex flex-col">
                        <div className="flex items-center gap-3 mb-6">
                            <div className="w-10 h-[2.5px] bg-vital-green rounded-full" />
                            <span className="text-vital-dark-green text-[11px] font-bold uppercase tracking-[0.2em] font-manrope">
                                {activeFilter}
                            </span>
                        </div>
                        <h2 className="text-[#1a1d1e] text-5xl md:text-[64px] font-bold font-plus-jakarta leading-[1.1] tracking-tighter">
                            Sua saúde, <br />
                            nosso diretório.
                        </h2>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                        {categories.map((category) => (
                            <button
                                key={category}
                                onClick={() => setActiveFilter(category)}
                                className={`px-7 py-3 rounded-full font-bold text-sm transition-all duration-300 cursor-pointer ${
                                    activeFilter === category
                                        ? "bg-vital-green text-vital-dark-green shadow-[0_10px_20px_rgba(34,197,94,0.15)] scale-105" 
                                        : "bg-[#eff1f2] text-zinc-500 hover:bg-[#e2e4e7] opacity-70 hover:opacity-100"
                                }`}
                            >
                                {category}
                            </button>
                        ))}
                    </div>
                </div>

                {loading ? (
                    <div className="flex justify-center py-20">
                        <p className="text-zinc-400 animate-pulse font-bold">Carregando clínicas da API...</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 justify-items-center gap-x-8 gap-y-16">
                        {clinics.map((clinic) => (
                            <ClinicCard 
                                key={clinic.id}
                                image={clinic.imagem ?? "/image.png"} 
                                name={clinic.titulo}
                                location={clinic.local}
                                price={clinic.nivelPreco}
                            />
                        ))}
                    </div>
                )}

                <Banner />
            </div>
        </section>
    );
}