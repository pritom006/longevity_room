import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  /**
   * Light world (pills): accent (forest), cream (on photos and forest panels), glass (on a photograph), ink (forest), line (outline on light).
   * Previous dark world: primary (cream), secondary (outline), dark (forest, for cream sections).
   */
  variant?: "accent" | "cream" | "glass" | "ink" | "line" | "primary" | "secondary" | "dark";
  small?: boolean;
  className?: string;
};

const pills = new Set(["accent", "cream", "glass", "ink", "line"]);

export function Button({ href, children, variant = "primary", small = false, className = "" }: Props) {
  const cls = pills.has(variant)
    ? `pill pill-${variant} ${small ? "pill-sm" : ""}`
    : `btn btn-${variant} ${small ? "btn-sm" : ""}`;
  return (
    <Link href={href} className={`${cls} ${className}`}>
      {children}
    </Link>
  );
}
