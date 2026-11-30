"use client"

import { useMemo, useState } from "react"
import ProjectCard from "./ProjectCard"
import ProjectSidebar from "@/components/Works/ProjectSidebar"

const ALL = "All"

const ProjectsGrid = ({ projects = [], categories = [] }) => {
  const [filter, setFilter] = useState(ALL)
  const [activeSlug, setActiveSlug] = useState(null)

  const filters = useMemo(
    () => [
      { label: ALL, count: projects.length },
      ...categories.map((category) => ({
        label: category,
        count: projects.filter((project) => project.category === category)
          .length,
      })),
    ],
    [projects, categories]
  )

  const visibleProjects = useMemo(
    () =>
      filter === ALL
        ? projects
        : projects.filter((project) => project.category === filter),
    [projects, filter]
  )

  const activeIndex = projects.findIndex(
    (project) => project.slug === activeSlug
  )

  return (
    <section className="projects_body container mx-auto" id="all_projects">
      {filters.length > 1 && (
        <div className="projects_filters">
          <div
            className="projects_filter_group"
            role="group"
            aria-label="Filter projects by category"
          >
            {filters.map((item) => (
              <button
                key={item.label}
                type="button"
                aria-pressed={filter === item.label}
                className={`projects_filter ${
                  filter === item.label ? "is_active" : ""
                }`}
                onClick={() => setFilter(item.label)}
              >
                {item.label}
                <span className="projects_filter_count">{item.count}</span>
              </button>
            ))}
          </div>

          <p className="projects_filter_result" aria-live="polite">
            Showing {visibleProjects.length} of {projects.length}
          </p>
        </div>
      )}

      {visibleProjects.length > 0 ? (
        <div className="projects_grid">
          {visibleProjects.map((project) => (
            <ProjectCard
              key={project.slug}
              project={project}
              index={projects.indexOf(project)}
              onOpenDetails={() => setActiveSlug(project.slug)}
            />
          ))}
        </div>
      ) : (
        <p className="projects_empty">No projects in this category yet.</p>
      )}

      <ProjectSidebar
        project={activeIndex >= 0 ? projects[activeIndex] : null}
        index={activeIndex >= 0 ? activeIndex : 0}
        onClose={() => setActiveSlug(null)}
      />
    </section>
  )
}

export default ProjectsGrid
