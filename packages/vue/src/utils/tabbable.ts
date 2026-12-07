const NATIVE_FOCUSABLE =
  'a[href], area[href], button, input, select, textarea, iframe, summary, audio[controls], video[controls], [contenteditable]:not([contenteditable="false"])'

const CANDIDATES = `${NATIVE_FOCUSABLE}, [tabindex]`

const isVisible = (el: HTMLElement, container: HTMLElement) => {
  for (
    let node: HTMLElement | null = el;
    node && node !== container.parentElement;
    node = node.parentElement
  ) {
    if (node.hidden || node.hasAttribute('inert')) return false
    const style = getComputedStyle(node)
    if (style.display === 'none' || style.visibility === 'hidden') return false
  }

  return true
}

const isTabbable = (el: HTMLElement, container: HTMLElement) => {
  if (el.tabIndex < 0 || (el as HTMLButtonElement).disabled) return false
  if (el instanceof HTMLInputElement && el.type === 'hidden') return false
  if (!el.hasAttribute('tabindex') && !el.matches(NATIVE_FOCUSABLE)) return false

  return isVisible(el, container)
}

const candidates = (container: HTMLElement) => [
  ...container.querySelectorAll<HTMLElement>(CANDIDATES),
]

export const getTabbables = (container: HTMLElement): HTMLElement[] =>
  candidates(container).filter((el) => isTabbable(el, container))

export const hasTabbableDescendant = (container: HTMLElement): boolean =>
  candidates(container).some((el) => isTabbable(el, container))
