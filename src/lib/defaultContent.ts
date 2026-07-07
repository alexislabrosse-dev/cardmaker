/**
 * A real photo (not a flat placeholder box) shown until the user uploads
 * their own. Fixed seed keeps it deterministic across reloads and between
 * the live preview and the exported code, instead of a random image.
 */
export const DEFAULT_IMAGE_URL = 'https://picsum.photos/seed/card-builder/640/480'

/** Distinct fixed-seed photos so memory-game tiles can be told apart by image. */
export const MEMORY_IMAGE_URLS = [
  'https://picsum.photos/seed/card-builder-memo-1/640/480',
  'https://picsum.photos/seed/card-builder-memo-2/640/480',
  'https://picsum.photos/seed/card-builder-memo-3/640/480',
  'https://picsum.photos/seed/card-builder-memo-4/640/480',
  'https://picsum.photos/seed/card-builder-memo-5/640/480',
  'https://picsum.photos/seed/card-builder-memo-6/640/480',
]
