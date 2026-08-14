// src/app/practice/challenges/page.tsx
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { ArrowRight } from 'lucide-react';

export const metadata = {
  title: 'C++ Coding Challenges | CodeSomething',
  description: 'Test your C++ skills with coding challenges and competitive programming problems.',
};

export default function ChallengesPage() {
  const challenges = [
    {
      id: 1,
      title: 'Two Sum Problem',
      description: 'Find two numbers in an array that sum to a target value.',
      difficulty: 'Easy',
      category: 'Array',
    },
    {
      id: 2,
      title: 'Reverse Linked List',
      description: 'Reverse a singly linked list iteratively and recursively.',
      difficulty: 'Medium',
      category: 'Linked List',
    },
    {
      id: 3,
      title: 'Binary Tree Level Order Traversal',
      description: 'Traverse a binary tree level by level from left to right.',
      difficulty: 'Medium',
      category: 'Tree',
    },
  ];

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Practice', href: '/practice' }, { label: 'Challenges' }]} />
          <h1 className="text-3xl md:text-4xl font-bold mt-6 mb-2">Coding Challenges</h1>
          <p className="text-secondary">Push your skills with these coding challenges.</p>
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="grid grid-cols-1 gap-4">
            {challenges.map((challenge) => (
              <Card key={challenge.id} hover>
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-3 mb-1">
                      <h3 className="text-lg font-semibold">{challenge.title}</h3>
                      <Badge
                        variant={
                          challenge.difficulty === 'Easy'
                            ? 'success'
                            : challenge.difficulty === 'Medium'
                            ? 'warning'
                            : 'error'
                        }
                      >
                        {challenge.difficulty}
                      </Badge>
                      <Badge variant="outline">{challenge.category}</Badge>
                    </div>
                    <p className="text-secondary text-sm">{challenge.description}</p>
                  </div>
                  <Button variant="primary" size="sm" asChild>
                    <Link href="#" className="hover:no-underline whitespace-nowrap">
                      Attempt <ArrowRight className="w-4 h-4 ml-1" />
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
