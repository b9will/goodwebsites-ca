"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { PricingCard } from "@/components/ui/PricingCard";
import { Smiley } from "@/components/ui/Smiley";
import { useFadeUp, useStaggerChildren } from "@/lib/animations";

const features = [
  {
    title: "Jane App Integration",
    description: "Seamless booking integration with Jane App. Patients book directly from your site.",
    icon: "calendar_month",
    candy: "bg-candy-mint text-candy-mint-text",
    colSpan: "md:col-span-7",
    large: true,
  },
  {
    title: "Condition Focus Pages",
    description: "SEO-optimized pages for each condition you treat. Patients find you when searching their symptoms.",
    icon: "health_and_safety",
    candy: "bg-candy-sky text-candy-sky-text",
    colSpan: "md:col-span-5",
    large: false,
  },
  {
    title: "Fullscript Ready",
    description: "Integrate your Fullscript dispensary directly into your website for easy patient access.",
    icon: "medication",
    candy: "bg-candy-coral text-candy-coral-text",
    colSpan: "md:col-span-5",
    large: false,
  },
  {
    title: "98+ Performance",
    description: "Lightning-fast page loads that Google rewards with higher rankings. Your site will outperform the competition.",
    icon: "speed",
    candy: "bg-candy-lavender text-candy-lavender-text",
    colSpan: "md:col-span-7",
    large: true,
  },
];

const plans = [
  {
    name: "Landing Page",
    price: 99,
    description: "Perfect for new grads starting their practice.",
    features: [
      "Single Page Layout",
      "Jane App Integration",
      "Mobile Responsive",
      "Contact Form",
      "SSL Security",
    ],
    excluded: ["Condition Pages", "Advanced SEO"],
    ctaLabel: "Start Small",
  },
  {
    name: "Micro-Site",
    price: 199,
    description: "A complete digital home for your practice.",
    features: [
      "Up to 5 Pages",
      "Jane App Integration",
      "Condition Focus Pages",
      "Fullscript Integration",
      "Basic SEO Setup",
      "Mobile Responsive",
    ],
    highlighted: true,
    ctaLabel: "Get Started",
  },
  {
    name: "SEO Authority",
    price: 399,
    description: "Dominate local search and grow your patient base.",
    features: [
      "Up to 10 Pages",
      "Advanced Local SEO",
      "Google Business Integration",
      "Jane App Integration",
      "Fullscript Integration",
      "Monthly Reports",
      "Priority Support",
    ],
    ctaLabel: "Go All In",
  },
];

export default function ForNaturopathsPage() {
  const featuresRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const pricingRef = useStaggerChildren<HTMLDivElement>(":scope > div", 0.2);
  const ctaRef = useFadeUp<HTMLDivElement>();

  return (
    <>
      {/* Hero */}
      <Section bg="surface-container-low" className="relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 rounded-pill bg-primary-container/40 text-on-surface-variant text-sm font-bold tracking-widest uppercase">
              For Naturopaths
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-on-surface">
              Build the online home your{" "}
              <span className="text-primary italic">practice deserves.</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed mb-8">
              You became an ND to help people heal. We build the website that
              helps them find you. Jane App, Fullscript, and SEO built in from
              day one.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="dark" href="/contact" className="text-lg px-10 py-5">
                Get Started
              </Button>
              <Button variant="secondary" href="/case-study/dr-margot" className="text-lg px-10 py-5">
                See a Case Study
              </Button>
            </div>
          </div>
          <div className="relative">
            {/* TODO: Replace placeholder */}
            <img
              src="https://placehold.co/600x500/d5e4f8/1b1c19?text=ND+Practice"
              alt="Naturopathic practice"
              className="w-full rounded-xl"
              style={{ borderRadius: "2rem" }}
            />
          </div>
        </div>
      </Section>

      {/* New Grad Grace Period */}
      <Section bg="primary-container">
        <div className="text-center py-4">
          <Smiley size={60} className="mx-auto mb-4" />
          <h2 className="text-3xl md:text-4xl font-black mb-4 text-on-primary-container">
            New Grad? Your first 60 days are on us.
          </h2>
          <p className="text-lg text-on-primary-container/70 max-w-2xl mx-auto mb-6">
            We know starting a practice is expensive. New ND grads get 60 days
            free on any plan. No strings attached.
          </p>
          <Button variant="dark" href="/contact">
            Claim Your Grace Period
          </Button>
        </div>
      </Section>

      {/* Features Bento Grid */}
      <Section bg="surface">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            Built for NDs
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Everything your practice needs.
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

      {/* Pricing */}
      <Section bg="surface-container-low">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            Pricing
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Plans built for practitioners.
          </h2>
        </div>

        <div
          ref={pricingRef}
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {plans.map((plan) => (
            <PricingCard key={plan.name} {...plan} />
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section bg="primary-container">
        <div ref={ctaRef} className="text-center py-8 md:py-16 relative">
          <Smiley
            size={180}
            opacity={15}
            className="absolute -bottom-8 -right-8 hidden md:block"
          />
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-on-primary-container">
            Ready to grow your{" "}
            <span className="italic">practice?</span>
          </h2>
          <p className="text-xl text-on-primary-container/70 mb-10 max-w-2xl mx-auto">
            Let&apos;s build a website that brings the right patients to your
            door.
          </p>
          <Button variant="dark" href="/contact" className="text-lg px-10 py-5">
            Get Started
          </Button>
        </div>
      </Section>
    </>
  );
}
