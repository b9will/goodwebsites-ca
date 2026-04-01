"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { TestimonialCard } from "@/components/ui/TestimonialCard";
import { Smiley } from "@/components/ui/Smiley";
import { useFadeUp, useStaggerChildren } from "@/lib/animations";

const features = [
  {
    title: "SMS & Call Alerts",
    description: "Never miss a lead. Get instant notifications when customers reach out through your site.",
    icon: "sms",
    candy: "bg-candy-mint text-candy-mint-text",
    colSpan: "md:col-span-7",
    large: true,
  },
  {
    title: "Mobile-First Design",
    description: "Your customers are searching on their phones. Your site will look perfect on every device.",
    icon: "smartphone",
    candy: "bg-candy-sky text-candy-sky-text",
    colSpan: "md:col-span-5",
    large: false,
  },
  {
    title: "Photo Gallery",
    description: "Showcase your best work with a beautiful, easy-to-update photo gallery.",
    icon: "photo_library",
    candy: "bg-candy-coral text-candy-coral-text",
    colSpan: "md:col-span-5",
    large: false,
  },
  {
    title: "Local Map Domination",
    description: "Show up when your neighbours search. We optimize your site for local Google results.",
    icon: "map",
    candy: "bg-candy-lavender text-candy-lavender-text",
    colSpan: "md:col-span-7",
    large: true,
  },
];

const testimonials = [
  {
    quote: "My website went from embarrassing to my best marketing tool. Leads are up 200% since launch.",
    name: "Mike Thompson",
    title: "Thompson Plumbing Co.",
    image: "https://placehold.co/96x96/d5e4f8/1b1c19?text=MT",
    rating: 5,
  },
  {
    quote: "The team actually understood what a trade business needs. No fluff, just results.",
    name: "Dave Northside",
    title: "Northside Electric",
    image: "https://placehold.co/96x96/fcd5a8/1b1c19?text=DN",
    rating: 5,
  },
  {
    quote: "I get compliments on my website all the time now. It actually looks like what we do.",
    name: "Sarah McLean",
    title: "McLean Landscaping",
    image: "https://placehold.co/96x96/d1fae5/065f46?text=SM",
    rating: 5,
  },
  {
    quote: "Best investment I've made for my business. The site pays for itself every month in new jobs.",
    name: "James Park",
    title: "Park HVAC Services",
    image: "https://placehold.co/96x96/f3e8ff/6b21a8?text=JP",
    rating: 5,
  },
];

export default function ForTradesPage() {
  const featuresRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const testimonialsRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const ctaRef = useFadeUp<HTMLDivElement>();

  return (
    <>
      {/* Hero */}
      <Section bg="surface-container-low" className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 rounded-pill bg-primary-container/40 text-on-surface-variant text-sm font-bold tracking-widest uppercase">
              For Trades
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-on-surface">
              Build the online presence your{" "}
              <span className="text-primary italic">trade deserves.</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed mb-8">
              You&apos;re great at what you do. Your website should show that. We
              build professional, lead-generating sites for plumbers, electricians,
              landscapers, and every trade in between.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="dark" href="/contact" className="text-lg px-10 py-5">
                Get Started
              </Button>
              <Button variant="secondary" href="/our-work" className="text-lg px-10 py-5">
                See Our Work
              </Button>
            </div>
          </div>
          <div className="relative">
            {/* TODO: Replace placeholder */}
            <img
              src="https://placehold.co/600x500/fcd5a8/1b1c19?text=Trade+Pro"
              alt="Trade professional"
              className="w-full rounded-xl"
              style={{ borderRadius: "2rem" }}
            />
          </div>
        </div>
      </Section>

      {/* Features Bento Grid */}
      <Section bg="surface">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            Built for Trades
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Everything your business needs online.
          </h2>
        </div>

        <div
          ref={featuresRef}
          className="grid grid-cols-1 md:grid-cols-12 gap-8 items-stretch"
        >
          {features.map((item) => (
            <div
              key={item.title}
              className={`${item.colSpan} ${item.candy} ${
                item.large ? "p-12 md:p-16 min-h-[400px]" : "p-10"
              } rounded-xl flex flex-col justify-between hover:scale-[1.02] transition-transform duration-500`}
              style={{ borderRadius: "3rem" }}
            >
              <div className="w-14 h-14 md:w-16 md:h-16 bg-white/40 rounded-full flex items-center justify-center mb-6 md:mb-10">
                <span className="material-symbols-outlined text-2xl md:text-3xl">
                  {item.icon}
                </span>
              </div>
              <div>
                <h3
                  className={`${
                    item.large ? "text-3xl md:text-4xl" : "text-2xl"
                  } font-black mb-3 md:mb-4`}
                >
                  {item.title}
                </h3>
                <p
                  className={`${
                    item.large ? "text-lg md:text-xl" : "text-base"
                  } font-medium opacity-90 leading-relaxed max-w-md`}
                >
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* Testimonials */}
      <Section bg="surface-container-low">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            From the Field
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Trade pros love their sites.
          </h2>
        </div>

        <div
          ref={testimonialsRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((t) => (
            <TestimonialCard key={t.name} {...t} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="tonal-dark text-white">
        <div ref={ctaRef} className="max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-32 text-center relative">
          <Smiley
            size={180}
            opacity={10}
            className="absolute -top-8 -right-8 hidden md:block invert"
          />
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
            Ready to level up your{" "}
            <span className="italic text-primary-fixed">lead-gen?</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
            Let&apos;s build a site that works as hard as you do.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="primary" href="/contact" className="text-lg px-10 py-5">
              Get Started
            </Button>
            <Button
              variant="outline"
              href="/pricing"
              className="text-lg px-10 py-5 border-zinc-600 text-white hover:border-zinc-400"
            >
              View Pricing
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
