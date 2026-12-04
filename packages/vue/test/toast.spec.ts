import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import type { Component } from 'vue'
import { h, nextTick } from 'vue'

import Drawer from '@/components/drawer/Drawer.vue'
import Modal from '@/components/modal/Modal.vue'
import Popover from '@/components/popover/Popover.vue'
import Sheet from '@/components/sheet/Sheet.vue'
import ToastProvider from '@/components/toast-provider/ToastProvider.vue'
import { toast, toastQueue, useToast } from '@/components/toast-provider/useToast'
import type { PortalTarget } from '@/config'
import { createHareUI } from '@/config'

import { expectAccessible } from './a11y'

const mountProvider = () => {
  return mount(ToastProvider, { props: { portal: false } })
}

// Local stand-in for Promise.withResolvers, so the library's tsconfig `lib` doesn't need ES2024.
const withResolvers = <T>() => {
  let resolve!: (value: T) => void
  let reject!: (reason?: unknown) => void
  const promise = new Promise<T>((res, rej) => {
    resolve = res
    reject = rej
  })

  return { promise, resolve, reject }
}

const delay = (ms: number): Promise<void> => {
  const { promise, resolve } = withResolvers<void>()
  setTimeout(resolve, ms)

  return promise
}

describe('toast', () => {
  afterEach(() => {
    vi.useRealTimers()
    toastQueue.destroy()
  })

  it('toast() shows a toast with title and description', async () => {
    const wrapper = mountProvider()
    toast('Simple message', { description: 'Extra detail' })
    await nextTick()

    expect(wrapper.find('[data-slot=toast-title]').text()).toBe('Simple message')
    expect(wrapper.find('[data-slot=toast-description]').text()).toBe('Extra detail')

    wrapper.unmount()
  })

  it('useToast() returns the same singleton as the `toast` export', () => {
    expect(useToast()).toBe(toast)
  })

  it('forwards non-prop attributes to the region without an extraneous-attrs warning', async () => {
    const warn = vi.spyOn(console, 'warn').mockImplementation(() => {})

    const wrapper = mount(ToastProvider, {
      props: { portal: false },
      attrs: { 'data-design-theme': 'kumo', id: 'toasts' },
    })

    toast('Scoped', { timeout: 0 })
    await nextTick()

    const region = wrapper.find('[data-slot=toast-region]')
    expect(region.attributes('data-design-theme')).toBe('kumo')
    expect(region.attributes('id')).toBe('toasts')
    expect(region.attributes('role')).toBe('region')
    expect(warn).not.toHaveBeenCalled()

    wrapper.unmount()
    warn.mockRestore()
  })

  it('close removes the toast after its exit animation', async () => {
    toastQueue.destroy()
    const wrapper = mountProvider()

    const key = toast('Dismiss me')
    await nextTick()
    expect(wrapper.find('[data-slot=toast]').exists()).toBe(true)

    toast.close(key)

    // exitDuration defaults to 300ms; the toast stays mounted (exiting) until it elapses.
    await nextTick()
    expect(wrapper.find('[data-slot=toast]').attributes('data-exiting')).toBe('true')
    await delay(320)
    await nextTick()
    expect(wrapper.find('[data-slot=toast]').exists()).toBe(false)

    wrapper.unmount()
  })

  it('auto-dismisses after its timeout elapses', async () => {
    vi.useFakeTimers()
    const wrapper = mountProvider()

    toast('Times out', { timeout: 1000 })
    await nextTick()
    expect(wrapper.find('[data-slot=toast]').exists()).toBe(true)

    vi.advanceTimersByTime(999)
    await nextTick()
    expect(wrapper.find('[data-slot=toast]').attributes('data-exiting')).toBeUndefined()

    vi.advanceTimersByTime(1)
    await nextTick()
    expect(wrapper.find('[data-slot=toast]').attributes('data-exiting')).toBe('true')

    wrapper.unmount()
  })

  it('timeout: 0 keeps the toast open indefinitely', async () => {
    vi.useFakeTimers()
    const wrapper = mountProvider()

    toast('Stays open', { timeout: 0 })
    await nextTick()

    vi.advanceTimersByTime(60_000)
    await nextTick()
    expect(wrapper.find('[data-slot=toast]').exists()).toBe(true)
    expect(wrapper.find('[data-slot=toast]').attributes('data-exiting')).toBeUndefined()

    wrapper.unmount()
  })

  it('promise() shows a loading toast then transitions to success', async () => {
    const wrapper = mountProvider()

    const { promise: pending, resolve: resolvePromise } = withResolvers<string>()
    toast.promise(pending, {
      loading: 'Loading…',
      success: (data) => `Done: ${data}`,
      error: 'Failed',
    })

    await nextTick()
    expect(wrapper.find('[data-slot=toast-title]').text()).toBe('Loading…')
    expect(wrapper.find('[data-slot=spinner]').exists()).toBe(true)

    resolvePromise('ok')
    await pending
    await nextTick()
    expect(wrapper.find('[data-slot=toast-title]').text()).toBe('Done: ok')
    expect(wrapper.find('[data-slot=spinner]').exists()).toBe(false)

    wrapper.unmount()
  })

  it('promise() transitions to error on rejection', async () => {
    const wrapper = mountProvider()

    const { promise: pending, reject: rejectPromise } = withResolvers<string>()

    toast.promise(pending, {
      loading: 'Loading…',
      success: 'Done',
      error: (error) => `Failed: ${error.message}`,
    })

    await nextTick()

    rejectPromise(new Error('boom'))
    await pending.catch(() => {})
    await nextTick()
    expect(wrapper.find('[data-slot=toast-title]').text()).toBe('Failed: boom')

    wrapper.unmount()
  })

  describe('keyboard focus management', () => {
    let mounted: ReturnType<typeof mount> | undefined
    let trigger: HTMLButtonElement | undefined
    const toastEls = () => [...document.querySelectorAll<HTMLElement>('[data-slot=toast]')]

    afterEach(() => {
      mounted?.unmount()
      mounted = undefined
      trigger?.remove()
      trigger = undefined
    })

    it('F6 moves focus into the toast region', async () => {
      // behaviour-final-check Q1
      trigger = document.createElement('button')
      document.body.appendChild(trigger)
      mounted = mount(ToastProvider, { props: { portal: false }, attachTo: document.body })
      toast('Persistent', { timeout: 0 })
      await nextTick()
      trigger.focus()
      expect(document.activeElement).toBe(trigger)

      trigger.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'F6', code: 'F6', bubbles: true, cancelable: true }),
      )

      await nextTick()

      const region = document.querySelector<HTMLElement>('[data-slot=toast-region]')!
      expect(region.contains(document.activeElement)).toBe(true)
    })

    it('dismissing the focused toast with its close button moves focus to the remaining toast', async () => {
      // behaviour-final-check Q2
      mounted = mount(ToastProvider, { props: { portal: false }, attachTo: document.body })
      toast('First', { timeout: 0 })
      toast('Second', { timeout: 0 })
      await nextTick()
      expect(toastEls()).toHaveLength(2)

      const closing = toastEls().find((el) => el.textContent?.includes('First'))!
      const remaining = toastEls().find((el) => el.textContent?.includes('Second'))!
      const close = closing.querySelector<HTMLButtonElement>('[data-slot=toast-close]')!
      close.focus()
      expect(document.activeElement).toBe(close)

      // Enter / Space on a focused button activates it as a click
      close.click()
      await nextTick()
      await nextTick()

      expect(closing.getAttribute('data-exiting')).toBe('true')
      expect(remaining.contains(document.activeElement)).toBe(true)
    })

    it('closing the last focused toast returns focus to where it came from', async () => {
      trigger = document.createElement('button')
      document.body.appendChild(trigger)
      mounted = mount(ToastProvider, { props: { portal: false }, attachTo: document.body })
      toast('Only', { timeout: 0 })
      await nextTick()
      trigger.focus()
      const close = toastEls()[0]!.querySelector<HTMLButtonElement>('[data-slot=toast-close]')!
      close.focus()
      close.click()
      await nextTick()
      await nextTick()
      expect(document.activeElement).toBe(trigger)
    })

    it('labels the region with the toast count, like React Aria', async () => {
      // behaviour-final-check Q3
      mounted = mount(ToastProvider, { props: { portal: false }, attachTo: document.body })
      toast('One', { timeout: 0 })
      await nextTick()
      const region = () => document.querySelector<HTMLElement>('[data-slot=toast-region]')!
      expect(region().getAttribute('aria-label')).toBe('1 notification.')
      toast('Two', { timeout: 0 })
      await nextTick()
      expect(region().getAttribute('aria-label')).toBe('2 notifications.')
      await mounted.setProps({ ariaLabel: 'Alerts' })
      expect(region().getAttribute('aria-label')).toBe('Alerts')
    })
  })

  describe('accessibility', () => {
    let mounted: ReturnType<typeof mount> | undefined
    afterEach(() => {
      mounted?.unmount()
      mounted = undefined
      document.body.innerHTML = ''
    })

    type ToastSlotProps = {
      content: { title?: unknown; description?: unknown }
      close: () => void
      titleId: string
      descriptionId: string
    }

    const mountRegion = (
      props: Record<string, unknown> = {},
      slots: Record<string, (p: ToastSlotProps) => unknown> = {},
    ) => {
      mounted = mount(ToastProvider, {
        props: { portal: false, ...props },
        slots,
        attachTo: document.body,
      })

      return mounted
    }

    const toastEl = () => document.querySelector<HTMLElement>('[data-slot=toast]')!

    // The provider's root is a (possibly disabled) Teleport, so audit the region element itself.
    const region = () => document.querySelector<HTMLElement>('[data-slot=toast-region]')!

    const cases: Array<[string, () => void]> = [
      [
        'a title and description',
        () => toast('Saved', { description: 'Your changes are live.', timeout: 0 }),
      ],
      ['a title only', () => toast('Saved', { timeout: 0 })],
      [
        'a status variant',
        () => toast.danger('Upload failed', { description: 'Try again.', timeout: 0 }),
      ],
      [
        'an action button',
        () => toast('Message archived', { action: { label: 'Undo' }, timeout: 0 }),
      ],
      ['a loading indicator', () => toast('Uploading…', { isLoading: true, timeout: 0 })],
      [
        'more toasts than maxVisibleToasts',
        () => ['One', 'Two', 'Three', 'Four', 'Five'].forEach((t) => toast(t, { timeout: 0 })),
      ],
    ]

    it.each(cases)('has no axe violations with %s', async (_name, show) => {
      mountRegion()
      show()
      await nextTick()
      await nextTick()
      expect(toastEl()).not.toBeNull()
      await expectAccessible(region())
    })

    it('has no axe violations with a #toast slot that uses the title / description ids, which name and describe the toast', async () => {
      mountRegion(
        {},
        {
          toast: ({ content, close, titleId, descriptionId }) => [
            h('div', { role: 'alert', 'aria-atomic': 'true' }, [
              h('p', { id: titleId }, String(content.title)),
              h('p', { id: descriptionId }, String(content.description)),
            ]),
            h('button', { onClick: close }, 'Dismiss'),
          ],
        },
      )

      toast('Custom', { description: 'Rendered by the slot', timeout: 0 })
      await nextTick()
      await nextTick()
      await expectAccessible(region())

      expect(document.getElementById(toastEl().getAttribute('aria-labelledby')!)?.textContent).toBe(
        'Custom',
      )

      expect(
        document.getElementById(toastEl().getAttribute('aria-describedby')!)?.textContent,
      ).toBe('Rendered by the slot')
    })

    it('a #toast slot that ignores the ids leaves no dangling aria-labelledby / aria-describedby', async () => {
      mountRegion(
        {},
        {
          toast: ({ content }) => h('p', String(content.title)),
        },
      )

      toast('Custom', { description: 'Detail', timeout: 0 })
      await nextTick()
      await nextTick()
      expect(toastEl().hasAttribute('aria-labelledby')).toBe(false)
      expect(toastEl().hasAttribute('aria-describedby')).toBe(false)
    })

    it('has no axe violations while a toast is exiting', async () => {
      mountRegion()
      const key = toast('Leaving', { timeout: 0 })
      toast('Staying', { timeout: 0 })
      await nextTick()
      toast.close(key)
      await nextTick()
      expect(document.querySelector('[data-exiting=true]')).not.toBeNull()
      await expectAccessible(region())
    })

    it('exposes each toast as a non-modal alertdialog named by its title and described by its description', async () => {
      mountRegion()
      toast('Saved', { description: 'Your changes are live.', timeout: 0 })
      await nextTick()
      const el = toastEl()
      expect(el.getAttribute('role')).toBe('alertdialog')
      expect(el.getAttribute('aria-modal')).toBe('false')

      expect(document.getElementById(el.getAttribute('aria-labelledby')!)?.textContent).toBe(
        'Saved',
      )

      expect(document.getElementById(el.getAttribute('aria-describedby')!)?.textContent).toBe(
        'Your changes are live.',
      )
    })

    it('has no dangling aria-describedby without a description', async () => {
      mountRegion()
      toast('Saved', { timeout: 0 })
      await nextTick()
      expect(toastEl().hasAttribute('aria-describedby')).toBe(false)

      expect(document.getElementById(toastEl().getAttribute('aria-labelledby')!)?.textContent).toBe(
        'Saved',
      )
    })

    it('announces the content through an atomic role="alert" live region revealed after mount, like React Aria', async () => {
      mountRegion()
      toast('Saved', { description: 'Your changes are live.', timeout: 0 })
      await nextTick()
      await nextTick()
      const content = toastEl().querySelector<HTMLElement>('[data-slot=toast-content]')!
      expect(content.getAttribute('role')).toBe('alert')
      expect(content.getAttribute('aria-atomic')).toBe('true')
      expect(content.hasAttribute('aria-hidden')).toBe(false)
      expect(content.textContent).toContain('Saved')
      expect(content.textContent).toContain('Your changes are live.')
    })

    it('names the close button "Close" and hides the decorative icon', async () => {
      mountRegion()
      toast('Saved', { timeout: 0 })
      await nextTick()
      const close = toastEl().querySelector<HTMLButtonElement>('[data-slot=toast-close]')!
      expect(close.tagName).toBe('BUTTON')
      expect(close.getAttribute('aria-label')).toBe('Close')

      expect(
        toastEl().querySelector('[data-slot=toast-default-icon]')!.getAttribute('aria-hidden'),
      ).toBe('true')
    })

    it('the frontmost toast is tabbable and toasts past maxVisibleToasts are hidden and inert', async () => {
      mountRegion({ maxVisibleToasts: 2 })
      toast('One', { timeout: 0 })
      toast('Two', { timeout: 0 })
      toast('Three', { timeout: 0 })
      await nextTick()
      await nextTick()
      const els = [...document.querySelectorAll<HTMLElement>('[data-slot=toast]')]
      const byTitle = (t: string) => els.find((el) => el.textContent?.includes(t))!
      expect(byTitle('Three').getAttribute('data-frontmost')).toBe('true')
      expect(byTitle('Three').tabIndex).toBe(0)
      const hidden = els.filter((el) => el.getAttribute('data-hidden') === 'true')
      expect(hidden.length).toBeGreaterThan(0)

      for (const el of hidden) {
        expect(el.getAttribute('aria-hidden')).toBe('true')
        expect(el.hasAttribute('inert')).toBe(true)
      }
    })

    it('an exiting toast is hidden from assistive tech and its controls leave the tab order', async () => {
      mountRegion()
      const key = toast('Leaving', { action: { label: 'Undo' }, timeout: 0 })
      await nextTick()
      toast.close(key)
      await nextTick()
      expect(toastEl().getAttribute('aria-hidden')).toBe('true')

      for (const control of toastEl().querySelectorAll<HTMLElement>('button'))
        expect(control.tabIndex).toBe(-1)
    })

    it('the Alt+T hotkey focuses the region, and Escape inside it moves focus out', async () => {
      mountRegion()
      toast('Saved', { timeout: 0 })
      await nextTick()
      const region = document.querySelector<HTMLElement>('[data-slot=toast-region]')!

      document.body.dispatchEvent(
        new KeyboardEvent('keydown', {
          key: '†',
          code: 'KeyT',
          altKey: true,
          bubbles: true,
          cancelable: true,
        }),
      )

      expect(document.activeElement).toBe(region)

      const close = toastEl().querySelector<HTMLButtonElement>('[data-slot=toast-close]')!
      close.focus()

      close.dispatchEvent(
        new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true }),
      )

      expect(region.contains(document.activeElement)).toBe(false)
    })
  })
})

