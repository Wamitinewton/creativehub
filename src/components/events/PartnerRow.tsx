import { clsx } from 'clsx'
import type { Partner } from '@/types'

interface PartnerRowProps {
  partners: Partner[]
  maxVisible?: number
}

const tierLabel: Record<Partner['tier'], string> = {
  gold: 'Gold',
  silver: 'Silver',
  community: 'Community',
}

export function PartnerRow({ partners, maxVisible = 4 }: PartnerRowProps) {
  const visible = partners.slice(0, maxVisible)
  const overflow = partners.length - maxVisible

  return (
    <div className="flex items-center gap-3 flex-wrap">
      <span className="text-xs font-body text-soft-sage uppercase tracking-wide">Partners</span>
      {visible.map((partner) => (
        <div
          key={partner.id}
          title={`${partner.name} — ${tierLabel[partner.tier]} partner`}
          className={clsx(
            'h-7 px-2.5 rounded flex items-center justify-center bg-warm-parchment',
            'border',
            {
              'border-golden-amber/50': partner.tier === 'gold',
              'border-soft-sage': partner.tier === 'silver',
              'border-transparent': partner.tier === 'community',
            },
          )}
        >
          <span className="text-xs font-body font-medium text-warm-umber truncate max-w-[80px]">
            {partner.name}
          </span>
        </div>
      ))}
      {overflow > 0 && (
        <span className="text-xs text-soft-sage font-body">+{overflow} more</span>
      )}
    </div>
  )
}
