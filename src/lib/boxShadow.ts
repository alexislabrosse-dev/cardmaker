import { isLightColor } from './color'
import type { BoxShadowPreset } from '../types/card'

/**
 * Every level fakes a border via layered box-shadow (elevation + inset ring +
 * inset bottom edge) instead of a real `border`, mirroring transitions.dev's
 * card style. "sm" matches their card exactly; the others scale the same
 * technique up for more visual separation. Ring/elevation colors depend on
 * the card's background since there is no separate "border color" setting.
 */
const INSET_SHADOW_LEVELS: Record<
  BoxShadowPreset,
  {
    light: { elevation: string; ring: string }
    dark: { elevation: string; ring: string }
  }
> = {
  sm: {
    light: {
      elevation: '0 1px 3px 0 rgba(0, 0, 0, 0.04)',
      ring: 'rgba(0, 0, 0, 0.06)',
    },
    dark: {
      elevation: '0 1px 3px 0 rgba(0, 0, 0, 0.2)',
      ring: 'rgba(255, 255, 255, 0.08)',
    },
  },
  md: {
    light: {
      elevation: '0 2px 6px 0 rgba(0, 0, 0, 0.06)',
      ring: 'rgba(0, 0, 0, 0.08)',
    },
    dark: {
      elevation: '0 2px 6px 0 rgba(0, 0, 0, 0.3)',
      ring: 'rgba(255, 255, 255, 0.1)',
    },
  },
  lg: {
    light: {
      elevation: '0 4px 12px 0 rgba(0, 0, 0, 0.08)',
      ring: 'rgba(0, 0, 0, 0.1)',
    },
    dark: {
      elevation: '0 4px 12px 0 rgba(0, 0, 0, 0.4)',
      ring: 'rgba(255, 255, 255, 0.13)',
    },
  },
  xl: {
    light: {
      elevation: '0 8px 24px 0 rgba(0, 0, 0, 0.12)',
      ring: 'rgba(0, 0, 0, 0.14)',
    },
    dark: {
      elevation: '0 8px 24px 0 rgba(0, 0, 0, 0.5)',
      ring: 'rgba(255, 255, 255, 0.16)',
    },
  },
}

function ringBoxShadow(ring: string): string {
  return `inset 0 0 0 1px ${ring}, inset 0 -1px 0 0 ${ring}`
}

export function resolveBoxShadow(
  preset: BoxShadowPreset,
  backgroundColor: string,
): string {
  const { elevation, ring } = isLightColor(backgroundColor)
    ? INSET_SHADOW_LEVELS[preset].light
    : INSET_SHADOW_LEVELS[preset].dark

  return `${elevation}, ${ringBoxShadow(ring)}`
}

/** Just the border/stroke part (no elevation), for elements nested inside the card. */
export function resolveBorderShadow(
  preset: BoxShadowPreset,
  backgroundColor: string,
): string {
  const { ring } = isLightColor(backgroundColor)
    ? INSET_SHADOW_LEVELS[preset].light
    : INSET_SHADOW_LEVELS[preset].dark

  return ringBoxShadow(ring)
}
