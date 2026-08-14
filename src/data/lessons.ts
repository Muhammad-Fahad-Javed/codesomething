// src/data/lessons.ts
export interface Lesson {
  id: string;
  title: string;
  description: string;
  topic: string;
  order: number;
  slug: string;
  content?: string;
  estimatedTime?: string;
  codeExamples?: Array<{
    title: string;
    code: string;
    output?: string;
  }>;
  keyPoints?: string[];
  commonMistakes?: string[];
}

export interface Topic {
  id: string;
  title: string;
  description: string;
  slug: string;
  icon?: string;
  lessons: Lesson[];
  order: number;
}

export const topics: Topic[] = [
  {
    id: 'fundamentals',
    title: 'C++ Fundamentals',
    description: 'Master the building blocks of C++ programming.',
    slug: 'fundamentals',
    order: 1,
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to C++',
        description: 'Get started with C++ programming language.',
        topic: 'fundamentals',
        order: 1,
        slug: 'intro',
        estimatedTime: '15 min',
        keyPoints: [
          'C++ is a general-purpose programming language',
          'Created by Bjarne Stroustrup',
          'Supports both procedural and object-oriented programming',
        ],
      },
      {
        id: 'variables',
        title: 'Variables and Data Types',
        description: 'Learn about variables, data types, and basic input/output.',
        topic: 'fundamentals',
        order: 2,
        slug: 'variables',
        estimatedTime: '20 min',
        keyPoints: [
          'Variables store data in memory',
          'Common types: int, double, char, bool',
          'Use cin for input and cout for output',
        ],
      },
    ],
  },
  {
    id: 'oop',
    title: 'Object-Oriented Programming',
    description: 'Understand classes, objects, inheritance and polymorphism.',
    slug: 'oop',
    order: 2,
    lessons: [
      {
        id: 'classes',
        title: 'Classes and Objects',
        description: 'Learn how to define classes and create objects.',
        topic: 'oop',
        order: 1,
        slug: 'classes',
        estimatedTime: '25 min',
        keyPoints: [
          'A class is a blueprint for objects',
          'Objects are instances of classes',
          'Use public and private access specifiers',
        ],
      },
    ],
  },
  {
    id: 'pointers',
    title: 'Pointers & Memory',
    description: 'Understand pointers, references and memory management.',
    slug: 'pointers',
    order: 3,
    lessons: [
      {
        id: 'pointers',
        title: 'Introduction to Pointers',
        description: 'Learn what pointers are and how to use them.',
        topic: 'pointers',
        order: 1,
        slug: 'pointers',
        estimatedTime: '20 min',
        keyPoints: [
          'Pointers store memory addresses',
          'Use * to declare and dereference pointers',
          '& gets the address of a variable',
        ],
      },
    ],
  },
  {
    id: 'recursion',
    title: 'Recursion',
    description: 'Learn how recursive thinking works and when to use it.',
    slug: 'recursion',
    order: 4,
    lessons: [
      {
        id: 'intro',
        title: 'Introduction to Recursion',
        description: 'Understand the concept of recursive functions.',
        topic: 'recursion',
        order: 1,
        slug: 'intro',
        estimatedTime: '20 min',
        keyPoints: [
          'A function that calls itself',
          'Must have a base case',
          'Can solve complex problems elegantly',
        ],
      },
    ],
  },
  {
    id: 'stl',
    title: 'STL',
    description: 'Work with vectors, maps, sets and algorithms.',
    slug: 'stl',
    order: 5,
    lessons: [
      {
        id: 'vectors',
        title: 'Vectors',
        description: 'Learn about dynamic arrays using vectors.',
        topic: 'stl',
        order: 1,
        slug: 'vectors',
        estimatedTime: '20 min',
        keyPoints: [
          'Dynamic array that grows automatically',
          'Include <vector> header',
          'Common operations: push_back, size, at',
        ],
      },
    ],
  },
  {
    id: 'dsa',
    title: 'DSA',
    description: 'Build strong problem-solving fundamentals.',
    slug: 'dsa',
    order: 6,
    lessons: [
      {
        id: 'arrays',
        title: 'Arrays and Linked Lists',
        description: 'Learn about fundamental data structures.',
        topic: 'dsa',
        order: 1,
        slug: 'arrays',
        estimatedTime: '25 min',
        keyPoints: [
          'Arrays store contiguous elements',
          'Linked lists use nodes with pointers',
          'Time complexity matters',
        ],
      },
    ],
  },
];

export function getTopicBySlug(slug: string): Topic | undefined {
  return topics.find((t) => t.slug === slug);
}

export function getLessonBySlug(topicSlug: string, lessonSlug: string): Lesson | undefined {
  const topic = getTopicBySlug(topicSlug);
  return topic?.lessons.find((l) => l.slug === lessonSlug);
}
