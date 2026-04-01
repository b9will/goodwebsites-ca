"use client";

import { useState } from "react";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { Smiley } from "@/components/ui/Smiley";
import { useStaggerChildren, useFadeUp } from "@/lib/animations";

const categories = [
  "All Projects",
  "Health & Wellness",
  "Trades",
  "Art & Media",
  "Retail",
];

const projects = [
  {
    title: "Dr. Margot Lestrade ND",
    category: "Health & Wellness",
    description: "A warm, conversion-focused site for a Toronto naturopath. Bookings tripled in 3 months.",
    image: "https://placehold.co/800x600/d5e4f8/1b1c19?text=Dr.+Margot",
    tags: ["Naturopath", "SEO", "Jane App"],
    featured: false,
    href: "/case-study/dr-margot",
  },
  {
    title: "Thompson Plumbing Co.",
    category: "Trades",
    description: "A professional, lead-generating site for a growing plumbing business.",
    image: "https://placehold.co/800x600/fcd5a8/1b1c19?text=Thompson+Plumbing",
    tags: ["Trades", "Lead Gen", "Local SEO"],
    featured: false,
  },
  {
    title: "Chen Wellness Studio",
    category: "Health & Wellness",
    description: "A serene, brand-first design for a holistic wellness studio.",
    image: "https://placehold.co/800x600/d1fae5/065f46?text=Chen+Wellness",
    tags: ["Wellness", "Booking", "Custom Design"],
    featured: false,
  },
  {
    title: "Tiny's General Store",
    category: "Retail",
    description: "A charming e-commerce presence for a beloved local shop. Featured in BlogTO.",
    image: "https://placehold.co/800x600/f3e8ff/6b21a8?text=Tiny's+General",
    tags: ["Retail", "E-Commerce", "Brand"],
    featured: true,
  },
  {
    title: "Northside Electric",
    category: "Trades",
    description: "Modern site for an electrical contractor. Lead generation up 200%.",
    image: "https://placehold.co/800x600/fee2e2/991b1b?text=Northside+Electric",
    tags: ["Trades", "Lead Gen"],
    featured: false,
  },
  {
    title: "Frame & Form Gallery",
    category: "Art & Media",
    description: "A minimal, gallery-forward site for a contemporary art space.",
    image: "https://placehold.co/800x600/e0f2fe/075985?text=Frame+%26+Form",
    tags: ["Art", "Gallery", "Minimal"],
    featured: false,
  },
];

export default function OurWorkPage() {
  const [activeCategory, setActiveCategory] = useState("All Projects");
  const gridRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const ctaRef = useFadeUp<HTMLDivElement>();

  const filtered =
    activeCategory === "All Projects"
      ? projects
      : projects.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <Section bg="tertiary-container">
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 mb-6 rounded-pill bg-white/40 text-on-surface-variant text-sm font-bold tracking-widest uppercase">
            Our Work
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-on-surface">
            Real sites. Real results.{" "}
            <span className="text-primary italic">Real good.</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed">
            Every project is built with purpose. Here are some of the businesses
            we&apos;ve helped grow online.
          </p>
        </div>
      </Section>

      {/* Filter + Grid */}
      <Section bg="surface">
        {/* Category Filter */}
        <div className="flex flex-wrap gap-3 mb-12">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-pill text-sm font-bold transition-all ${
                activeCategory === cat
                  ? "bg-on-surface text-surface"
                  : "bg-surface-container-high text-on-surface-variant hover:bg-surface-container-highest"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Projects Grid */}
        <div
          ref={gridRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {filtered.map((project) => (
            <div
              key={project.title}
              className={`group ${
                project.featured ? "md:col-span-2" : ""
              }`}
            >
              <div className="bg-surface-container-lowest rounded-xl overflow-hidden hover:translate-y-[-4px] transition-transform duration-500" style={{ borderRadius: "2rem" }}>
                {/* TODO: Replace placeholder */}
                <BrowserMockup
                  src={project.image}
                  alt={project.title}
                />
                <div className="p-8">
                  <div className="flex flex-wrap gap-2 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-pill bg-surface-container-high text-on-surface-variant text-xs font-bold"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-2xl font-black mb-2">{project.title}</h3>
                  <p className="text-on-surface-variant leading-relaxed">
                    {project.description}
                  </p>
                  {project.href && (
                    <Button
                      href={project.href}
                      variant="ghost"
                      className="mt-4 px-0 text-primary font-bold"
                    >
                      View Case Study &rarr;
                    </Button>
                  )}
                </div>
              </div>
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
            className="absolute -top-8 -left-8 hidden md:block"
          />
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-on-primary-container">
            Ready for your business to look this{" "}
            <span className="italic">good?</span>
          </h2>
          <p className="text-xl text-on-primary-container/70 mb-10 max-w-2xl mx-auto">
            Let&apos;s create something you&apos;re proud to share.
          </p>
          <Button variant="dark" href="/contact" className="text-lg px-10 py-5">
            Get Started
          </Button>
        </div>
      </Section>
    </>
  );
}
