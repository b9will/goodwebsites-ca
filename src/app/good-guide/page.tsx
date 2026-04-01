"use client";

import Image from "next/image";
import Link from "next/link";
import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Smiley } from "@/components/ui/Smiley";
import { useStaggerChildren, useFadeUp } from "@/lib/animations";

const categories = [
  {
    name: "Design",
    description: "Tips on making your site beautiful and brand-aligned.",
    color: "bg-candy-lavender text-candy-lavender-text",
    icon: "brush",
  },
  {
    name: "Growth",
    description: "SEO, marketing, and strategies to get more customers.",
    color: "bg-candy-mint text-candy-mint-text",
    icon: "trending_up",
  },
  {
    name: "Tech",
    description: "Performance, hosting, security, and the technical side.",
    color: "bg-candy-coral text-candy-coral-text",
    icon: "code",
  },
];

const articles = [
  {
    title: "5 Things Your Small Business Website is Missing",
    excerpt: "Most small business websites leave money on the table. Here are the five things you can fix today.",
    category: "Growth",
    image: "https://placehold.co/600x400/d1fae5/065f46?text=5+Things",
    date: "Mar 2026",
    featured: true,
  },
  {
    title: "Why Your Website Speed Matters More Than You Think",
    excerpt: "Every second counts. Here's how page speed affects your bottom line.",
    category: "Tech",
    image: "https://placehold.co/600x400/fee2e2/991b1b?text=Speed",
    date: "Mar 2026",
  },
  {
    title: "The Trade Pro's Guide to Getting Found on Google",
    excerpt: "Local SEO tips specifically for plumbers, electricians, and contractors.",
    category: "Growth",
    image: "https://placehold.co/600x400/d5e4f8/1b1c19?text=Trade+SEO",
    date: "Feb 2026",
  },
  {
    title: "Good Design is Good Business",
    excerpt: "How investing in design pays dividends in customer trust and conversions.",
    category: "Design",
    image: "https://placehold.co/600x400/f3e8ff/6b21a8?text=Design",
    date: "Feb 2026",
  },
  {
    title: "Naturopath Website Essentials: What Patients Actually Look For",
    excerpt: "A deep dive into what makes a naturopath website convert visitors to patients.",
    category: "Growth",
    image: "https://placehold.co/600x400/fcd5a8/1b1c19?text=ND+Guide",
    date: "Jan 2026",
  },
  {
    title: "SSL, HTTPS, and Why Your Site Needs Both",
    excerpt: "A plain-English guide to website security for business owners.",
    category: "Tech",
    image: "https://placehold.co/600x400/e0f2fe/075985?text=Security",
    date: "Jan 2026",
  },
];

export default function GoodGuidePage() {
  const categoriesRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const articlesRef = useStaggerChildren<HTMLDivElement>(":scope > a");
  const ctaRef = useFadeUp<HTMLDivElement>();

  const featured = articles.find((a) => a.featured);
  const rest = articles.filter((a) => !a.featured);

  return (
    <>
      {/* Hero / Featured Article */}
      <Section bg="surface-container-low">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-4 py-1.5 mb-6 rounded-pill bg-primary-container/40 text-on-surface-variant text-sm font-bold tracking-widest uppercase">
              The Good Guide
            </span>
            <h1 className="text-5xl md:text-6xl font-extrabold tracking-tight mb-6 leading-[1.1] text-on-surface">
              {featured?.title}
            </h1>
            <p className="text-xl text-on-surface-variant leading-relaxed mb-8">
              {featured?.excerpt}
            </p>
            <div className="flex items-center gap-4 mb-8">
              <span className="px-3 py-1 rounded-pill bg-candy-mint text-candy-mint-text text-xs font-bold">
                {featured?.category}
              </span>
              <span className="text-on-surface-variant text-sm">
                {featured?.date}
              </span>
            </div>
            <Button variant="dark" href="#">
              Read Article
            </Button>
          </div>
          <div>
            {/* TODO: Replace placeholder */}
            <img
              src={featured?.image}
              alt={featured?.title}
              className="w-full rounded-xl"
              style={{ borderRadius: "2rem" }}
            />
          </div>
        </div>
      </Section>

      {/* Categories */}
      <Section bg="surface">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">
            Browse by Topic
          </h2>
        </div>

        <div
          ref={categoriesRef}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {categories.map((cat) => (
            <div
              key={cat.name}
              className={`${cat.color} rounded-xl p-10 hover:scale-[1.02] transition-transform duration-500 cursor-pointer`}
              style={{ borderRadius: "2rem" }}
            >
              <span className="material-symbols-outlined text-4xl mb-4 block">
                {cat.icon}
              </span>
              <h3 className="text-2xl font-black mb-2">{cat.name}</h3>
              <p className="font-medium opacity-80">{cat.description}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Articles Grid */}
      <Section bg="surface-container-low">
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-black tracking-tight">
            Latest Articles
          </h2>
        </div>

        <div
          ref={articlesRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {rest.map((article) => (
            <Link
              key={article.title}
              href="#"
              className="bg-surface-container-lowest rounded-xl overflow-hidden hover:translate-y-[-4px] transition-transform duration-500 block"
              style={{ borderRadius: "2rem" }}
            >
              {/* TODO: Replace placeholder */}
              <Image
                src={article.image}
                alt={article.title}
                width={600}
                height={400}
                className="w-full h-48 object-cover"
              />
              <div className="p-6">
                <div className="flex items-center gap-3 mb-3">
                  <span className="px-2.5 py-0.5 rounded-pill bg-surface-container-high text-on-surface-variant text-xs font-bold">
                    {article.category}
                  </span>
                  <span className="text-on-surface-variant text-xs">
                    {article.date}
                  </span>
                </div>
                <h3 className="text-lg font-bold mb-2">{article.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">
                  {article.excerpt}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </Section>

      {/* Newsletter CTA */}
      <section className="tonal-dark text-white">
        <div ref={ctaRef} className="max-w-7xl mx-auto px-6 lg:px-8 py-20 md:py-32 text-center relative">
          <Smiley
            size={180}
            opacity={10}
            className="absolute -top-8 -left-8 hidden md:block invert"
          />
          <h2 className="text-4xl md:text-5xl font-black tracking-tight mb-4">
            One good tip in your inbox.
          </h2>
          <p className="text-xl text-zinc-400 mb-10 max-w-xl mx-auto">
            Join our newsletter for practical tips on growing your business
            online. No spam, ever.
          </p>
          <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <input
              type="email"
              placeholder="you@example.com"
              className="flex-1 px-6 py-4 rounded-pill bg-zinc-800 text-white font-medium focus:outline-none focus:ring-2 focus:ring-primary-fixed/40"
            />
            <Button variant="primary" type="submit" className="py-4">
              Subscribe
            </Button>
          </form>
        </div>
      </section>
    </>
  );
}