describe('toast closeButton and action', () => {
  afterEach(() => {
    toastQueue.destroy()
  })

  it('renders the close button labelled "Close" by default', async () => {
    const wrapper = mountProvider()
    toast('Hi', { timeout: 0 })
    await nextTick()
    expect(wrapper.find('[data-slot=toast-close]').attributes('aria-label')).toBe('Close')
    wrapper.unmount()
  })

  it('hides the close button with closeButton=false', async () => {
    const wrapper = mountProvider()
    toast('Hi', { timeout: 0, closeButton: false })
    await nextTick()
    expect(wrapper.find('[data-slot=toast-close]').exists()).toBe(false)
    wrapper.unmount()
  })

  it('sets the close icon and aria-label from a closeButton object', async () => {
    const wrapper = mountProvider()
    toast('Hi', { timeout: 0, closeButton: { icon: 'i-test-x', label: 'Dismiss' } })
    await nextTick()
    const close = wrapper.find('[data-slot=toast-close]')
    expect(close.attributes('aria-label')).toBe('Dismiss')
    expect(close.find('span.i-test-x').exists()).toBe(true)
    wrapper.unmount()
  })

  it('renders the action button and runs its onClick', async () => {
    const onClick = vi.fn<(event: MouseEvent) => void>()
    const wrapper = mountProvider()
    toast('Archived', { timeout: 0, action: { label: 'Undo', onClick } })
    await nextTick()
    const action = wrapper.find('[data-slot=toast-action-button]')
    expect(action.text()).toBe('Undo')
    await action.trigger('click')
    expect(onClick).toHaveBeenCalledTimes(1)
    wrapper.unmount()
  })
})

