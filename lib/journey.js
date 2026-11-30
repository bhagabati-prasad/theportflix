/**
 * Professional journey — work history and education.
 * Rendered by components/ExperienceTimeline.
 */

export const journey = [
  {
    id: "emergent",
    period: "2026 — Now",
    kind: "work",
    current: true,
    organisation: "Emergent",
    role: "Forward Deployed Engineer",
    dateRange: "Aug 2026 – Present",
    summary:
      "Senior technical point of contact for escalated customer incidents on a multi-tenant SaaS platform.",
    points: [
      "Serve as the senior technical point of contact on escalated customer tickets, triaging incidents and judging what is self-serve-resolvable versus a genuine platform-engineering defect.",
      "Rotate exposed MongoDB credentials in live customer deployments via internal rotation REST APIs, verifying zero data loss across preflight checks, phased rollout and post-rotation health verification against real data reads.",
      "Execute MongoDB point-in-time recovery (PITR) and full mongodump/BSON exports and restores for customers needing data-safety and retention guarantees.",
      "Diagnose and resolve DNS and domain issues by adding and debugging MX, DKIM and IMAP records through internal deployer REST APIs.",
      "Investigate account and deployment state using SQL-based internal data tools (Redash) before executing high-risk production actions.",
      "Partner with engineering and deployment teams on edge-case defects and produce root-cause analysis reports.",
      "Built a WhatsApp webhook integration and an internal MCP server exposing support tools and documentation, letting the support team query them directly through Claude.",
    ],
    tags: ["MongoDB", "FastAPI", "Next.js", "Redash", "MCP", "Webhooks", "DNS"],
  },
  {
    id: "rumango",
    period: "2022 — 2026",
    kind: "work",
    organisation: "Rumango",
    location: "Bangalore",
    role: "Senior Software Developer",
    dateRange: "Apr 2022 – Aug 2026",
    summary:
      "Led front-end and back-end development across enterprise banking, document-processing and logistics systems.",
    points: [
      "Led development of scalable web applications using React, Angular and Python across multiple enterprise systems.",
      "Designed and implemented an end-to-end OCR pipeline, enabling efficient image processing and near-zero manual intervention in document data extraction.",
      "Integrated advanced LLMs (Gemma-4) and Vision-Language Models (Qwen-3 VL), achieving up to 98% accuracy in automated data extraction.",
      "Developed secure authentication mechanisms including multi-factor authentication (MFA) and biometric verification.",
      "Architected and optimised backend services for high performance using caching strategies, concurrency handling and efficient data processing.",
      "Mentored junior developers, conducted code reviews and enforced best practices for clean, maintainable code.",
      "Collaborated with cross-functional teams to deliver end-to-end solutions, from requirement analysis to deployment.",
      "Enhanced system performance, reliability and user experience across critical business applications.",
    ],
    tags: [
      "React",
      "Angular",
      "TypeScript",
      "Python",
      "FastAPI",
      "Flask",
      "Redis",
      "AWS",
    ],
  },
  {
    // TODO: add specific projects/clients here — the resume doesn't cover this period.
    id: "freelance",
    period: "2020 — 2022",
    kind: "work",
    organisation: "Freelance",
    role: "Freelance Web Developer",
    dateRange: "Oct 2020 – Mar 2022",
    summary:
      "Built and shipped web applications for clients while completing my master's degree.",
    points: [],
    tags: ["JavaScript", "React", "Node.js", "MySQL"],
  },
  {
    id: "mca",
    period: "2019 — 2022",
    kind: "education",
    organisation: "Odisha University of Technology and Research",
    location: "Bhubaneswar",
    role: "Master of Computer Application (MCA)",
    dateRange: "Aug 2019 – Mar 2022",
    points: [],
    tags: [],
  },
  {
    id: "bsc",
    period: "2015 — 2018",
    kind: "education",
    organisation: "D.R. Nayapalli College",
    location: "Bhubaneswar",
    role: "Bachelor of Science (B.Sc)",
    dateRange: "2015 – 2018",
    points: [],
    tags: [],
  },
]

export default journey
