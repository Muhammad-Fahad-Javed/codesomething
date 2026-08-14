// src/data/projects.ts
export interface Project {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  category: string;
  slug: string;
  concepts: string[];
  image?: string;
  estimatedTime: string;
}

export const projects: Project[] = [
  {
    id: 'calculator',
    title: 'Calculator',
    description: 'Build a simple calculator that performs basic arithmetic operations.',
    difficulty: 'Beginner',
    category: 'beginner',
    slug: 'calculator',
    concepts: ['Functions', 'Conditionals', 'User Input'],
    estimatedTime: '2 hours',
  },
  {
    id: 'number-guessing',
    title: 'Number Guessing Game',
    description: 'Create a game where the user guesses a random number.',
    difficulty: 'Beginner',
    category: 'beginner',
    slug: 'number-guessing',
    concepts: ['Random Number Generation', 'Loops', 'Conditionals'],
    estimatedTime: '2.5 hours',
  },
  {
    id: 'student-grading',
    title: 'Student Grading System',
    description: 'Build a system that calculates and manages student grades.',
    difficulty: 'Beginner',
    category: 'beginner',
    slug: 'student-grading',
    concepts: ['Arrays', 'Functions', 'File I/O'],
    estimatedTime: '3 hours',
  },
  {
    id: 'banking',
    title: 'Simple Banking Program',
    description: 'Create a simple banking system with deposits and withdrawals.',
    difficulty: 'Beginner',
    category: 'beginner',
    slug: 'banking',
    concepts: ['Classes', 'Objects', 'Data Management'],
    estimatedTime: '3 hours',
  },
  {
    id: 'student-management',
    title: 'Student Management System',
    description: 'Build a comprehensive student management system with CRUD operations.',
    difficulty: 'Intermediate',
    category: 'intermediate',
    slug: 'student-management',
    concepts: ['OOP', 'File Handling', 'Data Structures'],
    estimatedTime: '6 hours',
  },
];
