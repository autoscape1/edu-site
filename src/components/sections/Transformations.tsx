import { motion } from 'framer-motion';
import { SpotlightCard } from '../ui/SpotlightCard';

const cases = [
  {
    id: 1,
    name: 'Guilherme Silva',
    result: '-12kg / + Músculo',
    duration: '16 Semanas',
    beforeImg: '/images/skinnydude.jpg',
    afterImg: 'https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?auto=format&fit=crop&q=80&w=800',
  },
  {
    id: 2,
    name: 'Thiago Mendes',
    result: 'Definição Extrema',
    duration: '12 Semanas',
    beforeImg: '/images/transform_thiago_before.png',
    afterImg: 'https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&q=80&w=800',
  }
];

export function Transformations() {
  return (
    <SpotlightCard className="w-full lg:col-span-12 p-8 lg:p-12" id="evolucao">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-brand-bg text-brand-secondary mb-6 border border-brand-border">
            <span className="w-2 h-2 rounded-full bg-brand-accent animate-pulse" />
            <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-brand-primary">
              Resultados Reais
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-7xl font-heading font-normal tracking-tight text-brand-primary uppercase">
            A Evolução do <br /> <span className="text-brand-accent">Seu Físico</span>
          </h2>
          <p className="mt-6 text-brand-secondary max-w-2xl mx-auto font-sans text-[16px] leading-[24px]">
            Imagens que provam que a metodologia funciona. Não é genética, é rotina, ajuste de carga e compromisso.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="bg-brand-bg border border-brand-border rounded-[4px] p-6 lg:p-8 flex flex-col gap-6 group relative overflow-hidden"
            >
              {/* Header Info */}
              <div className="flex justify-between items-start relative z-10">
                <div>
                  <h3 className="text-2xl font-heading font-bold text-brand-primary uppercase">{item.name}</h3>
                  <p className="text-brand-accent font-sans font-bold text-[14px]">{item.result}</p>
                </div>
                <div className="bg-brand-surface px-3 py-1 rounded-[2px] border border-brand-border">
                  <span className="text-[11px] font-bold uppercase text-brand-secondary tracking-wider">{item.duration}</span>
                </div>
              </div>

              {/* Images */}
              <div className="grid grid-cols-2 gap-4 relative z-10">
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-secondary">Antes</span>
                  <div className="aspect-[3/4] w-full rounded-[2px] overflow-hidden grayscale opacity-70 group-hover:grayscale-0 transition-all duration-500">
                    <img src={item.beforeImg} alt="Antes" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="flex flex-col gap-2">
                  <span className="text-[10px] font-bold uppercase tracking-widest text-brand-accent">Depois</span>
                  <div className="aspect-[3/4] w-full rounded-[2px] overflow-hidden">
                    <img src={item.afterImg} alt="Depois" className="w-full h-full object-cover" />
                  </div>
                </div>

                {/* Arrow Icon center */}
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-brand-bg border border-brand-border rounded-full flex items-center justify-center z-10 shadow-xl mt-3 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-5 h-5 text-brand-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
    </SpotlightCard>
  );
}
