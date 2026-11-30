/**
 * Single source of truth for the Works / Projects sections.
 *
 * `featuredProjects` -> rendered on the homepage (first 3)
 * `projects`         -> rendered on the /projects page (all)
 */

export const projects = [
  {
    slug: "production-incident-resolution",
    category: "Platform Engineering",
    title: "Production Incident Resolution",
    subtitle: "Forward Deployed Engineering",
    company: "Emergent",
    period: "Aug 2026 – Present",
    summary:
      "High-severity firefighting across a multi-tenant SaaS platform — leaked credentials, PII buried in git history and broken customer deployments, resolved with zero downtime and zero data loss.",
    tags: [
      "Next.js",
      "React",
      "TypeScript",
      "FastAPI",
      "MongoDB",
      "Git",
      "Redash",
    ],
    highlights: [
      "Diagnosed and fixed production-breaking issues in customer-deployed React and Next.js applications, including rendering failures, state-management bugs and broken API integrations.",
      "Reproduced issues directly against live customer codebases and shipped targeted fixes without introducing downtime or regressions.",
      "Resolved high-severity incidents including exposed credentials, PII leaks in git history and broken deployments across a multi-tenant SaaS platform.",
      "Rewrote git history in a customer-owned repository to purge leaked PII (names, emails, password hashes, government ID numbers) using path-scoped git filter-branch inside a bare clone, verifying integrity via tree and commit-metadata diffing before cutting the live repository over.",
      "Queried internal SQL-based data tools (Redash) across deployment and account tables to confirm ownership, installation state and backend behaviour ahead of high-risk actions such as credential rotation and database restores.",
      "Partnered with customers and engineering to fix critical UI and functional defects blocking production use.",
    ],
    images: [
      "https://picsum.photos/seed/incident-a/600/400",
      "https://picsum.photos/seed/incident-b/600/400",
      "https://picsum.photos/seed/incident-c/600/400",
    ],
  },
  {
    slug: "icust-banking-platform",
    category: "FinTech",
    title: "iCust — Banking",
    subtitle: "Digital Banking Platform",
    company: "Rumango, Bangalore",
    period: "Apr 2022 – Aug 2026",
    summary:
      "A scalable banking platform covering KYC, customer onboarding, transactions and role-based access control, with biometric multi-factor authentication and live transaction streams.",
    tags: [
      "Angular",
      "TypeScript",
      "SCSS",
      "Material UI",
      "Tailwind CSS",
      "Python",
      "FastAPI",
      "WebSocket",
      "Redis",
      "AWS",
    ],
    highlights: [
      "Architected and developed a scalable banking platform supporting KYC, customer onboarding, transactions and role-based access control.",
      "Built a responsive, high-performance UI in Angular on a reusable component architecture.",
      "Designed and integrated REST APIs plus real-time communication over WebSocket for live transaction updates.",
      "Implemented a secure authentication system with biometric verification (face, fingerprint, iris) and multi-factor authentication.",
      "Optimised backend performance using Redis caching and efficient database query handling.",
    ],
    images: [
      "https://picsum.photos/seed/icust-a/600/400",
      "https://picsum.photos/seed/icust-b/600/400",
    ],
  },
  {
    slug: "document-data-extraction",
    category: "AI & Computer Vision",
    title: "Document Data Extraction",
    subtitle: "End-to-End OCR Pipeline",
    company: "Rumango, Bangalore",
    period: "Apr 2022 – Aug 2026",
    summary:
      "An OCR pipeline that turns National IDs, passports, account statements and payslips into structured data — pushed to 99% accuracy by layering detection, preprocessing, multiple OCR engines and vision-language models.",
    tags: [
      "Python",
      "Flask",
      "Celery",
      "NumPy",
      "OpenCV",
      "YOLO v8",
      "PaddleOCR",
      "Tesseract",
      "LLM",
    ],
    highlights: [
      "Developed an end-to-end OCR pipeline for extracting structured data from National IDs, passports, account statements, payslips and other documents.",
      "Used a custom-trained YOLO v8 object detection model for document detection and automated cropping.",
      "Applied advanced image preprocessing for low-light, noisy and skewed input images.",
      "Integrated multiple OCR engines (PaddleOCR, DocTr and Tesseract) to improve extraction accuracy.",
      "Designed scalable API services with Flask supporting concurrent processing via multithreading.",
      "Implemented a Celery queue to handle high-volume requests efficiently.",
      "Integrated LLM and VLM models to push extraction accuracy to 99%.",
    ],
    images: [
      "https://picsum.photos/seed/ocr-a/600/400",
      "https://picsum.photos/seed/ocr-b/600/400",
    ],
  },
  {
    slug: "xpressbees-shipment-tracking",
    category: "Logistics",
    title: "Shipment Tracking",
    subtitle: "Logistics Platform for XpressBees",
    company: "Rumango, Bangalore",
    period: "Apr 2022 – Aug 2026",
    summary:
      "A shipment tracking platform handling millions of records with real-time updates, built around virtualised rendering on the client and cached, clustered services on the server.",
    tags: ["React", "Tailwind CSS", "Node.js", "Express.js", "Redis", "BullMQ"],
    highlights: [
      "Developed a scalable shipment tracking platform handling millions of records with real-time updates.",
      "Built a dynamic UI with virtualisation and infinite scrolling for efficient rendering of very large datasets.",
      "Designed backend services with Redis caching and process clustering to handle high traffic.",
    ],
    images: [
      "https://picsum.photos/seed/xpressbees-a/600/400",
      "https://picsum.photos/seed/xpressbees-b/600/400",
    ],
  },
]

export const featuredProjects = projects.slice(0, 3)

/** Distinct categories, in the order the projects declare them. */
export const projectCategories = [
  ...new Set(projects.map((project) => project.category).filter(Boolean)),
]

/** Every distinct technology used across all projects. */
export const projectTechnologies = [
  ...new Set(projects.flatMap((project) => project.tags ?? [])),
]

export default projects
