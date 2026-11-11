import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { h } from 'vue'

import Popover from '@/components/popover/Popover.vue'

import { expectAccessible } from './a11y'
import { settle } from './settle'

let wrapper: ReturnType<typeof mount> | undefined
let outside: HTMLButtonElement | undefined

const mountPopover = (props: Record<string, unknown> = {}) => {
  outside = document.createElement('button')
  outside.id = 'outside'
  outside.textContent = 'Outside'
  document.body.appendChild(outside)

  wrapper = mount(Popover, {
    props: { title: 'Title', ...props },
    slots: {
      default: () => h('button', { 'data-testid': 'trigger' }, 'Open'),
      content: () => h('p', 'Body'),
    },
    attachTo: document.body,
  })

  return wrapper
}

afterEach(() => {
  wrapper?.unmount()
  wrapper = undefined
  outside?.remove()
  outside = undefined
})

const content = () => document.querySelector<HTMLElement>('[data-slot=popover]')
const triggerEl = () => document.querySelector<HTMLElement>('[data-testid=trigger]')!

const hiddenFromAT = (el: HTMLElement): boolean => {
  for (let node: HTMLElement | null = el; node; node = node.parentElement) {
    if (node.getAttribute('aria-hidden') === 'true' || node.hasAttribute('inert')) return true
  }

  return false
}

