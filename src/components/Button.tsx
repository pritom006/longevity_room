import Link from "next/link";

type Props = {
  href: string;
  children: React.ReactNode;
  /** primary: cream. secondary: outline. dark: forest, for cream sections. */
  variant?: "primary" | "secondary" | "dark";
  small?: boolean;
  className?: string;
};

export function Button({ href, children, variant = "primary", small = false, className = "" }: Props) {
  return (
    <Link href={href} className={`btn btn-${variant} ${small ? "btn-sm" : ""} ${className}`}>
      {children}
    </Link>
  );
}
