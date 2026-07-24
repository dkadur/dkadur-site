import Hero from "@/components/Hero";
import StatChapter from "@/components/StatChapter";
import Outro from "@/components/Outro";

export default function Home() {
  return (
    <main>
      <Hero />

      <StatChapter
        eyebrow="whiz.study · West Palm Test Prep · 2023–present"
        logo="/logos/whiz.study.png"
        logoAlt="whiz.study logo"
        stat="80,000+"
        unit="USERS"
        heading="Built an SAT/ACT prep platform students actually stuck with."
        link={{ href: "https://whiz.study", label: "whiz.study" }}
      >
        <p>
          End to end: a production LLM tutoring agent, an agentic
          exam-generation pipeline, retrieval over Postgres + pgvector,
          Stripe billing and entitlements, and the CI/CD that ships it.
        </p>
      </StatChapter>

      <StatChapter
        eyebrow="Zebra Technologies · SWE Intern · 2026–present"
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
      </StatChapter>

      <Outro />
    </main>
  );
}
