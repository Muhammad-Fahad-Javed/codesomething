// src/app/practice/dry-runs/page.tsx
'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { CodeBlock } from '@/components/ui/CodeBlock';
import { Eye, Check, X } from 'lucide-react';

interface DryRun {
  id: number;
  code: string;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const dryRuns: DryRun[] = [
  {
    id: 1,
    code: `int x = 5;
cout << x++ << " ";
cout << ++x;`,
    question: 'What is the output of this code?',
    options: ['5 6', '5 7', '6 7', '6 6'],
    correct: 1,
    explanation: 'x++ outputs the current value 5 then increments to 6. Then ++x increments 6 to 7 and outputs 7.',
  },
  {
    id: 2,
    code: `int a = 10;
int b = a++;
int c = ++a;
cout << b << " " << c;`,
    question: 'What is the output of this code?',
    options: ['10 12', '10 11', '11 12', '11 11'],
    correct: 0,
    explanation: 'b gets a (10) then a becomes 11. Then a becomes 12 and c gets 12.',
  },
];

export default function DryRunsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showAnswer, setShowAnswer] = useState(false);

  const current = dryRuns[currentIndex];

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    setShowAnswer(true);
  };

  const handleNext = () => {
    if (currentIndex < dryRuns.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowAnswer(false);
    }
  };

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Practice', href: '/practice' }, { label: 'Dry Runs' }]} />
          <h1 className="text-3xl md:text-4xl font-bold mt-6 mb-2">Output / Dry Runs</h1>
          <p className="text-secondary">Predict the output of C++ code snippets.</p>
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="mb-6 flex items-center justify-between">
              <Badge variant="default">
                Question {currentIndex + 1} of {dryRuns.length}
              </Badge>
              <span className="text-sm text-secondary">Dry Run</span>
            </div>

            <Card className="mb-6">
              <CodeBlock code={current.code} language="cpp" showLineNumbers />
              <div className="mt-6">
                <p className="text-lg font-medium mb-4">{current.question}</p>
                <div className="space-y-3">
                  {current.options.map((option, index) => {
                    const isSelected = selectedAnswer === index;
                    const isCorrect = index === current.correct;
                    const showResult = showAnswer;

                    let bgColor = 'bg-card hover:bg-background';
                    let borderColor = 'border-border';
                    if (showResult) {
                      if (isCorrect) {
                        bgColor = 'bg-success/10';
                        borderColor = 'border-success';
                      } else if (isSelected && !isCorrect) {
                        bgColor = 'bg-error/10';
                        borderColor = 'border-error';
                      }
                    } else if (isSelected) {
                      bgColor = 'bg-light-accent';
                      borderColor = 'border-accent';
                    }

                    return (
                      <button
                        key={index}
                        onClick={() => handleAnswerSelect(index)}
                        disabled={showAnswer}
                        className={`w-full text-left p-4 rounded-lg border ${borderColor} ${bgColor} transition-all flex items-center justify-between group`}
                      >
                        <span>{option}</span>
                        {showResult &&
                          (isCorrect ? (
                            <Check className="w-5 h-5 text-success flex-shrink-0" />
                          ) : isSelected ? (
                            <X className="w-5 h-5 text-error flex-shrink-0" />
                          ) : null)}
                      </button>
                    );
                  })}
                </div>
              </div>
            </Card>

            {showAnswer && (
              <Card className="mb-6 border-success/20 bg-success/5">
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded-full bg-success/10 text-success mt-0.5">
                    <Eye className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-success mb-1">Explanation</p>
                    <p className="text-sm text-secondary">{current.explanation}</p>
                  </div>
                </div>
              </Card>
            )}

            <div className="flex justify-between gap-4">
              <Button
                variant="outline"
                onClick={() => {
                  if (currentIndex > 0) {
                    setCurrentIndex(currentIndex - 1);
                    setSelectedAnswer(null);
                    setShowAnswer(false);
                  }
                }}
                disabled={currentIndex === 0}
              >
                Previous
              </Button>
              <Button variant="primary" onClick={handleNext} disabled={currentIndex === dryRuns.length - 1}>
                Next
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
