import Image from "next/image";

interface BrowserMockupProps {
  src: string;
  alt: string;
  className?: string;
  rotate?: boolean;
}

export function BrowserMockup({
  src,
  alt,
  className = "",
  rotate = false,
}: BrowserMockupProps) {
  return (
    <div
      className={`relative ${
        rotate
          ? "transform rotate-6 hover:rotate-2 transition-all duration-700 hover:scale-105"
          : ""
      } drop-shadow-[0_35px_35px_rgba(0,0,0,0.15)] ${className}`}
    >
      <div className="bg-surface-container-lowest rounded-lg overflow-hidden border border-outline-variant/30">
        {/* Browser Chrome */}
        <div className="h-10 bg-surface-container-high flex items-center px-4 gap-2">
          <div className="w-3 h-3 rounded-full bg-red-400/60" />
          <div className="w-3 h-3 rounded-full bg-primary-container" />
          <div className="w-3 h-3 rounded-full bg-secondary/30" />
          <div className="flex-1 mx-4">
            <div className="h-5 bg-surface-container rounded-full max-w-xs" />
          </div>
        </div>
        {/* Content */}
        <Image
          src={src}
          alt={alt}
          width={800}
          height={600}
          className="w-full h-auto"
        />
      </div>
    </div>
  );
}
