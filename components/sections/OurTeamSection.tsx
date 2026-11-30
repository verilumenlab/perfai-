import Image from "next/image";
import { FadeIn } from "@/components/ui/FadeIn";
import { ourTeam } from "@/content/home";

export function OurTeamSection() {
  return (
    <section id="our-team" className="section-shell scroll-mt-24 bg-bg-panel text-ink">
      <div className="section-inner">
        <FadeIn>
          <div className="max-w-2xl">
            <h2 className="font-heading text-[clamp(1.85rem,3.6vw,2.85rem)] font-extrabold leading-[1.08] tracking-[-0.02em]">
              {ourTeam.heading}
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-ink/70 sm:text-base">
              {ourTeam.text}
            </p>
          </div>
        </FadeIn>

        <FadeIn delay={0.08}>
          <figure className="mt-10 overflow-hidden rounded-2xl">
            <Image
              src={ourTeam.image}
              alt={ourTeam.imageAlt}
              width={1600}
              height={1067}
              className="h-auto w-full object-cover"
              sizes="(max-width: 1200px) 100vw, 1200px"
              priority={false}
            />
          </figure>
        </FadeIn>
      </div>
    </section>
  );
}