describe('popover', () => {
  it('hides content outside the popover from assistive tech while open', async () => {
    // behaviour-final-check H9 / P1
    mountPopover({ defaultOpen: true })
    await settle()
    expect(content()).not.toBeNull()
    expect(hiddenFromAT(outside!)).toBe(true)
    expect(hiddenFromAT(content()!)).toBe(false)
  })

  it('locks page scroll while open and releases it on close', async () => {
    // behaviour-final-check H9 / P1
    const w = mountPopover({ defaultOpen: true })
    await settle()

    const locked = () =>
      getComputedStyle(document.documentElement).overflow === 'hidden' ||
      getComputedStyle(document.body).overflow === 'hidden'

    expect(locked()).toBe(true)
    await w.setProps({ open: false })
    await settle()
    expect(locked()).toBe(false)
  })

  it('returns focus to the trigger after an outside click closes it', async () => {
    // behaviour-final-check P2
    const w = mountPopover({ defaultOpen: true })
    await settle()
    expect(content()).not.toBeNull()

    outside!.focus()

    outside!.dispatchEvent(
      new PointerEvent('pointerdown', {
        bubbles: true,
        button: 0,
        pointerType: 'mouse',
        ctrlKey: false,
      }),
    )

    outside!.dispatchEvent(
      new PointerEvent('pointerup', { bubbles: true, button: 0, pointerType: 'mouse' }),
    )

    outside!.click()
    await settle()

    expect(w.emitted('update:open')?.at(-1)).toEqual([false])
    expect(document.activeElement).toBe(triggerEl())
  })

  const pressOutside = () => {
    outside!.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerType: 'mouse' }),
    )

    outside!.dispatchEvent(
      new PointerEvent('pointerup', { bubbles: true, button: 0, pointerType: 'mouse' }),
    )

    outside!.click()
  }

  it('leaves the outside usable when not modal', async () => {
    mountPopover({ defaultOpen: true, modal: false })
    await settle()
    expect(content()).not.toBeNull()

    // A modal popover makes the outside inert, blocks its pointer events and locks scroll
    expect(hiddenFromAT(outside!)).toBe(false)
    expect(document.body.style.pointerEvents).not.toBe('none')
    expect(getComputedStyle(document.body).overflow).not.toBe('hidden')

    const onClick = vi.fn<() => void>()
    outside!.addEventListener('click', onClick)
    pressOutside()
    await settle()

    expect(onClick).toHaveBeenCalledOnce()
  })

  it('closes on an outside press when not modal', async () => {
    const w = mountPopover({ defaultOpen: true, modal: false })
    await settle()

    pressOutside()
    await settle()

    expect(w.emitted('update:open')?.at(-1)).toEqual([false])
  })

  it('closes on a trigger press when not modal', async () => {
    const w = mountPopover({ defaultOpen: true, modal: false })
    await settle()

    const trigger = triggerEl()

    trigger.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerType: 'mouse' }),
    )

    trigger.dispatchEvent(
      new PointerEvent('pointerup', { bubbles: true, button: 0, pointerType: 'mouse' }),
    )

    // A browser renders between the press and the click.
    await settle()
    trigger.click()
    await settle()

    expect(w.emitted('update:open')).toEqual([[false]])
  })

  it('marks the trigger pressed only while the popover is open', async () => {
    // behaviour-final-check P3
    const w = mountPopover({ defaultOpen: true })
    await settle()
    expect(triggerEl().getAttribute('data-pressed')).toBe('true')
    await w.setProps({ open: false })
    await settle()
    expect(triggerEl().getAttribute('data-pressed')).toBeNull()
  })

  it('labels the dialog by its h2 title heading', async () => {
    // behaviour-final-check P4
    mountPopover({ defaultOpen: true })
    await settle()
    const heading = document.querySelector<HTMLElement>('[data-slot=popover-heading]')!
    expect(heading.tagName).toBe('H2')
    expect(content()!.getAttribute('role')).toBe('dialog')
    expect(content()!.getAttribute('aria-labelledby')).toBe(heading.id)
  })

  it('stays open on a right click outside, like React Aria', async () => {
    const w = mountPopover({ defaultOpen: true })
    await settle()

    outside!.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, button: 2, pointerType: 'mouse' }),
    )

    await new Promise((r) => setTimeout(r, 0))

    outside!.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, button: 2, pointerType: 'mouse' }),
    )

    await settle()
    expect(w.emitted('update:open')).toBeUndefined()
    expect(content()).not.toBeNull()
  })

  it('stays open on an outside click when not dismissible', async () => {
    const w = mountPopover({ defaultOpen: true, dismissible: false })
    await settle()

    outside!.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerType: 'mouse' }),
    )

    await new Promise((r) => setTimeout(r, 0))

    outside!.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerType: 'mouse' }),
    )

    await settle()
    expect(w.emitted('update:open')).toBeUndefined()
  })

  it('keeps a non-dismissible hover card open on an outside press and emits close:prevent once', async () => {
    const w = mountPopover({ mode: 'hover', defaultOpen: true, dismissible: false })
    await settle()
    await new Promise((r) => setTimeout(r, 0))

    outside!.dispatchEvent(
      new PointerEvent('pointerdown', { bubbles: true, button: 0, pointerType: 'mouse' }),
    )

    await settle()
    expect(w.emitted('update:open')).toBeUndefined()
    expect(content()).not.toBeNull()
    expect(w.emitted('close:prevent')).toHaveLength(1)
  })

  it('passes axe while closed', async () => {
    const w = mountPopover()
    await settle()
    await expectAccessible(w)
  })

  it('passes axe while open with a title', async () => {
    mountPopover({ defaultOpen: true })
    await settle()
    expect(content()).not.toBeNull()
    await expectAccessible()
  })

  it('passes axe while open without a title', async () => {
    mountPopover({ defaultOpen: true, title: undefined })
    await settle()
    expect(content()).not.toBeNull()
    await expectAccessible()
  })

  it('wires the trigger to the dialog with aria-haspopup, aria-expanded and aria-controls', async () => {
    const w = mountPopover()
    await settle()
    expect(triggerEl().getAttribute('aria-haspopup')).toBe('dialog')
    expect(triggerEl().getAttribute('aria-expanded')).toBe('false')
    triggerEl().click()
    await settle()
    expect(triggerEl().getAttribute('aria-expanded')).toBe('true')
    expect(triggerEl().getAttribute('aria-controls')).toBe(content()!.id)
    await w.setProps({ open: false })
    await settle()
    expect(triggerEl().getAttribute('aria-expanded')).toBe('false')
  })

  it('without a title, names the dialog by its trigger', async () => {
    mountPopover({ defaultOpen: true, title: undefined })
    await settle()
    const labelledBy = content()!.getAttribute('aria-labelledby')!
    expect(document.getElementById(labelledBy)).toBe(triggerEl())
  })

  it('moves focus into the dialog on open, traps Tab inside it, and Escape returns focus to the trigger', async () => {
    wrapper = mount(Popover, {
      props: { title: 'Title' },
      slots: {
        default: () => h('button', { 'data-testid': 'trigger' }, 'Open'),
        content: () => [h('button', { id: 'first' }, 'First'), h('button', { id: 'last' }, 'Last')],
      },
      attachTo: document.body,
    })

    triggerEl().focus()
    triggerEl().click()
    await settle()
    const dialog = document.querySelector<HTMLElement>('[data-slot=popover-dialog]')!
    expect(document.activeElement).toBe(dialog)

    const last = document.getElementById('last')!
    last.focus()

    last.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', bubbles: true, cancelable: true }),
    )

    await settle()
    expect(document.activeElement).toBe(document.getElementById('first'))

    const first = document.getElementById('first')!
    first.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Tab', shiftKey: true, bubbles: true, cancelable: true }),
    )

    await settle()
    expect(document.activeElement).toBe(last)

    last.dispatchEvent(
      new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
    )

    await settle()
    expect(content()).toBeNull()
    expect(wrapper.emitted('update:open')?.at(-1)).toEqual([false])
    expect(document.activeElement).toBe(triggerEl())
  })

  it('ignores Escape when not dismissible', async () => {
    const w = mountPopover({ defaultOpen: true, dismissible: false })
    await settle()

    document
      .querySelector<HTMLElement>('[data-slot=popover-dialog]')!
      .dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
      )

    await settle()
    expect(w.emitted('update:open')).toBeUndefined()
    expect(content()).not.toBeNull()
  })
})

