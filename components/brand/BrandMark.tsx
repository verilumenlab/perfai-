import Image from "next/image";

/** Geometric P emblem from the PerfAI brand mark. */
export function BrandMark({ className = "" }: { className?: string }) {
  return (
    <Image
      src="/images/brand/perfai-mark.png"
      alt=""
      width={72}
      height={72}
      className={`object-contain ${className}`}
      aria-hidden
      priority
    />
  );
}
