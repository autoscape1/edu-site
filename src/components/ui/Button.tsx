import { motion } from 'framer-motion';
import { cn } from '../../lib/utils';
import { ArrowUpRight } from '@phosphor-icons/react';
import { ComponentPropsWithoutRef, ReactNode } from 'react';

interface ButtonProps {
  children?: ReactNode;
  className?: string;
  variant?: 'primary' | 'whatsapp' | 'outline';
  icon?: ReactNode;
  href?: string;
  onClick?: (e: any) => void;
  target?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
}

export function IslandButton({
  children,
  className,
  variant = 'primary',
  icon = <ArrowUpRight weight="bold" className="w-5 h-5" />,
  href,
  onClick,
  target,
  ...props
}: ButtonProps) {
  const baseClasses =
    'group relative inline-flex items-center justify-between gap-3 rounded-[4px] px-6 py-3.5 text-[15px] font-bold font-sans uppercase tracking-[0.05em] transition-all duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98] outline-none';

  const variants = {
    primary: 'bg-brand-accent text-black hover:bg-brand-accent-light',
    whatsapp: 'bg-brand-accent text-black hover:bg-brand-accent-light', // Or separate styling
    outline: 'bg-transparent text-brand-primary border border-brand-border hover:border-brand-accent hover:text-brand-accent',
  };

  const Component = href ? motion.a : motion.button;

  return (
    <Component
      href={href}
      target={target}
      onClick={onClick as any}
      className={cn(baseClasses, variants[variant], className)}
      whileHover={{ y: -4, scale: 1.02 }}
      whileTap={{ 
        scale: 0.96,
        rotate: variant === 'whatsapp' ? [-1, 1, 0] : 0, 
        transition: { type: 'spring', stiffness: 400, damping: 10 }
      }}
      transition={{ 
        type: 'spring', 
        stiffness: 300, 
        damping: 20,
        layout: { duration: 0.2 }
      }}
      {...props as any}
    >
      <span className="relative z-10">{children}</span>
      <div
        className={cn(
          'flex items-center justify-center rounded-full transition-all duration-300 ease-out',
          'group-hover:translate-x-1 group-hover:-translate-y-[1px]'
        )}
      >
        {icon}
      </div>
    </Component>
  );
}
