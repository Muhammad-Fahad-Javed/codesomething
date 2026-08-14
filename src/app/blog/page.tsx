// src/app/blog/page.tsx
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { articles } from '@/data/articles';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'C++ Programming Blog — Tutorials, Tips & Guides | CodeSomething',
  description: 'Read C++ programming tutorials, programming tips, common errors, and student guides.',
};

export default function BlogPage() {
  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Blog', href: '/blog' }]} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">Blog</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Read C++ tutorials, programming tips, and guides for students.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 gap-6">
            {articles.map((article) => (
              <Card key={article.id} hover>
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  <div className="flex-1">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <Badge variant="accent">{article.category}</Badge>
                      <span className="text-xs text-secondary">{article.date}</span>
                      <span className="text-xs text-secondary">• {article.readTime}</span>
                    </div>
                    <h3 className="text-xl font-semibold mb-2">{article.title}</h3>
                    <p className="text-secondary text-sm">{article.description}</p>
                    <div className="flex items-center gap-3 mt-3">
                      <span className="text-xs text-secondary">By {article.author}</span>
                    </div>
                  </div>
                  <div className="flex items-center">
                    <Link
                      href={`/blog/${article.slug}`}
                      className="text-accent font-medium hover:no-underline inline-flex items-center gap-1 group-hover:gap-2 transition-all whitespace-nowrap"
                    >
                      Read Article <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
