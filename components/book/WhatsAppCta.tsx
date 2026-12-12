import { ArrowUpRight, MessageCircle } from 'lucide-react'
import { content } from '@/lib/content'

const focusRing = 'focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent'

// The WhatsApp card that stands in for a booking embed: the page's one
// call to action, on an inset panel. A plain <a> to wa.me (opens in a new
// tab), so it works without JavaScript and needs no third-party origin in
// the CSP (next.config.js).
export default function WhatsAppCta() {
  const { whatsapp } = content.bookACall

  return (
    <div className="mx-auto max-w-md rounded-card border border-line-card bg-surface p-6 text-center shadow-lg shadow-black/5 sm:p-8 dark:shadow-none">
      <span
        aria-hidden="true"
        className="mx-auto flex size-12 items-center justify-center rounded-inset bg-accent/10 text-accent"
      >
        <MessageCircle size={20} strokeWidth={1.75} />
      </span>

      <h2 className="mt-5 font-display text-2xl leading-snug text-fg sm:text-3xl">Message me on WhatsApp</h2>
      <p className="mt-3 font-mono text-sm leading-6 text-text">
        The fastest way to reach me. Tell me about the role or the project, and I reply quickly.
      </p>

      <a
        href={whatsapp}
        target="_blank"
        rel="noopener noreferrer"
        className={`mt-6 inline-flex h-12 touch-manipulation items-center gap-3 rounded-full border border-black/10 bg-black/20 px-6 text-base text-fg backdrop-blur-xs transition-[background-color,color] duration-300 hover:bg-fg hover:text-bg dark:border-white/10 dark:bg-white/10 ${focusRing}`}
      >
        Open WhatsApp
        <ArrowUpRight size={18} strokeWidth={1.75} aria-hidden="true" />
      </a>

      <p className="mt-4 font-mono text-xs text-muted">Or use the email button above.</p>
    </div>
  )
}
