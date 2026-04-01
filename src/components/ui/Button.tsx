import Link from "next/link";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "dark";

interface ButtonProps {
  children: React.ReactNode;
  variant?: ButtonVariant;
  href?: string;
  className?: string;
  type?: "button" | "submit";
  onClick?: () => void;
}

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "btn-gradient text-on-primary-fixed font-bold shadow-md hover:shadow-lg",
  secondary:
    "bg-surface-container-lowest text-on-surface font-bold border-2 border-on-surface/5 hover:bg-surface-container",
  outline:
    "bg-transparent text-on-surface font-bold border-2 border-on-surface/20 hover:border-on-surface/40",
  ghost:
    "bg-transparent text-on-surface font-bold hover:bg-surface-container",
  dark:
    "bg-on-surface text-surface font-extrabold shadow-xl hover:scale-105",
};

export function Button({
  children,
  variant = "primary",
  href,
  className = "",
  type = "button",
  onClick,
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center px-8 py-3.5 rounded-pill text-sm tracking-tight active:scale-95 transition-all duration-300";
  const styles = `${baseStyles} ${variantStyles[variant]} ${className}`;

  if (href) {
    return (
      <Link href={href} className={styles}>
        {children}
      </Link>
    );
  }

  return (
    <button type={type} onClick={onClick} className={styles}>
      {children}
    </button>
  );
}
