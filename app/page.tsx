import Hero from "@/components/Hero";
import StatChapter from "@/components/StatChapter";
import Outro from "@/components/Outro";

export default function Home() {
  return (
    <main>
      <Hero />

      <StatChapter
        eyebrow="whiz.study · West Palm Test Prep · 2023–2026"
        logo="/logos/whiz.study.png"
        logoAlt="whiz.study logo"
        stat="100,000+"
        unit="USERS"
        heading="Built an SAT/ACT prep platform students actually stuck with."
        link={{ href: "https://whiz.study", label: "whiz.study" }}
      >
        <p>
          A founding engineer, and the one deciding what shipped. Replacing
          human exam authoring with an agentic generation pipeline took the
          cost per exam from $1,800 to under $40, which is what made
          full-length practice viable at a price students would pay.
        </p>
        <p>
          Underneath it: a production LLM tutoring agent, retrieval over
          Postgres + pgvector, an LLM-as-judge harness that gates every exam
          before it reaches a student, Stripe billing and entitlements, and
          the CI/CD that ships it.
        </p>
      </StatChapter>

      <StatChapter
        eyebrow="Zebra Technologies · Software Engineer II · 2026–present"
        logo="/logos/zebra.com.png"
        logoAlt="Zebra Technologies logo"
        stat="94%"
        unit="mAP@0.5 · 30 FPS"
        heading="Real-time order verification, running at the edge."
      >
        <p>
          Computer vision for quick-service restaurants on NVIDIA Jetson AGX
          Orin: RTMDet detection tuned with CUDA and TensorRT to 94% mAP@0.5
          at 30 frames per second, on-device. Plus Android enterprise
          localization and installer work.
        </p>
        <p>
          Now building the vision pipeline for a configurable AI worker
          platform running on k3s-managed NVIDIA Jetson EdgeBoxes.
        </p>
      </StatChapter>

      <Outro />
    </main>
  );
}
