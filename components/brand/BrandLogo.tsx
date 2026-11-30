import Image from "next/image";
import Link from "next/link";
import { BrandMark } from "@/components/brand/BrandMark";
import { siteConfig } from "@/lib/site-config";

type BrandLogoProps = {
  /** `dark` = light text for dark surfaces; `light` = dark text for light surfaces */
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  /** Navbar-safe: mark + wordmark only */
  compact?: boolean;
  /** Full lockup artwork (white-background JPG) */
  lockup?: boolean;
  /** Stack mark above wordmark/descriptor (best for footer) */
  stacked?: boolean;
  href?: string | null;
  className?: string;
  priority?: boolean;
  testId?: string;
};

const SIZE = {
  sm: {
    wrap: "gap-2.5",
    icon: "h-9 w-9",
    brand: "text-base leading-none tracking-tight",
    partner: "text-[11px] leading-snug",
    services: "text-[10px] leading-snug",
    stack: "gap-1.5",
    lockup: "h-40 w-auto max-w-full",
  },
  md: {
    wrap: "gap-3",
    icon: "h-12 w-12",
    brand: "text-2xl leading-none tracking-tight",
    partner: "text-[13px] leading-snug sm:text-sm",
    services: "text-[11px] leading-snug sm:text-xs",
    stack: "gap-2",
    lockup: "h-52 w-auto max-w-full",
  },
  lg: {
    wrap: "gap-3.5",
    icon: "h-14 w-14",
    brand: "text-3xl leading-none tracking-tight",
    partner: "text-sm leading-snug",
    services: "text-xs leading-snug",
    stack: "gap-2.5",
    lockup: "h-64 w-auto max-w-full",
  },
} as const;

export function BrandLogo({
  variant = "dark",
  size = "md",
  compact = false,
  lockup = false,
  stacked = false,
  href = "/",
  className = "",
  priority,
  testId,
}: BrandLogoProps) {
  const s = SIZE[size];
  const onDark = variant === "dark";
  const brandName = siteConfig.brandDisplay.toLowerCase();

  const wordmark = (
    <span
      className={`font-heading font-extrabold ${s.brand} ${
        onDark ? "text-white" : "text-ink-dark"
      }`}
    >
      {brandName}
    </span>
  );

  const details = !compact ? (
    <>
      <span
        className={`font-heading font-semibold ${s.partner} ${
          onDark ? "text-white/80" : "text-forest"
        }`}
      >
        {siteConfig.descriptor}
      </span>
      <span
        className={`inline-flex max-w-fit rounded-full px-3 py-1.5 font-sans font-medium italic text-white shadow-[0_10px_30px_-12px_rgba(56,189,248,0.55)] ${s.services}`}
        style={{ backgroundImage: "linear-gradient(90deg, #1d4ed8 0%, #38bdf8 100%)" }}
      >
        {siteConfig.tagline}
      </span>
    </>
  ) : null;

  const mark = lockup ? (
    <Image
      src="/images/brand/perfai-lockup.jpg"
      alt={`${siteConfig.brandDisplay} — ${siteConfig.descriptor}`}
      width={775}
      height={1024}
      className={`object-contain ${s.lockup} ${className}`}
      priority={priority}
    />
  ) : stacked ? (
    <span className={`flex flex-col ${s.stack} ${className}`}>
      <span className={`inline-flex items-center ${s.wrap}`}>
        <BrandMark className={`${s.icon} shrink-0 rounded-xl`} />
        {wordmark}
      </span>
      {details}
    </span>
  ) : (
    <span className={`inline-flex items-center ${s.wrap} ${className}`}>
      <BrandMark className={`${s.icon} shrink-0 rounded-xl`} />
      {compact ? (
        wordmark
      ) : (
        <span className={`flex min-w-0 flex-col justify-center ${s.stack}`}>
          {wordmark}
          {details}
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
      className="inline-flex max-w-full items-start rounded-md focus-visible:outline-2 focus-visible:outline-mint-accent"
      data-testid={testId}
      aria-label={`${siteConfig.brandDisplay} home`}
    >
      {mark}
    </Link>
  );
}
