import { HexColorPicker } from 'react-colorful'
import { Field } from './Field'
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover'
import { Separator } from '../ui/separator'

interface ColorPickerInputProps {
  label: string
  value: string
  onChange: (value: string) => void
}

export function ColorPickerInput({
  label,
  value,
  onChange,
}: ColorPickerInputProps) {
  return (
    <Field label={label}>
      <Popover>
        <PopoverTrigger asChild>
          <button
            type="button"
            className="flex w-full cursor-pointer items-center gap-2 rounded-md border border-input bg-background p-1.5 text-left"
          >
            <span
              aria-hidden
              className="size-6 shrink-0 rounded border border-input"
              style={{ backgroundColor: value }}
            />
            <span className="font-mono text-xs text-foreground">{value}</span>
          </button>
        </PopoverTrigger>

        <PopoverContent className="w-auto">
          <HexColorPicker color={value} onChange={onChange} />
          <Separator />
          <input
            type="text"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            spellCheck={false}
            className="w-full rounded-md border border-input bg-background px-2 py-1.5 font-mono text-xs text-foreground outline-none"
          />
        </PopoverContent>
      </Popover>
    </Field>
  )
}
