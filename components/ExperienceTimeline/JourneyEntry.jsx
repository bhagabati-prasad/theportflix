import { HugeiconsIcon } from "@hugeicons/react"
import {
  Briefcase01Icon,
  Location01Icon,
  MortarboardIcon,
  Tag01Icon,
} from "@hugeicons/core-free-icons"

const KIND_META = {
  work: { label: "Work", icon: Briefcase01Icon },
  education: { label: "Education", icon: MortarboardIcon },
}

const JourneyEntry = ({ entry }) => {
  const meta = KIND_META[entry?.kind] ?? KIND_META.work

  return (
    <article className="timeline_block">
      <div className="timeline_meta_row">
        <span className="timeline_kind">
          <HugeiconsIcon icon={meta.icon} width={14} height={14} />
          {meta.label}
        </span>
        {entry?.current && (
          <span className="timeline_current">
            <span className="timeline_current_dot" aria-hidden="true" />
            Current
          </span>
        )}
      </div>

      <h3 className="timeline_title">
        <span className="timeline_org">{entry?.organisation}</span>
        {entry?.location && (
          <span className="timeline_location">
            <HugeiconsIcon icon={Location01Icon} width={16} height={16} />
            {entry.location}
          </span>
        )}
      </h3>

      <h4 className="timeline_sub_title">{entry?.role}</h4>
      <p className="timeline_dates">{entry?.dateRange}</p>

      {entry?.summary && <p className="timeline_summary">{entry.summary}</p>}

      {entry?.points?.length > 0 && (
        <ul className="timeline_points">
          {entry.points.map((point, index) => (
            <li key={index}>
              <p className="desc">{point}</p>
            </li>
          ))}
        </ul>
      )}

      {entry?.tags?.length > 0 && (
        <div className="timeline_tags">
          {entry.tags.map((tag) => (
            <span key={tag} className="project_tag">
              <HugeiconsIcon icon={Tag01Icon} width={13} height={13} />
              {tag}
            </span>
          ))}
        </div>
      )}
    </article>
  )
}

export default JourneyEntry
