import { forwardRef } from 'react';
import { cn } from '../../lib/utils';
import { motion, HTMLMotionProps } from 'framer-motion';

interface DoubleBezelCardProps extends HTMLMotionProps<"div"> {
  innerClassName?: string;
  variant?: 'light' | 'dark' | 'transparent';
}

export const DoubleBezelCard = forwardRef<HTMLDivElement, DoubleBezelCardProps>(
  ({ children, className, innerClassName, variant = 'light', ...props }, ref) => {
    
    return (
      <motion.div
        ref={ref}
        className={cn(
          'relative p-[1px] rounded-[32px] overflow-hidden',
          className
        )}
        style={{
          backgroundImage: 'radial-gradient(circle at 1px 1px, rgb(229, 231, 235) 1px, transparent 0px)',
          backgroundSize: '4px 4px'
        }}
        {...props}
      >
        <div
          className={cn(
            'bg-white rounded-[31px] p-6 shadow-[0_15px_35px_-5px_rgba(0,0,0,0.1)] border border-[#F3F4F6] h-full w-full relative',
            innerClassName
          )}
        >
          {children}
        </div>
      </motion.div>
    );
  }
);

DoubleBezelCard.displayName = 'DoubleBezelCard';
