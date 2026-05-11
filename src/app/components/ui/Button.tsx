import React from 'react';
import { cn } from '../../../lib/utils';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'dark' | 'light' | 'rose' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
}

export function Button({ 
  variant = 'dark', 
  size = 'md', 
  className, 
  children,
  ...props 
}: ButtonProps) {
  const baseStyles = 'rounded-full transition-all duration-300 font-medium';
  
  const variants = {
    dark: 'border border-white text-white hover:bg-white hover:text-[#0A0A0A]',
    light: 'border border-[#EDEBE8] text-[#0A0A0A] hover:bg-[#EDEBE8]',
    rose: 'bg-[#D63384] text-white hover:bg-[#9C1F5E]',
    ghost: 'text-white/50 hover:text-white',
  };
  
  const sizes = {
    sm: 'px-4 py-1.5 text-sm',
    md: 'px-6 py-3 text-base',
    lg: 'px-8 py-4 text-lg',
  };
  
  return (
    <button 
      className={cn(baseStyles, variants[variant], sizes[size], className)}
      {...props}
    >
      {children}
    </button>
  );
}
