// src/app/practice/page.tsx
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Code, CheckCircle, ArrowRight, Bug, Zap } from 'lucide-react';

export const metadata = {
  title: 'C++ Practice Problems, MCQs & Challenges | CodeSomething',
  description: 'Practice C++ with coding problems, MCQs, dry runs, debugging challenges, and more.',
};

export default function PracticePage() {
  const categories = [
    {
      label: 'Problems',
      description: 'Solve coding problems to strengthen your skills.',
      icon: Code,
      href: '/practice/problems',
      count: 30,
      color: 'text-accent',
    },
    {
      label: 'MCQs',
      description: 'Test your knowledge with multiple choice questions.',
      icon: CheckCircle,
      href: '/practice/mcqs',
      count: 20,
      color: 'text-success',
    },
    {
      label: 'Dry Runs',
      description: 'Predict the output of C++ code snippets.',
      icon: Zap,
      href: '/practice/dry-runs',
      count: 15,
      color: 'text-yellow-600',
    },
    {
      label: 'Debugging',
      description: 'Find and fix bugs in C++ code.',
      icon: Bug,
      href: '/practice/debugging',
      count: 12,
      color: 'text-error',
    },
  ];

  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Practice', href: '/practice' }]} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">Practice C++</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Strengthen your C++ skills through problems, MCQs, dry runs, debugging challenges,
            and coding exercises.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {categories.map((category) => (
              <Card key={category.label} hover className="group">
                <div className="flex items-start gap-4">
                  <div className={`p-3 rounded-lg bg-light-accent ${category.color}`}>
                    <category.icon className="w-6 h-6" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <h3 className="text-lg font-semibold">{category.label}</h3>
                      <span className="text-sm text-secondary">{category.count} challenges</span>
                    </div>
                    <p className="text-secondary text-sm mb-3">{category.description}</p>
                    <Link
                      href={category.href}
                      className="text-accent text-sm font-medium hover:no-underline inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      Start Practicing <ArrowRight className="w-4 h-4" />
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
