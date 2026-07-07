import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { Upload, X } from 'lucide-react'
import { CardFooter } from './CardFooter'
import { resolveBoxShadow, resolveBorderShadow } from '../lib/boxShadow'
import { DEFAULT_IMAGE_URL } from '../lib/defaultContent'
import { resolveImageRadius } from '../lib/nestedRadius'
import type { CardSettings } from '../types/card'

interface CardPreviewProps {
  settings: CardSettings
  onChange: <K extends keyof CardSettings>(key: K, value: CardSettings[K]) => void
}

/**
 * The uploaded image is preview-only state, deliberately kept out of
 * CardSettings: it never reaches the pure code generator, so the exported
 * code always shows the generic placeholder regardless of what's previewed.
 * Title/text, on the other hand, are real card content and live in
 * CardSettings, so edits here flow straight into the exported code.
 */
export function CardPreview({ settings, onChange }: CardPreviewProps) {
  const [imageUrl, setImageUrl] = useState<string | null>(null)
  const fileInputRef = useRef<HTMLInputElement>(null)
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    if (!imageUrl) return
    return () => URL.revokeObjectURL(imageUrl)
  }, [imageUrl])

  useEffect(() => {
    const textarea = textareaRef.current
    if (!textarea) return
    textarea.style.height = 'auto'
    textarea.style.height = `${textarea.scrollHeight}px`
  }, [settings.text])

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

  function handleFileChange(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setImageUrl(URL.createObjectURL(file))
    e.target.value = ''
  }

  function handleRemoveImage(e: React.MouseEvent) {
    e.stopPropagation()
    setImageUrl(null)
  }

  return (
    <div style={style} className="flex max-w-full flex-col gap-3">
      {settings.showImage && (
        <div
          style={imageStyle}
          className="group relative flex h-36 w-full items-center justify-center overflow-hidden bg-black/10"
        >
          <img
            src={imageUrl ?? DEFAULT_IMAGE_URL}
            alt=""
            className="h-full w-full object-cover"
          />

          <div aria-hidden style={imageBorderStyle} className="pointer-events-none absolute inset-0" />

          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="absolute inset-0 flex cursor-pointer items-center justify-center gap-1.5 bg-black/50 text-xs font-medium text-white opacity-0 transition-opacity group-hover:opacity-100"
          >
            <Upload className="size-4" />
            {imageUrl ? 'Replace image' : 'Upload image'}
          </button>

          {imageUrl && (
            <button
              type="button"
              onClick={handleRemoveImage}
              aria-label="Remove image"
              className="absolute top-1.5 right-1.5 flex size-5 cursor-pointer items-center justify-center rounded-full bg-black/60 text-white opacity-0 transition-opacity group-hover:opacity-100"
            >
              <X className="size-3" />
            </button>
          )}

          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
        </div>
      )}
      {settings.showTitle && (
        <input
          type="text"
          value={settings.title}
          onChange={(e) => onChange('title', e.target.value)}
          className="w-full rounded-sm border-none bg-transparent text-lg font-semibold leading-snug outline-none transition-shadow hover:ring-1 hover:ring-current/20 focus:ring-2 focus:ring-current/30"
        />
      )}
      {settings.showText && (
        <textarea
          ref={textareaRef}
          value={settings.text}
          onChange={(e) => onChange('text', e.target.value)}
          rows={1}
          className="w-full resize-none overflow-hidden rounded-sm border-none bg-transparent text-sm leading-relaxed opacity-80 outline-none transition-shadow hover:ring-1 hover:ring-current/20 focus:ring-2 focus:ring-current/30"
        />
      )}
      <CardFooter footer={settings.footer} />
    </div>
  )
}
