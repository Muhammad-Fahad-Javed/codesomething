// src/app/privacy/page.tsx
import { Container } from '@/components/ui/Container';
import { Breadcrumb } from '@/components/ui/Breadcrumb';

export const metadata = {
  title: 'Privacy Policy | CodeSomething',
  description: "Read CodeSomething's privacy policy to understand how we protect your data.",
};

export default function PrivacyPage() {
  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Privacy Policy' }]} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">Privacy Policy</h1>
          <p className="text-lg text-secondary max-w-2xl">
            How we collect, use, and protect your information.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="max-w-3xl mx-auto prose prose-slate">
            <p className="text-secondary">Last updated: {new Date().toLocaleDateString()}</p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Information We Collect</h2>
            <p className="text-secondary">
              CodeSomething collects minimal information to provide and improve our services:
            </p>
            <ul className="list-disc list-inside space-y-2 text-secondary">
              <li>Account information (when you create an account)</li>
              <li>Learning progress data</li>
              <li>Usage analytics to improve the platform</li>
              <li>Contact information when you reach out to us</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 text-secondary">
              <li>To provide and maintain our services</li>
              <li>To track your learning progress</li>
              <li>To improve and personalize your experience</li>
              <li>To send you updates and relevant content (with your consent)</li>
            </ul>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Data Security</h2>
            <p className="text-secondary">
              We take data security seriously and implement industry-standard measures to
              protect your information from unauthorized access or disclosure.
            </p>

            <h2 className="text-2xl font-semibold mt-8 mb-4">Your Rights</h2>
            <ul className="list-disc list-inside space-y-2 text-secondary">
              <li>Access your data</li>
              <li>Request data deletion</li>
              <li>Opt out of communications</li>
              <li>Update your information</li>
            </ul>

            <p className="text-secondary mt-8">
              If you have any questions about this privacy policy, please contact us at{' '}
              <a href="mailto:privacy@codesomething.dev" className="text-accent hover:underline">
                privacy@codesomething.dev
              </a>
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
