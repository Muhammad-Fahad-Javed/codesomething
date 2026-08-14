// src/components/ui/Breadcrumb.tsx
import Link from 'next/link';
import { ChevronRight, Home } from 'lucide-react';
import { cn } from '@/lib/utils';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  showHome?: boolean;
}

export function Breadcrumb({ items, className = '', showHome = true }: BreadcrumbProps) {
  const allItems = showHome ? [{ label: 'Home', href: '/' }, ...items] : items;

  return (
    <nav className={cn('flex items-center space-x-2 text-sm text-secondary', className)} aria-label="Breadcrumb">
      {allItems.map((item, index) => {
        const isLast = index === allItems.length - 1;

        return (
          <div key={index} className="flex items-center space-x-2">
            {index > 0 && <ChevronRight className="w-4 h-4 text-secondary/50 flex-shrink-0" />}
            {index === 0 && showHome && <Home className="w-4 h-4 flex-shrink-0" />}
            {item.href && !isLast ? (
              <Link
                href={item.href}
                className="hover:text-accent transition-colors hover:underline"
              >
                {item.label}
              </Link>
            ) : (
              <span className={cn(isLast ? 'text-primary font-medium' : 'text-secondary')}>
                {item.label}
              </span>
            )}
          </div>
        );
      })}
    </nav>
  );
}
