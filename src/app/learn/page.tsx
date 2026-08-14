// src/app/learn/page.tsx
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { topics } from '@/data/lessons';
import { BookOpen, Clock, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Learn C++ — Complete C++ Learning Path | CodeSomething',
  description: 'Master C++ programming with our structured learning path. From fundamentals to advanced topics.',
};

export default function LearnPage() {
  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Learn', href: '/learn' }]} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">Learn C++</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Master C++ programming with our comprehensive learning path. Start from the basics and
            build your way up to advanced concepts.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic, index) => (
              <Card key={topic.id} hover className="group">
                <div className="flex items-center gap-3 mb-4">
                  <div className="p-2 rounded-lg bg-light-accent text-accent">
                    <BookOpen className="w-5 h-5" />
                  </div>
                  <Badge variant="default">Topic {index + 1}</Badge>
                </div>
                <h3 className="text-xl font-semibold mb-2">{topic.title}</h3>
                <p className="text-secondary text-sm mb-4">{topic.description}</p>
                <div className="flex items-center text-secondary text-xs mb-4">
                  <Clock className="w-4 h-4 mr-1" />
                  <span>{topic.lessons.length} lessons</span>
                </div>
                <Link
                  href={`/learn/cpp/${topic.slug}`}
                  className="text-accent font-medium hover:no-underline inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  Start Learning <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-12 bg-card border-t border-border">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to Begin?</h2>
            <p className="text-secondary mb-6">
              Start with C++ Fundamentals and work your way through all topics.
            </p>
            <Button variant="primary" asChild>
              <Link href="/learn/cpp/fundamentals" className="hover:no-underline">
                Start with Fundamentals
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
