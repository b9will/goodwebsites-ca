import Link from "next/link";
import Image from "next/image";

const footerLinks = {
  explore: [
    { href: "/how-it-works", label: "How It Works" },
    { href: "/our-work", label: "Our Work" },
    { href: "/pricing", label: "Pricing" },
    { href: "/good-guide", label: "Good Guide" },
  ],
  industries: [
    { href: "/for/trades", label: "For Trades" },
    { href: "/for/naturopaths", label: "For Naturopaths" },
    { href: "/case-study/dr-margot", label: "Case Study" },
  ],
  company: [
    { href: "/our-story", label: "Our Story" },
    { href: "/contact", label: "Contact" },
    { href: "/design-system", label: "Design System" },
  ],
};

export function Footer() {
  return (
    <footer className="tonal-dark text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/smiley.svg"
                alt="Good Websites"
                width={48}
                height={48}
                className="w-12 h-12 text-primary-fixed invert"
              />
            </Link>
            <p className="text-zinc-400 text-sm leading-relaxed mb-6">
              High-performance, beautiful websites for modern businesses. Built
              with soul in Toronto.
            </p>
            <p className="text-zinc-500 text-xs">
              &copy; {new Date().getFullYear()} Good Websites. All rights
              reserved.
            </p>
          </div>

          {/* Explore */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-primary-fixed mb-6">
              Explore
            </h3>
            <ul className="space-y-3">
              {footerLinks.explore.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 text-sm hover:text-white transition-all duration-200 footer-link inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Industries */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-primary-fixed mb-6">
              Industries
            </h3>
            <ul className="space-y-3">
              {footerLinks.industries.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 text-sm hover:text-white transition-all duration-200 footer-link inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold tracking-widest uppercase text-primary-fixed mb-6">
              Company
            </h3>
            <ul className="space-y-3">
              {footerLinks.company.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-zinc-400 text-sm hover:text-white transition-all duration-200 footer-link inline-block"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-zinc-800 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-zinc-500 text-xs">
            Built with soul in Toronto, Canada.
          </p>
          <div className="flex items-center gap-6">
            <Link
              href="/privacy"
              className="text-zinc-500 text-xs hover:text-zinc-300 transition-colors"
            >
              Privacy Policy
            </Link>
            <Link
              href="/terms"
              className="text-zinc-500 text-xs hover:text-zinc-300 transition-colors"
            >
              Terms of Service
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
