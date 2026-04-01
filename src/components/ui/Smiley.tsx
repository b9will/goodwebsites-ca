import Image from "next/image";

interface SmileyProps {
  size?: number;
  className?: string;
  rotate?: boolean;
  opacity?: number;
}

export function Smiley({
  size = 64,
  className = "",
  rotate = false,
  opacity = 100,
}: SmileyProps) {
  return (
    <div
      className={`pointer-events-none ${rotate ? "rotate-slow" : ""} ${className}`}
      style={{ opacity: opacity / 100 }}
    >
      <Image
        src="/smiley.svg"
        alt=""
        width={size}
        height={size}
        className="w-full h-full"
        aria-hidden="true"
      />
    </div>
  );
}
