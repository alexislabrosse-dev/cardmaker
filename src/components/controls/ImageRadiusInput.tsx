import { useEffect, useState } from 'react'
import { Field } from './Field'
import { Slider } from '../ui/slider'
import { resolveImageRadius } from '../../lib/nestedRadius'
import type { CardSettings } from '../../types/card'

const MIN = 0
const MAX = 48

interface ImageRadiusInputProps {
  settings: CardSettings
  onChange: (value: number | 'auto') => void
}

export function ImageRadiusInput({ settings, onChange }: ImageRadiusInputProps) {
  const isAuto = settings.imageRadius === 'auto'
  const value = resolveImageRadius(settings)

  const [text, setText] = useState(String(value))

  useEffect(() => {
    setText(String(value))
  }, [value])

  function commit(raw: string) {
    const parsed = Number(raw)
    if (raw.trim() === '' || Number.isNaN(parsed)) {
      setText(String(value))
      return
    }
    const clamped = Math.min(MAX, Math.max(MIN, parsed))
    onChange(clamped)
    setText(String(clamped))
  }

  return (
    <Field
      label="Image radius"
      suffix={
        <span className="flex items-center gap-1">
          <input
            type="number"
            min={MIN}
            max={MAX}
            disabled={isAuto}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur()
            }}
            className="w-12 rounded-sm border border-transparent bg-transparent px-1 py-0.5 text-right font-mono text-xs text-foreground outline-none hover:border-input focus:border-input focus:bg-background disabled:opacity-40"
          />
          px
        </span>
      }
    >
      <div className="flex items-center gap-2">
        <Slider
          min={MIN}
          max={MAX}
          value={[value]}
          disabled={isAuto}
          onValueChange={([next]) => onChange(next)}
          className="flex-1"
        />
        <label className="flex shrink-0 cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={isAuto}
            onChange={(e) => onChange(e.target.checked ? 'auto' : value)}
            className="size-3.5 cursor-pointer accent-primary"
          />
          auto
        </label>
      </div>
    </Field>
  )
}
