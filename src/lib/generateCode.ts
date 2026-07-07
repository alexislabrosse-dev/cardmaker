import { resolveBoxShadow, resolveBorderShadow } from './boxShadow'
import { DEFAULT_IMAGE_URL } from './defaultContent'
import { resolveImageRadius } from './nestedRadius'
import type { CardSettings, FooterType } from '../types/card'

export type ExportFormat = 'html-css' | 'jsx-tailwind' | 'css-custom'

function dimension(value: number | 'auto'): string {
  return value === 'auto' ? 'auto' : `${value}px`
}

function escapeHtml(value: string): string {
  return value.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

function tailwindShadowClass(settings: CardSettings): string {
  const value = resolveBoxShadow(settings.boxShadow, settings.backgroundColor)
  return `shadow-[${value.replace(/\s+/g, '_')}]`
}

function tailwindBorderShadowClass(settings: CardSettings): string {
  const value = resolveBorderShadow(settings.boxShadow, settings.backgroundColor)
  return `shadow-[${value.replace(/\s+/g, '_')}]`
}

function footerHtml(footer: FooterType): string {
  switch (footer) {
    case 'none':
      return ''
    case 'button':
      return '  <button class="card-footer-button">Learn more</button>'
    case 'link':
      return '  <a href="#" class="card-footer-link">Read more →</a>'
    case 'meta':
      return `  <div class="card-footer-meta">
    <div class="card-footer-avatar"></div>
    <span>Jane Doe</span>
    <span>·</span>
    <span>Mar 12</span>
  </div>`
    case 'price':
      return `  <div class="card-footer-price">
    <span class="card-footer-amount">$29</span>
    <button class="card-footer-button">Buy now</button>
  </div>`
  }
}

function footerCss(footer: FooterType): string {
  switch (footer) {
    case 'none':
      return ''
    case 'button':
      return `

.card-footer-button {
  align-self: flex-start;
  margin-top: 4px;
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid currentColor;
  background: transparent;
  color: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}`
    case 'link':
      return `

.card-footer-link {
  align-self: flex-start;
  margin-top: 4px;
  font-size: 13px;
  font-weight: 500;
  color: inherit;
  text-decoration: none;
}

.card-footer-link:hover {
  text-decoration: underline;
}`
    case 'meta':
      return `

.card-footer-meta {
  margin-top: 4px;
  display: flex;
  align-items: center;
  gap: 8px;
  font-size: 13px;
  opacity: 0.8;
}

.card-footer-avatar {
  width: 24px;
  height: 24px;
  border-radius: 9999px;
  background: rgba(128, 128, 128, 0.3);
  flex-shrink: 0;
}`
    case 'price':
      return `

.card-footer-price {
  margin-top: 4px;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.card-footer-amount {
  font-size: 16px;
  font-weight: 600;
}

.card-footer-button {
  padding: 8px 14px;
  border-radius: 8px;
  border: 1px solid currentColor;
  background: transparent;
  color: inherit;
  font-size: 13px;
  font-weight: 500;
  cursor: pointer;
}`
  }
}

const FOOTER_BUTTON_JSX_CLASSES =
  'rounded-lg border border-current px-3.5 py-2 text-[13px] font-medium'

function footerJsx(footer: FooterType): string {
  switch (footer) {
    case 'none':
      return ''
    case 'button':
      return `<button className="mt-1 self-start ${FOOTER_BUTTON_JSX_CLASSES}">
        Learn more
      </button>`
    case 'link':
      return `<a href="#" className="mt-1 self-start text-[13px] font-medium underline-offset-4 hover:underline">
        Read more →
      </a>`
    case 'meta':
      return `<div className="mt-1 flex items-center gap-2 text-[13px] opacity-80">
        <div className="size-6 shrink-0 rounded-full bg-current/20" />
        <span>Jane Doe</span>
        <span>·</span>
        <span>Mar 12</span>
      </div>`
    case 'price':
      return `<div className="mt-1 flex items-center justify-between">
        <span className="text-base font-semibold">$29</span>
        <button className="${FOOTER_BUTTON_JSX_CLASSES}">Buy now</button>
      </div>`
  }
}

function cardBodyStyles(settings: CardSettings): string {
  return `  background-color: ${settings.backgroundColor};
  color: ${settings.textColor};
  border-radius: ${settings.borderRadius}px;
  box-shadow: ${resolveBoxShadow(settings.boxShadow, settings.backgroundColor)};
  padding: ${settings.padding}px;
  width: ${dimension(settings.width)};
  height: ${dimension(settings.height)};
  display: flex;
  flex-direction: column;
  gap: 12px;
  max-width: 100%;
  box-sizing: border-box;`
}

const IMAGE_CSS = (settings: CardSettings) => `

.card-image-wrap {
  position: relative;
  height: 144px;
  border-radius: ${resolveImageRadius(settings)}px;
  overflow: hidden;
}

.card-image-wrap::after {
  content: "";
  position: absolute;
  inset: 0;
  border-radius: inherit;
  box-shadow: ${resolveBorderShadow(settings.boxShadow, settings.backgroundColor)};
  pointer-events: none;
}

.card-image {
  display: block;
  width: 100%;
  height: 100%;
  object-fit: cover;
}`

const TITLE_CSS = `

.card-title {
  font-size: 18px;
  font-weight: 600;
  margin: 0;
}`

const TEXT_CSS = `

.card-text {
  font-size: 14px;
  line-height: 1.6;
  opacity: 0.8;
  margin: 0;
}`

export function generateHtmlCss(settings: CardSettings): string {
  const bodyLines = [
    settings.showImage &&
      `  <div class="card-image-wrap">
    <img class="card-image" src="${DEFAULT_IMAGE_URL}" alt="" />
  </div>`,
    settings.showTitle && `  <h3 class="card-title">${escapeHtml(settings.title)}</h3>`,
    settings.showText && `  <p class="card-text">${escapeHtml(settings.text)}</p>`,
    footerHtml(settings.footer),
  ].filter((line): line is string => Boolean(line))

  const cardMarkup =
    bodyLines.length > 0
      ? `<div class="card">\n${bodyLines.join('\n')}\n</div>`
      : `<div class="card"></div>`

  return `${cardMarkup}

<style>
.card {
${cardBodyStyles(settings)}
}${settings.showImage ? IMAGE_CSS(settings) : ''}${settings.showTitle ? TITLE_CSS : ''}${settings.showText ? TEXT_CSS : ''}${footerCss(settings.footer)}
</style>`
}

export function generateJsxTailwind(settings: CardSettings): string {
  const classes = [
    'flex flex-col gap-3 max-w-full box-border',
    `rounded-[${settings.borderRadius}px]`,
    tailwindShadowClass(settings),
    `p-[${settings.padding}px]`,
    `bg-[${settings.backgroundColor}]`,
    `text-[${settings.textColor}]`,
    settings.width === 'auto' ? 'w-auto' : `w-[${settings.width}px]`,
    settings.height === 'auto' ? 'h-auto' : `h-[${settings.height}px]`,
  ].join(' ')

  const bodyParts = [
    settings.showImage &&
      `<div className="relative h-36 w-full overflow-hidden rounded-[${resolveImageRadius(settings)}px] after:pointer-events-none after:absolute after:inset-0 after:rounded-[inherit] after:content-[''] after:${tailwindBorderShadowClass(settings)}">
        <img
          src="${DEFAULT_IMAGE_URL}"
          alt=""
          className="h-full w-full object-cover"
        />
      </div>`,
    settings.showTitle &&
      `<h3 className="text-lg font-semibold leading-snug">${settings.title}</h3>`,
    settings.showText &&
      `<p className="text-sm leading-relaxed opacity-80">
        ${settings.text}
      </p>`,
    footerJsx(settings.footer),
  ].filter((part): part is string => Boolean(part))

  const body = bodyParts.length > 0 ? `\n      ${bodyParts.join('\n      ')}\n    ` : ''

  return `export function Card() {
  return (
    <div className="${classes}">${body}</div>
  )
}`
}

export function generateCssCustom(settings: CardSettings): string {
  return `.custom-card {
${cardBodyStyles(settings)}
}`
}

export function generateCode(
  format: ExportFormat,
  settings: CardSettings,
): string {
  switch (format) {
    case 'html-css':
      return generateHtmlCss(settings)
    case 'jsx-tailwind':
      return generateJsxTailwind(settings)
    case 'css-custom':
      return generateCssCustom(settings)
  }
}
