// src/app/about/page.tsx
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export const metadata = {
  title: 'About CodeSomething — C++ Learning Platform',
  description: 'Learn about CodeSomething, our mission to help students learn C++ programming effectively.',
};

export default function AboutPage() {
  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'About' }]} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">About CodeSomething</h1>
          <p className="text-lg text-secondary max-w-2xl">
            We're on a mission to help students and developers learn C++ effectively.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="prose prose-slate max-w-none">
              <h2 className="text-2xl font-semibold mb-4">Our Mission</h2>
              <p className="text-secondary leading-relaxed">
                CodeSomething was created to provide a focused, practical, and student-friendly
                platform for learning C++ programming. We believe that learning to code should be
                accessible, engaging, and effective.
              </p>

              <h2 className="text-2xl font-semibold mt-8 mb-4">What We Offer</h2>
              <ul className="list-disc list-inside space-y-2 text-secondary">
                <li>Structured C++ learning path from fundamentals to advanced topics</li>
                <li>Practice problems, MCQs, and debugging challenges</li>
                <li>Real projects to apply what you've learned</li>
                <li>Articles and tutorials written by experienced educators</li>
                <li>A supportive learning community</li>
              </ul>

              <h2 className="text-2xl font-semibold mt-8 mb-4">Our Values</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                <Card>
                  <h4 className="font-semibold text-primary">Student-Centric</h4>
                  <p className="text-secondary text-sm">Everything we build is designed with students in mind.</p>
                </Card>
                <Card>
                  <h4 className="font-semibold text-primary">Practical</h4>
                  <p className="text-secondary text-sm">Learn by doing with real problems and projects.</p>
                </Card>
                <Card>
                  <h4 className="font-semibold text-primary">Quality</h4>
                  <p className="text-secondary text-sm">Content written by experienced programmers and educators.</p>
                </Card>
                <Card>
                  <h4 className="font-semibold text-primary">Community</h4>
                  <p className="text-secondary text-sm">Building a supportive environment for learning together.</p>
                </Card>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
