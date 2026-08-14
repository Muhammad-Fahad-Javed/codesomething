// src/app/projects/[slug]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { projects } from '@/data/projects';
import { Clock, ArrowLeft } from 'lucide-react';

export async function generateMetadata({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) return { title: 'Project Not Found' };
  return {
    title: `${project.title} — C++ Project | CodeSomething`,
    description: project.description,
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = projects.find((p) => p.slug === params.slug);
  if (!project) notFound();

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Projects', href: '/projects' }, { label: project.title }]} />
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <Badge
                  variant={
                    project.difficulty === 'Beginner'
                      ? 'success'
                      : project.difficulty === 'Intermediate'
                      ? 'warning'
                      : 'error'
                  }
                >
                  {project.difficulty}
                </Badge>
                <Badge variant="outline">{project.category}</Badge>
                <Badge variant="outline">
                  <Clock className="w-3 h-3 mr-1" />
                  {project.estimatedTime}
                </Badge>
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-6">{project.title}</h1>
              <p className="text-lg text-secondary mb-8">{project.description}</p>

              <div className="prose prose-slate max-w-none">
                <h2 className="text-2xl font-semibold mt-8 mb-4">Project Overview</h2>
                <p className="text-secondary">
                  This {project.difficulty.toLowerCase()} level project will help you practice{' '}
                  {project.concepts.join(', ')} while building a real application.
                </p>

                <h2 className="text-2xl font-semibold mt-8 mb-4">Concepts Covered</h2>
                <ul className="list-disc list-inside space-y-2 text-secondary">
                  {project.concepts.map((concept) => (
                    <li key={concept}>{concept}</li>
                  ))}
                </ul>

                <h2 className="text-2xl font-semibold mt-8 mb-4">Getting Started</h2>
                <p className="text-secondary">
                  To start this project, create a new C++ file in your preferred IDE or text editor.
                  Follow the project requirements and implement the solution step by step.
                </p>

                <div className="p-4 bg-code-bg text-code-text rounded-lg mt-6">
                  <p className="text-sm">
                    💡 Write this project in your own C++ environment. Compile and run it to test your implementation.
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-1">
              <div className="sticky top-24 space-y-6">
                <Card>
                  <h4 className="font-semibold text-primary mb-4">Project Details</h4>
                  <dl className="space-y-3 text-sm">
                    <div>
                      <dt className="text-secondary">Difficulty</dt>
                      <dd className="font-medium">{project.difficulty}</dd>
                    </div>
                    <div>
                      <dt className="text-secondary">Category</dt>
                      <dd className="font-medium capitalize">{project.category}</dd>
                    </div>
                    <div>
                      <dt className="text-secondary">Estimated Time</dt>
                      <dd className="font-medium">{project.estimatedTime}</dd>
                    </div>
                    <div>
                      <dt className="text-secondary">Concepts</dt>
                      <dd className="font-medium">{project.concepts.join(', ')}</dd>
                    </div>
                  </dl>
                </Card>

                <Card>
                  <h4 className="font-semibold text-primary mb-3">Next Steps</h4>
                  <div className="space-y-3">
                    <Button variant="primary" fullWidth asChild>
                      <Link href="/practice" className="hover:no-underline">
                        Practice Related Topics
                      </Link>
                    </Button>
                    <Button variant="outline" fullWidth asChild>
                      <Link href="/projects" className="hover:no-underline">
                        <ArrowLeft className="w-4 h-4 mr-2" />
                        Browse More Projects
                      </Link>
                    </Button>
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
