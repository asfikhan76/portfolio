import { BriefcaseBusiness } from 'lucide-react'
import { content } from '@/lib/content'
import { BentoCard, CardLockup, Chip, IconChip } from '@/components/about/BentoCard'

const role = content.experience.find((entry) => entry.kind === 'role') ?? content.experience[0]

// Current role (DESIGN.md 11.2): wide card. The role's focal line (or its
// first highlight) is quoted verbatim; the dates show top right when the
// source gives them, and the company line names the role's own location
// when there is one.
export default function RoleCard({ className = '' }: { className?: string }) {
  return (
    <BentoCard className={className}>
      <div className="flex items-start justify-between gap-4">
        <IconChip icon={BriefcaseBusiness} />
        {role.start && role.end && (
          <p className="pt-2.5 font-mono text-xs text-muted">
            {role.start} - {role.end}
          </p>
        )}
      </div>

      <p className="mt-6 max-w-[32ch] font-display text-2xl leading-snug text-balance text-fg md:text-[28px]">
        {role.focus ?? role.highlights[0]}
      </p>

      <ul className="mt-5 flex flex-wrap gap-2" aria-label="Focus areas">
        {role.tags.map((tag) => (
          <li key={tag}>
            <Chip>{tag}</Chip>
          </li>
        ))}
      </ul>

      <CardLockup
        caption={
          <>
            <span translate="no">{role.company}</span>
            {role.location && ` (${role.location})`}
          </>
        }
        title={role.title}
      />
    </BentoCard>
  )
}
