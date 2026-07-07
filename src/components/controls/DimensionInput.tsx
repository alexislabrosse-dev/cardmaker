import { Field } from './Field'

/** Matches the card's default width, used as the starting value whenever "auto" is unchecked. */
const DEFAULT_VALUE = 320

interface DimensionInputProps {
  label: string
  value: number | 'auto'
  min?: number
  max?: number
  onChange: (value: number | 'auto') => void
}

export function DimensionInput({
  label,
  value,
  min = 0,
  max = 800,
  onChange,
}: DimensionInputProps) {
  const isAuto = value === 'auto'
  const defaultValue = Math.min(max, Math.max(min, DEFAULT_VALUE))

  return (
    <Field label={label}>
      <div className="flex items-center gap-2">
        <input
          type="number"
          min={min}
          max={max}
          disabled={isAuto}
          value={isAuto ? '' : value}
          placeholder="auto"
          onChange={(e) => onChange(Number(e.target.value))}
          className="w-full rounded-md border border-input bg-background px-2 py-1.5 font-mono text-xs text-foreground outline-none disabled:opacity-40"
        />
        <label className="flex shrink-0 cursor-pointer items-center gap-1.5 text-xs text-muted-foreground">
          <input
            type="checkbox"
            checked={isAuto}
            onChange={(e) => onChange(e.target.checked ? 'auto' : defaultValue)}
            className="size-3.5 cursor-pointer accent-primary"
          />
          auto
        </label>
      </div>
    </Field>
  )
}
