import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { siteConfig } from "@/lib/site-config";

type BrandLogoProps = {
  /** `dark` = light text for dark surfaces; `light` = dark text for light surfaces */
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  /** Navbar-safe: mark + wordmark only (no tiny stacked lines) */
  compact?: boolean;
  href?: string | null;
  className?: string;
  /** Kept for API compatibility with prior Image-based logo */
  priority?: boolean;
  testId?: string;
};

const SIZE = {
  sm: {
    wrap: "gap-2",
    icon: "h-8 w-8",
    brand: "text-[15px] leading-none tracking-tight",
    partner: "text-[8px] leading-none tracking-[0.08em]",
    services: "text-[6.5px] leading-none tracking-[0.1em]",
    stack: "gap-1",
  },
  md: {
    wrap: "gap-2.5",
    icon: "h-10 w-10",
    brand: "text-lg leading-none tracking-tight",
    partner: "text-[9px] leading-none tracking-[0.08em]",
    services: "text-[7px] leading-none tracking-[0.1em]",
    stack: "gap-1",
  },
  lg: {
    wrap: "gap-3",
    icon: "h-12 w-12",
    brand: "text-xl leading-none tracking-tight",
    partner: "text-[10px] leading-none tracking-[0.08em]",
    services: "text-[7.5px] leading-none tracking-[0.1em]",
    stack: "gap-1.5",
  },
} as const;

export function BrandLogo({
  variant = "dark",
  size = "md",
  compact = false,
  href = "/",
  className = "",
  testId,
}: BrandLogoProps) {
  const s = SIZE[size];
  const onDark = variant === "dark";
  const brandName = siteConfig.brandDisplay.toLowerCase();

  const mark = (
    <span className={`inline-flex items-center ${s.wrap} ${className}`}>
      <BrandMark className={`${s.icon} shrink-0`} />
      {compact ? (
        <span
          className={`font-heading font-extrabold ${s.brand} ${
            onDark ? "text-white" : "text-ink-dark"
          }`}
        >
          {brandName}
        </span>
      ) : (
        <span className={`flex min-w-0 flex-col justify-center ${s.stack}`}>
          <span
            className={`font-heading font-extrabold ${s.brand} ${
              onDark ? "text-white" : "text-ink-dark"
            }`}
          >
            {brandName}
          </span>
          <span
            className={`font-heading font-semibold ${s.partner} ${
              onDark ? "text-mint-accent" : "text-green-primary"
            }`}
          >
            {siteConfig.descriptor}
          </span>
          <span
            className={`font-sans font-medium ${s.services} ${
              onDark ? "text-white/55" : "text-[#62766E]"
            }`}
          >
            {siteConfig.tagline}
          </span>
        </span>
      )}
    </span>
  );

  if (!href) {
    return (
      <span
        className="inline-flex"
        role="img"
        aria-label={`${siteConfig.brandDisplay} — ${siteConfig.descriptor}`}
        data-testid={testId}
      >
        {mark}
      </span>
    );
  }

  return (
    <Link
      href={href}
      className="inline-flex items-center rounded-md focus-visible:outline-2 focus-visible:outline-mint-accent"
      data-testid={testId}
      aria-label={`${siteConfig.brandDisplay} home`}
    >
      {mark}
    </Link>
  );
}
