import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const testimonials = [
  {
    id: "t1",
    text: "Fala Eduardo, fiz o treino de superiores hoje — animal, intensidade lá em cima do jeito que eu queria 👊",
    timestamp: "11:23"
  },
  {
    id: "t2",
    text: "Bom dia Eduardo, curti demais o treino de hoje! A sequência fez total sentido e o pump foi insano 💪",
    timestamp: "13:50"
  },
  {
    id: "t3",
    text: "Passando pra avisar que bati meu PR no terra! O planejamento tá dando muito resultado, valeu irmão!",
    timestamp: "16:55"
  },
  {
    id: "t4",
    text: "Treino ajustado perfeitamente pro meu tempo corrido. Sem enrolação e direto ao ponto. Tamo junto!",
    timestamp: "11:53"
  }
];

export function Testimonials() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const xTransform = useTransform(scrollYProgress, [0, 1], ["0%", "-30%"]);

  return (
    <section className="relative w-full py-24 md:py-32 overflow-hidden bg-brand-bg" ref={containerRef}>
      {/* Background flare */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[80vw] h-[30vw] bg-brand-accent/5 rounded-[100%] blur-[120px] pointer-events-none" />

      <div className="max-w-[1400px] mx-auto px-4 sm:px-8 lg:px-12 mb-16 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.32, 0.72, 0, 1] }}
          className="flex flex-col items-center max-w-2xl mx-auto"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-brand-surface text-brand-secondary mb-6 border border-brand-border">
            <span className="text-[12px] uppercase tracking-[0.1em] font-bold text-brand-secondary">
              Feedback do Time
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-normal text-brand-primary tracking-tight mb-6 uppercase">
            Evolução <span className="text-brand-accent">Diária</span>
          </h2>
          <p className="text-[16px] text-brand-secondary font-sans font-medium">
            Resultados reais de quem aplica a metodologia com constância.
          </p>
        </motion.div>
      </div>

      {/* Horizontal scrolling track tied to scroll */}
      <div className="pl-4 sm:pl-8 lg:pl-12 w-full overflow-hidden">
        <motion.div 
          style={{ x: xTransform }}
          className="flex gap-6 w-[200vw] lg:w-[150vw]"
        >
          {testimonials.concat(testimonials).map((item, idx) => (
            <div key={`${item.id}-${idx}`} className="shrink-0 w-[85vw] sm:w-[400px]">
              <WhatsAppCard text={item.text} timestamp={item.timestamp} />
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}

function WhatsAppCard({ text, timestamp }: { text: string, timestamp: string }) {
  return (
    <div className="p-2 rounded-[6px] bg-brand-surface border border-brand-border w-full shadow-lg hover:border-brand-accent/30 transition-colors">
      <div className="bg-[#128c7e]/15 rounded-[4px] rounded-br-[2px] p-6 relative overflow-hidden border border-[#25d366]/30">
        <p className="text-brand-primary text-[15px] font-sans font-medium leading-[22px] mb-6 whitespace-pre-wrap relative z-10">
          {text}
        </p>
        <div className="flex justify-end items-center gap-1 text-[#25d366] opacity-90 text-[11px] mt-2 font-bold tracking-wider">
          <span>{timestamp}</span>
          <svg viewBox="0 0 16 15" width="16" height="15" className="fill-current text-[#53bdeb] ml-1">
            <path d="M15.01 3.316l-.478-.372a.365.365 0 0 0-.51.063L8.666 9.88a.32.32 0 0 1-.484.032l-.358-.325a.32.32 0 0 0-.484.032l-.378.48a.418.418 0 0 0 .036.542l1.314 1.194a.46.46 0 0 0 .58.036l5.784-7.474a.365.365 0 0 0-.063-.51zM11.584 2.53L8.666 6.34a.32.32 0 0 1-.484.032l-.358-.325a.32.32 0 0 0-.484.032l-.378.48a.418.418 0 0 0 .036.542l1.314 1.194a.46.46 0 0 0 .58.036l4.224-5.464a.365.365 0 0 0-.063-.51l-.478-.372a.365.365 0 0 0-.51.063zM2.83 8.35L1.874 7.494a.46.46 0 0 0-.58-.036L.26 8.31a.418.418 0 0 0-.036.542l1.314 1.194a.46.46 0 0 0 .58.036l2.126-1.638a.365.365 0 0 0 .063-.51l-.478-.372a.365.365 0 0 0-.51-.063z"/>
          </svg>
        </div>
      </div>
    </div>
  );
}
