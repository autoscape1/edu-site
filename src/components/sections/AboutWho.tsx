import { motion } from 'framer-motion';
import { SpotlightCard } from '../ui/SpotlightCard';

export function AboutWho() {
  return (
    <SpotlightCard className="p-8 lg:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-16 w-full lg:col-span-12">
      <div className="flex-1">
         <h2 className="text-4xl md:text-5xl font-heading text-brand-primary tracking-tight leading-tight uppercase relative z-10">
           QUEM É <br/><span className="text-brand-accent">EDUARDO TONETO?</span>
         </h2>
      </div>
      <div className="text-[15px] text-brand-secondary leading-[22px] font-sans font-medium space-y-6 flex-1 relative z-10">
         <p>
           Treinador focado em resultados de alta performance e hipertrofia. Trabalho com quem quer mudar de vez o padrão de vida e parar de patinar nos resultados.
         </p>
         <p>
           A metodologia que eu uso é baseada em ciência e muita prática. O objetivo é ajustar cada variável — do pico de contração até a pausa exata — para que você consiga extrair o <strong className="text-brand-primary font-bold">100% da sua capacidade.</strong>
         </p>
      </div>
    </SpotlightCard>
  );
}
