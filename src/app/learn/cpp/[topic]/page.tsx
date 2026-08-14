// src/app/learn/cpp/[topic]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { getTopicBySlug } from '@/data/lessons';
import { Clock, ArrowRight } from 'lucide-react';

export async function generateMetadata({ params }: { params: { topic: string } }) {
  const topic = getTopicBySlug(params.topic);
  if (!topic) return { title: 'Topic Not Found' };
  return {
    title: `${topic.title} — Learn C++ | CodeSomething`,
    description: topic.description,
  };
}

export default function TopicPage({ params }: { params: { topic: string } }) {
  const topic = getTopicBySlug(params.topic);
  if (!topic) notFound();

  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: 'Learn', href: '/learn' },
              { label: 'C++', href: '/learn/cpp' },
              { label: topic.title },
            ]}
          />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">{topic.title}</h1>
          <p className="text-lg text-secondary max-w-2xl">{topic.description}</p>
          <div className="flex items-center gap-4 mt-4">
            <Badge variant="default">{topic.lessons.length} Lessons</Badge>
            <Badge variant="outline">Topic {topic.order}</Badge>
          </div>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <h2 className="text-2xl font-bold mb-6">Lessons</h2>
          <div className="space-y-4">
            {topic.lessons.map((lesson, index) => (
              <Card key={lesson.id} hover className="group">
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="flex items-center gap-3 mb-1">
                      <span className="text-sm text-secondary font-medium">Lesson {index + 1}</span>
                      {lesson.estimatedTime && (
                        <Badge variant="outline" size="sm">
                          <Clock className="w-3 h-3 mr-1" />
                          {lesson.estimatedTime}
                        </Badge>
                      )}
                    </div>
                    <h3 className="text-lg font-semibold mb-1">{lesson.title}</h3>
                    <p className="text-secondary text-sm">{lesson.description}</p>
                  </div>
                  <Button variant="primary" size="sm" asChild>
                    <Link href={`/learn/cpp/${topic.slug}/${lesson.slug}`} className="hover:no-underline">
                      Start <ArrowRight className="w-4 h-4 ml-1" />
                    </Link>
                  </Button>
                </div>
              </Card>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
