// src/app/page.tsx
import Link from 'next/link';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { Badge } from '@/components/ui/Badge';
import { Container } from '@/components/ui/Container';
import { topics } from '@/data/lessons';
import { problems } from '@/data/problems';
import { projects } from '@/data/projects';
import { articles } from '@/data/articles';
import { BookOpen, Code, ArrowRight, CheckCircle } from 'lucide-react';

export default function HomePage() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 md:py-24 bg-card">
        <Container>
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="heading-hero text-balance mb-6">
              Code Something. <br />
              <span className="text-accent">Build Something.</span>
            </h1>
            <p className="text-lg md:text-xl text-secondary max-w-2xl mx-auto mb-8 text-balance">
              Learn C++ through practical lessons, challenging problems, and real projects designed to
              help you become a better programmer.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button variant="primary" size="lg" asChild>
                <Link href="/learn" className="hover:no-underline">
                  Start Learning
                </Link>
              </Button>
              <Button variant="outline" size="lg" asChild>
                <Link href="/projects" className="hover:no-underline">
                  Explore Projects
                </Link>
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* Learning Path */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Your C++ Learning Path</h2>
            <p className="text-secondary max-w-2xl mx-auto">
              Start from fundamentals and build your way up to advanced concepts.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {topics.map((topic) => (
              <Card key={topic.id} hover className="group">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-lg bg-light-accent text-accent flex-shrink-0">
                    <BookOpen className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold mb-1">{topic.title}</h3>
                    <p className="text-secondary text-sm mb-3">{topic.description}</p>
                    <Link
                      href={`/learn/cpp/${topic.slug}`}
                      className="text-accent text-sm font-medium hover:no-underline inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                    >
                      Explore <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Practice Section */}
      <section className="py-16 md:py-20 bg-card">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Practice C++</h2>
            <p className="text-secondary max-w-2xl mx-auto">
              Test your skills with problems, MCQs, and debugging challenges.
            </p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { label: 'Problems', icon: Code, href: '/practice/problems', count: problems.length },
              { label: 'MCQs', icon: CheckCircle, href: '/practice/mcqs', count: 20 },
              { label: 'Dry Runs', icon: ArrowRight, href: '/practice/dry-runs', count: 15 },
              { label: 'Debugging', icon: Code, href: '/practice/debugging', count: 12 },
            ].map((item) => (
              <Card key={item.label} hover className="text-center group">
                <div className="flex flex-col items-center">
                  <div className="p-3 rounded-full bg-light-accent text-accent mb-3">
                    <item.icon className="w-6 h-6" />
                  </div>
                  <h3 className="text-lg font-semibold mb-1">{item.label}</h3>
                  <p className="text-secondary text-sm mb-3">{item.count} challenges</p>
                  <Link
                    href={item.href}
                    className="text-accent text-sm font-medium hover:no-underline inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                  >
                    Practice <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Projects */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Build Real Projects</h2>
            <p className="text-secondary max-w-2xl mx-auto">
              Apply what you've learned by building real C++ projects.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {projects.slice(0, 3).map((project) => (
              <Card key={project.id} hover>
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
                <h3 className="text-lg font-semibold mt-3 mb-2">{project.title}</h3>
                <p className="text-secondary text-sm mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.concepts.slice(0, 2).map((concept) => (
                    <Badge key={concept} variant="outline" size="sm">
                      {concept}
                    </Badge>
                  ))}
                </div>
                <Link
                  href={`/projects/${project.slug}`}
                  className="text-accent text-sm font-medium hover:no-underline inline-flex items-center gap-1 group-hover:gap-2 transition-all"
                >
                  View Project <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="primary" asChild>
              <Link href="/projects" className="hover:no-underline">
                View All Projects
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Latest Articles */}
      <section className="py-16 md:py-20 bg-card">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Latest Articles</h2>
            <p className="text-secondary max-w-2xl mx-auto">
              Stay updated with C++ tutorials, tips, and guides.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {articles.slice(0, 3).map((article) => (
              <Card key={article.id} hover>
                <Badge variant="accent">{article.category}</Badge>
                <h3 className="text-lg font-semibold mt-3 mb-2 line-clamp-2">{article.title}</h3>
                <p className="text-secondary text-sm mb-4 line-clamp-2">{article.description}</p>
                <div className="flex items-center justify-between text-xs text-secondary">
                  <span>{article.author}</span>
                  <span>{article.readTime}</span>
                </div>
                <Link
                  href={`/blog/${article.slug}`}
                  className="text-accent text-sm font-medium hover:no-underline inline-flex items-center gap-1 group-hover:gap-2 transition-all mt-4"
                >
                  Read Article <ArrowRight className="w-4 h-4" />
                </Link>
              </Card>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button variant="primary" asChild>
              <Link href="/blog" className="hover:no-underline">
                Read More Articles
              </Link>
            </Button>
          </div>
        </Container>
      </section>

      {/* Why CodeSomething */}
      <section className="py-16 md:py-20">
        <Container>
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Why CodeSomething?</h2>
            <p className="text-secondary max-w-2xl mx-auto">
              We're building the best C++ learning platform for students and aspiring developers.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                title: 'Structured Learning',
                description: 'Follow a clear path from fundamentals to advanced concepts.',
              },
              {
                title: 'Practice First',
                description: 'Learn by doing with problems, MCQs, and debugging challenges.',
              },
              {
                title: 'Real Projects',
                description: 'Build practical applications that showcase your skills.',
              },
              {
                title: 'Student Friendly',
                description: 'Designed with students in mind, clear explanations and examples.',
              },
            ].map((item) => (
              <Card key={item.title} className="text-center">
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-secondary text-sm">{item.description}</p>
              </Card>
            ))}
          </div>
        </Container>
      </section>

      {/* Final CTA */}
      <section className="py-16 md:py-20 bg-accent text-white">
        <Container>
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Code Something?</h2>
            <p className="text-lg text-white/80 mb-8 text-balance">
              Join thousands of students learning C++ the right way. Start your journey today.
            </p>
            <Button variant="secondary" size="lg" asChild>
              <Link href="/learn" className="hover:no-underline text-primary hover:text-primary/90">
                Start Learning Now
              </Link>
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
