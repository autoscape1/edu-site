import { motion } from 'framer-motion';
import { IslandButton } from '../ui/Button';
import { WhatsappLogo } from '@phosphor-icons/react';

export function CTABanner() {
  return (
    <section id="contato" className="relative w-full py-32 md:py-48 px-4 overflow-hidden bg-brand-surface text-center flex flex-col items-center border-t border-brand-border border-b">
      {/* Background glow for contrast */}
      <div className="absolute top-[30%] left-1/2 -translate-x-1/2 w-[80vw] h-[80vw] max-w-[600px] max-h-[600px] bg-brand-accent/5 rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-4xl mx-auto relative z-10">
        <motion.h2 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="text-5xl md:text-6xl lg:text-[80px] font-heading font-normal uppercase text-brand-primary tracking-tight leading-[0.95]"
        >
          O SEU MELHOR SHAPE <br/>
          <span className="text-brand-accent">COMEÇA AQUI</span>
        </motion.h2>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1, ease: [0.32, 0.72, 0, 1] }}
          className="text-[16px] text-brand-secondary font-sans mt-8 mb-12 font-medium max-w-2xl mx-auto"
        >
          Pare de perder tempo. Garanta sua vaga na consultoria e mude a forma como você treina.
        </motion.p>

        <motion.div
           initial={{ opacity: 0, y: 20 }}
           whileInView={{ opacity: 1, y: 0 }}
           viewport={{ once: true }}
           transition={{ duration: 0.8, delay: 0.2, ease: [0.32, 0.72, 0, 1] }}
        >
          <IslandButton 
            href="https://wa.me/55199999999?text=Queria%20saber%20mais%20sobre%20a%20consultoria" 
            variant="whatsapp"
            icon={<WhatsappLogo weight="fill" className="w-6 h-6" />}
            className="md:scale-110 shadow-2xl shadow-brand-accent/10"
          >
            Falar pelo WhatsApp
          </IslandButton>
        </motion.div>
      </div>
    </section>
  );
}
