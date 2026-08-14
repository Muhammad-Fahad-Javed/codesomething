// src/app/practice/problems/page.tsx
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { problems } from '@/data/problems';
import { ArrowRight } from 'lucide-react';

export default function ProblemsPage() {
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const difficulties = ['All', 'Easy', 'Medium', 'Hard'];
  const filteredProblems =
    selectedDifficulty === 'All' ? problems : problems.filter((p) => p.difficulty === selectedDifficulty);

  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Practice', href: '/practice' }, { label: 'Problems' }]} />
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mt-6">
            <div>
              <h1 className="text-4xl md:text-5xl font-bold mb-2">Problems</h1>
              <p className="text-secondary">Solve coding problems to strengthen your C++ skills.</p>
            </div>
          </div>
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="flex flex-wrap gap-2 mb-8">
            <span className="text-sm text-secondary font-medium mr-2">Filter by difficulty:</span>
            {difficulties.map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                  selectedDifficulty === diff
                    ? 'bg-accent text-white'
                    : 'bg-card text-secondary hover:bg-background'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {filteredProblems.length === 0 ? (
              <Card className="text-center py-12">
                <p className="text-secondary">No problems found for this difficulty.</p>
              </Card>
            ) : (
              filteredProblems.map((problem) => (
                <Card key={problem.id} hover>
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex flex-wrap items-center gap-3 mb-1">
                        <h3 className="text-lg font-semibold">{problem.title}</h3>
                        <Badge
                          variant={
                            problem.difficulty === 'Easy'
                              ? 'success'
                              : problem.difficulty === 'Medium'
                              ? 'warning'
                              : 'error'
                          }
                        >
                          {problem.difficulty}
                        </Badge>
                        <Badge variant="outline" size="sm">
                          {problem.topic}
                        </Badge>
                      </div>
                      <p className="text-secondary text-sm">{problem.description}</p>
                      {problem.constraints && (
                        <p className="text-xs text-secondary mt-1">
                          Constraints: {problem.constraints.join(', ')}
                        </p>
                      )}
                    </div>
                    <Button variant="primary" size="sm" asChild>
                      <Link href={`/practice/problems/${problem.slug}`} className="hover:no-underline whitespace-nowrap">
                        View <ArrowRight className="w-4 h-4 ml-1" />
                      </Link>
                    </Button>
                  </div>
                </Card>
              ))
            )}
          </div>
        </Container>
      </section>
    </>
  );
}
