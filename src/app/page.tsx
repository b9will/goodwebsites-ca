"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { Smiley } from "@/components/ui/Smiley";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import {
  useHeroAnimation,
  useFadeUp,
  useStaggerChildren,
} from "@/lib/animations";

const coreStrengths = [
  {
    title: "Custom\nDesign",
    description:
      "Tailored interfaces that capture your unique brand voice and convert visitors into loyal fans.",
    icon: "brush",
    candy: "bg-candy-mint text-candy-mint-text",
    colSpan: "md:col-span-7",
    large: true,
  },
  {
    title: "Lightning Hosting",
    description:
      "Pages that load in the blink of an eye, hosted on ultra-reliable edge networks.",
    icon: "bolt",
    candy: "bg-candy-sky text-candy-sky-text",
    colSpan: "md:col-span-5",
    large: false,
  },
  {
    title: "Ongoing Support",
    description:
      "We don't just launch and leave. We're your long-term digital partners.",
    icon: "support_agent",
    candy: "bg-candy-coral text-candy-coral-text",
    colSpan: "md:col-span-5",
    large: false,
  },
  {
    title: "Local SEO",
    description:
      "Dominate your local market. We build sites that Google actually loves.",
    icon: "location_on",
    candy: "bg-candy-lavender text-candy-lavender-text",
    colSpan: "md:col-span-7",
    large: true,
  },
  {
    title: "Mobile Ready",
    description:
      "Flawless on every screen. Your site looks amazing on phones, tablets, and desktops.",
    icon: "smartphone",
    candy: "bg-primary-container text-on-primary-container",
    colSpan: "md:col-span-6",
    large: false,
  },
  {
    title: "Human Support",
    description:
      "Real humans, real conversations. No ticket queues, no chatbots.",
    icon: "person",
    candy: "bg-secondary-container text-on-secondary-container",
    colSpan: "md:col-span-6",
    large: false,
  },
];

const testimonials = [
  {
    quote:
      "Good Websites completely transformed our online presence. Our bookings tripled within three months.",
    name: "Dr. Margot Lestrade",
    title: "Naturopathic Doctor, Toronto",
    image: "https://placehold.co/96x96/fee347/1b1c19?text=ML",
    rating: 5,
  },
  {
    quote:
      "Finally, a web team that gets trades. My site looks professional and the leads keep rolling in.",
    name: "Mike Thompson",
    title: "Thompson Plumbing Co.",
    image: "https://placehold.co/96x96/d5e4f8/1b1c19?text=MT",
    rating: 5,
  },
  {
    quote:
      "The whole process was smooth and they actually listened. My site feels like me.",
    name: "Sarah Chen",
    title: "Chen Wellness Studio",
    image: "https://placehold.co/96x96/fcd5a8/1b1c19?text=SC",
    rating: 5,
  },
];

export default function HomePage() {
  const heroRef = useHeroAnimation<HTMLDivElement>();
  const strengthsRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const testimonialsRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const ctaRef = useFadeUp<HTMLDivElement>();

  return (
    <>
      {/* Hero Section */}
      <section className="bg-surface-container-low relative overflow-hidden">
        <div
          ref={heroRef}
          className="max-w-7xl mx-auto px-6 lg:px-8 pt-16 pb-24 md:pt-36 md:pb-48 relative z-10 grid lg:grid-cols-12 gap-12 items-center"
        >
          <div className="lg:col-span-7">
            <h1 data-hero-headline className="text-display mb-8 text-on-surface">
              Your business deserves a{" "}
              <span className="text-primary italic">really good</span> website.
            </h1>
            <p
              data-hero-subtext
              className="text-xl md:text-2xl mb-12 text-on-surface-variant max-w-xl font-medium leading-relaxed"
            >
              We build high-performance, beautiful websites for modern
              businesses. No templates, no fluff &mdash; just pure soul and
              strategy.
            </p>
            <div data-hero-cta className="flex flex-wrap gap-6">
              <Button variant="dark" href="/our-work" className="text-lg px-10 py-5">
                View our work
              </Button>
              <Button variant="secondary" href="/contact" className="text-lg px-10 py-5">
                Free Audit
              </Button>
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-12 lg:mt-0">
            {/* Blob */}
            <div className="blob absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[120%] h-[120%] bg-primary-container/60 -z-10" />

            {/* Smiley */}
            <div
              data-hero-smiley
              className="absolute -top-10 -right-4 w-24 h-24 bg-surface text-primary rounded-full flex items-center justify-center shadow-2xl z-20"
            >
              <Smiley size={64} rotate />
            </div>

            {/* Browser Mockup */}
            <div data-hero-visual>
              {/* TODO: Replace placeholder */}
              <BrowserMockup
                src="https://placehold.co/800x600/fbf9f4/1b1c19?text=Your+Next+Website"
                alt="Website mockup preview"
                rotate
              />
            </div>
          </div>
        </div>
      </section>

      {/* Core Strengths */}
      <Section bg="surface">
        <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div className="max-w-2xl">
            <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
              Core Strengths
            </span>
            <h2 className="text-5xl md:text-7xl font-black text-on-surface leading-[0.9] tracking-tighter">
              Better by design,
              <br />
              faster by nature.
            </h2>
          </div>
          <Smiley size={120} opacity={10} className="hidden md:block" />
        </div>

        <div
          ref={strengthsRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch"
        >
          {coreStrengths.map((item) => (
            <div
              key={item.title}
              className={`${item.colSpan} ${item.candy} ${
                item.large ? "p-12 md:p-16 min-h-[500px]" : "p-12"
              } rounded-xl flex flex-col justify-between hover:scale-[1.02] transition-transform duration-500`}
              style={{ borderRadius: "3rem" }}
            >
              <div className="w-16 h-16 md:w-20 md:h-20 bg-white/40 rounded-full flex items-center justify-center mb-8 md:mb-12">
                <span className="material-symbols-outlined text-3xl md:text-4xl">
                  {item.icon}
                </span>
              </div>
              <div>
                <h3
                  className={`${
                    item.large ? "text-4xl md:text-5xl" : "text-3xl"
                  } font-black mb-4 md:mb-6 whitespace-pre-line`}
                >
                  {item.title}
                </h3>
                <p
                  className={`${
                    item.large ? "text-xl md:text-2xl" : "text-lg"
                  } font-medium opacity-90 leading-relaxed max-w-md`}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Social Proof */}
      <Section bg="surface-container-low">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            Testimonials
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Don&apos;t take our word for it.
          </h2>
        </div>

        <div
          ref={testimonialsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </Section>

      {/* CTA Banner */}
      <Section bg="primary-container">
        <div ref={ctaRef} className="text-center py-8 md:py-16 relative">
          <Smiley
            size={200}
            opacity={15}
            className="absolute -top-10 -right-10 hidden md:block"
          />
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-on-primary-container">
            Ready to build something <span className="italic">good?</span>
          </h2>
          <p className="text-xl text-on-primary-container/70 mb-10 max-w-2xl mx-auto">
            Let&apos;s talk about your business, your goals, and how we can help
            you grow online.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="dark" href="/contact" className="text-lg px-10 py-5">
              Get Started
            </Button>
            <Button variant="outline" href="/pricing" className="text-lg px-10 py-5">
              View Pricing
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
