<template>
  <Teleport v-if="element" :to="element">
    <div
      ref="base"
      data-slot="map-marker"
      :role="isInteractive ? 'button' : 'img'"
      :tabindex="isInteractive || tooltipId ? 0 : undefined"
      :aria-label="label ?? t('map.marker')"
      :aria-roledescription="draggable ? t('map.draggableMarker') : undefined"
      :aria-describedby="describedBy"
      :aria-haspopup="popup ? 'dialog' : undefined"
      :aria-expanded="popup ? popup.isOpen.value : undefined"
      :data-open="popup?.isOpen.value || undefined"
      :data-draggable="draggable || undefined"
      :class="ui.base({ class: MARKER_CLASS })"
      @click="press"
      @keydown.enter.space.prevent="press"
      @keydown="moveByKey"
      @keyup="ARROW_KEYS[$event.key] && endKeyDrag()"
      @pointerenter="hover(true)"
      @pointerleave="hover(false)"
      @focusin="isFocused = true"
      @focusout="onFocusout"
    >
      <span v-if="draggable" :id="hintId" hidden>{{ t('map.dragInstructions') }}</span>
      <template v-if="hasOwnContent()">
        <slot />
      </template>
      <template v-else>
        <MapMarkerDot />
        <MapMarkerLabel v-if="label">{{ label }}</MapMarkerLabel>
        <slot />
      </template>
    </div>
  </Teleport>
</template>

<script setup lang="ts">
import type { Marker } from 'maplibre-gl'
import type { VNode } from 'vue'
import {
  Comment,
  Fragment,
  computed,
  getCurrentInstance,
  onBeforeUnmount,
  onWatcherCleanup,
  provide,
  ref,
  shallowRef,
  useId,
  useTemplateRef,
  watch,
} from 'vue'

import { injectMapContext } from '@/components/map/context'
import { isSamePosition, toLngLat, toPositionLike } from '@/components/map/position'
import { useComponentUI } from '@/composables/useComponentUI'
import { useLocale } from '@/composables/useLocale'

import type { MarkerPopupHandle } from './context'
import { mapMarkerContextKey, mapPopupTriggerKey } from './context'
import type { MapMarkerEmits, MapMarkerProps, MapMarkerSlots } from './MapMarker.types'
import MapMarkerDot from './MapMarkerDot.vue'
import MapMarkerLabel from './MapMarkerLabel.vue'
import MapMarkerPopup from './MapMarkerPopup.vue'
import MapMarkerTooltip from './MapMarkerTooltip.vue'
import theme from './theme'

const props = withDefaults(defineProps<MapMarkerProps>(), { anchor: 'center', draggable: false })

const emit = defineEmits<MapMarkerEmits>()
const slots = defineSlots<MapMarkerSlots>()

const OVERLAYS = new Set<unknown>([MapMarkerTooltip, MapMarkerPopup, Comment])

const MARKER_CLASS =
  'relative [&[role=button]]:before:absolute [&[role=button]]:before:-inset-1 [&[role=button]]:before:rounded-full'

const KEY_STEP = 10
const LARGE_KEY_STEP = 50

const ARROW_KEYS: Record<string, [x: number, y: number]> = {
  ArrowUp: [0, -1],
  ArrowDown: [0, 1],
  ArrowLeft: [-1, 0],
  ArrowRight: [1, 0],
}

const { t } = useLocale()
const instance = getCurrentInstance()
const context = injectMapContext('MapMarker')
const baseRef = useTemplateRef<HTMLDivElement>('base')
const element = shallowRef<HTMLElement>()
const popup = shallowRef<MarkerPopupHandle>()
const tooltipId = shallowRef<string>()
const hintId = useId()
const isHovered = ref(false)
const isFocused = ref(false)

const ui = useComponentUI('mapMarker', { theme, variantProps: () => ({}), props })

/** Whether the slot holds something other than a tooltip or popup, which replaces the default dot and label. */
const isContent = (nodes: VNode[]): boolean =>
  nodes.some((node) =>
    node.type === Fragment ? isContent(node.children as VNode[]) : !OVERLAYS.has(node.type),
  )

// Called while rendering, where reading the slot is allowed.
const hasOwnContent = () => isContent((slots.default?.() ?? []) as VNode[])

const isInteractive = computed(
  () => Boolean(popup.value) || props.draggable || Boolean(instance?.vnode.props?.onClick),
)

const describedBy = computed(
  () => [props.draggable && hintId, tooltipId.value].filter(Boolean).join(' ') || undefined,
)

const hover = (value: boolean) => {
  isHovered.value = value
  emit('hover', value)
}

const press = (event: MouseEvent | KeyboardEvent) => {
  emit('click', event)
  popup.value?.toggle()
}

provide(mapMarkerContextKey, {
  ui: () => props.ui,
  position: () => props.position,
  color: () => props.color,
  base: baseRef,
  isActive: computed(() => isHovered.value || isFocused.value),
  popup,
  tooltipId,
})

provide(mapPopupTriggerKey, baseRef)

let marker: Marker | undefined

const readPosition = () => {
  const { lng, lat } = marker!.getLngLat()

  return { long: lng, lat }
}

let isKeyDragging = false

const moveByKey = (event: KeyboardEvent) => {
  const direction = ARROW_KEYS[event.key]
  const map = context.map.value
  if (!props.draggable || !direction || !marker || !map || event.target !== baseRef.value) return
  if (event.altKey || event.ctrlKey || event.metaKey) return

  event.preventDefault()
  event.stopPropagation()

  const step = event.shiftKey ? LARGE_KEY_STEP : KEY_STEP
  const { x, y } = map.project(marker.getLngLat())
  marker.setLngLat(map.unproject([x + direction[0] * step, y + direction[1] * step]))
  isKeyDragging = true
  emit('update:position', toPositionLike(readPosition(), props.position))
}

const endKeyDrag = () => {
  if (!isKeyDragging) return

  isKeyDragging = false
  emit('dragend', readPosition())
}

const onFocusout = () => {
  isFocused.value = false
  endKeyDrag()
}

watch(
  [context.map, () => props.anchor],
  ([map, anchor]) => {
    const library = context.maplibre.value
    if (!map || !library) return

    const target = document.createElement('div')
    marker = new library.Marker({ element: target, anchor, draggable: props.draggable })
      .setLngLat(toLngLat(props.position))
      .addTo(map)

    marker.on('drag', () => emit('update:position', toPositionLike(readPosition(), props.position)))
    marker.on('dragend', () => emit('dragend', readPosition()))
    element.value = target

    onWatcherCleanup(() => {
      marker?.remove()
      marker = undefined
    })
  },
  { immediate: true },
)

watch(
  () => props.position,
  (position) => {
    if (marker && !isSamePosition(position, marker.getLngLat().toArray()))
      marker.setLngLat(toLngLat(position))
  },
)

watch(
  () => props.draggable,
  (draggable) => marker?.setDraggable(draggable),
)

// A hovered, focused or open marker draws above its neighbours.
watch(
  () => isHovered.value || isFocused.value || Boolean(popup.value?.isOpen.value),
  (isRaised) => {
    if (element.value) element.value.style.zIndex = isRaised ? '1' : ''
  },
)

onBeforeUnmount(() => marker?.remove())
</script>
