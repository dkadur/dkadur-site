"use client";

import { useEffect, useRef } from "react";

const COUNT = 44;

// Answer sheets print timing marks down one edge for the scanner to read.
// Here they fill in as you scroll, so they double as reading progress.
export default function TimingMarks() {
  const scope = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const marks = Array.from(scope.current!.children) as HTMLElement[];
    let frame = 0;
    const update = () => {
      frame = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const lit = max > 0 ? Math.round((window.scrollY / max) * COUNT) : 0;
      marks.forEach((mark, index) => mark.classList.toggle("is-read", index < lit));
    };
    const request = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", request, { passive: true });
    window.addEventListener("resize", request);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", request);
      window.removeEventListener("resize", request);
    };
  }, []);

  return (
    <div ref={scope} className="timing-marks" aria-hidden="true">
      {Array.from({ length: COUNT }, (_, index) => (
        <i key={index} />
      ))}
    </div>
  );
}
