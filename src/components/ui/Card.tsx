interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
}

export function Card({ children, className = "", hover = true }: CardProps) {
  return (
    <div
      className={`bg-surface-container-lowest rounded-lg p-8 shadow-[0_4px_24px_rgba(27,28,25,0.06)] ${
        hover ? "hover:translate-y-[-8px] transition-transform duration-500" : ""
      } ${className}`}
    >
      {children}
    </div>
  );
}
