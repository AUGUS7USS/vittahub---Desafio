"use client";
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="w-full bg-[#F8F9FA] py-12 border-t border-zinc-200 flex justify-center">
        <div className="max-w-[1280px] w-full px-8 flex flex-col md:flex-row items-center justify-between">
            
            <Link href="/" className="text-xl font-bold text-vital-dark-green font-plus-jakarta">
                VitalPulse
            </Link>

            <Link href="/politicaPrivacidade" className="text-zinc-400 text-sm font-medium font-manrope hover:text-vital-dark-green transition-colors whitespace-nowrap">
                Política de Privacidade
            </Link>

            <Link href="/suporte" className="text-zinc-400 text-sm font-medium font-manrope hover:text-vital-dark-green transition-colors">
                Suporte
            </Link>

            <p className="text-zinc-400 text-sm font-manrope whitespace-nowrap">
              © 2024 VitalPulse Health Editorial. Todos os direitos reservados.
            </p>

        </div>
    </footer>
  );
}