// src/app/not-found.tsx
import Link from 'next/link';
import { Container } from '@/components/ui/Container';
import { Button } from '@/components/ui/Button';

export default function NotFound() {
  return (
    <Container className="flex flex-col items-center justify-center min-h-[60vh] text-center py-12">
      <h1 className="text-6xl md:text-8xl font-bold text-accent mb-4">404</h1>
      <h2 className="text-2xl md:text-3xl font-semibold mb-4">Page Not Found</h2>
      <p className="text-secondary mb-8 max-w-md">
        The page you're looking for doesn't exist or has been moved.
      </p>
      <div className="flex flex-wrap gap-4 justify-center">
        <Button variant="primary" asChild>
          <Link href="/" className="hover:no-underline">
            Go Home
          </Link>
        </Button>
        <Button variant="outline" asChild>
          <Link href="/learn" className="hover:no-underline">
            Start Learning
          </Link>
        </Button>
      </div>
    </Container>
  );
}
