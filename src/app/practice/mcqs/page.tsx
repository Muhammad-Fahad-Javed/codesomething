// src/app/practice/mcqs/page.tsx
'use client';

import { useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Check, X, ChevronRight, ChevronLeft } from 'lucide-react';

interface MCQ {
  id: number;
  question: string;
  options: string[];
  correct: number;
  explanation: string;
}

const mcqs: MCQ[] = [
  {
    id: 1,
    question: 'What is the output of the following code?\n\nint x = 5;\ncout << x++ << " "; \ncout << ++x;',
    options: ['A) 5 6', 'B) 5 7', 'C) 6 7', 'D) 6 6'],
    correct: 1,
    explanation: 'x++ returns the current value (5) then increments to 6. ++x increments 6 to 7 and returns 7.',
  },
  {
    id: 2,
    question: 'Which of the following is NOT a valid data type in C++?',
    options: ['A) int', 'B) float', 'C) string', 'D) number'],
    correct: 3,
    explanation: '"number" is not a valid C++ data type. C++ has int, float, double, char, bool, and string (from the standard library).',
  },
  {
    id: 3,
    question: 'What is the correct way to declare a constant in C++?',
    options: ['A) const int x = 10;', 'B) int const x = 10;', 'C) Both A and B', 'D) #define x 10'],
    correct: 2,
    explanation: 'Both "const int x = 10;" and "int const x = 10;" are valid ways to declare constants in C++.',
  },
];

export default function MCQsPage() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showExplanation, setShowExplanation] = useState(false);
  const [answeredQuestions, setAnsweredQuestions] = useState<number[]>([]);

  const currentMCQ = mcqs[currentIndex];
  const totalMCQs = mcqs.length;

  const handleAnswerSelect = (index: number) => {
    if (selectedAnswer !== null || answeredQuestions.includes(currentMCQ.id)) return;
    setSelectedAnswer(index);
    setShowExplanation(true);
    if (index === currentMCQ.correct) {
      setAnsweredQuestions([...answeredQuestions, currentMCQ.id]);
    }
  };

  const handleNext = () => {
    if (currentIndex < totalMCQs - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
      setSelectedAnswer(null);
      setShowExplanation(false);
    }
  };

  const progress = (answeredQuestions.length / totalMCQs) * 100;

  return (
    <>
      <section className="py-8 md:py-12 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Practice', href: '/practice' }, { label: 'MCQs' }]} />
          <h1 className="text-3xl md:text-4xl font-bold mt-6 mb-2">Multiple Choice Questions</h1>
          <p className="text-secondary">Test your C++ knowledge with these multiple-choice questions.</p>
        </Container>
      </section>

      <section className="py-8 md:py-12">
        <Container>
          <div className="max-w-3xl mx-auto">
            <div className="mb-6">
              <div className="flex justify-between text-sm text-secondary mb-2">
                <span>
                  Question {currentIndex + 1} of {totalMCQs}
                </span>
                <span>{answeredQuestions.length} answered correctly</span>
              </div>
              <div className="w-full h-2 bg-background rounded-full overflow-hidden">
                <div className="h-full bg-accent transition-all duration-300" style={{ width: `${progress}%` }} />
              </div>
            </div>

            <Card className="mb-6">
              <div className="mb-4 flex items-center gap-3">
                <Badge variant="default">Question {currentIndex + 1}</Badge>
                <Badge variant="outline">MCQ</Badge>
              </div>
              <p className="text-lg font-medium whitespace-pre-wrap mb-6">{currentMCQ.question}</p>

              <div className="space-y-3">
                {currentMCQ.options.map((option, index) => {
                  const isSelected = selectedAnswer === index;
                  const isCorrect = index === currentMCQ.correct;
                  const showResult = showExplanation;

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
                      disabled={showExplanation}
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
            </Card>

            {showExplanation && (
              <Card className="mb-6 border-success/20 bg-success/5">
                <div className="flex items-start gap-3">
                  <div className="p-1.5 rounded-full bg-success/10 text-success mt-0.5">
                    <Check className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-sm font-medium text-success mb-1">Explanation</p>
                    <p className="text-sm text-secondary">{currentMCQ.explanation}</p>
                  </div>
                </div>
              </Card>
            )}

            <div className="flex justify-between gap-4">
              <Button variant="outline" onClick={handlePrevious} disabled={currentIndex === 0}>
                <ChevronLeft className="w-4 h-4 mr-2" />
                Previous
              </Button>
              <Button variant="primary" onClick={handleNext} disabled={currentIndex === totalMCQs - 1}>
                Next
                <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
