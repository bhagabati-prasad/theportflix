import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Mail01Icon } from "@hugeicons/core-free-icons"
import Footer from "@/components/Footer/Footer"
import GotoTop from "@/components/GotoTop"
import ProjectsHeader from "@/components/Projects/ProjectsHeader"
import ProjectsGrid from "@/components/Projects/ProjectsGrid"
import { projects, projectCategories } from "@/lib/projects"
import "@/components/Projects/projects.scss"

export const metadata = {
  title: "Projects — Bhagabati Prasad Panda",
  description:
    "Banking platforms, OCR pipelines, logistics systems and production incident response — production-grade work engineered for scale, reliability and real-world impact.",
}

export default function ProjectsPage() {
  return (
    <>
      <ProjectsHeader />

      <ProjectsGrid projects={projects} categories={projectCategories} />

      <section className="container mx-auto">
        <div className="projects_cta">
          <h2>Got something to build?</h2>
          <p>
            I&apos;m always up for a hard problem — scaling pain, a messy legacy
            system, or a product that needs to exist by next quarter.
          </p>
          <div className="projects_cta_actions">
            <Link
              href="/#contact_section"
              className="projects_cta_btn is_primary"
            >
              <HugeiconsIcon icon={Mail01Icon} width={18} height={18} />
              Start a conversation
            </Link>
            <Link href="/" className="projects_cta_btn">
              Back to home
              <HugeiconsIcon icon={ArrowRight01Icon} width={18} height={18} />
            </Link>
          </div>
        </div>
      </section>

      <Footer />
      <GotoTop />
    </>
  )
}
