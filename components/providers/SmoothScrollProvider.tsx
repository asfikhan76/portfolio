'use client'

import { type ReactNode } from 'react'
import { useGSAP } from '@gsap/react'
import { registerGsap, ScrollSmoother } from '@/lib/gsap'
import { onIdle } from '@/lib/idle'
import { prefersReducedMotion } from '@/lib/motion-preferences'
import { navOffset } from '@/lib/scroll'

registerGsap()

// Creates the smoother. It must exist before any section's ScrollTriggers:
// as the provider's own effect it ran last (React runs effects children
// first), after every trigger had measured the page against the native
// scroll, and creating it then measured them all again (about 0.2s of a
// slower phone's main thread, 2026-10-27). So this is the content's first
// child (it renders nothing): its effect runs first and queues the smoother
// as the first idle task, ahead of the sections' setups (lib/idle.ts), and
// each trigger measures once. Creating it takes about 0.2s on a slower
// phone, so it no longer sits inside the hydration commit either. Until it
// exists (a few frames) the page scrolls natively; on touch screens it
// doesn't smooth anyway. The wrapper's refs aren't attached when the effect
// runs, so it finds the two elements by id.
function SmootherSetup() {
  useGSAP(() => {
    if (prefersReducedMotion()) return

    let smoother: ScrollSmoother | undefined
    let frame = 0
    const cancel = onIdle(() => {
      const created = (smoother = ScrollSmoother.create({
        wrapper: '#smooth-wrapper',
        content: '#smooth-content',
        smooth: 0.6,
        effects: true,
      }))

      // Arriving from another page at a section ("/#skills"): the browser's
      // own fragment jump can't move the smoother's fixed content, so jump
      // there once the smoother runs. (Under reduced motion there is no
      // smoother and the browser's jump works.)
      const target = window.location.hash.length > 1 ? document.getElementById(window.location.hash.slice(1)) : null
      frame = target ? requestAnimationFrame(() => created.scrollTo(target, false, `top top+=${navOffset()}`)) : 0
    })

    return () => {
      cancel()
      cancelAnimationFrame(frame)
      smoother?.kill()
    }
  })

  return null
}

export default function SmoothScrollProvider({ children }: { children: ReactNode }) {
  return (
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <SmootherSetup />
        {children}
      </div>
    </div>
  )
}
