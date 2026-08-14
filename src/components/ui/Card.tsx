// src/components/ui/Card.tsx
import { ReactNode } from 'react';
import { cn } from '@/lib/utils';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
}

export function Card({ children, className = '', hover = false, padding = 'md' }: CardProps) {
  const baseStyles = 'bg-card rounded-xl border border-border';

  const hoverStyles = hover ? 'transition-all duration-200 hover:shadow-md hover:-translate-y-0.5' : '';

  const paddingStyles = {
    none: 'p-0',
    sm: 'p-3',
    md: 'p-4 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  return (
    <div className={cn(baseStyles, hoverStyles, paddingStyles[padding], className)}>{children}</div>
  );
}
