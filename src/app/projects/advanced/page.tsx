// src/app/projects/advanced/page.tsx
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { projects } from '@/data/projects';
import { Briefcase, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'Advanced C++ Projects | CodeSomething',
  description: 'Challenge yourself with advanced C++ projects.',
};

export default function AdvancedProjectsPage() {
  const advancedProjects = projects.filter((p) => p.category === 'advanced');

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Projects', href: '/projects' }, { label: 'Advanced' }]} />
          <h1 className="text-3xl md:text-4xl font-bold mt-6 mb-2">Advanced Projects</h1>
          <p className="text-secondary">Challenge yourself with these advanced C++ projects.</p>
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {advancedProjects.map((project) => (
              <Card key={project.id} hover>
                <div className="flex items-start gap-3 mb-3">
                  <div className="p-2 rounded-lg bg-light-accent text-accent">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <Badge variant="error">{project.difficulty}</Badge>
                </div>
                <h3 className="text-lg font-semibold mb-2">{project.title}</h3>
                <p className="text-secondary text-sm mb-3">{project.description}</p>
                <div className="flex flex-wrap gap-1 mb-4">
                  {project.concepts.map((concept) => (
                    <Badge key={concept} variant="outline" size="sm">
                      {concept}
                    </Badge>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-xs text-secondary">{project.estimatedTime}</span>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="text-accent text-sm font-medium hover:no-underline inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    View <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
