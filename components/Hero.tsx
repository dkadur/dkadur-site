"use client";

import { useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { SplitText } from "gsap/SplitText";

gsap.registerPlugin(useGSAP, SplitText);

export default function Hero() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // If hydration arrived late and the user already scrolled on, don't
        // replay the intro under them — the static hero is complete on its own.
        if (window.scrollY > 100) return;
        const split = SplitText.create(".hero-name", { type: "chars" });
        const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

        tl.from(split.chars, {
          yPercent: 110,
          opacity: 0,
          stagger: 0.035,
          duration: 0.9,
        })
          .from(".hero-sub", { y: 24, opacity: 0, duration: 0.6 }, "-=0.35")
          .from(".hero-photo", { opacity: 0, scale: 1.04, duration: 0.7 }, "-=0.5")
          .fromTo(
            ".hero-scan",
            { top: "0%", opacity: 1 },
            { top: "100%", opacity: 1, duration: 0.55, ease: "power1.inOut" },
            "-=0.3"
          )
          .set(".hero-scan", { opacity: 0 })
          .from(".hero-box", { opacity: 0, scale: 0.92, duration: 0.3, ease: "steps(3)" }, "-=0.1")
          .from(".hero-chip", { opacity: 0, y: 4, duration: 0.25, ease: "steps(2)" })
          .from(".hero-meta", { opacity: 0, y: 12, duration: 0.5 }, "-=0.1")
          .from(".hero-cue", { opacity: 0, duration: 0.6 });

        gsap.to(".hero-cue", {
          y: 8,
          repeat: -1,
          yoyo: true,
          duration: 0.9,
          ease: "sine.inOut",
        });
      });
      return () => mm.revert();
    },
    { scope }
  );

  return (
    <section
      ref={scope}
      className="relative flex min-h-svh flex-col justify-center px-6 md:px-16 py-16"
    >
      <div className="grid items-center gap-8 md:gap-12 md:grid-cols-[1.4fr_1fr] max-w-7xl">
        <div>
          <p className="hero-meta font-mono text-xs tracking-[0.2em] text-dim uppercase mb-6 md:mb-10">
            Stony Brook, NY · will relocate anywhere in the US
          </p>

          <h1 className="hero-name font-display uppercase leading-[0.88] text-[16vw] md:text-[10.5vw] tracking-tight">
            <span className="block overflow-hidden">Deepak</span>
            <span className="block overflow-hidden">Kadur</span>
          </h1>

          <p className="hero-sub mt-5 md:mt-8 max-w-xl text-base md:text-xl text-bone/90">
            Software engineer who also owns what gets built. Helped found an
            exam-prep platform now serving 100,000+ students, and I build
            real-time computer vision that runs on restaurant hardware.
          </p>

          <nav className="hero-meta mt-6 md:mt-10 flex flex-wrap gap-x-8 gap-y-3 font-mono text-sm">
            <a className="detect-link" href="https://github.com/dkadur">GitHub</a>
            <a className="detect-link" href="https://linkedin.com/in/deepak-kadur">LinkedIn</a>
            <a className="detect-link" href="mailto:dkadur7@outlook.com">dkadur7@outlook.com</a>
          </nav>
        </div>

        <div className="hero-photo relative mx-auto w-48 md:w-full max-w-sm overflow-hidden rounded-lg">
          <Image
            src="/me.jpg"
            alt="Deepak Kadur in Stony Brook University graduation regalia"
            width={880}
            height={1100}
            priority
            className="block h-auto w-full"
          />
          {/* scan line */}
          <div
            className="hero-scan pointer-events-none absolute left-0 h-[2px] w-full bg-amber/80 shadow-[0_0_12px_2px_rgba(255,176,32,0.5)]"
            style={{ top: "0%" }}
            aria-hidden="true"
          />
          {/* detection box over cap + face */}
          <div
            className="hero-box pointer-events-none absolute border-2 border-amber"
            style={{ left: "20%", top: "4%", width: "58%", height: "56%" }}
            aria-hidden="true"
          >
            {/* A detector emits every class it sees, not just one. */}
            <div className="absolute top-0 left-0 flex flex-col items-start gap-px">
              <span className="hero-chip bg-amber px-2 py-0.5 font-mono text-[11px] font-medium text-ink whitespace-nowrap">
                software_engineer 0.99
              </span>
              <span className="hero-chip bg-amber px-2 py-0.5 font-mono text-[11px] font-medium text-ink whitespace-nowrap">
                product 0.99
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="hero-cue absolute bottom-8 left-1/2 -translate-x-1/2 font-mono text-xs text-dim">
        scroll ↓
      </div>
    </section>
  );
}
