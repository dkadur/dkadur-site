"use client";

import { useRef } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export default function Outro() {
  const scope = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      // Same determinism rule as StatChapter: if the section is already on
      // screen at init, leave it settled; animate only on a real entrance.
      const alreadyOnScreen =
        scope.current!.getBoundingClientRect().top < window.innerHeight * 0.7;
      if (alreadyOnScreen) return;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".outro-reveal", {
          opacity: 0,
          y: 40,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: scope.current, start: "top 70%", once: true },
        });
      });
      return () => mm.revert();
    },
    { scope }
  );

  return (
    <section ref={scope} className="flex min-h-[80svh] flex-col justify-center px-6 md:px-16 pb-24">
      <p className="outro-reveal font-mono text-xs tracking-[0.2em] text-amber uppercase">
        Also on the record
      </p>

      <div className="outro-reveal mt-8 grid gap-10 md:grid-cols-2 max-w-4xl">
        <div>
          <h3 className="flex items-center gap-3 text-xl font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/lbisoftware.com.png"
              alt=""
              className="h-7 w-7 rounded-sm bg-bone/90 p-0.5"
            />
            LBi Software
          </h3>
          <p className="mt-2 text-bone/80">
            SWE intern on an NFL/NBA scouting platform: Java/Spring
            microservices, Angular, and query-performance work on
            million-row datasets.
          </p>
        </div>
        <div>
          <h3 className="flex items-center gap-3 text-xl font-semibold">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/logos/stonybrook.edu.png"
              alt=""
              className="h-7 w-7 rounded-sm bg-bone/90 p-0.5"
            />
            Stony Brook University
          </h3>
          <p className="mt-2 text-bone/80">
            B.S. Computer Science + B.S. Business Management, Honors College,
            May 2026. GPA 3.91, Dean&apos;s List every semester.
          </p>
        </div>
      </div>

      <div className="outro-reveal mt-24">
        <p className="font-mono text-xs tracking-[0.2em] text-dim uppercase mb-4">
          Hiring for a software or product role?
        </p>
        <a
          href="mailto:dkadur7@outlook.com"
          className="detect-link font-display uppercase leading-none text-[10vw] md:text-[6vw] inline-block"
        >
          Say hello
        </a>
      </div>

      <footer className="outro-reveal mt-24 flex flex-wrap gap-8 font-mono text-sm text-dim">
        <a className="detect-link" href="https://github.com/dkadur">github.com/dkadur</a>
        <a className="detect-link" href="https://linkedin.com/in/deepak-kadur">linkedin.com/in/deepak-kadur</a>
        <a className="detect-link" href="mailto:dkadur7@outlook.com">dkadur7@outlook.com</a>
      </footer>
    </section>
  );
}
