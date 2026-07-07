import { useEffect, useRef, useState } from 'react'
import { useTheme } from 'next-themes'
import { Coffee, Eye, Gamepad2, LayoutGrid } from 'lucide-react'
import { CardGrid } from './components/CardGrid'
import { CardMemoryGame } from './components/CardMemoryGame'
import { CardPreview } from './components/CardPreview'
import { CodeExportPanel } from './components/CodeExportPanel'
import { Sidebar } from './components/Sidebar'
import { ThemeToggle } from './components/ThemeToggle'
import { Button } from './components/ui/button'
import { Tabs, TabsList, TabsTrigger } from './components/ui/tabs'
import { cn } from './lib/utils'
import { DEFAULT_CARD_SETTINGS, THEME_CARD_COLORS, type CardSettings } from './types/card'

type CanvasView = 'preview' | 'grid' | 'play'

function App() {
  const [settings, setSettings] = useState<CardSettings>(DEFAULT_CARD_SETTINGS)
  const [canvasView, setCanvasView] = useState<CanvasView>('preview')
  const { resolvedTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  /**
   * Card background/text follow the site theme until the user picks their
   * own color, at which point that pick sticks regardless of theme changes.
   */
  const customizedColors = useRef({ backgroundColor: false, textColor: false })

  useEffect(() => setMounted(true), [])

  useEffect(() => {
    if (!mounted) return
    const theme = resolvedTheme === 'dark' ? 'dark' : 'light'
    setSettings((prev) => ({
      ...prev,
      backgroundColor: customizedColors.current.backgroundColor
        ? prev.backgroundColor
        : THEME_CARD_COLORS[theme].backgroundColor,
      textColor: customizedColors.current.textColor
        ? prev.textColor
        : THEME_CARD_COLORS[theme].textColor,
    }))
  }, [mounted, resolvedTheme])

  function handleChange<K extends keyof CardSettings>(
    key: K,
    value: CardSettings[K],
  ) {
    if (key === 'backgroundColor') customizedColors.current.backgroundColor = true
    if (key === 'textColor') customizedColors.current.textColor = true
    setSettings((prev) => ({ ...prev, [key]: value }))
  }

  function handleReset() {
    customizedColors.current = { backgroundColor: false, textColor: false }
    const theme = resolvedTheme === 'dark' ? 'dark' : 'light'
    setSettings({ ...DEFAULT_CARD_SETTINGS, ...THEME_CARD_COLORS[theme] })
  }

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-background text-foreground">
      <header className="flex h-14 shrink-0 items-center justify-between border-b border-border px-4">
        <div className="flex items-baseline gap-2">
          <h1 className="text-sm font-semibold tracking-wide">Card Builder</h1>
          <span className="text-xs text-muted-foreground">Designed by Alexis Labrosse</span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" asChild>
            <a href="https://ko-fi.com/alexislabrosse" target="_blank" rel="noopener noreferrer">
              <Coffee />
              Buy me a coffee
            </a>
          </Button>
          <ThemeToggle />
        </div>
      </header>

      <div className="flex flex-1 overflow-hidden">
        <Sidebar
          settings={settings}
          onChange={handleChange}
          onReset={handleReset}
          collapsed={canvasView !== 'preview'}
        />

        <main
          className={cn(
            'relative flex flex-1 overflow-hidden pb-20',
            canvasView === 'grid' ? 'p-0' : 'items-center justify-center bg-muted/40 p-8',
          )}
        >
          {canvasView === 'preview' && (
            <CardPreview settings={settings} onChange={handleChange} />
          )}
          {canvasView === 'grid' && <CardGrid settings={settings} />}
          {canvasView === 'play' && <CardMemoryGame settings={settings} />}

          <div className="absolute inset-x-0 bottom-6 flex justify-center">
            <Tabs value={canvasView} onValueChange={(value) => setCanvasView(value as CanvasView)}>
              <TabsList>
                <TabsTrigger value="preview">
                  <Eye />
                  Preview
                </TabsTrigger>
                <TabsTrigger value="grid">
                  <LayoutGrid />
                  Grid
                </TabsTrigger>
                <TabsTrigger value="play">
                  <Gamepad2 />
                  Play with your cards
                </TabsTrigger>
              </TabsList>
            </Tabs>
          </div>
        </main>

        <CodeExportPanel settings={settings} collapsed={canvasView !== 'preview'} />
      </div>
    </div>
  )
}

export default App
