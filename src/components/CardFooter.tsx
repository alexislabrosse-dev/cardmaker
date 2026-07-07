import type { FooterType } from '../types/card'

/** Lets callers (e.g. memory-game pairs) swap the footer's text/labels while keeping its layout. */
export interface FooterContentOverride {
  label?: string
  metaName?: string
  metaDate?: string
  priceAmount?: string
}

interface CardFooterProps extends FooterContentOverride {
  footer: FooterType
}

const BUTTON_CLASSES =
  'rounded-lg border border-current px-3.5 py-2 text-[13px] font-medium'

export function CardFooter({
  footer,
  label,
  metaName = 'Jane Doe',
  metaDate = 'Mar 12',
  priceAmount = '$29',
}: CardFooterProps) {
  if (footer === 'none') return null

  if (footer === 'button') {
    return (
      <button type="button" className={`mt-1 self-start ${BUTTON_CLASSES}`}>
        {label ?? 'Learn more'}
      </button>
    )
  }

  if (footer === 'link') {
    return (
      <a
        href="#"
        className="mt-1 self-start text-[13px] font-medium underline-offset-4 hover:underline"
      >
        {label ?? 'Read more →'}
      </a>
    )
  }

  if (footer === 'meta') {
    return (
      <div className="mt-1 flex items-center gap-2 text-[13px] opacity-80">
        <div className="size-6 shrink-0 rounded-full bg-current/20" />
        <span>{metaName}</span>
        <span>·</span>
        <span>{metaDate}</span>
      </div>
    )
  }

  return (
    <div className="mt-1 flex items-center justify-between">
      <span className="text-base font-semibold">{priceAmount}</span>
      <button type="button" className={BUTTON_CLASSES}>
        Buy now
      </button>
    </div>
  )
}
