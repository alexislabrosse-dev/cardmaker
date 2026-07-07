/** All 4 levels use the "border via inset box-shadow" technique, from lightest to strongest. */
export type BoxShadowPreset = 'sm' | 'md' | 'lg' | 'xl'

/** Common recurring card footer patterns, or 'none' to omit the footer entirely. */
export type FooterType = 'none' | 'button' | 'link' | 'meta' | 'price'

export interface CardSettings {
  showImage: boolean
  showTitle: boolean
  showText: boolean
  title: string
  text: string
  footer: FooterType
  backgroundColor: string
  textColor: string
  borderRadius: number
  boxShadow: BoxShadowPreset
  padding: number
  width: number | 'auto'
  height: number | 'auto'
  /** 'auto' derives it from borderRadius - padding, keeping corners concentric. */
  imageRadius: number | 'auto'
}

/** Card background/text colors used while the user hasn't picked their own. */
export const THEME_CARD_COLORS = {
  light: { backgroundColor: '#ffffff', textColor: '#0d0d0d' },
  dark: { backgroundColor: '#171717', textColor: '#fafafa' },
} as const

/** Matches the transitions.dev card look (24px radius, faux inset border, 320px width). */
export const DEFAULT_CARD_SETTINGS: CardSettings = {
  showImage: true,
  showTitle: true,
  showText: true,
  title: 'Edit title...',
  text: 'Edit description...',
  footer: 'none',
  backgroundColor: '#ffffff',
  textColor: '#0d0d0d',
  borderRadius: 24,
  boxShadow: 'sm',
  padding: 16,
  width: 320,
  height: 'auto',
  imageRadius: 'auto',
}
