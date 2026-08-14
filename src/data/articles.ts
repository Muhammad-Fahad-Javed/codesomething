// src/data/articles.ts
export interface Article {
  id: string;
  title: string;
  description: string;
  category: 'C++ Tutorials' | 'Programming Tips' | 'Common Errors' | 'Student Guides';
  slug: string;
  readTime: string;
  date: string;
  author: string;
  content?: string;
}

export const articles: Article[] = [
  {
    id: 'pointers-explained',
    title: 'Understanding Pointers in C++: A Comprehensive Guide',
    description:
      'Everything you need to know about pointers, references, and memory management in C++.',
    category: 'C++ Tutorials',
    slug: 'pointers-explained',
    readTime: '10 min',
    date: '2024-01-15',
    author: 'Sarah Johnson',
  },
  {
    id: 'debugging-tips',
    title: '10 Debugging Tips Every C++ Developer Should Know',
    description: 'Learn how to efficiently debug C++ code with these essential techniques and tools.',
    category: 'Programming Tips',
    slug: 'debugging-tips',
    readTime: '8 min',
    date: '2024-01-12',
    author: 'Michael Chen',
  },
  {
    id: 'memory-leaks',
    title: 'Common Memory Leak Mistakes and How to Avoid Them',
    description: 'Learn about the most common memory management errors in C++ and how to fix them.',
    category: 'Common Errors',
    slug: 'memory-leaks',
    readTime: '12 min',
    date: '2024-01-10',
    author: 'Emily Rodriguez',
  },
];
