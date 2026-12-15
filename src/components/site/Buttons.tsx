import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "primary-night" | "secondary-night";

const variants: Record<Variant, string> = {
  primary: "bg-action text-white hover:bg-action-hover",
  secondary: "text-action ring-1 ring-inset ring-action hover:bg-action hover:text-white",
  "primary-night": "bg-white text-black hover:bg-white/90",
  "secondary-night": "text-white ring-1 ring-inset ring-white/70 hover:bg-white hover:text-black",
};

type PillProps = {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  size?: "md" | "lg";
  className?: string;
};

function isExternal(href: string) {
  return /^(https?:|mailto:)/.test(href) || href.endsWith(".pdf");
}

/** Apple's rounded pill button */
export function Pill({ href, children, variant = "primary", size = "md", className }: PillProps) {
  const classes = cn(
    "inline-flex items-center justify-center gap-1.5 rounded-full font-medium tracking-[-0.01em] transition-colors duration-200",
    size === "lg" ? "px-6 py-3 text-[17px]" : "px-[18px] py-[9px] text-[15px]",
    variants[variant],
    className,
  );

  if (isExternal(href)) {
    return (
      <a href={href} className={classes} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}

type ChevronLinkProps = {
  href: string;
  children: React.ReactNode;
  night?: boolean;
  className?: string;
};

/** "Learn more ›" style text link */
export function ChevronLink({ href, children, night, className }: ChevronLinkProps) {
  const classes = cn(
    "group inline-flex items-center gap-1 text-[17px] tracking-[-0.01em] hover:underline",
    night ? "text-link-on-night" : "text-link",
    className,
  );
  const content = (
    <>
      {children}
      <svg
        viewBox="0 0 8 14"
        className="h-[0.72em] w-auto transition-transform duration-200 group-hover:translate-x-0.5"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.6"
        aria-hidden="true"
      >
        <path d="m1 1 6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </>
  );

  if (isExternal(href)) {
    return (
      <a href={href} className={classes} target={href.startsWith("mailto:") ? undefined : "_blank"} rel="noopener noreferrer">
        {content}
      </a>
    );
  }
  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
