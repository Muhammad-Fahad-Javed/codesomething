// src/app/contact/page.tsx
import { Container } from '@/components/ui/Container';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Breadcrumb } from '@/components/ui/Breadcrumb';
import { Mail, MessageSquare, Send } from 'lucide-react';

export const metadata = {
  title: 'Contact CodeSomething — Get in Touch',
  description: "Have questions about CodeSomething? Contact us and we'll get back to you.",
};

export default function ContactPage() {
  return (
    <>
      <section className="py-12 md:py-16 bg-card border-b border-border">
        <Container>
          <Breadcrumb items={[{ label: 'Contact' }]} />
          <h1 className="text-4xl md:text-5xl font-bold mt-6 mb-4">Contact Us</h1>
          <p className="text-lg text-secondary max-w-2xl">
            Have questions or feedback? We'd love to hear from you.
          </p>
        </Container>
      </section>

      <section className="py-12 md:py-16">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
            <Card>
              <h2 className="text-2xl font-semibold mb-6">Send a Message</h2>
              <form className="space-y-4">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium mb-1">
                    Your Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="block text-sm font-medium mb-1">
                    Email Address
                  </label>
                  <input
                    type="email"
                    id="email"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label htmlFor="subject" className="block text-sm font-medium mb-1">
                    Subject
                  </label>
                  <input
                    type="text"
                    id="subject"
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
                    placeholder="How can we help?"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="block text-sm font-medium mb-1">
                    Message
                  </label>
                  <textarea
                    id="message"
                    rows={5}
                    className="w-full px-4 py-2 rounded-lg border border-border bg-background focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent resize-none"
                    placeholder="Write your message here..."
                  />
                </div>
                <Button variant="primary" fullWidth>
                  <Send className="w-4 h-4 mr-2" />
                  Send Message
                </Button>
              </form>
            </Card>

            <div className="space-y-6">
              <Card>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <Mail className="w-5 h-5 text-accent" />
                  Email Us
                </h3>
                <p className="text-secondary">
                  <a href="mailto:support@codesomething.dev" className="text-accent hover:underline">
                    support@codesomething.dev
                  </a>
                </p>
              </Card>

              <Card>
                <h3 className="text-lg font-semibold mb-4 flex items-center gap-2">
                  <MessageSquare className="w-5 h-5 text-accent" />
                  Follow Us
                </h3>
                <div className="space-y-2 text-secondary">
                  <p>Stay updated on our journey:</p>
                  <div className="flex gap-4">
                    <a href="#" className="text-accent hover:underline">
                      Twitter/X
                    </a>
                    <a href="#" className="text-accent hover:underline">
                      GitHub
                    </a>
                    <a href="#" className="text-accent hover:underline">
                      YouTube
                    </a>
                  </div>
                </div>
              </Card>

              <Card>
                <h3 className="text-lg font-semibold mb-4">FAQ</h3>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="font-medium text-primary">Is CodeSomething free?</p>
                    <p className="text-secondary">Yes, CodeSomething is completely free for students and learners.</p>
                  </div>
                  <div>
                    <p className="font-medium text-primary">Do I need prior experience?</p>
                    <p className="text-secondary">No, we start from the fundamentals and build up from there.</p>
                  </div>
                </div>
              </Card>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
