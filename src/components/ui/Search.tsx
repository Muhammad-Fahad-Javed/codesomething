// src/components/ui/Search.tsx
'use client';

import { useState, useRef, useEffect } from 'react';
import { Search as SearchIcon, X } from 'lucide-react';
import { useRouter } from 'next/navigation';
import { cn } from '@/lib/utils';

interface SearchProps {
  className?: string;
  fullWidth?: boolean;
}

export function Search({ className = '', fullWidth = false }: SearchProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const router = useRouter();

  useEffect(() => {
    if (isOpen && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isOpen]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (query.trim()) {
      router.push(`/search?q=${encodeURIComponent(query.trim())}`);
      setIsOpen(false);
      setQuery('');
    }
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="p-2 rounded-lg hover:bg-background transition-colors"
        aria-label="Search"
      >
        <SearchIcon className="w-5 h-5 text-secondary" />
      </button>
    );
  }

  return (
    <div className={cn('relative', fullWidth ? 'w-full' : '', className)}>
      <form onSubmit={handleSubmit} className="relative">
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search lessons, problems, projects..."
          className={cn(
            'w-full pl-10 pr-10 py-2 rounded-lg border border-border bg-card text-primary placeholder-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent transition-all',
            fullWidth ? 'text-base' : 'text-sm'
          )}
        />
        <SearchIcon className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-secondary" />
        <button
          type="button"
          onClick={() => {
            setIsOpen(false);
            setQuery('');
          }}
          className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded hover:bg-background transition-colors"
          aria-label="Close search"
        >
          <X className="w-4 h-4 text-secondary" />
        </button>
      </form>
      <div className="absolute inset-x-0 top-full mt-2 p-2 bg-card rounded-lg border border-border shadow-lg">
        <p className="text-xs text-secondary text-center py-2">
          Search for lessons, problems, projects, or articles
        </p>
      </div>
    </div>
  );
}
