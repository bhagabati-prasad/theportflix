"use client"

import { useState } from "react"
import { SingleWorkBlock } from "./SingleWorkBlock"
import ProjectSidebar from "./ProjectSidebar"

const WorksList = ({ projects = [] }) => {
  const [activeIndex, setActiveIndex] = useState(null)

  return (
    <>
      <div className="work_section_contents relative flex flex-col items-start justify-start gap-14">
        {projects.map((work, index) => (
          <SingleWorkBlock
            key={work?.slug ?? index}
            index={index}
            work={work}
            onOpenDetails={() => setActiveIndex(index)}
          />
        ))}
      </div>

      <ProjectSidebar
        project={activeIndex !== null ? projects[activeIndex] : null}
        index={activeIndex ?? 0}
        onClose={() => setActiveIndex(null)}
      />
    </>
  )
}

export default WorksList