describe('toast region while a modal overlay is open', () => {
  const cleanups: Array<() => void> = []
  afterEach(() => {
    cleanups.splice(0).forEach((fn) => fn())
    toastQueue.destroy()
    document.body.replaceChildren()
  })

  const overlays: Array<
    [string, Component, Record<string, unknown>, Record<string, () => unknown>]
  > = [
    ['Modal', Modal, { open: true }, { default: () => 'Body' }],
    ['Drawer', Drawer, { open: true, title: 'Details' }, { body: () => 'Body' }],
    ['Sheet', Sheet, { open: true, title: 'Details' }, { body: () => 'Body' }],
    [
      'Popover',
      Popover,
      { open: true },
      { trigger: () => h('button', 'Open'), default: () => 'Body' },
    ],
  ]

  const ancestorsOf = (el: Element) => {
    const path: Element[] = []
    for (
      let node: Element | null = el;
      node;
      node =
        node.parentElement ?? (node.parentNode instanceof ShadowRoot ? node.parentNode.host : null)
    )
      path.push(node)

    return path
  }

  const isInert = (el: Element) => ancestorsOf(el).some((node) => node.hasAttribute('inert'))

  const isAriaHidden = (el: Element) =>
    ancestorsOf(el).some((node) => node.getAttribute('aria-hidden') === 'true')

  const settle = async () => {
    for (let i = 0; i < 4; i++) await nextTick()
    await delay(0)
  }

  const mountIn = (
    component: Component,
    options: {
      parent: Element
      portal: PortalTarget
      props?: Record<string, unknown>
      slots?: Record<string, () => unknown>
    },
  ) => {
    const wrapper = mount(component, {
      props: options.props,
      slots: options.slots,
      attachTo: options.parent,
      global: { plugins: [createHareUI({ portal: options.portal })] },
    })

    cleanups.push(() => wrapper.unmount())
  }

  const appendDiv = (parent: ParentNode) => parent.appendChild(document.createElement('div'))

  const scenes: Array<[string, () => { root: ParentNode; app: Element; portal: PortalTarget }]> = [
    ['light DOM', () => ({ root: document, app: appendDiv(document.body), portal: true })],
    [
      'a shadow root',
      () => {
        const shadow = appendDiv(document.body).attachShadow({ mode: 'open' })

        // oxlint-disable-next-line eslint/no-console -- keeps the real console.warn so every other warning still reaches the test output
        const warn = console.warn
        const spy = vi.spyOn(console, 'warn').mockImplementation((...args: unknown[]) => {
          if (!String(args[0]).includes('requires a `DialogTitle`')) warn(...args)
        })

        cleanups.push(() => spy.mockRestore())

        return { root: shadow, app: appendDiv(shadow), portal: appendDiv(shadow) }
      },
    ],
  ]

  describe.each(overlays)('%s', (_name, component, props, slots) => {
    describe.each(scenes)('in %s', (_scene, createScene) => {
      const openOverlay = async (scene: { app: Element; portal: PortalTarget }) => {
        mountIn(component, { parent: scene.app, portal: scene.portal, props, slots })
        await settle()
      }

      it('keeps a showing toast operable and announced, and a new toast too', async () => {
        const scene = createScene()
        mountIn(ToastProvider, { parent: scene.app, portal: scene.portal })
        toast('Saved', { timeout: 0 })
        await nextTick()
        await openOverlay(scene)

        const region = scene.root.querySelector('[data-slot=toast-region]')!
        const close = region.querySelector('[data-slot=toast-close]')!
        expect(isInert(region)).toBe(false)
        expect(isAriaHidden(region)).toBe(false)
        expect(isInert(close)).toBe(false)

        toast('Uploaded', { timeout: 0 })
        await nextTick()

        const added = [...region.querySelectorAll('[data-slot=toast]')].find((el) =>
          el.textContent?.includes('Uploaded'),
        )!

        expect(isInert(added)).toBe(false)
        expect(isAriaHidden(added)).toBe(false)
      })

      it('keeps the first toast shown after the overlay opened outside inert', async () => {
        const scene = createScene()
        mountIn(ToastProvider, { parent: scene.app, portal: scene.portal })
        await openOverlay(scene)
        toast('Saved', { timeout: 0 })
        await nextTick()

        const region = scene.root.querySelector('[data-slot=toast-region]')!
        expect(isInert(region)).toBe(false)
        expect(isAriaHidden(region)).toBe(false)
      })

      it('keeps the overlay open on toast presses, and still closes it on outside presses', async () => {
        const scene = createScene()
        mountIn(ToastProvider, { parent: scene.app, portal: scene.portal })
        const onAction = vi.fn<(event: MouseEvent) => void>()
        toast('Archived', { timeout: 0, action: { label: 'Undo', onClick: onAction } })
        toast('Saved', { timeout: 0 })
        await nextTick()
        const onOpenChange = vi.fn<(open: boolean) => void>()
        mountIn(component, {
          parent: scene.app,
          portal: scene.portal,
          props: { ...props, 'onUpdate:open': onOpenChange },
          slots,
        })

        await settle()

        const press = async (el: Element) => {
          const init = { bubbles: true, cancelable: true, composed: true, button: 0 }
          el.dispatchEvent(new PointerEvent('pointerdown', { ...init, pointerType: 'mouse' }))
          ;(el as HTMLElement).focus()
          el.dispatchEvent(new PointerEvent('pointerup', { ...init, pointerType: 'mouse' }))
          ;(el as HTMLElement).click()
          await settle()
        }

        const region = () => scene.root.querySelector('[data-slot=toast-region]')!
        await press(region().querySelector('[data-slot=toast-action-button]')!)
        expect(onAction).toHaveBeenCalledOnce()

        const saved = () =>
          [...region().querySelectorAll('[data-slot=toast]')].find((el) =>
            el.textContent?.includes('Saved'),
          )

        await press(saved()!.querySelector('[data-slot=toast-close]')!)
        await delay(500)
        expect(saved()).toBeUndefined()
        expect(onOpenChange).not.toHaveBeenCalled()

        const outside = (scene.root === document ? document.body : scene.root).appendChild(
          document.createElement('button'),
        )

        await press(outside)
        expect(onOpenChange).toHaveBeenCalledWith(false)
      })
    })

    it('keeps toasts inside another shadow root outside inert', async () => {
      const shadow = appendDiv(document.body).attachShadow({ mode: 'open' })
      mountIn(ToastProvider, { parent: appendDiv(shadow), portal: false })
      toast('Saved', { timeout: 0 })
      await nextTick()
      mountIn(component, { parent: appendDiv(document.body), portal: true, props, slots })
      await settle()

      expect(isInert(shadow.querySelector('[data-slot=toast-close]')!)).toBe(false)
    })
  })
})
