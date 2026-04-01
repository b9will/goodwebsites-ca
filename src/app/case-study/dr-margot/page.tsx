"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { Smiley } from "@/components/ui/Smiley";
import { useFadeUp, useStaggerChildren, useCountUp } from "@/lib/animations";

export default function DrMargotCaseStudy() {
  const metricsRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const galleryRef = useStaggerChildren<HTMLDivElement>(":scope > div");
  const ctaRef = useFadeUp<HTMLDivElement>();
  const bookingsRef = useCountUp<HTMLSpanElement>(3, "x");
  const rankRef = useCountUp<HTMLSpanElement>(1, "");

  return (
    <>
      {/* Hero */}
      <Section bg="secondary-container" className="relative">
        <Smiley
          size={250}
          opacity={8}
          className="absolute top-10 right-10 hidden md:block"
        />
        <div className="max-w-3xl">
          <span className="inline-block px-4 py-1.5 mb-6 rounded-pill bg-white/40 text-on-surface-variant text-sm font-bold tracking-widest uppercase">
            Case Study
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-[1.1] text-on-surface">
            Dr. Margot Lestrade{" "}
            <span className="text-primary italic">ND</span>
          </h1>
          <p className="text-xl text-on-surface-variant max-w-xl leading-relaxed">
            How we helped a Toronto naturopath triple her bookings and rank #1
            on Google for her core search terms.
          </p>
        </div>
      </Section>

      {/* Results Metrics */}
      <section className="px-6 lg:px-8 -mt-16 relative z-20">
        <div
          ref={metricsRef}
          className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          <div className="bg-primary-container rounded-xl p-10 text-center" style={{ borderRadius: "2rem" }}>
            <span ref={bookingsRef} className="text-6xl md:text-7xl font-black block mb-2 text-on-primary-container">
              3x
            </span>
            <p className="text-lg font-bold text-on-primary-container/70">
              Patient Bookings
            </p>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-10 text-center shadow-lg" style={{ borderRadius: "2rem" }}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <span className="text-3xl font-black text-primary">#</span>
              <span ref={rankRef} className="text-6xl md:text-7xl font-black">
                1
              </span>
            </div>
            <p className="text-lg font-bold text-on-surface-variant">
              Google Ranking
            </p>
          </div>
        </div>
      </section>

      {/* The Challenge */}
      <Section bg="surface">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
              The Challenge
            </span>
            <h2 className="text-4xl font-black mb-6">
              A great practice, hidden online.
            </h2>
            <p className="text-lg text-on-surface-variant leading-relaxed mb-4">
              Dr. Margot had been practicing naturopathic medicine in Toronto for
              years with a growing patient base through word-of-mouth. But her
              website was a DIY template that didn&apos;t reflect her expertise or
              convert visitors into patients.
            </p>
            <p className="text-lg text-on-surface-variant leading-relaxed">
              She was invisible on Google, her booking system was disconnected,
              and potential patients were choosing competitors with better online
              presence.
            </p>
          </div>
          <div>
            {/* TODO: Replace placeholder */}
            <img
              src="https://placehold.co/600x400/fcd5a8/1b1c19?text=Before"
              alt="Dr. Margot's old website"
              className="w-full rounded-xl"
              style={{ borderRadius: "2rem" }}
            />
          </div>
        </div>
      </Section>

      {/* The Solution */}
      <Section bg="surface-container-low">
        <div className="text-center mb-16">
          <span className="text-primary font-black tracking-widest uppercase text-sm block mb-4">
            The Solution
          </span>
          <h2 className="text-4xl md:text-5xl font-black tracking-tight">
            A site built for patients.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <div className="bg-surface-container-lowest rounded-xl p-8" style={{ borderRadius: "2rem" }}>
            <div className="w-14 h-14 bg-candy-mint rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-2xl text-candy-mint-text">
                calendar_month
              </span>
            </div>
            <h3 className="text-xl font-bold mb-3">Jane App Integration</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Seamless booking directly from the website. Patients can book,
              reschedule, and manage appointments without leaving the site.
            </p>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-8" style={{ borderRadius: "2rem" }}>
            <div className="w-14 h-14 bg-candy-sky rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-2xl text-candy-sky-text">
                search
              </span>
            </div>
            <h3 className="text-xl font-bold mb-3">Local SEO Strategy</h3>
            <p className="text-on-surface-variant leading-relaxed">
              Condition-specific pages, Google Business optimization, and
              technical SEO that pushed Dr. Margot to the top of local results.
            </p>
          </div>
          <div className="bg-surface-container-lowest rounded-xl p-8" style={{ borderRadius: "2rem" }}>
            <div className="w-14 h-14 bg-candy-lavender rounded-full flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-2xl text-candy-lavender-text">
                brush
              </span>
            </div>
            <h3 className="text-xl font-bold mb-3">Brand-First Design</h3>
            <p className="text-on-surface-variant leading-relaxed">
              A warm, professional design that reflects Dr. Margot&apos;s approach
              to care &mdash; approachable, knowledgeable, and trustworthy.
            </p>
          </div>
        </div>
      </Section>

      {/* Site Gallery */}
      <Section bg="surface">
        <div
          ref={galleryRef}
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {/* TODO: Replace placeholders */}
          <BrowserMockup
            src="https://placehold.co/800x600/d5e4f8/1b1c19?text=Homepage"
            alt="Dr. Margot homepage"
          />
          <BrowserMockup
            src="https://placehold.co/800x600/fcd5a8/1b1c19?text=Services+Page"
            alt="Dr. Margot services page"
          />
        </div>
      </Section>

      {/* Testimonial */}
      <Section bg="tertiary-container">
        <div className="max-w-3xl mx-auto text-center relative">
          <Smiley
            size={80}
            opacity={20}
            className="absolute -top-4 -left-12 hidden md:block"
          />
          <blockquote className="text-2xl md:text-3xl font-bold leading-relaxed mb-8">
            &ldquo;Good Websites didn&apos;t just build me a site &mdash; they
            built me a practice growth engine. My bookings tripled and I finally
            feel like my online presence matches my expertise.&rdquo;
          </blockquote>
          <div>
            <p className="font-bold text-lg">Dr. Margot Lestrade, ND</p>
            <p className="text-on-surface-variant">Toronto, Ontario</p>
          </div>
        </div>
      </Section>

      {/* CTA */}
      <Section bg="primary-container">
        <div ref={ctaRef} className="text-center py-8 md:py-16 relative">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight mb-6 text-on-primary-container">
            Want results like this?
          </h2>
          <p className="text-xl text-on-primary-container/70 mb-10 max-w-2xl mx-auto">
            Let&apos;s talk about how we can help your practice grow.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Button variant="dark" href="/contact" className="text-lg px-10 py-5">
              Get Started
            </Button>
            <Button variant="outline" href="/for/naturopaths" className="text-lg px-10 py-5">
              For Naturopaths
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
}
