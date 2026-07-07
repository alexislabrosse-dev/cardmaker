import { CardFace } from './CardFace'
import { Button } from './ui/button'
import type { CardSettings } from '../types/card'

const GRID_COUNT = 6
const NAV_LINKS = ['Home', 'Products', 'Pricing', 'About']

interface CardGridProps {
  settings: CardSettings
}

/**
 * Stages several copies of the current card inside a fake storefront page
 * (header, nav, hero) so it can be judged in context, not floating alone.
 */
export function CardGrid({ settings }: CardGridProps) {
  return (
    <div className="flex h-full w-full flex-col overflow-auto bg-background">
      <header className="flex shrink-0 items-center justify-between border-b border-border px-6 py-4">
        <span className="text-base font-semibold tracking-tight">Acme Store</span>
        <div className="flex items-center gap-6">
          <nav className="flex items-center gap-5 text-sm text-muted-foreground">
            {NAV_LINKS.map((link) => (
              <span key={link}>{link}</span>
            ))}
          </nav>
          <Button size="sm">Sign in</Button>
        </div>
      </header>

      <div className="flex flex-col items-center gap-1 px-6 pt-10 pb-6 text-center">
        <h2 className="text-2xl font-semibold tracking-tight">Our Products</h2>
        <p className="max-w-md text-sm text-muted-foreground">
          Browse our full collection, crafted with care and ready to ship.
        </p>
      </div>

      <div className="flex flex-1 flex-wrap content-start items-start justify-center gap-6 px-6 pb-10">
        {Array.from({ length: GRID_COUNT }, (_, i) => (
          <CardFace key={i} settings={settings} />
        ))}
      </div>
    </div>
  )
}
