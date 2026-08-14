// src/app/learn/cpp/[topic]/[lesson]/page.tsx
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { getTopicBySlug, getLessonBySlug } from '@/data/lessons';
import { ArrowLeft, ArrowRight, CheckCircle, AlertCircle } from 'lucide-react';

export async function generateMetadata({
  params,
}: {
  params: { topic: string; lesson: string };
}) {
  const lesson = getLessonBySlug(params.topic, params.lesson);
  if (!lesson) return { title: 'Lesson Not Found' };
  return {
    title: `${lesson.title} — Learn C++ | CodeSomething`,
    description: lesson.description,
  };
}

export default function LessonPage({ params }: { params: { topic: string; lesson: string } }) {
  const topic = getTopicBySlug(params.topic);
  const lesson = getLessonBySlug(params.topic, params.lesson);

  if (!topic || !lesson) notFound();

  const lessonIndex = topic.lessons.findIndex((l) => l.id === lesson.id);
  const prevLesson = lessonIndex > 0 ? topic.lessons[lessonIndex - 1] : null;
  const nextLesson = lessonIndex < topic.lessons.length - 1 ? topic.lessons[lessonIndex + 1] : null;

  const codeExample = {
    title: 'Example Program',
    code: `#include <iostream>
using namespace std;

int main() {
    cout << "Hello, World!" << endl;
    return 0;
}`,
    output: 'Hello, World!',
  };

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb
            items={[
              { label: 'Learn', href: '/learn' },
              { label: 'C++', href: '/learn/cpp' },
              { label: topic.title, href: `/learn/cpp/${topic.slug}` },
              { label: lesson.title },
            ]}
          />
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="lg:col-span-3">
              <div className="flex items-center gap-3 mb-4">
                <Badge variant="default">{topic.title}</Badge>
                <Badge variant="outline">Lesson {lessonIndex + 1}</Badge>
                {lesson.estimatedTime && <Badge variant="outline">{lesson.estimatedTime}</Badge>}
              </div>

              <h1 className="text-3xl md:text-4xl font-bold mb-6">{lesson.title}</h1>
              <p className="text-lg text-secondary mb-8">{lesson.description}</p>

              {lesson.keyPoints && lesson.keyPoints.length > 0 && (
                <Card className="mb-8 border-light-accent bg-light-accent/20">
                  <h3 className="text-sm font-semibold text-accent uppercase tracking-wide mb-3">
                    Key Points
                  </h3>
                  <ul className="space-y-2">
                    {lesson.keyPoints.map((point, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <CheckCircle className="w-5 h-5 text-success flex-shrink-0 mt-0.5" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              <div className="mb-8">
                <h3 className="text-xl font-semibold mb-4">Code Example</h3>
                <CodeBlock code={codeExample.code} language="cpp" title={codeExample.title} />
                <div className="mt-4 p-4 bg-code-bg/5 rounded-lg border border-border">
                  <p className="text-sm font-medium text-secondary mb-1">Output:</p>
                  <code className="text-sm font-mono text-primary">{codeExample.output}</code>
                </div>
              </div>

              {lesson.commonMistakes && lesson.commonMistakes.length > 0 && (
                <Card className="mb-8 border-error/20 bg-error/5">
                  <h3 className="text-sm font-semibold text-error uppercase tracking-wide mb-3">
                    <AlertCircle className="w-4 h-4 inline mr-1" />
                    Common Mistakes to Avoid
                  </h3>
                  <ul className="space-y-2">
                    {lesson.commonMistakes.map((mistake, index) => (
                      <li key={index} className="flex items-start gap-2 text-sm">
                        <span className="text-error font-bold">•</span>
                        <span>{mistake}</span>
                      </li>
                    ))}
                  </ul>
                </Card>
              )}

              <div className="flex flex-col sm:flex-row justify-between gap-4 pt-8 border-t border-border">
                {prevLesson ? (
                  <Button variant="outline" asChild>
                    <Link href={`/learn/cpp/${topic.slug}/${prevLesson.slug}`} className="hover:no-underline">
                      <ArrowLeft className="w-4 h-4 mr-2" />
                      Previous: {prevLesson.title}
                    </Link>
                  </Button>
                ) : (
                  <div></div>
                )}
                {nextLesson ? (
                  <Button variant="primary" asChild>
                    <Link href={`/learn/cpp/${topic.slug}/${nextLesson.slug}`} className="hover:no-underline">
                      Next: {nextLesson.title}
                      <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                ) : (
                  <Button variant="primary" asChild>
                    <Link href={`/practice`} className="hover:no-underline">
                      Practice Now <ArrowRight className="w-4 h-4 ml-2" />
                    </Link>
                  </Button>
                )}
              </div>
            </div>

            <div className="hidden lg:block">
              <div className="sticky top-24">
                <Card>
                  <h4 className="font-semibold text-primary mb-4">Lesson Contents</h4>
                  <nav className="space-y-2 text-sm">
                    {lesson.keyPoints && (
                      <Link href="#key-points" className="block text-secondary hover:text-accent hover:no-underline">
                        Key Points
                      </Link>
                    )}
                    <Link href="#code-example" className="block text-secondary hover:text-accent hover:no-underline">
                      Code Example
                    </Link>
                    {lesson.commonMistakes && (
                      <Link href="#common-mistakes" className="block text-secondary hover:text-accent hover:no-underline">
                        Common Mistakes
                      </Link>
                    )}
                    <Link href="#practice" className="block text-secondary hover:text-accent hover:no-underline">
                      Practice
                    </Link>
                  </nav>
                </Card>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
