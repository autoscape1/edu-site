import { motion } from 'framer-motion';
import { IslandButton } from '../ui/Button';
import { CheckCircle, WhatsappLogo } from '@phosphor-icons/react';

const phoneNumber = "5511943068878";

const plans = [
  {
    id: "start",
    name: "Plano Start",
    tagline: "O ponto de partida",
    price: "R$129",
    cta: "Chamar no WhatsApp",
    message: "Queria começar o plano start",
    features: [
      "1 ciclo de periodização (6 semanas)",
      "Treino adaptado ao seu nível",
      "Planilha direto no app",
      "Sem chamadas quinzenais"
    ],
    is_featured: false
  },
  {
    id: "protocolo",
    name: "Plano Protocolo",
    tagline: "Nosso padrão de alta performance",
    price: "R$224",
    cta: "Chamar no WhatsApp",
    message: "Queria começar o plano protocolo",
    features: [
      "Ciclo de periodização intenso",
      "Ajustes durante o processo",
      "Feedback detalhado por WhatsApp",
      "Suporte para dúvidas 24/7"
    ],
    is_featured: true
  },
  {
    id: "protocolo-mais",
    name: "Plano Protocolo+",
    tagline: "Acompanhamento estendido",
    price: "R$579",
    cta: "Chamar no WhatsApp",
    message: "Queria começar o plano protocolo mais",
    features: [
      "3 ciclos completos (18 semanas)",
      "Análise biomecânica por vídeo",
      "Prioridade máxima no suporte",
      "Acesso VIP a conteúdos extras"
    ],
    is_featured: false
  }
];

export function Pricing() {
  return (
    <section id="precos" className="relative w-full py-24 md:py-32 px-4 sm:px-8 lg:px-12 bg-brand-bg">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center">
        
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-[2px] bg-brand-surface text-brand-secondary mb-6 border border-brand-border">
            <span className="text-[12px] font-bold uppercase tracking-[0.1em] text-brand-secondary">
              Investimento
            </span>
          </div>
          <h2 className="text-4xl md:text-5xl lg:text-6xl font-heading font-normal tracking-tight text-brand-primary uppercase">
            Sua Nova <span className="text-brand-accent">Fase</span>
          </h2>
          <p className="mt-6 text-[16px] text-brand-secondary font-sans font-medium max-w-xl mx-auto">
            Escolha o nível de intensidade que vai elevar o seu patamar atual.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-5xl">
          {plans.map((plan, idx) => (
            <motion.div
              key={plan.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="flex h-full"
            >
              <div 
                className={`w-full flex-1 rounded-[4px] border p-8 sm:p-10 flex flex-col ${
                  plan.is_featured 
                    ? 'bg-brand-surface border-brand-accent shadow-[0_15px_35px_-5px_rgba(204,255,0,0.1)] relative overflow-hidden' 
                    : 'bg-brand-surface border-brand-border hover:border-brand-secondary transition-colors'
                }`}
              >
                {plan.is_featured && (
                  <div className="absolute top-0 right-0 p-6 pointer-events-none">
                     <span className="bg-brand-accent text-black font-bold uppercase tracking-wider text-[10px] px-3 py-1 rounded-[2px]">Mais Escolhido</span>
                  </div>
                )}
                
                <h3 className="text-3xl font-heading font-bold uppercase tracking-tight text-brand-primary mb-2">
                  {plan.name}
                </h3>
                <p className="text-brand-secondary font-sans text-[14px] font-medium h-10">
                  {plan.tagline}
                </p>
                
                <div className="my-8">
                  <span className="text-5xl lg:text-6xl font-heading font-normal tracking-tight text-brand-primary">
                    {plan.price}
                  </span>
                </div>

                <div className="flex-1 text-left">
                  <ul className="space-y-4 mb-10">
                    {plan.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex gap-3 items-start">
                        <CheckCircle weight="fill" className={`shrink-0 mt-0.5 w-5 h-5 ${plan.is_featured ? 'text-brand-accent' : 'text-brand-secondary'}`} />
                        <span className="text-brand-primary font-sans text-[14px] font-medium leading-[20px]">
                          {feature}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <IslandButton
                  variant={plan.is_featured ? 'primary' : 'outline'}
                  icon={<WhatsappLogo weight="fill" className="w-5 h-5" />}
                  className="w-full justify-center mt-auto"
                  href={`https://wa.me/${phoneNumber}?text=${encodeURIComponent(plan.message)}`}
                  target="_blank"
                >
                  <span className="whitespace-normal text-center font-bold tracking-wide text-[14px]">{plan.cta}</span>
                </IslandButton>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
