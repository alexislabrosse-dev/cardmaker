import type { CSSProperties } from 'react'
import { CardFooter, type FooterContentOverride } from './CardFooter'
import { resolveBoxShadow, resolveBorderShadow } from '../lib/boxShadow'
import { DEFAULT_IMAGE_URL } from '../lib/defaultContent'
import { resolveImageRadius } from '../lib/nestedRadius'
import type { CardSettings } from '../types/card'

interface CardFaceProps {
  settings: CardSettings
  /** Overrides the placeholder photo/title/text/footer, e.g. so memory-game pairs can be told apart. */
  imageUrl?: string
  title?: string
  text?: string
  footerContent?: FooterContentOverride
}

/**
 * Read-only rendering of the card (no editable title/text inputs, no image
 * upload). Used wherever several copies are shown at once (Grid, Play) where
 * per-instance editable inputs would be confusing and out of sync.
 */
export function CardFace({
  settings,
  imageUrl = DEFAULT_IMAGE_URL,
  title = settings.title,
  text = settings.text,
  footerContent,
}: CardFaceProps) {
  const style: CSSProperties = {
    backgroundColor: settings.backgroundColor,
    color: settings.textColor,
    borderRadius: `${settings.borderRadius}px`,
    boxShadow: resolveBoxShadow(settings.boxShadow, settings.backgroundColor),
    padding: `${settings.padding}px`,
    width: settings.width === 'auto' ? 'auto' : `${settings.width}px`,
    height: settings.height === 'auto' ? 'auto' : `${settings.height}px`,
  }

  const imageStyle: CSSProperties = {
    borderRadius: `${resolveImageRadius(settings)}px`,
  }

  const imageBorderStyle: CSSProperties = {
    borderRadius: `${resolveImageRadius(settings)}px`,
    boxShadow: resolveBorderShadow(settings.boxShadow, settings.backgroundColor),
  }

  return (
    <div style={style} className="flex max-w-full flex-col gap-3">
      {settings.showImage && (
        <div style={imageStyle} className="relative h-36 w-full overflow-hidden bg-black/10">
          <img src={imageUrl} alt="" className="h-full w-full object-cover" />
          <div aria-hidden style={imageBorderStyle} className="pointer-events-none absolute inset-0" />
        </div>
      )}
      {settings.showTitle && (
        <h3 className="text-lg font-semibold leading-snug">{title}</h3>
      )}
      {settings.showText && (
        <p className="text-sm leading-relaxed opacity-80">{text}</p>
      )}
      <CardFooter footer={settings.footer} {...footerContent} />
    </div>
  )
}
