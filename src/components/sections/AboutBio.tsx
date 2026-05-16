import { motion } from 'framer-motion';
import { SpotlightCard } from '../ui/SpotlightCard';

const features = [
  {
    id: "f1",
    title: "Planejamento Cirúrgico",
    body: "Mais do que uma planilha. Cada sessão é mapeada para garantir progressão de cargas semanais sem furos e sem quebrar seu corpo."
  },
  {
    id: "f2",
    title: "Biomecânica de Resultados",
    body: "Avaliação crítica de movimentos. Aqui não existe 'treino fofo', existe execução impecável que recruta cada fibra necessária."
  },
  {
    id: "f3",
    title: "Recuperação e Mindset",
    body: "A consistência forjada no ferro. Sono, hidratação e constância mental trabalhados para te transformar em uma máquina que não falha."
  },
  {
    id: "f4",
    title: "Suporte Elite Direto",
    body: "Acesso total a mim. Feedback de vídeos de execução e ajustes semanais via WhatsApp porque resultado não aceita dúvidas."
  }
];

export function AboutBio() {
  return (
    <div className="grid grid-cols-1 gap-4 lg:col-span-12 w-full">
      {/* Bento Grid Features */}
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true }}
        variants={{
          visible: { transition: { staggerChildren: 0.1 } },
          hidden: {}
        }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full"
      >
          {features.map((feature, idx) => (
            <motion.div key={feature.id} variants={{
                hidden: { opacity: 0, scale: 0.95 },
                visible: { opacity: 1, scale: 1, transition: { duration: 0.6, ease: "easeOut" } }
              }}>
              <SpotlightCard className="p-8 h-full flex flex-col justify-between group">
                <div className="w-12 h-12 rounded-[2px] bg-brand-border flex items-center justify-center text-brand-primary font-heading text-2xl mb-6 group-hover:bg-brand-accent group-hover:text-black transition-colors">
                  {idx + 1}
                </div>
                <div>
                  <h3 className="text-xl font-bold font-heading tracking-tight text-brand-primary mb-2 uppercase">
                    {feature.title}
                  </h3>
                  <p className="text-brand-secondary leading-[20px] text-[14px] font-medium font-sans">
                    {feature.body}
                  </p>
                </div>
              </SpotlightCard>
            </motion.div>
          ))}
      </motion.div>
    </div>
  );
}
