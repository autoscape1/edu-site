import { motion } from 'framer-motion';
import { InstagramLogo, WhatsappLogo } from '@phosphor-icons/react';

export function Footer() {
  return (
    <footer className="w-full bg-brand-bg py-16 px-4 border-t border-brand-border text-brand-primary">
      <div className="max-w-[1400px] mx-auto flex flex-col items-center">
        
        <div className="font-heading text-4xl font-bold uppercase tracking-tight mb-8 text-brand-primary">
          Eduardo <span className="text-brand-accent">Toneto</span>
        </div>

        <div className="flex gap-6 mb-12">
          <motion.a 
            href="https://www.instagram.com/duzaodarunning/" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-[2px] bg-brand-surface border border-brand-border flex items-center justify-center text-brand-secondary transition-colors hover:bg-brand-accent hover:border-brand-accent hover:text-black"
            aria-label="Instagram"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <InstagramLogo size={28} weight="duotone" />
          </motion.a>
          <motion.a 
            href="https://wa.me/5511943068878" 
            target="_blank" 
            rel="noopener noreferrer"
            className="w-14 h-14 rounded-[2px] bg-brand-surface border border-brand-border flex items-center justify-center text-brand-secondary transition-colors hover:bg-whatsapp hover:border-whatsapp hover:text-black"
            aria-label="WhatsApp"
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.9 }}
          >
            <WhatsappLogo size={28} weight="duotone" />
          </motion.a>
        </div>

        <div className="flex flex-col md:flex-row items-center gap-4 text-[12px] text-brand-secondary font-sans font-medium tracking-wide uppercase">
          <span>&copy; {new Date().getFullYear()} Eduardo Toneto. Todos os Direitos Reservados.</span>
          <span className="hidden md:inline text-brand-border">&bull;</span>
          <a href="#" className="hover:text-brand-primary transition-colors">Política de Privacidade</a>
        </div>
      </div>
    </footer>
  );
}
