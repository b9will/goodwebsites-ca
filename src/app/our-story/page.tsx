"use client";

import Image from "next/image";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Smiley } from "@/components/ui/Smiley";
import { useFadeUp, useStaggerChildren } from "@/lib/animations";

const team = [
  {
    name: "Will Robinson",
    role: "Founder & Creative Director",
    image: "https://placehold.co/400x400/fee347/1b1c19?text=WR",
  },
  {
    name: "Team Member",
    role: "Lead Developer",
    image: "https://placehold.co/400x400/d5e4f8/1b1c19?text=TM",
  },
  {
    name: "Team Member",
    role: "Designer",
    image: "https://placehold.co/400x400/fcd5a8/1b1c19?text=TM",
  },
  {
    name: "Team Member",
    role: "Strategy & Growth",
    image: "https://placehold.co/400x400/d1fae5/065f46?text=TM",
  },
];

const pillars = [
  {
    title: "Trust First",
    description:
      "We build relationships before we build websites. Transparency and honesty are non-negotiable.",
    icon: "handshake",
  },
  {
    title: "No Ego",
    description:
      "Your business is the star. We listen first, design second, and always put your goals ahead of our preferences.",
    icon: "self_improvement",
  },
  {
    title: "Built with Soul",
    description:
      "Every site we ship has heart. We care about the craft, the details, and the impact it has on your business.",
    icon: "favorite",
  },
];

export default function OurStoryPage() {
  const teamRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const pillarsRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const ctaRef = useFadeUp<HTMLDivElement>();

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-secondary-container to-tertiary-fixed">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-32">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 mb-6 rounded-pill bg-white/40 text-on-surface-variant text-sm font-bold tracking-widest uppercase">
              Our Story
            </span>
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-on-surface">
              The Smart Friend{" "}
              <span className="text-primary italic">Philosophy.</span>
            </h1>
            <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed">
              We started Good Websites because we believe every business
              deserves a web team that feels like a friend who happens to be
              really good at this stuff.
            </p>
          </div>
        </div>
      </section>

      {/* Manifesto */}
      <Section bg="surface">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl font-black mb-8">
              We&apos;re not an agency. We&apos;re your people.
            </h2>
            <div className="space-y-6 text-lg text-on-surface-variant leading-relaxed">
              <p>
                Good Websites was born out of a frustration with the web
                industry. Too many businesses were getting sold overpriced
                templates by agencies that disappeared after launch.
              </p>
              <p>
                We wanted to do things differently. Build real relationships.
                Create genuinely beautiful, high-performing websites. And stick
                around to help businesses grow.
              </p>
              <p>
                Based in Toronto, we work with businesses across Canada and
                beyond. Our approach is simple: listen, build something great,
                and never stop caring about the result.
              </p>
            </div>
          </div>
          <div className="relative">
            <blockquote className="bg-surface-container-low p-10 rounded-xl relative" style={{ borderRadius: "2rem" }}>
              <span className="text-6xl text-primary-container font-black absolute -top-4 left-8">
                &ldquo;
              </span>
              <p className="text-2xl font-bold leading-relaxed mt-4">
                Your website should feel like the best version of your business
                &mdash; the one your customers fall in love with.
              </p>
            </blockquote>
          </div>
        </div>
      </Section>

      {/* Team */}
      <Section bg="surface-container-low">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            The Humans
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Meet the team.
          </h2>
        </div>

        <div
          ref={teamRef}
          className="grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {team.map((member) => (
            <div key={member.name} className="text-center group">
              {/* TODO: Replace placeholder */}
              <div className="relative overflow-hidden rounded-xl mb-4" style={{ borderRadius: "2rem" }}>
                <Image
                  src={member.image}
                  alt={member.name}
                  width={400}
                  height={400}
                  className="w-full aspect-square object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                />
              </div>
              <h3 className="font-bold text-lg">{member.name}</h3>
              <p className="text-on-surface-variant text-sm">{member.role}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Why the Smiley */}
      <Section bg="surface">
        <div className="text-center mb-16">
          <Smiley size={80} className="mx-auto mb-6" />
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            Why the Smiley?
          </h2>
          <p className="text-xl text-on-surface-variant mt-4 max-w-2xl mx-auto">
            It&apos;s a reminder that the web should be human. Friendly.
            Approachable. Not corporate and cold.
          </p>
        </div>

        <div
          ref={pillarsRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="bg-surface-container-lowest rounded-xl p-10 text-center hover:translate-y-[-4px] transition-transform duration-500"
              style={{ borderRadius: "2rem" }}
            >
              <div className="w-16 h-16 bg-primary-container/30 rounded-full flex items-center justify-center mx-auto mb-6">
                <span className="material-symbols-outlined text-3xl text-primary">
                  {pillar.icon}
                </span>
              </div>
              <h3 className="text-2xl font-black mb-3">{pillar.title}</h3>
              <p className="text-on-surface-variant leading-relaxed">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </Section>

      {/* Toronto Roots */}
      <Section bg="surface-container-low">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
              Toronto Roots
            </span>
            <h2 className="text-4xl font-black mb-6">
              Built in Toronto. Serving everywhere.
            </h2>
            <p className="text-xl text-on-surface-variant leading-relaxed">
              We&apos;re proud to call Toronto home. The city&apos;s diversity,
              creativity, and hustle inspire everything we do. But we work with
              businesses coast to coast &mdash; wherever there&apos;s a business
              that deserves a better website.
            </p>
          </div>
          <div className="bg-surface-container rounded-xl overflow-hidden h-80" style={{ borderRadius: "2rem" }}>
            {/* TODO: Replace with Toronto image */}
            <div className="w-full h-full flex items-center justify-center text-on-surface-variant">
              <div className="text-center">
                <span className="material-symbols-outlined text-6xl mb-4 block opacity-30">
                  location_city
                </span>
                <p className="text-sm font-medium opacity-50">Toronto, ON</p>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <section className="tonal-dark text-white">
        <div ref={ctaRef} className="max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-32 text-center relative">
          <Smiley
            size={200}
            opacity={10}
            className="absolute -top-10 -right-10 hidden md:block invert"
          />
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6">
            Ready to build something <span className="italic text-primary-fixed">good?</span>
          </h2>
          <p className="text-xl text-zinc-400 mb-10 max-w-2xl mx-auto">
            We&apos;d love to hear about your business and help you grow online.
          </p>
          <Button variant="primary" href="/contact" className="text-lg px-10 py-5">
            Get Started
          </Button>
        </div>
      </section>
    </>
  );
}
