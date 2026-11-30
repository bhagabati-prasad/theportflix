"use client"

import Lenis from "lenis"
import { useEffect } from "react"

export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      smoothWheel: true,
      wheelMultiplier: 0.8,
      touchMultiplier: 2,
      smoothTouch: true,
    })

    // Exposed so overlays (e.g. the project sidebar) can pause page scrolling.
    window.lenis = lenis

    function raf(time) {
      lenis.raf(time)
      requestAnimationFrame(raf)
    }

    requestAnimationFrame(raf)

    return () => {
      lenis.destroy()
      if (window.lenis === lenis) delete window.lenis
    }
  }, [])

  return null
}
