import { Switch } from '../ui/switch'

interface SwitchInputProps {
  label: string
  checked: boolean
  onChange: (checked: boolean) => void
}

export function SwitchInput({ label, checked, onChange }: SwitchInputProps) {
  return (
    <label className="flex cursor-pointer items-center justify-between gap-2">
      <span className="text-xs font-medium text-muted-foreground">{label}</span>
      <Switch checked={checked} onCheckedChange={onChange} />
    </label>
  )
}
