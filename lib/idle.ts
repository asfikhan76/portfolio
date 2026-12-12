import { gsap } from '@/lib/gsap'

type ContextSafe = <T extends Function>(func: T) => T

/** Runs fn in its own task when the browser is next idle, or after `timeout`
 *  ms if it never is; returns a cancel function. Callbacks run in the order
 *  they were queued. Safari has no requestIdleCallback, and a plain task
 *  still splits the work. */
export function onIdle(fn: () => void, timeout = 500): () => void {
  if (typeof window.requestIdleCallback === 'function') {
    const id = window.requestIdleCallback(fn, { timeout })
    return () => window.cancelIdleCallback(id)
  }
  const id = window.setTimeout(fn, 1)
  return () => window.clearTimeout(id)
}

/**
 * Scroll animations for sections that start below the fold. Set up straight
 * in useGSAP, every section ran inside the hydration commit, one after
 * another, as a single task of about a second on a slower phone (measured
 * 2026-10-27), when no tap could be handled. Here each section's setup runs
 * in its own idle task instead, a few frames later. The sections are
 * off-screen then, so nothing visible changes: same states, same triggers,
 * same animations.
 *
 * `setup` receives a fresh gsap.matchMedia() to add its conditions to. It
 * runs through useGSAP's contextSafe, so selectors stay scoped to the
 * component and everything is reverted with it. Return the result from the
 * useGSAP callback: it cancels a pending setup and reverts a finished one.
 */
export function setupWhenIdle(contextSafe: ContextSafe | undefined, setup: (mm: gsap.MatchMedia) => void, timeout?: number) {
  let mm: gsap.MatchMedia | undefined
  const run = () => {
    mm = gsap.matchMedia()
    setup(mm)
  }
  const cancel = onIdle(contextSafe ? contextSafe(run) : run, timeout)
  return () => {
    cancel()
    mm?.revert()
  }
}
