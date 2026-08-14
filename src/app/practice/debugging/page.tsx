// src/app/practice/debugging/page.tsx
'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Bug, Check } from 'lucide-react';

interface DebuggingChallenge {
  id: number;
  problem: string;
  buggyCode: string;
  correctedCode: string;
  explanation: string;
  type: string;
}

const challenges: DebuggingChallenge[] = [
  {
    id: 1,
    problem: 'This program should calculate the sum of numbers from 1 to n. Find the bug.',
    buggyCode: `int sum = 0;
for (int i = 0; i < n; i++) {
    sum += i;
}
cout << sum;`,
    correctedCode: `int sum = 0;
for (int i = 1; i <= n; i++) {
    sum += i;
}
cout << sum;`,
    explanation: 'The loop started at i=0 and went up to n-1, missing n. It should start at 1 and go up to n inclusive.',
    type: 'Logical Error',
  },
  {
    id: 2,
    problem: 'This program is trying to swap two numbers. Find the bug.',
    buggyCode: `int a = 5, b = 10;
a = b;
b = a;
cout << a << " " << b;`,
    correctedCode: `int a = 5, b = 10;
int temp = a;
a = b;
b = temp;
cout << a << " " << b;`,
    explanation: 'The swap logic is incorrect. Without a temporary variable, the original value of a is lost.',
    type: 'Logical Error',
  },
];

export default function DebuggingPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [showSolution, setShowSolution] = useState(false);

  const current = challenges[currentIndex];

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Practice', href: '/practice' }, { label: 'Debugging' }]} />
          <h1 className="text-3xl md:text-4xl font-bold mt-6 mb-2">Debugging Challenges</h1>
          <p className="text-secondary">Find and fix bugs in C++ code.</p>
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
              <Badge variant="default">
                Challenge {currentIndex + 1} of {challenges.length}
              </Badge>
              <Badge variant="error">{current.type}</Badge>
            </div>

            <Card className="mb-6">
              <div className="flex items-center gap-2 mb-4">
                <Bug className="w-5 h-5 text-error" />
                <h3 className="font-semibold">Buggy Code</h3>
              </div>
              <p className="text-secondary mb-4">{current.problem}</p>
              <CodeBlock code={current.buggyCode} language="cpp" showLineNumbers />

              <div className="mt-6">
                <Button variant={showSolution ? 'secondary' : 'primary'} onClick={() => setShowSolution(!showSolution)}>
                  {showSolution ? 'Hide Solution' : 'Show Solution'}
                </Button>
              </div>
            </Card>

            {showSolution && (
              <div className="space-y-6">
                <Card className="border-success/20">
                  <div className="flex items-center gap-2 mb-3">
                    <Check className="w-5 h-5 text-success" />
                    <h3 className="font-semibold text-success">Corrected Code</h3>
                  </div>
                  <CodeBlock code={current.correctedCode} language="cpp" showLineNumbers />
                </Card>

                <Card className="border-accent/20 bg-light-accent">
                  <h3 className="font-semibold mb-2">Why it was wrong</h3>
                  <p className="text-secondary">{current.explanation}</p>
                </Card>
              </div>
            )}

            <div className="flex justify-between gap-4 mt-6">
              <Button
                variant="outline"
                onClick={() => {
                  if (currentIndex > 0) {
                    setCurrentIndex(currentIndex - 1);
                    setShowSolution(false);
                  }
                }}
                disabled={currentIndex === 0}
              >
                Previous
              </Button>
              <Button
                variant="primary"
                onClick={() => {
                  if (currentIndex < challenges.length - 1) {
                    setCurrentIndex(currentIndex + 1);
                    setShowSolution(false);
                  }
                }}
                disabled={currentIndex === challenges.length - 1}
              >
                Next
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
