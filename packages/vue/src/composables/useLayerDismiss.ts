import type { MaybeRefOrGetter } from 'vue'
import { onScopeDispose, toValue, watch } from 'vue'

import type { LayerDismissPolicy, OutsideEvent } from './nestedLayer'
import { shouldDismissOnEscape, shouldDismissOnOutside, shouldDismissOnPress } from './nestedLayer'

/** The event type Reka's DismissableLayer gives an outside `pointerdown`. */
const POINTER_DOWN_OUTSIDE = 'dismissableLayer.pointerDownOutside'

type LayerDismissOptions = {
  /**
   * The Layer's `[data-dismissable-layer]` element or Reka's positioning wrapper around it (a `*Content`
   * component's `$el`). Read when an event arrives, so a non-reactive `$el` is fine.
   */
  content: MaybeRefOrGetter<Node | null | undefined>
  /**
   * Whether presses and focus outside the Layer stack dismiss it.
   * @defaultValue true
   */
  isDismissible?: MaybeRefOrGetter<boolean>
  /**
   * Whether Escape dismisses the Layer.
   * @defaultValue isDismissible
   */
  isKeyboardDismissible?: MaybeRefOrGetter<boolean>
  /**
   * Whether presses with any button but the primary one keep the Layer open, as React Aria's `useInteractOutside`.
   * @defaultValue false
   */
  shouldIgnoreSecondaryButton?: boolean
  /**
   * Called when an Escape press or an outside press is blocked only because the Layer isn't dismissible
   * (`isDismissible` / `isKeyboardDismissible` false). Never called for interactions that dismiss, nor for those kept
   * open by the Layer stack, the pointer button or an earlier handler (Reka's modal content prevents right and
   * Ctrl+left clicks outside).
   */
  onPrevent?: () => void
  /**
   * Reka's DismissableLayer only starts listening for outside presses a task after the content mounts, so a press
   * right after opening is lost. React Aria listens as soon as the Layer is open: with this set, presses created
   * after the Layer opened (the opening press itself is older) dismiss it through `onDismiss`.
   */
  earlyPress?: {
    /** The Layer's open state. */
    isOpen: MaybeRefOrGetter<boolean>
    /** Closes the Layer. */
    onDismiss: () => void
    /** An element whose presses don't dismiss early, such as a trigger that toggles the Layer itself. */
    ignore?: MaybeRefOrGetter<Element | null | undefined>
  }
}

/**
 * The one dismiss policy for Layers built on Reka's DismissableLayer (Popover, Dropdown, the Dialog shell): which
 * Escape presses and outside interactions dismiss, decided by `nestedLayer`'s pure policy (Layer stack, shadow-root
 * retargeting, pointer button, `dismissible` flags).
 *
 * Bind `onEscapeKeyDown` and `onInteractOutside` on the Reka content; `interactOutside` follows both
 * `pointerDownOutside` and `focusOutside` with the same event, so no other outside handler is needed.
 * Must be called in `setup` or an effect scope.
 */
export const useLayerDismiss = (options: LayerDismissOptions) => {
  const resolvePolicy = (): LayerDismissPolicy => ({
    content: toValue(options.content),
    isDismissible: toValue(options.isDismissible),
    isKeyboardDismissible: toValue(options.isKeyboardDismissible),
    shouldIgnoreSecondaryButton: options.shouldIgnoreSecondaryButton,
  })

  // An early press already dismissed the Layer, so Reka must not dismiss a second time once its listener catches up.
  let handledPress: Event | undefined

  const onEscapeKeyDown = (event: KeyboardEvent) => {
    if (shouldDismissOnEscape(resolvePolicy())) return
    event.preventDefault()
    options.onPrevent?.()
  }

  const onInteractOutside = (event: OutsideEvent) => {
    // Read before this handler prevents it: a press an earlier handler already kept from dismissing never closes the
    // Layer, whatever its `dismissible` flag, so it isn't a blocked dismiss attempt.
    const wasPrevented = event.defaultPrevented
    const isHandled = event.detail.originalEvent === handledPress
    const policy = resolvePolicy()
    if (!isHandled && shouldDismissOnOutside(event, policy)) return
    event.preventDefault()

    // Focus moving out isn't a dismiss attempt; only a press the `dismissible` flag alone blocked counts.
    const isPress = event.type === POINTER_DOWN_OUTSIDE
    if (isHandled || wasPrevented || !isPress || !options.onPrevent) return
    if (shouldDismissOnOutside(event, { ...policy, isDismissible: true })) options.onPrevent()
  }

  const { earlyPress } = options
  if (earlyPress) {
    let openedAt = 0
    let isListening = false

    const onDocumentPointerDown = (event: PointerEvent) => {
      if (event.timeStamp < openedAt || !shouldDismissOnPress(event, resolvePolicy())) return
      const ignored = toValue(earlyPress.ignore)
      if (ignored && event.composedPath().includes(ignored)) return
      handledPress = event
      earlyPress.onDismiss()
    }

    const stopListening = () => {
      // Guarded: the immediate watcher also runs during server rendering, where `document` is undefined.
      if (!isListening) return
      isListening = false
      document.removeEventListener('pointerdown', onDocumentPointerDown, true)
    }

    const listen = (content: Node | null | undefined) => {
      stopListening()
      if (!content) return
      isListening = true
      openedAt = performance.now()
      document.addEventListener('pointerdown', onDocumentPointerDown, true)
    }

    // Post flush: the content's `$el` isn't reactive and is only current after the render that opens the Layer.
    watch(() => (toValue(earlyPress.isOpen) ? toValue(options.content) : null), listen, {
      flush: 'post',
      immediate: true,
    })

    onScopeDispose(stopListening)
  }

  return {
    /** Reka content's `@escape-key-down`. */
    onEscapeKeyDown,
    /** Reka content's `@interact-outside`. */
    onInteractOutside,
  }
}
