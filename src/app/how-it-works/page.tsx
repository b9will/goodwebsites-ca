"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Accordion } from "@/components/ui/Accordion";
import { Smiley } from "@/components/ui/Smiley";
import {
  useFadeUp,
  useStaggerChildren,
  useSlideIn,
} from "@/lib/animations";

const steps = [
  {
    number: "01",
    title: "Discovery & Strategy",
    description:
      "We start with a conversation. What does your business do? Who are your customers? What are your goals? We map out a strategy that turns your vision into a clear plan.",
    image: "https://placehold.co/600x400/d5e4f8/1b1c19?text=Discovery",
  },
  {
    number: "02",
    title: "Design & Build",
    description:
      "Our team crafts a custom design tailored to your brand. No templates, no shortcuts. We build your site with clean code, fast hosting, and mobile-first thinking.",
    image: "https://placehold.co/600x400/fcd5a8/1b1c19?text=Design",
  },
  {
    number: "03",
    title: "Launch & Grow",
    description:
      "We launch your site, set up analytics, and make sure everything is running perfectly. Then we stick around to help you grow, optimize, and evolve.",
    image: "https://placehold.co/600x400/d1fae5/065f46?text=Launch",
  },
];

const features = [
  {
    title: "Custom Design",
    description: "Every pixel is crafted specifically for your brand. No cookie-cutter templates.",
    icon: "brush",
    candy: "bg-candy-mint text-candy-mint-text",
    colSpan: "md:col-span-7",
    large: true,
  },
  {
    title: "Fast Hosting",
    description: "Edge-optimized hosting. Your site loads in milliseconds, everywhere.",
    icon: "bolt",
    candy: "bg-candy-sky text-candy-sky-text",
    colSpan: "md:col-span-5",
    large: false,
  },
  {
    title: "SSL Security",
    description: "Free SSL certificates keep your site and visitors protected.",
    icon: "lock",
    candy: "bg-candy-coral text-candy-coral-text",
    colSpan: "md:col-span-5",
    large: false,
  },
  {
    title: "Local SEO",
    description: "Built with best practices that help you rank higher in your local market.",
    icon: "search",
    candy: "bg-candy-lavender text-candy-lavender-text",
    colSpan: "md:col-span-7",
    large: true,
  },
  {
    title: "Mobile Ready",
    description: "Responsive design that looks flawless on phones, tablets, and desktops.",
    icon: "smartphone",
    candy: "bg-primary-container text-on-primary-container",
    colSpan: "md:col-span-6",
    large: false,
  },
  {
    title: "Human Support",
    description: "Real people, not chatbots. We're here when you need us.",
    icon: "support_agent",
    candy: "bg-secondary-container text-on-secondary-container",
    colSpan: "md:col-span-6",
    large: false,
  },
];

const faqItems = [
  {
    question: "How long does it take to build my website?",
    answer:
      "Most projects are completed within 2-4 weeks, depending on the plan and complexity. We'll give you a clear timeline during our discovery call.",
  },
  {
    question: "Do I own my website?",
    answer:
      "Absolutely. You own all the content and design. We host and maintain it for you as part of your monthly plan, but the site is yours.",
  },
  {
    question: "Can I cancel anytime?",
    answer:
      "Yes. There are no long-term contracts. You can cancel your monthly plan at any time. We'll help you export your site if you decide to move on.",
  },
  {
    question: "What if I need changes after launch?",
    answer:
      "Small content updates are included in all plans. For larger changes or new features, we'll scope it out and give you a clear quote.",
  },
  {
    question: "Do you work with businesses outside Toronto?",
    answer:
      "Yes! We're based in Toronto but work with businesses across Canada and beyond. Everything is done remotely with clear communication.",
  },
  {
    question: "What makes Good Websites different?",
    answer:
      "We're not a template factory. Every site is custom-designed with real strategy behind it. Plus, we don't disappear after launch — we're your ongoing digital partner.",
  },
];

export default function HowItWorksPage() {
  const featuresRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const ctaRef = useFadeUp<HTMLDivElement>();
  const step1Ref = useSlideIn<HTMLDivElement>("left");
  const step2Ref = useSlideIn<HTMLDivElement>("right");
  const step3Ref = useSlideIn<HTMLDivElement>("left");
  const stepRefs = [step1Ref, step2Ref, step3Ref];

  return (
    <>
      {/* Hero */}
      <Section bg="surface-container-low">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 mb-6 rounded-pill bg-primary-container/40 text-on-surface-variant text-sm font-bold tracking-widest uppercase">
            How It Works
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-on-surface">
            Three steps.{" "}
            <span className="text-primary italic">One great website.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed">
            We keep it simple. Here&apos;s how we go from first conversation to a
            website you&apos;re proud of.
          </p>
        </div>
      </Section>

      {/* Steps */}
      <Section bg="surface">
        <div className="space-y-24">
          {steps.map((step, i) => {
            const isEven = i % 2 === 1;
            return (
              <div
                key={step.number}
                ref={stepRefs[i]}
                className={`grid grid-cols-1 lg:grid-cols-2 gap-16 items-center ${
                  isEven ? "lg:direction-rtl" : ""
                }`}
              >
                <div className={isEven ? "lg:order-2" : ""}>
                  <span className="text-7xl font-black text-primary-container/50 block mb-4">
                    {step.number}
                  </span>
                  <h2 className="text-4xl font-black mb-6">{step.title}</h2>
                  <p className="text-xl text-on-surface-variant leading-relaxed">
                    {step.description}
                  </p>
                </div>
                <div className={isEven ? "lg:order-1" : ""}>
                  {/* TODO: Replace placeholder */}
                  <img
                    src={step.image}
                    alt={step.title}
                    className="w-full rounded-xl"
                    style={{ borderRadius: "2rem" }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* Feature Bento Grid */}
      <Section bg="surface-container-low">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            What You Get
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Everything your site needs.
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

      {/* FAQ */}
      <Section bg="surface">
        <div className="max-w-3xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
              FAQ
            </span>
            <h2 className="text-4xl md:text-5xl font-black tracking-tight">
              Questions? We&apos;ve got answers.
            </h2>
          </div>

          <Accordion items={faqItems} />
        </div>
      </Section>

      {/* CTA */}
      <Section bg="primary-container">
        <div ref={ctaRef} className="text-center py-8 md:py-16 relative">
          <Smiley
            size={180}
            opacity={15}
            className="absolute -top-8 -right-8 hidden md:block"
          />
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-on-primary-container">
            Ready to get started?
          </h2>
          <p className="text-xl text-on-primary-container/70 mb-10 max-w-2xl mx-auto">
            Book a free discovery call and let&apos;s map out the perfect site for
            your business.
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
