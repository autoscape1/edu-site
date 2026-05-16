import { motion } from 'framer-motion';
import { SpotlightCard } from '../ui/SpotlightCard';

export function AboutQuote() {
  return (
    <SpotlightCard className="lg:col-span-12 p-8 md:p-16 text-center">
      <p className="font-heading text-4xl md:text-6xl lg:text-[72px] tracking-tight leading-[1] text-brand-primary max-w-5xl mx-auto uppercase">
        "NÃO EXISTE ATALHO.<br className="hidden md:block"/> EXISTE TRABALHO, ESTRATÉGIA E <span className="text-brand-accent">EXECUÇÃO</span>."
      </p>
    </SpotlightCard>
  );
}
