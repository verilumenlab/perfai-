"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Download } from "lucide-react";
import { FadeIn } from "@/components/ui/FadeIn";

const PDF_HREF = "/deck/PerfAI-Company-Deck.pdf";

/** Slide titles, used as alt text. Images live in public/deck/slide-NN.jpg. */
const SLIDES = [
  "PerfAI — AI-Powered Intelligent Building Management for Campuses",
  "Transforming Campuses into Intelligent Environments",
  "Our Vision & Mission for Modern Campuses",
  "AI-Based HVAC & Intelligent Energy Management",
  "Security, Space, Maintenance & Water Management",
  "Integrated Campus Management Architecture",
  "AI Intelligence: Traditional BMS vs. PerfAI",
  "Measurable Outcomes & Quantifiable ROI",
  "Additional Strategic & Operational Benefits",
  "Target Sectors & Campus Environments",
  "Phased Implementation & Pilot Methodology",
  "Flexible & Scalable Commercial Models",
  "The PerfAI Value Proposition",
  "Let's Build the Campus of Tomorrow with PerfAI",
];

export function DeckSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);

  const goTo = useCallback((i: number) => {
    const track = trackRef.current;
    if (!track) return;
    const clamped = Math.max(0, Math.min(SLIDES.length - 1, i));
    track.scrollTo({ left: clamped * track.clientWidth, behavior: "smooth" });
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const onScroll = () =>
      setIndex(Math.round(track.scrollLeft / Math.max(1, track.clientWidth)));
    track.addEventListener("scroll", onScroll, { passive: true });
    return () => track.removeEventListener("scroll", onScroll);
  }, []);

  function onKeyDown(e: React.KeyboardEvent<HTMLDivElement>) {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      goTo(index + 1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      goTo(index - 1);
    }
  }

  const navBtn =
    "grid h-11 w-11 place-items-center rounded-full border border-white/20 bg-bg-deep/40 text-white transition-colors hover:border-mint-accent/60 hover:text-mint-accent disabled:pointer-events-none disabled:opacity-30";

  return (
    <section
      id="presentation"
      aria-labelledby="presentation-heading"
      className="section-shell scroll-mt-24 border-t border-white/10 bg-bg-deep text-white"
    >
      <div className="section-inner">
        <FadeIn>
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="mb-2.5 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-mint-accent">
                Company presentation
              </p>
              <h2
                id="presentation-heading"
                className="font-heading text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-[1.08] tracking-[-0.02em]"
              >
                The PerfAI deck
              </h2>
              <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-white/70">
                Our platform, capabilities, ROI and rollout approach in{" "}
                {SLIDES.length} slides. Browse it here or download the PDF.
              </p>
            </div>
            <a
              href={PDF_HREF}
              download
              className="inline-flex h-11 shrink-0 items-center gap-2 self-start rounded-full bg-green-primary px-5 text-sm font-semibold text-ink-dark transition-colors duration-200 hover:bg-mint-accent sm:h-12 sm:px-6 md:self-auto"
            >
              <Download aria-hidden size={16} />
              Download PDF
            </a>
          </div>
        </FadeIn>

        <FadeIn delay={0.06}>
          <div className="mt-10">
            <div
              ref={trackRef}
              role="region"
              aria-roledescription="carousel"
              aria-label="PerfAI company presentation slides"
              tabIndex={0}
              onKeyDown={onKeyDown}
              className="flex snap-x snap-mandatory overflow-x-auto rounded-2xl border border-white/10 shadow-[0_40px_90px_-30px_rgba(0,0,0,0.85)] outline-none [scrollbar-width:none] focus-visible:ring-2 focus-visible:ring-mint-accent [&::-webkit-scrollbar]:hidden"
            >
              {SLIDES.map((title, i) => (
                <div
                  key={title}
                  role="group"
                  aria-roledescription="slide"
                  aria-label={`${i + 1} of ${SLIDES.length}`}
                  className="relative aspect-video w-full shrink-0 snap-center bg-bg-surface"
                >
                  <Image
                    src={`/deck/slide-${String(i + 1).padStart(2, "0")}.jpg`}
                    alt={`Slide ${i + 1}: ${title}`}
                    fill
                    sizes="(max-width: 1280px) 100vw, 1200px"
                    className="object-contain"
                  />
                </div>
              ))}
            </div>

            <div className="mt-5 flex items-center justify-between gap-4">
              <button
                type="button"
                onClick={() => goTo(index - 1)}
                disabled={index === 0}
                aria-label="Previous slide"
                className={navBtn}
              >
                <ChevronLeft aria-hidden size={20} />
              </button>
              <p
                aria-live="polite"
                className="font-mono text-xs tracking-[0.14em] text-white/70"
              >
                {String(index + 1).padStart(2, "0")} / {SLIDES.length}
              </p>
              <button
                type="button"
                onClick={() => goTo(index + 1)}
                disabled={index === SLIDES.length - 1}
                aria-label="Next slide"
                className={navBtn}
              >
                <ChevronRight aria-hidden size={20} />
              </button>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
