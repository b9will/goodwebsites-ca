import { Button } from "./Button";

interface PricingCardProps {
  name: string;
  price: number;
  description: string;
  features: string[];
  excluded?: string[];
  highlighted?: boolean;
  ctaLabel?: string;
  ctaHref?: string;
}

export function PricingCard({
  name,
  price,
  description,
  features,
  excluded = [],
  highlighted = false,
  ctaLabel = "Get Started",
  ctaHref = "/contact",
}: PricingCardProps) {
  return (
    <div
      className={`p-10 rounded-xl flex flex-col h-full transition-transform duration-500 ${
        highlighted
          ? "bg-zinc-900 text-white transform scale-105 shadow-2xl relative overflow-hidden"
          : "bg-surface-container-lowest hover:translate-y-[-8px]"
      }`}
    >
      {highlighted && (
        <div className="absolute top-6 right-6 bg-primary text-on-primary text-[0.6rem] font-black uppercase px-3 py-1 rounded-pill tracking-widest">
          Most Popular
        </div>
      )}

      <div className="mb-8">
        <h3
          className={`text-2xl font-bold mb-2 ${
            highlighted ? "text-primary-container" : ""
          }`}
        >
          {name}
        </h3>
        <p
          className={`text-sm ${
            highlighted ? "text-zinc-400" : "text-on-surface-variant"
          }`}
        >
          {description}
        </p>
      </div>

      <div className="mb-8">
        <div className="flex items-baseline">
          <span className="text-4xl font-black">${price}</span>
          <span
            className={`ml-2 ${
              highlighted ? "text-zinc-400" : "text-on-surface-variant"
            }`}
          >
            /mo
          </span>
        </div>
      </div>

      <ul className="space-y-4 mb-10 flex-grow">
        {features.map((feature) => (
          <li key={feature} className="flex items-center gap-3">
            <svg
              className={`w-5 h-5 shrink-0 ${
                highlighted ? "text-primary-container" : "text-primary"
              }`}
              fill="currentColor"
              viewBox="0 0 20 20"
            >
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                clipRule="evenodd"
              />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
        {excluded.map((feature) => (
          <li
            key={feature}
            className={`flex items-center gap-3 ${
              highlighted ? "text-zinc-600" : "text-on-surface-variant/50"
            }`}
          >
            <svg className="w-5 h-5 shrink-0" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.28 7.22a.75.75 0 00-1.06 1.06L8.94 10l-1.72 1.72a.75.75 0 101.06 1.06L10 11.06l1.72 1.72a.75.75 0 101.06-1.06L11.06 10l1.72-1.72a.75.75 0 00-1.06-1.06L10 8.94 8.28 7.22z"
                clipRule="evenodd"
              />
            </svg>
            <span>{feature}</span>
          </li>
        ))}
      </ul>

      <Button
        href={ctaHref}
        variant={highlighted ? "primary" : "outline"}
        className="w-full justify-center py-4"
      >
        {ctaLabel}
      </Button>
    </div>
  );
}
