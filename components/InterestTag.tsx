'use client';

import { cn } from '@/lib/utils';

interface InterestTagProps {
  label: string;
  variant?: 'selectable' | 'display';
  selected?: boolean;
  onClick?: () => void;
  className?: string;
}

export function InterestTag({ 
  label, 
  variant = 'display', 
  selected = false,
  onClick,
  className 
}: InterestTagProps) {
  const baseClasses = 'px-3 py-1 rounded-full text-sm font-medium transition-colors duration-200';
  
  const variantClasses = {
    selectable: cn(
      'cursor-pointer border',
      selected 
        ? 'bg-coral-500 text-white border-coral-500' 
        : 'bg-transparent text-gray-300 border-gray-600 hover:border-coral-400 hover:text-coral-400'
    ),
    display: 'bg-gray-700 text-gray-300',
  };

  return (
    <button
      onClick={onClick}
      disabled={variant === 'display'}
      className={cn(
        baseClasses,
        variantClasses[variant],
        className
      )}
    >
      {label}
    </button>
  );
}
