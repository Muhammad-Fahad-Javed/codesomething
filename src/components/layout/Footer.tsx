// src/components/layout/Footer.tsx
import Link from 'next/link';

export function Footer() {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container-custom py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <Link href="/" className="text-2xl font-bold text-primary tracking-tight hover:no-underline">
              Code<span className="text-accent">Something</span>
            </Link>
            <p className="mt-2 text-secondary text-sm">Code Something. Build Something.</p>
          </div>

          {/* Navigation */}
          <div>
            <h6 className="font-semibold text-primary mb-3">Navigation</h6>
            <ul className="space-y-2">
              <li>
                <Link href="/learn" className="text-secondary hover:text-primary text-sm transition-colors hover:no-underline">
                  Learn
                </Link>
              </li>
              <li>
                <Link href="/practice" className="text-secondary hover:text-primary text-sm transition-colors hover:no-underline">
                  Practice
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-secondary hover:text-primary text-sm transition-colors hover:no-underline">
                  Projects
                </Link>
              </li>
              <li>
                <Link href="/blog" className="text-secondary hover:text-primary text-sm transition-colors hover:no-underline">
                  Blog
                </Link>
              </li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h6 className="font-semibold text-primary mb-3">Company</h6>
            <ul className="space-y-2">
              <li>
                <Link href="/about" className="text-secondary hover:text-primary text-sm transition-colors hover:no-underline">
                  About
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-secondary hover:text-primary text-sm transition-colors hover:no-underline">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Legal */}
          <div>
            <h6 className="font-semibold text-primary mb-3">Legal</h6>
            <ul className="space-y-2">
              <li>
                <Link href="/privacy" className="text-secondary hover:text-primary text-sm transition-colors hover:no-underline">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-secondary hover:text-primary text-sm transition-colors hover:no-underline">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-border text-center text-secondary text-sm">
          &copy; {new Date().getFullYear()} CodeSomething. All rights reserved.
        </div>
      </div>
    </footer>
  );
}
