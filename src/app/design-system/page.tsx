"use client";

import { Section } from "@/components/ui/Section";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { BrowserMockup } from "@/components/ui/BrowserMockup";
import { Smiley } from "@/components/ui/Smiley";

const colors = [
  { name: "Surface", value: "#fbf9f4", text: "#1b1c19" },
  { name: "Primary Fixed", value: "#fee347", text: "#1b1c19" },
  { name: "Primary Container", value: "#f7dc41", text: "#1b1c19" },
  { name: "Secondary Container", value: "#d5e4f8", text: "#1b1c19" },
  { name: "Tertiary Container", value: "#fcd5a8", text: "#1b1c19" },
  { name: "On Surface", value: "#1b1c19", text: "#ffffff" },
  { name: "Candy Mint", value: "#d1fae5", text: "#065f46" },
  { name: "Candy Sky", value: "#e0f2fe", text: "#075985" },
  { name: "Candy Coral", value: "#fee2e2", text: "#991b1b" },
  { name: "Candy Lavender", value: "#f3e8ff", text: "#6b21a8" },
  { name: "Mint", value: "#a8e6cf", text: "#1b1c19" },
  { name: "Lavender", value: "#dcc0ff", text: "#1b1c19" },
];

export default function DesignSystemPage() {
  return (
    <>
      <Section bg="surface-container-low">
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-4">
          Design System
        </h1>
        <p className="text-xl text-on-surface-variant">
          Internal reference for the Good Websites design system.
        </p>
      </Section>

      {/* Colors */}
      <Section bg="surface">
        <h2 className="text-3xl font-black mb-8">Color Palette</h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {colors.map((c) => (
            <div key={c.name} className="text-center">
              <div
                className="w-full aspect-square rounded-lg mb-3 flex items-end p-3"
                style={{ backgroundColor: c.value, color: c.text, borderRadius: "1.5rem" }}
              >
                <span className="text-xs font-bold">{c.value}</span>
              </div>
              <p className="text-sm font-bold">{c.name}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* Typography */}
      <Section bg="surface-container-low">
        <h2 className="text-3xl font-black mb-8">Typography</h2>
        <div className="space-y-8">
          <div>
            <p className="text-sm text-on-surface-variant font-bold uppercase tracking-widest mb-2">
              Display (4.5rem)
            </p>
            <p className="text-display">
              Your business deserves a really good website.
            </p>
          </div>
          <div>
            <p className="text-sm text-on-surface-variant font-bold uppercase tracking-widest mb-2">
              Headline (2rem)
            </p>
            <p className="text-4xl font-black tracking-tight">
              Better by design, faster by nature.
            </p>
          </div>
          <div>
            <p className="text-sm text-on-surface-variant font-bold uppercase tracking-widest mb-2">
              Body Large (1.25rem)
            </p>
            <p className="text-xl text-on-surface-variant leading-relaxed max-w-2xl">
              We build high-performance, beautiful websites for modern
              businesses. No templates, no fluff — just pure soul and strategy.
            </p>
          </div>
          <div>
            <p className="text-sm text-on-surface-variant font-bold uppercase tracking-widest mb-2">
              Label (0.75rem)
            </p>
            <p className="text-xs font-bold tracking-widest uppercase text-primary">
              Core Strengths
            </p>
          </div>
        </div>
      </Section>

      {/* Buttons */}
      <Section bg="surface">
        <h2 className="text-3xl font-black mb-8">Buttons</h2>
        <div className="flex flex-wrap gap-4">
          <Button variant="primary">Primary</Button>
          <Button variant="secondary">Secondary</Button>
          <Button variant="outline">Outline</Button>
          <Button variant="ghost">Ghost</Button>
          <Button variant="dark">Dark</Button>
        </div>
      </Section>

      {/* Cards */}
      <Section bg="surface-container-low">
        <h2 className="text-3xl font-black mb-8">Cards</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <Card>
            <h3 className="text-xl font-bold mb-2">Default Card</h3>
            <p className="text-on-surface-variant">
              Cards use tonal shadows instead of borders.
            </p>
          </Card>
          <div className="bg-candy-mint text-candy-mint-text p-10 rounded-xl" style={{ borderRadius: "3rem" }}>
            <h3 className="text-xl font-black mb-2">Candy Card</h3>
            <p className="opacity-80">Bento grid candy-colored cards.</p>
          </div>
          <div className="bg-zinc-900 text-white p-10 rounded-xl">
            <h3 className="text-xl font-bold mb-2">Dark Card</h3>
            <p className="text-zinc-400">Used for highlighted pricing.</p>
          </div>
        </div>
      </Section>

      {/* Components */}
      <Section bg="surface">
        <h2 className="text-3xl font-black mb-8">Components</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-xl font-bold mb-4">Browser Mockup</h3>
            <BrowserMockup
              src="https://placehold.co/800x600/fbf9f4/1b1c19?text=Preview"
              alt="Browser mockup example"
            />
          </div>
          <div>
            <h3 className="text-xl font-bold mb-4">Smiley Variants</h3>
            <div className="flex items-center gap-8">
              <Smiley size={64} />
              <Smiley size={48} rotate />
              <Smiley size={96} opacity={20} />
            </div>
          </div>
        </div>
      </Section>

      {/* Brand */}
      <Section bg="surface-container-low">
        <h2 className="text-3xl font-black mb-8">Brand Marks</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="bg-surface-container-lowest p-12 rounded-xl text-center" style={{ borderRadius: "2rem" }}>
            <img src="/logo.svg" alt="Good Websites Logo" className="h-12 mx-auto" />
            <p className="text-sm text-on-surface-variant mt-4">Full Wordmark</p>
          </div>
          <div className="bg-surface-container-lowest p-12 rounded-xl text-center" style={{ borderRadius: "2rem" }}>
            <Smiley size={80} className="mx-auto" />
            <p className="text-sm text-on-surface-variant mt-4">Standalone Smiley</p>
          </div>
        </div>
      </Section>
    </>
  );
}
