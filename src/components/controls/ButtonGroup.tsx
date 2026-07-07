import { Field } from './Field'

interface ButtonGroupProps<T extends string> {
  label: string
  value: T
  options: readonly T[]
  onChange: (value: T) => void
  columns?: number
}

export function ButtonGroup<T extends string>({
  label,
  value,
  options,
  onChange,
  columns,
}: ButtonGroupProps<T>) {
  return (
    <Field label={label}>
      <div
        className="grid gap-1"
        style={{
          gridTemplateColumns: `repeat(${columns ?? options.length}, minmax(0, 1fr))`,
        }}
      >
        {options.map((option) => (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`cursor-pointer rounded-md border px-2 py-1.5 text-xs font-medium capitalize transition-colors ${
              value === option
                ? 'border-primary bg-primary/10 text-primary'
                : 'border-input bg-background text-muted-foreground hover:border-ring/50 hover:text-foreground'
            }`}
          >
            {option}
          </button>
        ))}
      </div>
    </Field>
  )
}
