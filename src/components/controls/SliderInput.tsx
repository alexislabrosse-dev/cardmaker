import { useEffect, useState } from 'react'
import { Field } from './Field'
import { Slider } from '../ui/slider'

interface SliderInputProps {
  label: string
  value: number
  min: number
  max: number
  step?: number
  unit?: string
  onChange: (value: number) => void
}

export function SliderInput({
  label,
  value,
  min,
  max,
  step = 1,
  unit = 'px',
  onChange,
}: SliderInputProps) {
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
    const clamped = Math.min(max, Math.max(min, parsed))
    onChange(clamped)
    setText(String(clamped))
  }

  return (
    <Field
      label={label}
      suffix={
        <span className="flex items-center gap-1">
          <input
            type="number"
            min={min}
            max={max}
            step={step}
            value={text}
            onChange={(e) => setText(e.target.value)}
            onBlur={(e) => commit(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter') e.currentTarget.blur()
            }}
            className="w-12 rounded-sm border border-transparent bg-transparent px-1 py-0.5 text-right font-mono text-xs text-foreground outline-none hover:border-input focus:border-input focus:bg-background"
          />
          {unit}
        </span>
      }
    >
      <Slider
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={([next]) => onChange(next)}
      />
    </Field>
  )
}
