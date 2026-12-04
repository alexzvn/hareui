import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

import type { TocLink } from '@/components/toc'
import Toc from '@/components/toc/Toc.vue'

const settle = flushPromises

const links: TocLink[] = [
  { id: 'packing', text: 'Packing list', depth: 2 },
  {
    id: 'route',
    text: 'The route',
    depth: 2,
    children: [{ id: 'day-one', text: 'Day one', depth: 3 }],
  },
]

let observe: IntersectionObserverCallback | undefined
const targets: Element[] = []

class FakeIntersectionObserver {
  constructor(callback: IntersectionObserverCallback) {
    observe = callback
  }

  observe = (target: Element) => targets.push(target)
  unobserve = () => {}
  disconnect = () => {}
  takeRecords = () => []
}

const showHeading = async (id: string) => {
  const entries = targets
    .filter((target) => target.id === id)
    .map((target) => ({ target, isIntersecting: true }))

  observe?.(entries as unknown as IntersectionObserverEntry[], {} as IntersectionObserver)
  await settle()
}

let wrapper: ReturnType<typeof mount> | undefined

const mountToc = async (props: Record<string, unknown> = {}) => {
  wrapper = mount(Toc, { props: { links, ...props }, attachTo: document.body })
  await settle()

  return wrapper
}

const slotClasses = (name: string) =>
  [...document.querySelectorAll(`[data-slot=toc-${name}]`)].map((el) => [...el.classList])

const linkClasses = (name: string) =>
  [...document.querySelectorAll('[data-slot=toc-link]')].find(
    (el) => el.textContent?.trim() === name,
  )!.classList

beforeEach(() => {
  vi.stubGlobal('IntersectionObserver', FakeIntersectionObserver)

  for (const { id } of [...links, ...links[1].children!]) {
    const heading = document.createElement('h2')
    heading.id = id
    document.body.append(heading)
  }
})

afterEach(() => {
  wrapper?.unmount()
  targets.length = 0
  document.body.innerHTML = ''
  vi.unstubAllGlobals()
})

describe('Toc theme', () => {
  it('applies the `list` modifier by default; the default color adds none', async () => {
    const toc = await mountToc()

    expect(toc.classes()).toEqual(['h-toc', 'h-toc--list'])
  })

  it('applies the color and highlight modifiers', async () => {
    const toc = await mountToc({ color: 'success', highlight: { variant: 'circuit' } })

    expect(toc.classes()).toEqual(
      expect.arrayContaining(['h-toc--success', 'h-toc--highlight-circuit']),
    )
  })

  it('marks the active link with a modifier', async () => {
    await mountToc()
    await showHeading('packing')

    expect(linkClasses('Packing list')).toContain('h-toc__link--active')
    expect(linkClasses('The route')).not.toContain('h-toc__link--active')
    expect(linkClasses('The route')).toContain('h-toc__link')
  })

  it('styles nested lists and items with their own element classes', async () => {
    await mountToc()

    const classesOf = (selector: string) =>
      [...document.querySelectorAll(selector)].flatMap((el) => [...el.classList])

    expect(classesOf('[data-slot=toc] ul')).toEqual(
      expect.arrayContaining(['h-toc__list', 'h-toc__sublist']),
    )

    expect(classesOf('[data-slot=toc] li')).toEqual(
      expect.arrayContaining(['h-toc__item', 'h-toc__item-with-children']),
    )
  })

  it('applies the `floating` modifier and marks the active mark', async () => {
    const toc = await mountToc({ variant: 'floating', side: 'left' })
    await showHeading('route')

    expect(toc.classes()).toContain('h-toc--floating')
    expect(slotClasses('marks')[0]).toEqual(['h-toc__marks', 'h-toc__marks--left'])

    expect(slotClasses('mark').map((classes) => classes.includes('h-toc__mark--active'))).toEqual([
      false,
      true,
      false,
    ])
  })

  it('gives the floating panel the color modifier, since it renders in a portal', async () => {
    await mountToc({ variant: 'floating', color: 'danger' })
    document.querySelector<HTMLButtonElement>('[data-slot=toc-marks]')!.click()
    await settle()

    const panel = document.querySelector('[data-slot=toc-panel]')!

    expect([...panel.classList]).toEqual(
      expect.arrayContaining(['h-toc__panel', 'h-toc__panel--danger']),
    )

    expect([...panel.querySelector('[data-slot=toc-link]')!.classList]).toContain(
      'h-toc__panel-link',
    )
  })
})
