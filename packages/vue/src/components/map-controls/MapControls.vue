<template>
  <div
    data-slot="map-controls"
    :class="ui.base({ class: [CONTROLS_CLASS, CORNER_CLASS[position]] })"
  >
    <slot>
      <MapZoomControl />
    </slot>
  </div>
</template>

<script setup lang="ts">
import { provide } from 'vue'

import { injectMapContext } from '@/components/map/context'
import { useComponentUI } from '@/composables/useComponentUI'

import { mapControlsContextKey } from './context'
import type { MapControlsPosition, MapControlsProps, MapControlsSlots } from './MapControls.types'
import MapZoomControl from './MapZoomControl.vue'
import theme from './theme'

const CONTROLS_CLASS = 'pointer-events-none absolute z-10 *:pointer-events-auto'

const CORNER_CLASS: Record<MapControlsPosition, string> = {
  'top-left': 'top-2 left-2',
  'top-right': 'top-2 right-2',
  'bottom-left': 'bottom-2 left-2',
  'bottom-right': 'right-2 bottom-9',
}

const props = withDefaults(defineProps<MapControlsProps>(), { position: 'bottom-right' })

defineSlots<MapControlsSlots>()

injectMapContext('MapControls')

const ui = useComponentUI('mapControls', { theme, variantProps: () => ({}), props })

provide(mapControlsContextKey, { ui: () => props.ui, position: () => props.position })
</script>
