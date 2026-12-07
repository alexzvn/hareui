import { flushPromises, mount } from '@vue/test-utils'
import { describe, expect, it, vi } from 'vitest'
import { h } from 'vue'

import MapCompassControl from '@/components/map-controls/MapCompassControl.vue'
import MapControls from '@/components/map-controls/MapControls.vue'
import MapZoomControl from '@/components/map-controls/MapZoomControl.vue'
import MapMarker from '@/components/map-marker/MapMarker.vue'
import MapMarkerDot from '@/components/map-marker/MapMarkerDot.vue'
import MapMarkerLabel from '@/components/map-marker/MapMarkerLabel.vue'
import MapMarkerPopup from '@/components/map-marker/MapMarkerPopup.vue'
import MapMarkerTooltip from '@/components/map-marker/MapMarkerTooltip.vue'
import { createHareUI } from '@/config'
import { Map as HareMap } from '@/map'

import { fake } from './fake-maplibre'

vi.mock('maplibre-gl', async () => (await import('./fake-maplibre')).fakeMaplibre())

const mountMap = async (options: Parameters<typeof mount>[1]) => {
  const wrapper = mount(HareMap, options)

  const map = await vi.waitFor(() => {
    const created = fake.maps.find((candidate) => wrapper.element.contains(candidate.container))
    expect(created).toBeDefined()

    return created!
  })

  await flushPromises()

  return { wrapper, map }
}

const classes = (selector: string) => [...(document.querySelector(selector)?.classList ?? [])]

describe('Map theme', () => {
  it('maps the map, its canvas and the loader to their BEM classes', async () => {
    const { wrapper } = await mountMap({})

    expect(wrapper.classes()).toContain('h-map')
    expect(wrapper.get('[data-slot="map-canvas"]').classes()).toContain('h-map__canvas')
    expect(wrapper.get('[data-slot="map-loader"]').classes()).toContain('h-map__loader')

    expect(wrapper.get('[data-slot="map-loader"] [data-slot="spinner"]').classes()).toContain(
      'h-map__loader-spinner',
    )
  })

  it('keeps the rules maplibre-gl needs to place its DOM with `unstyled`, dropping the look', () => {
    const plugins = [createHareUI({ unstyled: ['map'] })]
    const wrapper = mount(HareMap, { global: { plugins } })
    const canvas = wrapper.get('[data-slot="map-canvas"]').classes()

    expect(wrapper.classes()).toEqual(['relative', 'isolate', 'size-full', 'overflow-hidden'])

    expect(canvas).toEqual(
      expect.arrayContaining([
        'absolute',
        'inset-0',
        '[&_.maplibregl-canvas]:absolute',
        '[&_.maplibregl-touch-zoom-rotate.maplibregl-touch-drag-pan]:touch-none',
        '[&_.maplibregl-marker]:absolute',
        '[&_.maplibregl-popup]:absolute',
        '[&_.maplibregl-popup-content]:pointer-events-auto',
        '[&_.maplibregl-ctrl-bottom-right]:bottom-0',
        '[&_.maplibregl-ctrl-attrib-button]:hidden',
        '[&_.maplibregl-boxzoom]:absolute',
        '[&_.maplibregl-cooperative-gesture-screen]:opacity-0',
      ]),
    )

    expect(canvas).not.toContain('h-map__canvas')
  })

  it('gives a marker that takes presses a 24px hit area', async () => {
    const { wrapper, map } = await mountMap({
      props: { markers: [{ position: [-9.13, 38.711], label: 'Alfama' }], onMarkerClick: () => {} },
    })

    map.load()
    await flushPromises()

    expect(wrapper.get('[data-slot="map-marker"]').classes()).toEqual(
      expect.arrayContaining([
        '[&[role=button]]:before:absolute',
        '[&[role=button]]:before:-inset-1',
      ]),
    )
  })
})

describe('MapMarker and MapPopup theme', () => {
  it('maps the marker, its parts and their sides to BEM classes', async () => {
    const { wrapper, map } = await mountMap({
      attachTo: document.body,
      slots: {
        default: () =>
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }, () => [
            h(MapMarkerDot),
            h(MapMarkerLabel, { position: 'bottom' }, () => 'Alfama'),
            h(MapMarkerTooltip, { side: 'left' }, () => 'Open until 23:00'),
            h(MapMarkerPopup, { open: true, closeButton: true }, () => 'Steep lanes'),
          ]),
      },
    })

    map.load()
    await flushPromises()

    expect(classes('[data-slot=map-marker]')).toContain('h-map-marker')
    expect(classes('[data-slot=map-marker-dot]')).toContain('h-map-marker__dot')

    expect(classes('[data-slot=map-marker-label]')).toEqual(
      expect.arrayContaining(['h-map-marker__label', 'h-map-marker__label--bottom']),
    )

    expect(classes('[data-slot=map-marker-tooltip]')).toEqual(
      expect.arrayContaining(['h-map-marker__tooltip', 'h-map-marker__tooltip--left']),
    )

    expect(classes('[data-slot=map-popup]')).toEqual(
      expect.arrayContaining(['h-map-popup', 'h-map-popup--close-button']),
    )

    expect(classes('[data-slot=map-popup-close]')).toContain('h-map-popup__close')

    wrapper.unmount()
  })

  it('adds no class for the default top label and tooltip', async () => {
    const { wrapper, map } = await mountMap({
      attachTo: document.body,
      slots: {
        default: () =>
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }, () =>
            h(MapMarkerTooltip, () => 'Open until 23:00'),
          ),
      },
    })

    map.load()
    await flushPromises()

    const modifiers = [
      ...classes('[data-slot=map-marker-label]'),
      ...classes('[data-slot=map-marker-tooltip]'),
    ].filter((name) => name.includes('--'))

    expect(classes('[data-slot=map-marker-label]')).toContain('h-map-marker__label')
    expect(classes('[data-slot=map-marker-tooltip]')).toContain('h-map-marker__tooltip')
    expect(modifiers).toEqual([])

    wrapper.unmount()
  })
})

describe('MapControls theme', () => {
  it('maps the controls, groups, buttons and icons to BEM classes', async () => {
    const { wrapper, map } = await mountMap({
      slots: {
        default: () =>
          h(MapControls, { position: 'top-left' }, () => [h(MapZoomControl), h(MapCompassControl)]),
      },
    })

    map.load()
    await flushPromises()

    expect(wrapper.get('[data-slot=map-controls]').classes()).toContain('h-map-controls')

    expect(wrapper.get('[data-slot=map-control-group]').classes()).toContain(
      'h-map-controls__group',
    )

    const button = wrapper.get('[data-slot=map-control-button]')

    expect(button.classes()).toContain('h-map-controls__button')
    expect(button.get('svg').classes()).toContain('h-map-controls__icon')
    expect(wrapper.find('.h-map-controls__compass-icon').exists()).toBe(true)
  })
})
