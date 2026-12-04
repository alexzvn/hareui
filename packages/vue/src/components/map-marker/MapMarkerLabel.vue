<template>
  <span
    data-slot="map-marker-label"
    aria-hidden="true"
    :class="ui.label({ class: [LABEL_CLASS, POSITION_CLASS[position], marker.ui()?.label] })"
  >
    <slot />
  </span>
</template>

<script setup lang="ts">
import { useComponentUI } from '@/composables/useComponentUI'

import { injectMarkerContext } from './context'
import type { MapMarkerLabelProps, MapMarkerLabelSlots } from './MapMarker.types'
import theme from './theme'

const LABEL_CLASS = 'pointer-events-none absolute left-1/2 -translate-x-1/2 whitespace-nowrap'

const POSITION_CLASS = { top: 'bottom-full', bottom: 'top-full' }

const props = withDefaults(defineProps<MapMarkerLabelProps>(), { position: 'top' })

defineSlots<MapMarkerLabelSlots>()

const marker = injectMarkerContext('MapMarkerLabel')

const ui = useComponentUI('mapMarker', {
  theme,
  variantProps: () => ({ labelPosition: props.position }),
  props,
  classSlot: 'label',
})
</script>
