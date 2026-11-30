import Link from "next/link"
import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon } from "@hugeicons/core-free-icons"
import { SplitText } from "@/components/SplitText"
import { projects, projectTechnologies } from "@/lib/projects"
import "./projects.scss"

const pad = (value) => (value < 10 ? `0${value}` : `${value}`)

// `tag="span"` keeps the animated text valid inside the <h1>.
const titleAnimation = {
  tag: "span",
  delay: 45,
  duration: 1.1,
  ease: "power3.out",
  splitType: "chars",
  from: { opacity: 0, y: 48 },
  to: { opacity: 1, y: 0 },
  threshold: 0.1,
  rootMargin: "0px",
  textAlign: "left",
}

const ProjectsHeader = () => {
  const stats = [
    { value: pad(projects.length), label: "Projects shipped" },
    { value: "4.5+", label: "Years building" },
    { value: `${projectTechnologies.length}+`, label: "Technologies used" },
  ]

  return (
    <header className="projects_header">
      <div className="projects_header_bg" aria-hidden="true">
        <span className="projects_header_grid" />
        <span className="projects_header_glow" />
      </div>

      <div className="container mx-auto">
        <nav className="projects_breadcrumb" aria-label="Breadcrumb">
          <Link href="/">Home</Link>
          <HugeiconsIcon icon={ArrowRight01Icon} width={14} height={14} />
          <span aria-current="page">Projects</span>
        </nav>

        <p className="projects_eyebrow">Selected work · 2022 — 2026</p>

        <h1 className="projects_title">
          <SplitText {...titleAnimation} className="projects_title_line">
            Things
          </SplitText>
          <br />
          <SplitText
            {...titleAnimation}
            className="projects_title_line projects_title_accent"
          >
            I&apos;ve built
          </SplitText>
        </h1>

        <p className="projects_lead">
          Banking platforms, OCR pipelines, logistics at millions of records and
          live production firefighting. Each one shipped, measured and kept
          running — open any card to read how it was put together.
        </p>

        <dl className="projects_stats">
          {stats.map((stat) => (
            <div key={stat.label} className="projects_stat">
              <dt>{stat.label}</dt>
              <dd>{stat.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </header>
  )
}

export default ProjectsHeader
