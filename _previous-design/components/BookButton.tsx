import Link from "next/link";

type Props = {
  children?: React.ReactNode;
  variant?: "solid" | "outline" | "light";
  className?: string;
  /** Optional treatment slug, passed to the booking page for context. */
  service?: string;
};

const styles = {
  solid: "bg-fjord text-mist hover:bg-fjord-deep",
  outline: "border border-fjord/30 text-fjord hover:border-fjord hover:bg-white",
  light: "bg-aspen text-fjord-deep hover:bg-aspen-light",
};

export function BookButton({ children = "Book a session", variant = "solid", className = "", service }: Props) {
  const href = service ? `/booking?treatment=${service}` : "/booking";
  return (
    <Link
      href={href}
      className={`inline-flex items-center justify-center rounded-soft px-6 py-3.5 text-[0.95rem] font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.98] ${styles[variant]} ${className}`}
    >
      {children}
    </Link>
  );
}
