type Politeness = 'assertive' | 'polite'

const regions: Partial<Record<Politeness, HTMLElement>> = {}

// Hidden from sight but not from screen readers; inline, so it works without the library's CSS.
const VISUALLY_HIDDEN = {
  position: 'absolute',
  width: '1px',
  height: '1px',
  margin: '-1px',
  padding: '0',
  overflow: 'hidden',
  clip: 'rect(0 0 0 0)',
  whiteSpace: 'nowrap',
  border: '0',
}

const getRegion = (politeness: Politeness) => {
  const existing = regions[politeness]
  if (existing?.isConnected) return existing

  const region = document.createElement('div')
  region.dataset.slot = 'live-announcer'
  region.setAttribute('role', 'log')
  region.setAttribute('aria-live', politeness)
  region.setAttribute('aria-relevant', 'additions')
  Object.assign(region.style, VISUALLY_HIDDEN)
  document.body.append(region)
  regions[politeness] = region

  return region
}

/**
 * Reads `message` out through a page-wide live region, for feedback that has no visible element of its own. Each
 * message replaces the previous one, so a repeated message is read again.
 */
export const announce = (message: string, politeness: Politeness = 'assertive') => {
  if (typeof document === 'undefined') return

  const node = document.createElement('div')
  node.textContent = message
  getRegion(politeness).replaceChildren(node)
}
