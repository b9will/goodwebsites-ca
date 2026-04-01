"use client";

import { Section } from "@/components/ui/Section";
import { PricingCard } from "@/components/ui/PricingCard";
import { Button } from "@/components/ui/Button";
import { Smiley } from "@/components/ui/Smiley";
import { useFadeUp, useStaggerChildren } from "@/lib/animations";

const plans = [
  {
    name: "Landing Page",
    price: 99,
    description: "Perfect for targeted campaigns and simple online presence.",
    features: [
      "Single Page Layout",
      "Conversion Optimized",
      "Mobile Responsive",
      "Contact Form",
      "SSL Security",
    ],
    excluded: ["CMS Integration", "Advanced SEO", "Multiple Pages"],
    ctaLabel: "Start Small",
  },
  {
    name: "Micro-Site",
    price: 199,
    description: "A complete digital home for your brand.",
    features: [
      "Up to 5 Pages",
      "Contact Form & Maps",
      "Basic SEO Setup",
      "Mobile Responsive",
      "CMS Integration",
      "Fast Hosting",
    ],
    excluded: ["Advanced Local SEO"],
    highlighted: true,
    ctaLabel: "Get Started",
  },
  {
    name: "SEO Authority",
    price: 399,
    description: "Dominate local search results and grow your business.",
    features: [
      "Up to 10 Pages",
      "Advanced Local SEO",
      "Google Business Integration",
      "Performance Monitoring",
      "CMS Integration",
      "Priority Support",
      "Monthly Reports",
    ],
    ctaLabel: "Go All In",
  },
];

const included = [
  { icon: "design_services", title: "Custom Design", description: "No templates. Every site is built from scratch for your brand." },
  { icon: "bolt", title: "Fast Hosting", description: "Edge-optimized hosting that loads your site in milliseconds." },
  { icon: "lock", title: "SSL Security", description: "Free SSL certificates to keep your site and visitors safe." },
  { icon: "search", title: "SEO Foundations", description: "Built with clean code and best practices Google loves." },
  { icon: "smartphone", title: "Mobile Ready", description: "Flawless experience on every device, guaranteed." },
  { icon: "support_agent", title: "Human Support", description: "Real people, real conversations. We're always here." },
];

export default function PricingPage() {
  const cardsRef = useStaggerChildren<HTMLDivElement>(":scope > div", 0.2);
  const includedRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const ctaRef = useFadeUp<HTMLDivElement>();

  return (
    <>
      {/* Hero */}
      <Section bg="secondary-container" className="relative">
        <Smiley
          size={300}
          opacity={10}
          className="absolute top-0 right-0 translate-x-1/3 -translate-y-10 rotate-12 hidden md:block"
        />
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 mb-6 rounded-pill bg-white/40 text-on-surface-variant text-sm font-bold tracking-widest uppercase">
            Pricing Plans
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-on-surface">
            Simple, predictable pricing.{" "}
            <span className="text-primary italic">No hidden fees.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed">
            Choose the plan that fits your goals. Transparent monthly pricing
            designed for businesses that value quality.
          </p>
        </div>
      </Section>

      {/* Pricing Cards */}
      <section className="px-6 lg:px-8 -mt-20 relative z-20">
        <div
          ref={cardsRef}
          className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </section>

      {/* What's Included */}
      <Section bg="surface">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            Every Plan Includes
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            The good stuff, included.
          </h2>
        </div>

        <div
          ref={includedRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {included.map((item) => (
            <div
              key={item.title}
              className="bg-surface-container-lowest rounded-lg p-8 hover:translate-y-[-4px] transition-transform duration-500"
            >
              <div className="w-14 h-14 bg-primary-container/30 rounded-full flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-2xl text-primary">
                  {item.icon}
                </span>
              </div>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section bg="primary-container">
        <div ref={ctaRef} className="text-center py-8 md:py-16 relative">
          <Smiley
            size={180}
            opacity={15}
            className="absolute -bottom-8 -left-8 hidden md:block"
          />
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-on-primary-container">
            Not sure which plan? <span className="italic">Let&apos;s chat.</span>
          </h2>
          <p className="text-xl text-on-primary-container/70 mb-10 max-w-2xl mx-auto">
            Book a free discovery call and we&apos;ll help you pick the perfect
            fit for your business.
          </p>
          <Button variant="dark" href="/contact" className="text-lg px-10 py-5">
            Book a Free Call
          </Button>
        </div>
      </Section>
    </>
  );
}
