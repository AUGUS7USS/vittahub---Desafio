"use client";


export default function Banner() {
    return(

       <div className="bg-[#39ff88] rounded-[60px] p-12 md:p-20 flex flex-col lg:flex-row items-center justify-between gap-12 overflow-hidden mt-24">
           <div className="flex flex-col text-left max-w-[550px]">
               <h1 className="text-vital-dark-green text-5xl md:text-[64px] font-bold font-plus-jakarta leading-[1.1] tracking-tighter mb-6">
                    Sua saúde, <br />
                    nosso diretório
               </h1>
               <p className="text-vital-dark-green/80 text-lg mb-10 leading-relaxed font-manrope">
                    Junte-se a milhares de pessoas que encontram as melhores clínicas
                    especializadas e profissionais de saúde em seu bairro.
               </p>
               <button className="bg-vital-dark-green text-white w-fit px-10 py-5 rounded-full font-bold text-lg hover:brightness-110 transition-all cursor-pointer font-manrope">
                    Cadastrar minha clinica
               </button>
           </div>

           <div className="flex flex-col sm:flex-row gap-6">
               <div className="bg-white/20 backdrop-blur-md border border-white/30 p-8 rounded-[40px] flex flex-col items-center min-w-[200px] sm:mt-12">
                    <span className="text-vital-dark-green text-4xl font-bold">500+</span>
                    <span className="text-vital-dark-green/70 text-sm text-center">Clínicas certificadas</span>
                </div>
                <div className="bg-white/20 backdrop-blur-md border border-white/30 p-8 rounded-[40px] flex flex-col items-center min-w-[200px] sm:mt-12">
                    <span className="text-vital-dark-green text-4xl font-bold">15k+</span>
                    <span className="text-vital-dark-green/70 text-sm text-center">Usuários Mensais</span>
                </div>
           </div>
       </div>
  );    
}