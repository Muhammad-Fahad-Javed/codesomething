// src/components/ui/CodeBlock.tsx
'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { cn } from '@/lib/utils';

interface CodeBlockProps {
  code: string;
  language?: string;
  showLineNumbers?: boolean;
  className?: string;
  title?: string;
}

export function CodeBlock({
  code,
  language = 'cpp',
  showLineNumbers = false,
  className = '',
  title,
}: CodeBlockProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(code);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const lines = code.split('\n');

  return (
    <div className={cn('rounded-lg overflow-hidden border border-border', className)}>
      {title && (
        <div className="bg-code-bg/90 px-4 py-2 border-b border-border/20 flex items-center justify-between">
          <span className="text-code-text/70 text-sm font-mono">{title}</span>
          <span className="text-code-text/50 text-xs font-mono">{language}</span>
        </div>
      )}
      <div className="relative bg-code-bg">
        <button
          onClick={handleCopy}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-white/10 text-code-text/60 hover:text-code-text hover:bg-white/20 transition-all duration-200"
          aria-label="Copy code"
        >
          {copied ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
        </button>
        <div className="overflow-x-auto p-4">
          <pre className="font-mono text-sm text-code-text leading-relaxed">
            {showLineNumbers ? (
              lines.map((line, index) => (
                <div key={index} className="flex">
                  <span className="text-code-text/30 select-none w-8 text-right mr-4">
                    {index + 1}
                  </span>
                  <span>{line || ' '}</span>
                </div>
              ))
            ) : (
              <code>{code}</code>
            )}
          </pre>
        </div>
        {!title && (
          <div className="absolute bottom-3 right-3 text-code-text/30 text-xs font-mono">
            {language}
          </div>
        )}
      </div>
    </div>
  );
}
