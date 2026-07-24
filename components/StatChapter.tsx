"use client";

import { ReactNode, useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, ScrollTrigger, SplitText);

type Props = {
  eyebrow: string;
  logo?: string;
  logoAlt?: string;
  stat: string;
  unit: string;
  heading: string;
  children: ReactNode;
  link?: { href: string; label: string };
};

export default function StatChapter({
  eyebrow,
  logo,
  logoAlt = "",
  stat,
  unit,
  heading,
  children,
  link,
}: Props) {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // The number is static, server-rendered text — never mutated by JS.
      // The only animation is a masked slide-up of the glyphs themselves,
      // so no intermediate value can ever be displayed. Sections already on
      // screen at init stay settled; only a real entrance plays the reveal.
      const alreadyOnScreen =
        scope.current!.getBoundingClientRect().top < window.innerHeight * 0.7;
      if (alreadyOnScreen) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const split = SplitText.create(".stat-num", {
          type: "chars",
          mask: "chars",
        });

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: scope.current,
            start: "top 70%",
            once: true,
          },
          defaults: { ease: "power3.out" },
        });

        tl.from(".stat-eyebrow", { opacity: 0, y: 20, duration: 0.4 })
          .from(
            split.chars,
            {
              yPercent: 115,
              duration: 0.8,
              stagger: 0.06,
            },
            "-=0.15"
          )
          .from(".stat-unit", { opacity: 0, y: 24, duration: 0.4 }, "-=0.5")
          .from(".stat-heading", { opacity: 0, y: 24, duration: 0.4 }, "-=0.25")
          .from(".stat-body", { opacity: 0, y: 24, duration: 0.4 }, "-=0.2");
      });

      return () => mm.revert();
    },
    { scope }
  );

  return (
    <section ref={scope} className="relative flex min-h-svh flex-col justify-center px-6 md:px-16">
      <p className="stat-eyebrow flex items-center gap-3 font-mono text-xs tracking-[0.2em] text-amber uppercase">
        {logo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={logo}
            alt={logoAlt}
            className="h-7 w-7 rounded-sm bg-bone/90 p-0.5"
          />
        )}
        {eyebrow}
      </p>
      <div className="mt-4 flex flex-wrap items-baseline gap-x-6">
        <span className="stat-num font-display leading-none text-[22vw] md:text-[16vw] text-bone">
          {stat}
        </span>
        <span className="stat-unit font-display text-[6vw] md:text-[3.5vw] text-dim">
          {unit}
        </span>
      </div>
      <h2 className="stat-heading mt-6 text-2xl md:text-3xl font-semibold max-w-2xl">
        {heading}
      </h2>
      <div className="stat-body mt-4 max-w-xl text-base md:text-lg text-bone/80 space-y-3">
        {children}
        {link && (
          <p>
            <a className="detect-link font-mono text-sm text-amber" href={link.href}>
              {link.label} ↗
            </a>
          </p>
        )}
      </div>
    </section>
  );
}
