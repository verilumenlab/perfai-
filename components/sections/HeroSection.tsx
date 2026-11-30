"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { BeachfrontHeroVisual } from "@/components/three/BeachfrontHeroVisual";
import { useStableReducedMotion } from "@/components/ui/useStableReducedMotion";
import { hero } from "@/content/home";

/** One-screen hero — no tall sticky pin (avoids empty scroll / overlap feel). */
export function HeroSection() {
  const reduce = useStableReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const [lite, setLite] = useState(false);

  useEffect(() => {
    const small = window.matchMedia("(max-width: 767px)").matches;
    const nav = navigator as Navigator & { deviceMemory?: number };
    const weak =
      (nav.hardwareConcurrency ?? 8) <= 2 || (nav.deviceMemory ?? 8) < 4;
    setLite(small || weak);
  }, []);

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  return (
    <section
      ref={ref}
      id="home"
      aria-labelledby="hero-heading"
      className="relative h-[100svh] min-h-[560px] overflow-hidden"
    >
      <BeachfrontHeroVisual
        progress={scrollYProgress}
        reduce={reduce}
        lite={lite}
      />

      <div className="relative z-10 mx-auto flex h-full max-w-[1200px] items-center px-6 pt-16 md:pt-20">
        <div className="w-full max-w-xl md:w-[60%] md:max-w-none">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.55, delay: reduce ? 0 : 0.05 }}
            className="font-heading text-[clamp(2.4rem,6vw,4.5rem)] font-extrabold leading-none tracking-[-0.04em] text-white"
          >
            {hero.brand}
          </motion.p>

          <h1
            id="hero-heading"
            className="mt-4 font-heading text-[clamp(1.35rem,3.2vw,2.35rem)] font-extrabold leading-[1.12] tracking-[-0.02em] text-white"
          >
            {hero.lines.map((line, i) => (
              <span key={line} className="block overflow-hidden pb-[0.06em]">
                <motion.span
                  initial={{ y: "105%" }}
                  animate={{ y: 0 }}
                  transition={{
                    duration: reduce ? 0 : 0.75,
                    delay: reduce ? 0 : 0.18 + i * 0.08,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className={[
                    "block",
                    i === hero.accentLineIndex ? "text-mint-accent" : "",
                  ].join(" ")}
                >
                  {line}
                </motion.span>
              </span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.45 }}
            className="mt-5 max-w-[34rem] text-[15px] leading-relaxed text-white/80 sm:text-base"
          >
            {hero.sub}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduce ? 0 : 0.6, delay: reduce ? 0 : 0.58 }}
            className="mt-7 flex flex-wrap items-center gap-3"
          >
            <Link
              href={hero.primary.href}
              className="group inline-flex h-11 items-center gap-2 rounded-full bg-green-primary px-5 text-sm font-semibold text-ink-dark transition-colors duration-200 hover:bg-mint-accent sm:h-12 sm:px-6"
            >
              {hero.primary.label}
              <ArrowRight
                aria-hidden
                size={16}
                className="transition-transform duration-200 group-hover:translate-x-1"
              />
            </Link>
            <Link
              href={hero.secondary.href}
              className="inline-flex h-11 items-center rounded-full border border-white/25 bg-bg-deep/30 px-5 text-sm font-semibold text-white backdrop-blur-sm transition-colors duration-200 hover:border-white/45 hover:bg-white/10 sm:h-12 sm:px-6"
            >
              {hero.secondary.label}
            </Link>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
