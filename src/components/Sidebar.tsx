import { RotateCcw } from 'lucide-react'
import { Button } from './ui/button'
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs'
import { ButtonGroup } from './controls/ButtonGroup'
import { ColorPickerInput } from './controls/ColorPickerInput'
import { DimensionInput } from './controls/DimensionInput'
import { ImageRadiusInput } from './controls/ImageRadiusInput'
import { SliderInput } from './controls/SliderInput'
import { SwitchInput } from './controls/SwitchInput'
import { cn } from '../lib/utils'
import type { BoxShadowPreset, CardSettings, FooterType } from '../types/card'

const SHADOW_OPTIONS: readonly BoxShadowPreset[] = ['sm', 'md', 'lg', 'xl']
const FOOTER_OPTIONS: readonly FooterType[] = [
  'none',
  'button',
  'link',
  'meta',
  'price',
]

interface SidebarProps {
  settings: CardSettings
  onChange: <K extends keyof CardSettings>(key: K, value: CardSettings[K]) => void
  onReset: () => void
  collapsed?: boolean
}

export function Sidebar({ settings, onChange, onReset, collapsed = false }: SidebarProps) {
  return (
    <aside
      aria-hidden={collapsed}
      className={cn(
        'flex shrink-0 flex-col overflow-hidden border-r border-border bg-background transition-all duration-300 ease-in-out',
        collapsed ? 'w-0 border-transparent opacity-0' : 'w-72 opacity-100',
      )}
    >
      <div className="flex items-center justify-between p-4 pb-0">
        <h2 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
          Settings
        </h2>
        <Button variant="outline" size="sm" onClick={onReset}>
          <RotateCcw />
          Reset
        </Button>
      </div>

      <Tabs defaultValue="style" className="flex-1 overflow-hidden p-4">
        <TabsList className="w-full">
          <TabsTrigger value="style">Style</TabsTrigger>
          <TabsTrigger value="options">Options</TabsTrigger>
        </TabsList>

        <TabsContent value="style" className="flex flex-col gap-5 overflow-hidden">
          <ColorPickerInput
            label="Background color"
            value={settings.backgroundColor}
            onChange={(value) => onChange('backgroundColor', value)}
          />

          <ColorPickerInput
            label="Text color"
            value={settings.textColor}
            onChange={(value) => onChange('textColor', value)}
          />

          <SliderInput
            label="Border radius"
            value={settings.borderRadius}
            min={0}
            max={48}
            onChange={(value) => onChange('borderRadius', value)}
          />

          <ButtonGroup
            label="Box shadow"
            value={settings.boxShadow}
            options={SHADOW_OPTIONS}
            onChange={(value) => onChange('boxShadow', value)}
          />

          <SliderInput
            label="Padding"
            value={settings.padding}
            min={0}
            max={64}
            onChange={(value) => onChange('padding', value)}
          />

          <ImageRadiusInput
            settings={settings}
            onChange={(value) => onChange('imageRadius', value)}
          />

          <DimensionInput
            label="Width"
            value={settings.width}
            min={100}
            max={800}
            onChange={(value) => onChange('width', value)}
          />

          <DimensionInput
            label="Height"
            value={settings.height}
            min={100}
            max={800}
            onChange={(value) => onChange('height', value)}
          />
        </TabsContent>

        <TabsContent value="options" className="flex flex-col gap-5 overflow-hidden">
          <div className="flex flex-col gap-3">
            <SwitchInput
              label="Show image"
              checked={settings.showImage}
              onChange={(checked) => onChange('showImage', checked)}
            />
            <SwitchInput
              label="Show title"
              checked={settings.showTitle}
              onChange={(checked) => onChange('showTitle', checked)}
            />
            <SwitchInput
              label="Show description"
              checked={settings.showText}
              onChange={(checked) => onChange('showText', checked)}
            />
          </div>

          <ButtonGroup
            label="Footer"
            value={settings.footer}
            options={FOOTER_OPTIONS}
            columns={3}
            onChange={(value) => onChange('footer', value)}
          />
        </TabsContent>
      </Tabs>
    </aside>
  )
}
