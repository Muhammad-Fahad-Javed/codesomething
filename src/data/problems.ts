// src/data/problems.ts
export interface Problem {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  topic: string;
  slug: string;
  category: string;
  examples?: Array<{
    input: string;
    output: string;
    explanation?: string;
  }>;
  constraints?: string[];
  hints?: string[];
}

export const problems: Problem[] = [
  {
    id: 'find-largest',
    title: 'Find the Largest Number',
    description: 'Given three numbers, find the largest among them.',
    difficulty: 'Easy',
    topic: 'Conditions',
    slug: 'find-largest',
    category: 'problems',
    examples: [
      {
        input: '5 10 3',
        output: '10',
        explanation: '10 is the largest number among 5, 10, and 3.',
      },
    ],
    constraints: ['-10^6 <= numbers <= 10^6'],
  },
  {
    id: 'reverse-string',
    title: 'Reverse a String',
    description: 'Given a string, reverse it using C++.',
    difficulty: 'Easy',
    topic: 'Strings',
    slug: 'reverse-string',
    category: 'problems',
    examples: [
      {
        input: 'hello',
        output: 'olleh',
        explanation: 'Reverse the order of characters in "hello".',
      },
    ],
    constraints: ['1 <= s.length <= 10^4'],
  },
  {
    id: 'fibonacci',
    title: 'Fibonacci Sequence',
    description: 'Generate the nth number in the Fibonacci sequence.',
    difficulty: 'Medium',
    topic: 'Recursion',
    slug: 'fibonacci',
    category: 'problems',
    examples: [
      {
        input: '5',
        output: '5',
        explanation:
          'Fibonacci(0) = 0, Fibonacci(1) = 1, Fibonacci(2) = 1, Fibonacci(3) = 2, Fibonacci(4) = 3, Fibonacci(5) = 5',
      },
    ],
    constraints: ['0 <= n <= 30'],
  },
];
