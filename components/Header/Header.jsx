"use client"

import { useCallback, useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { HugeiconsIcon } from "@hugeicons/react"
import {
  ArrowUpRight01Icon,
  Github01Icon,
  InstagramIcon,
  Linkedin01Icon,
} from "@hugeicons/core-free-icons"
import "./header.scss"

export const handleScroll = (e) => {
  let href = null
  if (typeof e == "string") {
    href = e
  } else {
    e.preventDefault()
    href = e.currentTarget.href
  }
  const targetId = href.split("#")[1]
  const element = document.getElementById(targetId)
  if (element) {
    element.scrollIntoView({ behavior: "smooth" })
  } else {
    // Section lives on the homepage — we are on another route (e.g. /projects).
    window.location.href = `/#${targetId}`
  }
}

const NAV_LINKS = [
  { id: "hero_section", label: "Home" },
  { id: "about_section", label: "About" },
  { id: "skills_section", label: "Skills" },
  { id: "works_section", label: "Works" },
  { id: "experience_section", label: "Experience" },
  { id: "blogs_section", label: "Blogs" },
]

const CTA_LINK = { id: "contact_section", label: "Let's talk" }

const SOCIALS = [
  {
    label: "GitHub",
    icon: Github01Icon,
    href: "https://github.com/bhagabati-prasad",
  },
  {
    label: "LinkedIn",
    icon: Linkedin01Icon,
    href: "https://www.linkedin.com/in/bhagabati-prasad",
  },
  {
    label: "Instagram",
    icon: InstagramIcon,
    href: "https://www.instagram.com/i.bhagabati_prasad",
  },
]

const pad = (n) => (n < 10 ? `0${n}` : `${n}`)

const Header = () => {
  const pathname = usePathname()
  const isHome = pathname === "/"

  // Store which route the overlay was opened on, so a route change closes it
  // without needing an effect that calls setState.
  const [openedAt, setOpenedAt] = useState(null)
  const open = openedAt !== null && openedAt === pathname

  const [scrolled, setScrolled] = useState(false)
  const [activeId, setActiveId] = useState("hero_section")

  // Glass background once the page moves off the top.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener("scroll", onScroll, { passive: true })
    return () => window.removeEventListener("scroll", onScroll)
  }, [])

  // Highlight whichever section owns the middle of the viewport.
  useEffect(() => {
    if (!isHome) return

    const sections = NAV_LINKS.concat(CTA_LINK)
      .map((link) => document.getElementById(link.id))
      .filter(Boolean)

    if (!sections.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActiveId(visible.target.id)
      },
      { rootMargin: "-45% 0px -45% 0px", threshold: 0 }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [isHome])

  const closeMenu = useCallback(() => setOpenedAt(null), [])

  // Lock the page (and Lenis) while the overlay is up; Escape closes it.
  useEffect(() => {
    if (!open) return

    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu()
    }

    document.addEventListener("keydown", onKeyDown)
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"
    window.lenis?.stop()

    return () => {
      document.removeEventListener("keydown", onKeyDown)
      document.body.style.overflow = previousOverflow
      window.lenis?.start()
    }
  }, [open, closeMenu])

  // The toggle disappears at 992px, so close rather than strand the overlay.
  useEffect(() => {
    const query = window.matchMedia("(min-width: 993px)")
    const onChange = (e) => {
      if (e.matches) closeMenu()
    }
    query.addEventListener("change", onChange)
    return () => query.removeEventListener("change", onChange)
  }, [closeMenu])

  const onNavClick = (e) => {
    closeMenu()
    handleScroll(e)
  }

  const onBrandClick = (e) => {
    closeMenu()
    if (isHome) {
      e.preventDefault()
      handleScroll("#hero_section")
    }
  }

  return (
    <>
      <header
        className={`site_header ${scrolled ? "is_scrolled" : ""} ${
          open ? "is_open" : ""
        }`}
      >
        <div className="container mx-auto">
          <div className="header_inner">
            <Link
              href="/"
              className="brand"
              aria-label="Home"
              onClick={onBrandClick}
            >
              <span>THE</span>
              <span>PORTFLiX</span>
            </Link>

            <nav className="desktop_nav" aria-label="Main">
              {NAV_LINKS.map((link) => (
                <Link
                  key={link.id}
                  href={`/#${link.id}`}
                  onClick={onNavClick}
                  className={`nav_link ${
                    isHome && activeId === link.id ? "is_active" : ""
                  }`}
                  aria-current={
                    isHome && activeId === link.id ? "true" : undefined
                  }
                >
                  {link.label}
                </Link>
              ))}

              <Link
                href="/projects"
                className={`nav_link ${
                  pathname === "/projects" ? "is_active" : ""
                }`}
              >
                Projects
              </Link>

              <Link
                href={`/#${CTA_LINK.id}`}
                onClick={onNavClick}
                className="nav_cta"
              >
                {CTA_LINK.label}
                <HugeiconsIcon icon={ArrowUpRight01Icon} width={16} />
              </Link>
            </nav>

            <button
              type="button"
              className="menu_toggle"
              onClick={() => setOpenedAt(open ? null : pathname)}
              aria-expanded={open}
              aria-controls="primary_navigation"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="menu_bar" />
              <span className="menu_bar" />
            </button>
          </div>
        </div>
      </header>

      <div
        id="primary_navigation"
        className={`nav_overlay ${open ? "is_open" : ""}`}
        inert={!open}
      >
        <nav className="nav_overlay_links" aria-label="Mobile">
          {NAV_LINKS.map((link, index) => (
            <Link
              key={link.id}
              href={`/#${link.id}`}
              onClick={onNavClick}
              className={`overlay_link ${
                isHome && activeId === link.id ? "is_active" : ""
              }`}
              style={{ "--stagger": index }}
            >
              <span className="overlay_link_num">{pad(index + 1)}</span>
              <span className="overlay_link_label">{link.label}</span>
              <HugeiconsIcon
                icon={ArrowUpRight01Icon}
                width={22}
                className="overlay_link_arrow"
              />
            </Link>
          ))}

          <Link
            href="/projects"
            onClick={closeMenu}
            className={`overlay_link ${
              pathname === "/projects" ? "is_active" : ""
            }`}
            style={{ "--stagger": NAV_LINKS.length }}
          >
            <span className="overlay_link_num">
              {pad(NAV_LINKS.length + 1)}
            </span>
            <span className="overlay_link_label">Projects</span>
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              width={22}
              className="overlay_link_arrow"
            />
          </Link>

          <Link
            href={`/#${CTA_LINK.id}`}
            onClick={onNavClick}
            className="overlay_link"
            style={{ "--stagger": NAV_LINKS.length + 1 }}
          >
            <span className="overlay_link_num">
              {pad(NAV_LINKS.length + 2)}
            </span>
            <span className="overlay_link_label">Contact</span>
            <HugeiconsIcon
              icon={ArrowUpRight01Icon}
              width={22}
              className="overlay_link_arrow"
            />
          </Link>
        </nav>

        <div className="nav_overlay_footer">
          <a
            className="nav_overlay_mail"
            href="mailto:bhagabatiprasada@gmail.com"
          >
            bhagabatiprasada@gmail.com
          </a>

          <div className="nav_overlay_socials">
            {SOCIALS.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
              >
                <HugeiconsIcon icon={social.icon} width={18} height={18} />
              </a>
            ))}
          </div>
        </div>
      </div>
    </>
  )
}

export default Header
