"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Smiley } from "@/components/ui/Smiley";
import { useFadeUp } from "@/lib/animations";

export default function ContactPage() {
  const formRef = useFadeUp<HTMLDivElement>();

  return (
    <>
      {/* Hero */}
      <Section bg="primary-container" className="relative">
        <Smiley
          size={250}
          opacity={10}
          className="absolute top-10 right-10 hidden md:block"
        />
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6 text-on-primary-container leading-[1.1]">
          Let&apos;s build something <span className="italic">good.</span>
        </h1>
        <p className="text-xl text-on-primary-container/70 max-w-xl">
          Ready to get started? Drop us a line and we&apos;ll get back to you
          within 24 hours.
        </p>
      </Section>

      {/* Contact Form + Info */}
      <Section bg="surface">
        <div
          ref={formRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-16"
        >
          {/* Info Column */}
          <div>
            <h2 className="text-3xl font-black mb-8">Get in touch.</h2>

            <div className="space-y-8">
              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">
                  Email Us
                </h3>
                <a
                  href="mailto:hello@goodwebsites.ca"
                  className="text-xl font-medium text-on-surface hover:text-primary transition-colors"
                >
                  hello@goodwebsites.ca
                </a>
              </div>

              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">
                  Book a Discovery Call
                </h3>
                <p className="text-on-surface-variant leading-relaxed mb-4">
                  Prefer to talk it through? Book a free 15-minute call and
                  let&apos;s figure out the best plan for your business.
                </p>
                <Button variant="outline" href="#" className="text-sm">
                  Book a Call
                </Button>
              </div>

              <div>
                <h3 className="text-sm font-bold tracking-widest uppercase text-primary mb-3">
                  Location
                </h3>
                <p className="text-on-surface-variant leading-relaxed">
                  Toronto, Ontario, Canada
                  <br />
                  Serving businesses everywhere.
                </p>
              </div>
            </div>
          </div>

          {/* Form Column */}
          <div>
            <form
              action="https://formspree.io/f/YOUR_ID"
              method="POST"
              className="space-y-6"
            >
              <div>
                <label
                  htmlFor="name"
                  className="block text-sm font-bold tracking-widest uppercase mb-2"
                >
                  Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  className="w-full px-6 py-4 bg-surface-container-high rounded-lg text-on-surface font-medium focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-sm font-bold tracking-widest uppercase mb-2"
                >
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  className="w-full px-6 py-4 bg-surface-container-high rounded-lg text-on-surface font-medium focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label
                  htmlFor="message"
                  className="block text-sm font-bold tracking-widest uppercase mb-2"
                >
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  className="w-full px-6 py-4 bg-surface-container-high rounded-lg text-on-surface font-medium focus:outline-none focus:ring-2 focus:ring-primary/40 focus:bg-surface-container-lowest transition-all resize-none"
                  placeholder="Tell us about your project..."
                />
              </div>

              <Button type="submit" variant="primary" className="w-full py-4 text-lg">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </Section>

      {/* Map Section */}
      <Section bg="surface-container-low">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl font-black mb-4">Based in Toronto.</h2>
            <p className="text-xl text-on-surface-variant leading-relaxed">
              We&apos;re a small team based in Toronto, Canada &mdash; but we work
              with businesses everywhere. Whether you&apos;re across the street or
              across the country, we&apos;ll build you something great.
            </p>
          </div>
          <div className="bg-surface-container rounded-xl overflow-hidden h-80">
            {/* TODO: Replace with actual map embed */}
            <div className="w-full h-full flex items-center justify-center text-on-surface-variant">
              <div className="text-center">
                <span className="material-symbols-outlined text-6xl mb-4 block opacity-30">
                  map
                </span>
                <p className="text-sm font-medium opacity-50">Toronto, ON</p>
              </div>
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
