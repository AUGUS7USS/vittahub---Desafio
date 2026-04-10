"use client";

import { usePathname } from 'next/navigation';
import Link from 'next/link';


export default function Header() {
    const pathname = usePathname();

    const linkStyle = (path: string) => 
        pathname === path 
            ? "text-vital-dark-green border-b-2 border-vital-green pb-1 font-bold" 
            : "text-zinc-500 hover:text-vital-dark-green transition-colors font-medium";

  return (
    <header className="w-full bg-white border-b border-zinc-100 flex justify-center">
        <div className="max-w-[1280px] w-full px-8 py-4 flex items-center justify-between">
            <Link href="/" className="text-2xl font-bold text-vital-dark-green font-plus-jakarta">
                VitalPulse
            </Link>

            <div className="flex items-center gap-10 font-plus-jakarta text-sm">
                <Link href="/" className={linkStyle('/')}>
                     Diretório
                </Link>

                <Link href="/temas" className={linkStyle('/temas')}>
                    Temas de Saúde
                </Link>

                <Link href="/consultores" className={linkStyle('/consultores')}>
                    Consultores
                </Link>
            </div>
            
            <div className="flex items-center gap-6 font-manrope">
                <a href="/login" className="text-sm font-medium text-zinc-500 hover:text-vital-dark-green transition-colors">
                    Entrar
                </a>
                <button className="bg-vital-dark-green text-white px-6 py-2.5 rounded-full text-sm font-normal hover:brightness-110 transition-all active:scale-95 shadow-sm cursor-pointer">
                    Criar Conta
                </button>
            </div>
        </div>
    </header>
  );
}