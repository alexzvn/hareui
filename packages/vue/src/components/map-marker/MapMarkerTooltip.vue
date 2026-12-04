<template>
  <span
    :id="id"
    role="tooltip"
    data-slot="map-marker-tooltip"
    :hidden="!isVisible"
    :class="ui.tooltip({ class: [TOOLTIP_CLASS, SIDE_CLASS[side], marker.ui()?.tooltip] })"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
import { computed, onBeforeUnmount, onWatcherCleanup, ref, useId, watch } from 'vue'

import { useComponentUI } from '@/composables/useComponentUI'

import { injectMarkerContext } from './context'
import type {
  MapMarkerTooltipProps,
  MapMarkerTooltipSlots,
  MapOverlaySide,
} from './MapMarker.types'
import theme from './theme'

const TOOLTIP_CLASS = 'absolute z-10 w-max'

const SIDE_CLASS: Record<MapOverlaySide, string> = {
  top: 'bottom-full left-1/2 -translate-x-1/2',
  bottom: 'top-full left-1/2 -translate-x-1/2',
  left: 'top-1/2 right-full -translate-y-1/2',
  right: 'top-1/2 left-full -translate-y-1/2',
}

const props = withDefaults(defineProps<MapMarkerTooltipProps>(), { side: 'top' })

defineSlots<MapMarkerTooltipSlots>()

const marker = injectMarkerContext('MapMarkerTooltip')
const id = useId()
const isDismissed = ref(false)

const ui = useComponentUI('mapMarker', {
  theme,
  variantProps: () => ({ side: props.side }),
  props,
  classSlot: 'tooltip',
})

// Hidden while the marker's popup is open, which shows more than the tooltip would.
const isVisible = computed(
  () => marker.isActive.value && !isDismissed.value && !marker.popup.value?.isOpen.value,
)

const onKeydown = (event: KeyboardEvent) => {
  if (event.key === 'Escape' && !event.defaultPrevented) isDismissed.value = true
}

watch(marker.isActive, (isActive) => {
  if (!isActive) isDismissed.value = false
})

watch(
  isVisible,
  (visible) => {
    if (!visible) return

    document.addEventListener('keydown', onKeydown)
    onWatcherCleanup(() => document.removeEventListener('keydown', onKeydown))
  },
  { immediate: true },
)

marker.tooltipId.value = id

onBeforeUnmount(() => {
  marker.tooltipId.value = undefined
})
</script>
