// src/app/practice/problems/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { problems } from '@/data/problems';
import { Lightbulb } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const problem = problems.find((p) => p.slug === params.slug);
  if (!problem) return { title: 'Problem Not Found' };
  return {
    title: `${problem.title} — C++ Practice Problem | CodeSomething`,
    description: problem.description,
  };
}

export default function ProblemPage({ params }: { params: { slug: string } }) {
  const problem = problems.find((p) => p.slug === params.slug);
  if (!problem) notFound();

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: 'Practice', href: '/practice' },
              { label: 'Problems', href: '/practice/problems' },
              { label: problem.title },
            ]}
          />
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge
                  variant={
                    problem.difficulty === 'Easy' ? 'success' : problem.difficulty === 'Medium' ? 'warning' : 'error'
                  }
                >
                  {problem.difficulty}
                </Badge>
                <Badge variant="outline">{problem.topic}</Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-6">{problem.title}</h1>

              <div className="prose prose-slate max-w-none">
                <p className="text-lg text-secondary">{problem.description}</p>

                {problem.examples && problem.examples.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xl font-semibold mb-3">Examples</h3>
                    {problem.examples.map((example, index) => (
                      <Card key={index} className="mb-4">
                        <div className="space-y-2">
                          <div>
                            <span className="font-medium text-sm">Input:</span>
                            <code className="block p-2 bg-code-bg text-code-text rounded-md mt-1 font-mono text-sm">
                              {example.input}
                            </code>
                          </div>
                          <div>
                            <span className="font-medium text-sm">Output:</span>
                            <code className="block p-2 bg-code-bg text-code-text rounded-md mt-1 font-mono text-sm">
                              {example.output}
                            </code>
                          </div>
                          {example.explanation && (
                            <div>
                              <span className="font-medium text-sm">Explanation:</span>
                              <p className="text-secondary text-sm mt-1">{example.explanation}</p>
                            </div>
                          )}
                        </div>
                      </Card>
                    ))}
                  </div>
                )}

                {problem.constraints && problem.constraints.length > 0 && (
                  <div className="mt-6">
                    <h3 className="text-xl font-semibold mb-3">Constraints</h3>
                    <ul className="list-disc list-inside space-y-1 text-secondary">
                      {problem.constraints.map((constraint, index) => (
                        <li key={index} className="text-sm">
                          {constraint}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {problem.hints && problem.hints.length > 0 && (
                  <div className="mt-6 p-4 bg-light-accent rounded-lg border border-accent/20">
                    <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-2 flex items-center gap-2">
                      <Lightbulb className="w-4 h-4" />
                      Hints
                    </h3>
                    <ul className="space-y-1">
                      {problem.hints.map((hint, index) => (
                        <li key={index} className="text-sm text-secondary">
                          • {hint}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                <div className="mt-8 p-4 bg-code-bg text-code-text rounded-lg">
                  <p className="text-sm text-code-text/80">
                    Write your solution in your own C++ environment. Test your code before checking the solution.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <Card>
                  <h4 className="font-semibold text-primary mb-4">Problem Info</h4>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-secondary">Difficulty</dt>
                      <dd className="font-medium">{problem.difficulty}</dd>
                    </div>
                    <div>
                      <dt className="text-secondary">Topic</dt>
                      <dd className="font-medium">{problem.topic}</dd>
                    </div>
                    <div>
                      <dt className="text-secondary">Category</dt>
                      <dd className="font-medium capitalize">{problem.category}</dd>
                    </div>
                  </dl>
                </Card>

                <Card>
                  <h4 className="font-semibold text-primary mb-3">Next Steps</h4>
                  <div className="space-y-2">
                    <Badge variant="outline" className="w-full justify-center py-2">
                      Solve in your IDE
                    </Badge>
                    <Link
                      href="/practice/problems"
                      className="block text-center text-accent text-sm font-medium hover:underline"
                    >
                      Browse More Problems
                    </Link>
                  </div>
                </Card>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
