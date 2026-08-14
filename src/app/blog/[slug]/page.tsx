// src/app/blog/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { articles } from '@/data/articles';
import { ArrowLeft, Clock, User, Calendar } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) return { title: 'Article Not Found' };
  return {
    title: `${article.title} | CodeSomething Blog`,
    description: article.description,
  };
}

export default function BlogArticlePage({ params }: { params: { slug: string } }) {
  const article = articles.find((a) => a.slug === params.slug);
  if (!article) notFound();

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: article.title }]} />
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="max-w-3xl mx-auto">
            <Badge variant="accent" className="mb-4">
              {article.category}
            </Badge>
            <h1 className="text-3xl md:text-4xl font-bold mb-6">{article.title}</h1>
            <p className="text-lg text-secondary mb-8">{article.description}</p>

            <div className="flex flex-wrap items-center gap-6 text-sm text-secondary mb-8 pb-8 border-b border-border">
              <span className="flex items-center gap-2">
                <User className="w-4 h-4" />
                {article.author}
              </span>
              <span className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {article.date}
              </span>
              <span className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                {article.readTime}
              </span>
            </div>

            <div className="prose prose-slate max-w-none">
              <p className="text-secondary leading-relaxed">
                This is a sample article about {article.category.toLowerCase()}. In a real implementation,
                this would contain the full article content with rich formatting, code examples, and
                detailed explanations.
              </p>

              <h2 className="text-2xl font-semibold mt-8 mb-4">Key Takeaways</h2>
              <ul className="list-disc list-inside space-y-2 text-secondary">
                <li>Understanding the core concepts of {article.category.toLowerCase()}</li>
                <li>Practical examples and code snippets</li>
                <li>Common pitfalls and how to avoid them</li>
                <li>Best practices for writing clean C++ code</li>
              </ul>

              <h2 className="text-2xl font-semibold mt-8 mb-4">Code Example</h2>
              <CodeBlock
                code={`#include <iostream>
using namespace std;

int main() {
    cout << "Learning C++ with CodeSomething!" << endl;
    return 0;
}`}
                language="cpp"
                title="Example Program"
              />

              <div className="p-4 bg-light-accent rounded-lg border border-accent/20 mt-8">
                <p className="text-sm text-secondary">
                  💡 This is a sample article. In a real implementation, this would contain full,
                  detailed content written by an experienced programming educator.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-border">
              <Link href="/blog" className="text-accent hover:no-underline inline-flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Back to Blog
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
