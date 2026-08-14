// src/app/terms/page.tsx
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export const metadata = {
  title: 'Terms of Service | CodeSomething',
  description: "Read CodeSomething's terms of service and conditions of use.",
};

export default function TermsPage() {
  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Terms of Service' }]} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">Terms of Service</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Terms and conditions for using CodeSomething.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="max-w-3xl mx-auto prose prose-slate">
            <p className="text-secondary">Last updated: {new Date().toLocaleDateString()}</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Acceptance of Terms</h2>
            <p className="text-secondary">
              By using CodeSomething, you agree to these terms and conditions. If you do not agree,
              please do not use our platform.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Use of the Platform</h2>
            <ul className="list-disc list-inside space-y-2 text-secondary">
              <li>You must be at least 13 years old to use CodeSomething</li>
              <li>You agree to use the platform for educational purposes only</li>
              <li>You will not attempt to exploit or abuse the platform</li>
              <li>You are responsible for any content you submit</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Content and Intellectual Property</h2>
            <p className="text-secondary">
              All content on CodeSomething, including lessons, problems, articles, and code examples,
              is protected by copyright and intellectual property laws.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">User Conduct</h2>
            <ul className="list-disc list-inside space-y-2 text-secondary">
              <li>Be respectful to other users</li>
              <li>Do not post offensive or inappropriate content</li>
              <li>Use the platform for its intended educational purpose</li>
              <li>Do not attempt to bypass any platform restrictions</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Limitation of Liability</h2>
            <p className="text-secondary">
              CodeSomething is provided "as is" without warranties of any kind. We are not liable
              for any damages arising from the use of our platform.
            </p>

            <p className="text-secondary mt-8">
              For any questions about these terms, please contact us at{' '}
              <a href="mailto:legal@codesomething.dev" className="text-accent hover:underline">
                legal@codesomething.dev
              </a>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
