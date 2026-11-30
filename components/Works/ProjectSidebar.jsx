"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import { createPortal } from "react-dom"
import { HugeiconsIcon } from "@hugeicons/react"
import { Cancel01Icon, Tag01Icon } from "@hugeicons/core-free-icons"
import "./project-sidebar.scss"

/** Keep in sync with the slide-out animation duration in project-sidebar.scss. */
const ANIMATION_MS = 420

const ProjectSidebar = ({ project, index = 0, onClose }) => {
  const [closing, setClosing] = useState(false)
  const closeBtnRef = useRef(null)
  const closeTimer = useRef(null)

  const handleClose = useCallback(() => {
    if (closeTimer.current) return
    setClosing(true)
    closeTimer.current = setTimeout(() => {
      closeTimer.current = null
      setClosing(false)
      onClose?.()
    }, ANIMATION_MS)
  }, [onClose])

  // Close on Escape, lock background scrolling (incl. Lenis smooth scroll).
  useEffect(() => {
    if (!project) return

    const onKeyDown = (e) => {
      if (e.key === "Escape") handleClose()
    }

    document.addEventListener("keydown", onKeyDown)

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.lenis?.stop()

    closeBtnRef.current?.focus()

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      window.lenis?.start()
    }
  }, [project, handleClose])

  // Don't leave a pending timer behind on unmount.
  useEffect(
    () => () => {
      if (closeTimer.current) clearTimeout(closeTimer.current)
    },
    []
  )

  if (!project || typeof document === "undefined") return null

  const count = index < 9 ? `0${index + 1}` : `${index + 1}`

  return createPortal(
    <div
      className={`project_sidebar_root ${closing ? "is_closing" : ""}`}
      role="dialog"
      aria-modal="true"
      aria-label={`${project.title} project details`}
    >
      <div className="project_sidebar_backdrop" onClick={handleClose} />

      <aside className="project_sidebar_panel" data-lenis-prevent>
        <button
          type="button"
          className="project_sidebar_close"
          onClick={handleClose}
          aria-label="Close project details"
          ref={closeBtnRef}
        >
          <HugeiconsIcon icon={Cancel01Icon} width={20} height={20} />
        </button>

        <div className="project_sidebar_scroll">
          <div className="project_sidebar_hero">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={project.images?.[0]} alt={project.title} loading="lazy" />
            <span className="project_sidebar_count">{count}</span>
          </div>

          <div className="project_sidebar_body">
            {project.subtitle && (
              <p className="project_sidebar_eyebrow">{project.subtitle}</p>
            )}
            <h2 className="project_sidebar_title">{project.title}</h2>

            <div className="project_sidebar_meta">
              {project.company && <span>{project.company}</span>}
              {project.period && <span>{project.period}</span>}
            </div>

            <p className="project_sidebar_summary">{project.summary}</p>

            {project.tags?.length > 0 && (
              <section className="project_sidebar_section">
                <h3>Tech stack</h3>
                <div className="project_sidebar_tags">
                  {project.tags.map((tag) => (
                    <span key={tag} className="project_tag">
                      <HugeiconsIcon icon={Tag01Icon} width={13} height={13} />
                      {tag}
                    </span>
                  ))}
                </div>
              </section>
            )}

            {project.highlights?.length > 0 && (
              <section className="project_sidebar_section">
                <h3>What I built</h3>
                <ul className="project_sidebar_list">
                  {project.highlights.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        </div>
      </aside>
    </div>,
    document.body
  )
}

export default ProjectSidebar