describe('popover hover mode on touch', () => {
  const tap = () =>
    triggerEl().dispatchEvent(
      new PointerEvent('pointerup', { bubbles: true, pointerType: 'touch' }),
    )

  it('ignores a tap on the trigger by default', async () => {
    const w = mountPopover({ mode: 'hover' })
    tap()
    await settle()

    expect(w.emitted('update:open')).toBeUndefined()
  })

  it('opens on a tap with enableTouch', async () => {
    const w = mountPopover({ mode: 'hover', enableTouch: true })
    tap()
    await settle()

    expect(w.emitted('update:open')).toEqual([[true]])
  })

  it('closes on a second tap with enableTouch', async () => {
    const w = mountPopover({ mode: 'hover', enableTouch: true })
    tap()
    await settle()
    tap()
    await settle()

    expect(w.emitted('update:open')).toEqual([[true], [false]])
  })
})

describe('popover hover mode', () => {
  const mouse = (type: string) =>
    triggerEl().dispatchEvent(new PointerEvent(type, { pointerType: 'mouse' }))

  afterEach(() => {
    vi.useRealTimers()
  })

  it('opens only after the default open delay', async () => {
    vi.useFakeTimers()
    const w = mountPopover({ mode: 'hover' })
    mouse('pointerenter')
    vi.advanceTimersByTime(699)
    expect(w.emitted('update:open')).toBeUndefined()

    vi.advanceTimersByTime(1)
    expect(w.emitted('update:open')).toEqual([[true]])
  })

  // With the card open, Reka's trigger `pointerleave` only arms a grace area toward the content; the
  // close delay starts once the pointer moves somewhere outside the trigger, content and that area.
  it('closes only after the default close delay once the pointer leaves', async () => {
    vi.useFakeTimers()
    const w = mountPopover({ mode: 'hover', defaultOpen: true })
    await settle()
    expect(content()).not.toBeNull()

    mouse('pointerleave')
    await settle()

    outside!.dispatchEvent(
      new PointerEvent('pointermove', {
        bubbles: true,
        pointerType: 'mouse',
        clientX: 500,
        clientY: 500,
      }),
    )

    vi.advanceTimersByTime(299)
    expect(w.emitted('update:open')).toBeUndefined()

    vi.advanceTimersByTime(1)
    expect(w.emitted('update:open')).toEqual([[false]])
  })

  it('stays closed while a controlled `open` is false', async () => {
    vi.useFakeTimers()
    const w = mountPopover({ mode: 'hover', open: false })
    mouse('pointerenter')
    vi.advanceTimersByTime(700)
    await settle()

    expect(w.emitted('update:open')).toEqual([[true]])
    expect(content()).toBeNull()
  })

  it('does not mark the trigger pressed while open', async () => {
    mountPopover({ mode: 'hover', defaultOpen: true })
    await settle()

    expect(content()).not.toBeNull()
    expect(triggerEl().hasAttribute('data-pressed')).toBe(false)
  })

  it('passes no `close` to the content slot', async () => {
    const slotProps: Record<string, unknown>[] = []
    wrapper = mount(Popover, {
      props: { mode: 'hover', defaultOpen: true },
      slots: {
        default: () => h('button', { 'data-testid': 'trigger' }, 'Open'),
        content: (props: Record<string, unknown>) => {
          slotProps.push(props)
          return h('p', 'Body')
        },
      },
      attachTo: document.body,
    })

    await settle()

    expect(slotProps.at(-1)).not.toHaveProperty('close')
  })
})
