type SectionBg =
  | "surface"
  | "surface-container-low"
  | "surface-container"
  | "primary-container"
  | "secondary-container"
  | "tertiary-container"
  | "dark"
  | "candy-mint"
  | "candy-sky"
  | "candy-coral"
  | "candy-lavender";

interface SectionProps {
  children: React.ReactNode;
  bg?: SectionBg;
  className?: string;
  id?: string;
}

const bgStyles: Record<SectionBg, string> = {
  surface: "bg-surface",
  "surface-container-low": "bg-surface-container-low",
  "surface-container": "bg-surface-container",
  "primary-container": "bg-primary-container",
  "secondary-container": "bg-secondary-container",
  "tertiary-container": "bg-tertiary-container",
  dark: "tonal-dark text-white",
  "candy-mint": "bg-candy-mint text-candy-mint-text",
  "candy-sky": "bg-candy-sky text-candy-sky-text",
  "candy-coral": "bg-candy-coral text-candy-coral-text",
  "candy-lavender": "bg-candy-lavender text-candy-lavender-text",
};

export function Section({
  children,
  bg = "surface",
  className = "",
  id,
}: SectionProps) {
  return (
    <section id={id} className={`relative px-6 lg:px-8 py-20 md:py-32 overflow-hidden ${bgStyles[bg]} ${className}`}>
      <div className="max-w-7xl mx-auto relative z-10">{children}</div>
    </section>
  );
}
