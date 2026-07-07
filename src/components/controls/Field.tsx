import type { ReactNode } from 'react'
import { Label } from '../ui/label'

interface FieldProps {
  label: string
  htmlFor?: string
  children: ReactNode
  suffix?: ReactNode
}

export function Field({ label, htmlFor, children, suffix }: FieldProps) {
  return (
    <div className="flex flex-col gap-1.5">
      <div className="flex items-center justify-between">
        <Label htmlFor={htmlFor} className="text-xs text-muted-foreground">
          {label}
        </Label>
        {suffix && (
          <span className="font-mono text-xs text-muted-foreground">{suffix}</span>
        )}
      </div>
      {children}
    </div>
  )
}
