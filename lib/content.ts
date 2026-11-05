export type Focus = "software" | "ai" | "product";
export type Choice = Focus | "all";

export const CHOICES: { id: Choice; letter: string; label: string }[] = [
  { id: "software", letter: "A", label: "Software engineering" },
  { id: "ai", letter: "B", label: "AI and agents" },
  { id: "product", letter: "C", label: "Product" },
  { id: "all", letter: "D", label: "All of the above" },
];

export const SUMMARY: Record<Choice, string> = {
  software:
    "I build full-stack systems that hold up in production, from the Postgres schema to the deploy pipeline. The largest one serves 100,000+ users.",
  ai: "I build LLM products that run in production, along with the evals, retrieval, and cost controls that keep them reliable. I work on agentic AI at Zebra Technologies.",
  product:
    "I'm an engineer who makes product calls, then ships them. At whiz.study that meant deciding what to build for 100,000+ users and building it.",
  all: "I build AI products people actually use. I work on agentic AI at Zebra Technologies, and I was a founding engineer at whiz.study, an SAT and ACT prep platform with 100,000+ users.",
};

export type Evidence = {
  id: string;
  title: string;
  detail: string;
  where: string;
  focus: Focus[];
  href?: string;
};

export const EVIDENCE: Evidence[] = [
  {
    id: "pipeline",
    title: "Cut the cost of an exam from $1,800 to under $40",
    detail:
      "Replaced human exam authoring with an agentic generation pipeline. An LLM judge reviews every exam before a student sees it. The lower cost made full-length practice viable at a price students would pay.",
    where: "whiz.study",
    href: "https://whiz.study",
    focus: ["ai", "product"],
  },
  {
    id: "tutor",
    title: "Shipped an LLM tutoring agent to production",
    detail:
      "Multi-turn tool calling and token streaming, with failover across Anthropic, OpenAI, and Google so a provider outage doesn't stop a study session.",
    where: "whiz.study",
    focus: ["ai", "software"],
  },
  {
    id: "retrieval",
    title: "Kept semantic retrieval under 100 ms at p95",
    detail:
      "A retrieval and ranking service on PostgreSQL and pgvector, with content fingerprinting and vector dedup so generated questions don't repeat.",
    where: "whiz.study",
    focus: ["ai", "software"],
  },
  {
    id: "spend",
    title: "Metered AI usage in dollars, not call counts",
    detail:
      "A per-user spend ledger for tutoring and grading closed runaway-cost cases that a per-turn cap couldn't catch.",
    where: "whiz.study",
    focus: ["ai", "product"],
  },
  {
    id: "billing",
    title: "Built billing and entitlements that can't double-spend",
    detail:
      "Stripe subscriptions behind a provider-agnostic port, with atomic quota drawdowns and signature-verified webhooks across web and mobile.",
    where: "whiz.study",
    focus: ["software", "product"],
  },
  {
    id: "drift",
    title: "Caught a catalog-wiping migration before it deployed",
    detail:
      "A schema-drift detector inside an automated architecture suite, on top of CI/CD with per-PR previews and one-click rollback.",
    where: "whiz.study",
    focus: ["software"],
  },
  {
    id: "programs",
    title: "Grew the platform from SAT and ACT to 8 exam programs",
    detail:
      "Defined a staged content process with human sign-off gates and ran it with three engineers, each focused on a subject.",
    where: "whiz.study",
    focus: ["product"],
  },
  {
    id: "schools",
    title: "Opened the product to schools and tutors",
    detail:
      "Rosters, invitations, homework assignment, and tutor dashboards, with authorization checked at both the role and assignment level.",
    where: "whiz.study",
    focus: ["product", "software"],
  },
  {
    id: "lbi",
    title: "Cut dashboard load time 68% on a 1M+ row table",
    detail:
      "Java and Spring services for a scouting platform used by NFL and NBA franchises, plus a player-comparison and draft-board feature built with product, design, and pro-team scouts.",
    where: "LBi Software",
    focus: ["software"],
  },
];
