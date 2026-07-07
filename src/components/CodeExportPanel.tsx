import { useMemo, useState } from 'react'
import { Check, Copy } from 'lucide-react'
import { Button } from './ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { generateCode, type ExportFormat } from '../lib/generateCode'
import { cn } from '../lib/utils'
import type { CardSettings } from '../types/card'

const FORMAT_OPTIONS: readonly { value: ExportFormat; label: string }[] = [
  { value: 'html-css', label: 'HTML/CSS' },
  { value: 'jsx-tailwind', label: 'JSX + Tailwind' },
  { value: 'css-custom', label: 'Pure CSS' },
]

interface CodeExportPanelProps {
  settings: CardSettings
  collapsed?: boolean
}

export function CodeExportPanel({ settings, collapsed = false }: CodeExportPanelProps) {
  const [format, setFormat] = useState<ExportFormat>('html-css')
  const [copied, setCopied] = useState(false)

  const code = useMemo(() => generateCode(format, settings), [format, settings])

  async function handleCopy() {
    await navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 1500)
  }

  return (
    <Tabs
      value={format}
      onValueChange={(value) => setFormat(value as ExportFormat)}
      aria-hidden={collapsed}
      className={cn(
        'shrink-0 overflow-hidden border-l border-border bg-background transition-all duration-300 ease-in-out',
        collapsed ? 'w-0 border-transparent opacity-0' : 'w-96 opacity-100',
      )}
    >
      <div className="border-b border-border p-2">
        <TabsList className="w-full">
          {FORMAT_OPTIONS.map((option) => (
            <TabsTrigger key={option.value} value={option.value}>
              {option.label}
            </TabsTrigger>
          ))}
        </TabsList>
      </div>

      <TabsContent
        value={format}
        className="relative flex-1 overflow-auto p-4 font-mono text-xs leading-relaxed text-foreground"
      >
        {/* h-0 keeps this out of normal flow so it doesn't push the code down; sticky keeps it pinned while the code scrolls underneath. */}
        <div className="sticky top-1 z-10 h-0">
          <div className="flex justify-end pr-1">
            <Button
              variant="outline"
              size="sm"
              onClick={handleCopy}
              className="shadow-sm"
            >
              {copied ? <Check /> : <Copy />}
              {copied ? 'Copied!' : 'Copy code'}
            </Button>
          </div>
        </div>
        <pre>
          <code>{code}</code>
        </pre>
      </TabsContent>
    </Tabs>
  )
}
