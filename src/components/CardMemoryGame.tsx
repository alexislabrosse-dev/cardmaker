import { useState, type CSSProperties } from 'react'
import { RotateCcw, Sparkles } from 'lucide-react'
import { Button } from './ui/button'
import { CardFace } from './CardFace'
import { resolveBoxShadow } from '../lib/boxShadow'
import { MEMORY_IMAGE_URLS } from '../lib/defaultContent'
import type { FooterContentOverride } from './CardFooter'
import type { CardSettings } from '../types/card'

interface PairContent {
  title: string
  text: string
  imageUrl: string
  /** Whatever footer type is enabled, each pair shows its own label/name/price so pairs stay distinguishable. */
  footerContent: FooterContentOverride
}

/** Distinct title/text/photo/footer per pair so tiles can be told apart by their content, not just the image. */
const PAIR_CONTENT: readonly PairContent[] = [
  {
    title: 'Sunset Trail',
    text: 'A golden-hour hike above the clouds.',
    imageUrl: MEMORY_IMAGE_URLS[0],
    footerContent: { label: 'Start hike', metaName: 'Alex Rivera', metaDate: 'Apr 3', priceAmount: '$19' },
  },
  {
    title: 'Ocean Breeze',
    text: 'Salt air and an endless horizon.',
    imageUrl: MEMORY_IMAGE_URLS[1],
    footerContent: { label: 'Dive in', metaName: 'Maya Chen', metaDate: 'May 12', priceAmount: '$24' },
  },
  {
    title: 'Mountain Peak',
    text: 'Crisp air and a quiet summit view.',
    imageUrl: MEMORY_IMAGE_URLS[2],
    footerContent: { label: 'Summit now', metaName: 'Sam Cole', metaDate: 'Jun 8', priceAmount: '$29' },
  },
  {
    title: 'City Lights',
    text: 'Neon streets after the rain.',
    imageUrl: MEMORY_IMAGE_URLS[3],
    footerContent: { label: 'Explore city', metaName: 'Jordan Lee', metaDate: 'Jul 21', priceAmount: '$15' },
  },
]

const PAIR_COUNT = PAIR_CONTENT.length
const FLIP_BACK_DELAY_MS = 700
const FLIP_DURATION_MS = 500

interface Tile {
  id: number
  pairId: number
  matched: boolean
}

function shuffledTiles(): Tile[] {
  const pairIds = Array.from({ length: PAIR_COUNT }, (_, i) => i)
  const deck = [...pairIds, ...pairIds]
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck.map((pairId, id) => ({ id, pairId, matched: false }))
}

interface CardMemoryGameProps {
  settings: CardSettings
}

/**
 * Memory-match minigame using the same CardFace as Preview/Grid for every
 * tile, but each pair gets its own title/text/photo/footer so pairs stay
 * distinguishable no matter which of those fields the user has enabled.
 */
export function CardMemoryGame({ settings }: CardMemoryGameProps) {
  const [tiles, setTiles] = useState<Tile[]>(shuffledTiles)
  const [flippedIds, setFlippedIds] = useState<number[]>([])
  const [moves, setMoves] = useState(0)
  const [busy, setBusy] = useState(false)

  const won = tiles.every((tile) => tile.matched)

  /**
   * No width/height here: the back sits absolutely over the front (which
   * stays mounted and just visually hidden), so it always inherits the
   * front's real footprint instead of collapsing to its own icon content.
   */
  const backStyle: CSSProperties = {
    backgroundColor: settings.backgroundColor,
    color: settings.textColor,
    borderRadius: `${settings.borderRadius}px`,
    boxShadow: resolveBoxShadow(settings.boxShadow, settings.backgroundColor),
  }

  function handleReset() {
    setTiles(shuffledTiles())
    setFlippedIds([])
    setMoves(0)
    setBusy(false)
  }

  function handleTileClick(id: number) {
    if (busy || flippedIds.includes(id) || flippedIds.length === 2) return
    const tile = tiles.find((t) => t.id === id)
    if (!tile || tile.matched) return

    const nextFlipped = [...flippedIds, id]
    setFlippedIds(nextFlipped)
    if (nextFlipped.length < 2) return

    setBusy(true)
    setMoves((m) => m + 1)
    const [firstId, secondId] = nextFlipped
    const first = tiles.find((t) => t.id === firstId)
    const second = tiles.find((t) => t.id === secondId)
    const isMatch = first?.pairId === second?.pairId

    setTimeout(() => {
      if (isMatch) {
        setTiles((prev) =>
          prev.map((t) => (t.id === firstId || t.id === secondId ? { ...t, matched: true } : t)),
        )
      }
      setFlippedIds([])
      setBusy(false)
    }, FLIP_BACK_DELAY_MS)
  }

  return (
    <div className="flex h-full w-full flex-col items-center gap-4 overflow-auto p-2">
      <p className="max-w-sm shrink-0 text-center text-sm text-muted-foreground">
        Flip two cards at a time and find every matching pair in as few moves as possible.
      </p>

      <div className="flex shrink-0 items-center gap-3 text-sm text-muted-foreground">
        <span>{won ? `You won in ${moves} moves!` : `Moves: ${moves}`}</span>
        <Button variant="outline" size="sm" onClick={handleReset}>
          <RotateCcw />
          Reset
        </Button>
      </div>

      <div className="flex flex-wrap items-start justify-center gap-6">
        {tiles.map((tile) => {
          const revealed = tile.matched || flippedIds.includes(tile.id)
          const content = PAIR_CONTENT[tile.pairId]
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => handleTileClick(tile.id)}
              disabled={tile.matched}
              className="max-w-full cursor-pointer text-left transition-transform hover:scale-[1.02] disabled:cursor-default disabled:opacity-60"
            >
              <div className="relative max-w-full" style={{ perspective: '1200px' }}>
                {/* Invisible, normal-flow copy: gives the tile its real footprint (front's size), which the absolutely-positioned flipper below then fills. */}
                <div style={{ visibility: 'hidden' }}>
                  <CardFace
                    settings={settings}
                    title={content.title}
                    text={content.text}
                    imageUrl={content.imageUrl}
                    footerContent={content.footerContent}
                  />
                </div>

                <div
                  className="absolute inset-0 transition-transform ease-in-out"
                  style={{
                    transformStyle: 'preserve-3d',
                    transitionDuration: `${FLIP_DURATION_MS}ms`,
                    transform: revealed ? 'rotateY(180deg)' : 'rotateY(0deg)',
                  }}
                >
                  <div
                    aria-hidden
                    style={{ ...backStyle, backfaceVisibility: 'hidden' }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <Sparkles className="size-6 opacity-30" />
                  </div>

                  <div
                    className="absolute inset-0"
                    style={{ backfaceVisibility: 'hidden', transform: 'rotateY(180deg)' }}
                  >
                    <CardFace
                      settings={settings}
                      title={content.title}
                      text={content.text}
                      imageUrl={content.imageUrl}
                      footerContent={content.footerContent}
                    />
                  </div>
                </div>
              </div>
            </button>
          )
        })}
      </div>
    </div>
  )
}
