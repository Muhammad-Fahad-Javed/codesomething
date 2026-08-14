# CodeSomething

A Next.js 14 (App Router) + TypeScript + Tailwind CSS learning platform for C++: lessons, practice problems, MCQs, dry runs, debugging challenges, projects, and a blog.

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/                  # Next.js App Router pages
│   ├── learn/            # Learning path, topics, lessons
│   ├── practice/         # Problems, MCQs, dry runs, debugging, challenges
│   ├── projects/         # Beginner/Intermediate/Advanced projects
│   ├── blog/             # Articles
│   ├── about, contact, privacy, terms, search
├── components/
│   ├── layout/           # Navbar, Footer, MobileNav
│   └── ui/                # Button, Card, Badge, Breadcrumb, CodeBlock, Search, Container
├── data/                  # Static content: lessons, problems, projects, articles
└── lib/                   # Utility functions (cn helper)
```

## Scripts

- `npm run dev` — start the development server
- `npm run build` — build for production
- `npm run start` — run the production build
- `npm run lint` — run ESLint
