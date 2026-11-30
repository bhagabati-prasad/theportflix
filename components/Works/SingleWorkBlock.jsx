import { HugeiconsIcon } from "@hugeicons/react"
import { ArrowRight01Icon, Tag01Icon } from "@hugeicons/core-free-icons"
import Hover3d from "../Hover3d"
import "./works.scss"

const MAX_VISIBLE_TAGS = 5

export const SingleWorkBlock = ({ index, work, onOpenDetails }) => {
  const tags = Array.isArray(work?.tags) ? work.tags : []
  const visibleTags = tags.slice(0, MAX_VISIBLE_TAGS)
  const hiddenTagCount = tags.length - visibleTags.length

  return (
    <div
      className={
        index % 2 === 0 ? "single_work_block" : "single_work_block_reverse"
      }
    >
      <Hover3d>
        <div
          data-work-count={index < 10 ? "0" + `${index + 1}` : `${index + 1}`}
          className="img_container"
        >
          {work?.images &&
            Array.isArray(work?.images) &&
            work?.images?.map((image, imgIndx) => (
              <img
                key={imgIndx}
                src={image}
                alt={work?.title}
                style={{ width: `${100 / work?.images?.length}%` }}
                loading="lazy"
              />
            ))}
        </div>
      </Hover3d>
      <div className="work_details">
        {work?.subtitle && <p className="work_eyebrow">{work.subtitle}</p>}
        <h1 className="work_title">{work?.title}</h1>
        <h2 className="work_desc">{work?.summary ?? work?.description}</h2>

        {visibleTags.length > 0 && (
          <div className="work_tags">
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

        <button
          type="button"
          className="work_details_btn"
          onClick={onOpenDetails}
          aria-label={`View details of ${work?.title}`}
        >
          View details
          <HugeiconsIcon icon={ArrowRight01Icon} width={18} height={18} />
        </button>
      </div>
    </div>
  )
}
