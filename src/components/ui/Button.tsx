import React from 'react';
import { cn } from '@/src/lib/utils';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'ghost' | 'danger' | 'success'; 
}

export const Button: React.FC<ButtonProps> = ({ variant = 'primary', className, children, ...props }) => {
  const variants = {
    primary: 'bg-brand text-black hover:bg-brand-hover tracking-wide',
    ghost: 'bg-transparent text-text-secondary border border-surface-muted hover:bg-white/5 hover:text-white',
    danger: 'bg-rose-600 text-white hover:bg-rose-500',
    success: 'bg-emerald-600 text-white hover:bg-emerald-500',
  };

  return (
    <button
      className={cn(
        'px-6 py-2.5 rounded-lg font-sans font-medium text-sm transition-all duration-200 disabled:opacity-30 disabled:cursor-not-allowed disabled:transform-none select-none active:scale-[0.98]',
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};
