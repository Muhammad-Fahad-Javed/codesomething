// src/app/projects/page.tsx
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { projects } from '@/data/projects';
import { Briefcase, ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'C++ Projects — Beginner to Advanced | CodeSomething',
  description: 'Build real C++ projects from beginner to advanced. Apply your skills with practical projects.',
};

export default function ProjectsPage() {
  const categories = [
    { label: 'Beginner', slug: 'beginner', color: 'success' },
    { label: 'Intermediate', slug: 'intermediate', color: 'warning' },
    { label: 'Advanced', slug: 'advanced', color: 'error' },
  ];

  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Projects', href: '/projects' }]} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">Build Real Projects</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Apply what you've learned by building real C++ projects. Choose from beginner to advanced projects.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          {categories.map((category) => {
            const categoryProjects = projects.filter((p) => p.category === category.slug);
            if (categoryProjects.length === 0) return null;

            return (
              <div key={category.slug} className="mb-12 last:mb-0">
                <div className="flex items-center gap-3 mb-6">
                  <Badge variant={category.color as any} className="text-lg px-4 py-1">
                    {category.label}
                  </Badge>
                  <span className="text-sm text-secondary">{categoryProjects.length} projects</span>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {categoryProjects.map((project) => (
                    <Card key={project.id} hover>
                      <div className="flex items-start gap-3 mb-3">
                        <div className="p-2 rounded-lg bg-light-accent text-accent">
                          <Briefcase className="w-5 h-5" />
                        </div>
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
              </div>
            );
          })}
        </Container>
      </section>
    </>
  );
}
