import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Tag01Icon } from "@hugeicons/core-free-icons"

const MAX_VISIBLE_TAGS = 4

const ProjectCard = ({ project, index, onOpenDetails }) => {
  const tags = Array.isArray(project?.tags) ? project.tags : []
  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS)
  const hiddenTagCount = tags.length - visibleTags.length
  const count = index < 9 ? `0${index + 1}` : `${index + 1}`

  return (
    <article className="project_card">
      <button
        type="button"
        className="project_card_hit"
        onClick={onOpenDetails}
        aria-label={`View details of ${project?.title}`}
      />

      <div className="project_card_media">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={project?.images?.[0]} alt={project?.title} loading="lazy" />
        <span className="project_card_count">{count}</span>
        {project?.category && (
          <span className="project_card_category">{project.category}</span>
        )}
      </div>

      <div className="project_card_body">
        {project?.subtitle && (
          <p className="project_card_eyebrow">{project.subtitle}</p>
        )}
        <h2 className="project_card_title">{project?.title}</h2>
        <p className="project_card_summary">{project?.summary}</p>

        {visibleTags.length > 0 && (
          <div className="project_card_tags">
            {visibleTags.map((tag) => (
              <span key={tag} className="project_tag">
                <HugeiconsIcon icon={Tag01Icon} width={13} height={13} />
                {tag}
              </span>
            ))}
            {hiddenTagCount > 0 && (
              <span className="project_tag">+{hiddenTagCount} more</span>
            )}
          </div>
        )}

        <span className="project_card_cta">
          View details
          <HugeiconsIcon icon={ArrowRight01Icon} width={18} height={18} />
        </span>
      </div>
    </article>
  )
}

export default ProjectCard
