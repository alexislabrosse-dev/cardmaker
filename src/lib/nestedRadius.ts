import type { CardSettings } from '../types/card'

/**
 * By default keeps the placeholder's corners concentric with the card's:
 * since the placeholder sits `padding` pixels inset from the card edge,
 * subtracting the padding from the outer radius keeps both arcs sharing the
 * same center. Users can override this via `imageRadius`.
 */
export function resolveImageRadius(
  settings: Pick<CardSettings, 'borderRadius' | 'padding' | 'imageRadius'>,
): number {
  if (settings.imageRadius !== 'auto') return settings.imageRadius
  return Math.max(0, settings.borderRadius - settings.padding)
}
