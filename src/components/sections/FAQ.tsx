import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { CaretDown } from '@phosphor-icons/react';

const faqs = [
  {
    q: "Quanto tempo dura cada protocolo?",
    a: "Em média 6 semanas. É o tempo ideal pra você extrair o máximo de força e carga de uma série de estímulos antes do ajuste."
  },
  {
    q: "A troca de treino acontece automaticamente?",
    a: "Depende do seu plano. Nos planos Protocolo e Protocolo+, você vai enviar um feedback com suas métricas e faremos os ajustes para a próxima fase."
  },
  {
    q: "Sou iniciante, posso fazer a consultoria?",
    a: "Com certeza. A técnica vem antes da carga. O planejamento é individual, então se o foco for construir as bases do movimento, é isso que faremos."
  },
  {
    q: "E se eu tiver dúvidas durante a execução de um exercício?",
    a: "O aplicativo que usamos possui demonstrativos em vídeo. E se a dúvida persistir, você tem o suporte pelo WhatsApp onde analisaremos o seu vídeo de execução para corrigir a biomecânica."
  }
];

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const toggleAccordion = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative w-full py-24 md:py-32 px-4 sm:px-8 lg:px-12 bg-brand-bg">
      <div className="max-w-3xl mx-auto flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="text-4xl md:text-5xl lg:text-7xl font-heading font-normal uppercase text-brand-primary tracking-tight mb-16 text-center"
        >
          Dúvidas? <br className="md:hidden"/> TÁ NA MÃO
        </motion.h2>

        <div className="w-full flex flex-col gap-4">
          {faqs.map((faq, idx) => {
            const isOpen = openIndex === idx;
            return (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: idx * 0.1, ease: [0.32, 0.72, 0, 1] }}
                key={idx} 
                className={`bg-brand-surface rounded-[4px] border transition-colors ${isOpen ? 'border-brand-accent' : 'border-brand-border'} overflow-hidden`}
              >
                <motion.button
                  onClick={() => toggleAccordion(idx)}
                  className="flex items-center justify-between w-full p-6 sm:p-8 text-left focus:outline-none group"
                  whileTap={{ scale: 0.98 }}
                >
                  <span className="text-[16px] sm:text-[18px] font-bold font-sans text-brand-primary pr-8 transition-colors group-hover:text-brand-accent">
                    {faq.q}
                  </span>
                  <div className={`flex-shrink-0 relative w-8 h-8 rounded-[2px] flex items-center justify-center transition-colors ${isOpen ? 'bg-brand-accent text-black' : 'bg-brand-border text-brand-primary group-hover:bg-brand-border/80'}`}>
                    <motion.div
                      initial={false}
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                    >
                      <CaretDown size={20} weight="bold" />
                    </motion.div>
                  </div>
                </motion.button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.4, ease: [0.32, 0.72, 0, 1] }}
                    >
                      <div className="px-6 sm:px-8 pb-8 text-brand-secondary font-sans font-medium leading-[24px]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
