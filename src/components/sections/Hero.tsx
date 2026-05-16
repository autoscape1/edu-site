import { motion } from 'framer-motion';
import { IslandButton } from '../ui/Button';

export function Hero() {
  return (
    <section id="inicio" className="relative w-full pt-24 sm:pt-32 bg-brand-bg flex flex-col items-center overflow-hidden">
      <div className="max-w-[1400px] mx-auto w-full relative z-10 flex flex-col">
        
        {/* Text Content */}
        <div className="flex flex-col items-center text-center px-4 sm:px-8 lg:px-12 z-20">
            <span className="text-brand-secondary font-sans font-bold text-[13px] sm:text-[14px] tracking-[0.1em] uppercase mb-3 md:mb-6">
              Eduardo Toneto
            </span>

            <h1 className="text-[12vw] sm:text-7xl lg:text-[100px] leading-[0.9] tracking-tight font-heading text-brand-primary mb-5 sm:mb-6 max-w-5xl">
              TREINOS PARA O SEU <span className="text-brand-accent">CORPO</span>,<br className="hidden sm:block" /> ROTINA E OBJETIVOS.
            </h1>

            <p className="text-[15px] sm:text-[16px] text-brand-secondary leading-[1.5] font-medium font-sans max-w-2xl mb-8 sm:mb-10 lg:my-8 px-4">
              Acompanhamento online com protocolos pensados para a sua performance e constância em múltiplas disciplinas.
            </p>

            <div className="flex items-stretch gap-1 w-full sm:w-auto">
              <IslandButton href="#precos" className="flex-1 sm:flex-none px-8 py-4 text-base sm:text-lg rounded-[1px]">
                 Escolha o seu plano!
              </IslandButton>
              <a href="#precos" className="flex items-center justify-center bg-[#27272a] text-white px-5 rounded-[1px] hover:bg-brand-primary transition-colors">
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M7 17L17 7M17 7H7M17 7V17" /></svg>
              </a>
            </div>
        </div>

        {/* Image Content */}
        <div className="mt-10 sm:mt-16 w-full relative flex justify-center items-end px-4 h-[400px] sm:h-[600px] lg:h-[700px] shrink-0">
           {/* Geometric SVG background element - subtly back */}
           <div className="absolute inset-0 z-0 flex items-center justify-between opacity-[0.06] pointer-events-none overflow-hidden">
              <svg className="w-[150px] sm:w-[350px] lg:w-[450px] h-auto text-brand-primary -ml-4 sm:-ml-10 lg:-ml-20 mt-10 sm:mt-32" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter">
                 <path d="M10 50 L50 20 L90 50" />
                 <path d="M10 80 L50 50 L90 80" />
              </svg>
              <svg className="w-[250px] sm:w-[450px] lg:w-[600px] h-auto text-brand-primary -mr-12 sm:-mr-20 lg:-mr-32 -mt-10 sm:-mt-32" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="square" strokeLinejoin="miter">
                 <path d="M10 50 L50 20 L90 50" />
                 <path d="M10 80 L50 50 L90 80" />
              </svg>
           </div>
           
           <motion.img 
               initial={{ opacity: 0, y: 50 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ duration: 0.8, ease: "easeOut" }}
               src="/images/atleta.png"
               alt="Eduardo Toneto" 
               className="h-full w-auto object-cover object-top relative z-10 rounded-t-[4px] sm:rounded-none"
            />
        </div>
        
      </div>
      
      {/* Solid Bottom Banner */}
      <div className="w-full bg-brand-primary py-10 px-4 flex justify-center items-center z-20">
         <h2 className="text-brand-accent font-heading text-3xl sm:text-4xl lg:text-5xl text-center font-normal tracking-tight uppercase max-w-4xl">
            Treinar com orientação muda tudo.
         </h2>
      </div>
    </section>
  );
}
