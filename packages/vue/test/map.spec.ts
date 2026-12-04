import { enableAutoUnmount, flushPromises, mount } from '@vue/test-utils'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, ref } from 'vue'

import { createHareUI } from '@/config'
import * as lib from '@/index'
import {
  Map as HareMap,
  MapControls,
  MapMarker,
  MapMarkerPopup,
  MapMarkerTooltip,
  MapPopup,
  MapRoute,
  MapZoomControl,
  useMap,
} from '@/map'
import type { MapMarkerItem, MapMarkerSlotProps } from '@/map'

import { fake } from './theme/fake-maplibre'

vi.mock('maplibre-gl', async () => {
  const { fake: recorder, fakeMaplibre } = await import('./theme/fake-maplibre')
  recorder.imports.count += 1

  return fakeMaplibre()
})

enableAutoUnmount(afterEach)

const MARKERS: MapMarkerItem[] = [
  { id: 'alfama', position: [-9.13, 38.711], label: 'Alfama' },
  { id: 'belem', position: { long: -9.206, lat: 38.697 }, slot: 'tower' },
]

type MountOptions = Parameters<typeof mount>[1]

// Mounts the map and waits for it to load maplibre-gl and draw its first frame.
const mountMap = async (options: MountOptions = {}) => {
  const wrapper = mount(HareMap, options)
  await vi.waitFor(() => expect(fake.maps).toHaveLength(1))
  await flushPromises()
  fake.maps[0].load()
  await flushPromises()

  return wrapper
}

const markerElements = (wrapper: Awaited<ReturnType<typeof mountMap>>) =>
  wrapper.findAll('[data-slot="map-marker"]')

beforeEach(() => {
  fake.maps.length = 0
  fake.markers.length = 0
  fake.setWorkerUrl.mockClear()
})

describe('Map', () => {
  // Runs first, before any map mounts and loads maplibre-gl.
  it('lives on its own subpath: neither entry loads maplibre-gl until a map mounts', () => {
    expect(lib).not.toHaveProperty('Map')
    expect(lib).not.toHaveProperty('MapMarker')
    expect(fake.imports.count).toBe(0)
  })

  it('shows the loader until the map first draws', async () => {
    const wrapper = mount(HareMap)
    await vi.waitFor(() => expect(fake.maps).toHaveLength(1))

    expect(wrapper.find('[data-slot="map-loader"]').exists()).toBe(true)

    fake.maps[0].load()
    await flushPromises()

    expect(wrapper.find('[data-slot="map-loader"]').exists()).toBe(false)
  })

  it('places `MapMarker` children at positions given as `[long, lat]` or `{ long, lat }`', async () => {
    const wrapper = await mountMap({
      slots: {
        default: () => [
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }),
          h(MapMarker, { position: { long: -9.206, lat: 38.697 } }),
        ],
      },
    })

    expect(fake.markers.map((marker) => marker.lngLat)).toEqual([
      [-9.13, 38.711],
      [-9.206, 38.697],
    ])

    expect(markerElements(wrapper).map((marker) => marker.attributes('aria-label'))).toEqual([
      'Alfama',
      'Map marker',
    ])

    expect(markerElements(wrapper)[0].text()).toBe('Alfama')
  })

  it('renders the `#marker` slot for each item of `markers`, or the slot named after its `slot`', async () => {
    const wrapper = await mountMap({
      props: { markers: MARKERS },
      slots: {
        marker: (props: MapMarkerSlotProps) => h('span', `pin ${props.marker.label}`),
        'tower-marker': (props: MapMarkerSlotProps) => h('b', String(props.marker.id)),
      },
    })

    expect(markerElements(wrapper).map((marker) => marker.text())).toEqual(['pin Alfama', 'belem'])

    expect(wrapper.find('[data-slot="map-marker-dot"]').exists()).toBe(false)
  })

  it('emits `markerClick` with the item when a marker of `markers` is pressed', async () => {
    const wrapper = await mountMap({ props: { markers: MARKERS, onMarkerClick: () => {} } })

    await markerElements(wrapper)[0].trigger('click')

    expect(wrapper.emitted('markerClick')).toEqual([[MARKERS[0], expect.any(MouseEvent)]])
  })

  it('makes the markers of `markers` buttons only while `markerClick` has a listener', async () => {
    const wrapper = await mountMap({ props: { markers: MARKERS } })

    expect(markerElements(wrapper).map((marker) => marker.attributes('role'))).toEqual([
      'img',
      'img',
    ])

    expect(markerElements(wrapper)[0].attributes('tabindex')).toBeUndefined()
  })

  it('opens a marker popup as a dialog named by the marker; `Escape` closes it and focus returns', async () => {
    const wrapper = await mountMap({
      attachTo: document.body,
      slots: {
        default: () =>
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }, () =>
            h(MapMarkerPopup, null, () => h('p', 'Steep lanes and fado')),
          ),
      },
    })

    const marker = markerElements(wrapper)[0]

    expect(marker.attributes('role')).toBe('button')
    expect(marker.attributes('aria-expanded')).toBe('false')

    // A marker is a `div`.
    const element = marker.element as HTMLElement
    element.focus()
    await marker.trigger('keydown', { key: 'Enter' })
    await flushPromises()

    const dialog = document.querySelector<HTMLElement>('[role="dialog"]')

    expect(dialog?.getAttribute('aria-label')).toBe('Alfama')
    expect(dialog?.textContent).toContain('Steep lanes and fado')
    expect(marker.attributes('aria-expanded')).toBe('true')
    expect(document.activeElement).toBe(dialog)

    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()

    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(element)
  })

  it('describes a marker by its tooltip, and shows the tooltip while the marker is hovered or focused', async () => {
    const wrapper = await mountMap({
      slots: {
        default: () =>
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }, () =>
            h(MapMarkerTooltip, null, () => 'Open until 23:00'),
          ),
      },
    })

    const marker = markerElements(wrapper)[0]
    const tooltip = wrapper.get('[role="tooltip"]')

    expect(marker.attributes('role')).toBe('img')
    expect(marker.attributes('tabindex')).toBe('0')
    expect(marker.attributes('aria-describedby')).toBe(tooltip.attributes('id'))
    expect(tooltip.text()).toBe('Open until 23:00')
    expect(tooltip.attributes('hidden')).toBeDefined()

    await marker.trigger('pointerenter')

    expect(tooltip.attributes('hidden')).toBeUndefined()

    await marker.trigger('pointerleave')
    await marker.trigger('focusin')

    expect(tooltip.attributes('hidden')).toBeUndefined()
  })

  it('hides a marker tooltip on `Escape` until the marker is next hovered', async () => {
    const wrapper = await mountMap({
      slots: {
        default: () =>
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }, () =>
            h(MapMarkerTooltip, null, () => 'Open until 23:00'),
          ),
      },
    })

    const marker = markerElements(wrapper)[0]
    const tooltip = wrapper.get('[role="tooltip"]')

    await marker.trigger('pointerenter')
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()

    expect(tooltip.attributes('hidden')).toBeDefined()

    await marker.trigger('pointerleave')
    await marker.trigger('pointerenter')

    expect(tooltip.attributes('hidden')).toBeUndefined()
  })

  it('keeps `v-model:center` in the form it was given while the map moves', async () => {
    const wrapper = await mountMap({ props: { center: [-9.14, 38.72], zoom: 12 } })

    fake.maps[0].moveTo(-9.15, 38.73)

    expect(wrapper.emitted('update:center')).toEqual([[[-9.15, 38.73]]])

    await wrapper.setProps({ center: { long: -9.15, lat: 38.73 } })
    fake.maps[0].moveTo(-9.16, 38.74)

    expect(wrapper.emitted('update:center')?.at(-1)).toEqual([{ long: -9.16, lat: 38.74 }])
  })

  it('emits `click` with the position as `{ long, lat }`', async () => {
    const wrapper = await mountMap()

    fake.maps[0].fire('click', {
      lngLat: { lng: -9.14, lat: 38.71 },
      point: { x: 0, y: 0 },
      originalEvent: new MouseEvent('click'),
    })

    expect(wrapper.emitted('click')).toEqual([
      [{ long: -9.14, lat: 38.71 }, expect.any(MouseEvent)],
    ])
  })

  it('draws `MapRoute` through its positions', async () => {
    await mountMap({
      slots: {
        default: () => h(MapRoute, { points: [[-9.14, 38.71], { long: -9.13, lat: 38.712 }] }),
      },
    })

    const drawn = [...fake.maps[0].sources.values()].flatMap((source) => source.data.features ?? [])

    expect(drawn.map((feature) => feature.geometry.coordinates)).toContainEqual([
      [-9.14, 38.71],
      [-9.13, 38.712],
    ])
  })

  it('shows zoom buttons with `controls`, unavailable but focusable at the zoom limit', async () => {
    const wrapper = await mountMap({ props: { controls: true, zoom: 22 } })

    const zoomIn = wrapper.get('[aria-label="Zoom in"]')
    const zoomOut = wrapper.get('[aria-label="Zoom out"]')

    expect(zoomIn.attributes('aria-disabled')).toBe('true')
    expect(zoomIn.attributes('disabled')).toBeUndefined()
    expect(zoomOut.attributes('aria-disabled')).toBeUndefined()

    await zoomIn.trigger('click')

    expect(fake.maps[0].zoomTo).not.toHaveBeenCalled()

    await zoomOut.trigger('click')

    expect(fake.maps[0].zoomTo).toHaveBeenCalledWith(21, expect.anything())
  })

  it('renders custom controls inside `MapControls`', async () => {
    const wrapper = await mountMap({
      slots: { default: () => h(MapControls, { position: 'top-left' }, () => h(MapZoomControl)) },
    })

    expect(wrapper.find('[data-slot="map-controls"]').exists()).toBe(true)
    expect(wrapper.find('[aria-label="Zoom in"]').exists()).toBe(true)
  })

  it('gives `useMap()` the map instance inside its default slot', async () => {
    let api: ReturnType<typeof useMap> | undefined
    const Probe = defineComponent(() => {
      api = useMap()

      return () => null
    })

    await mountMap({ slots: { default: () => h(Probe) } })

    expect(api?.map.value).toBe(fake.maps[0])
    expect(api?.isLoaded.value).toBe(true)
  })

  it('throws when a part is used outside `Map`', () => {
    expect(() => mount(MapMarker, { props: { position: [0, 0] } })).toThrow(/inside <Map>/)
  })

  it('hands the worker URL from `createHareUI({ map: { workerUrl } })` to maplibre-gl', async () => {
    await mountMap({
      global: { plugins: [createHareUI({ map: { workerUrl: '/maplibre-worker.mjs' } })] },
    })

    expect(fake.setWorkerUrl).toHaveBeenCalledWith('/maplibre-worker.mjs')
  })

  it('names the map by `label` and describes it by `description`, and hands its strings to maplibre-gl', async () => {
    const wrapper = await mountMap({
      props: { label: 'Tram stops', description: 'Twelve stops along line 28.' },
    })

    const { canvas, options } = fake.maps[0]
    const description = wrapper.get(`[id="${canvas.getAttribute('aria-describedby')}"]`)

    expect(canvas.getAttribute('aria-label')).toBe('Tram stops')
    expect(description.text()).toBe('Twelve stops along line 28.')
    expect(options.locale?.['AttributionControl.ToggleAttribution']).toBe('Toggle attribution')

    await wrapper.setProps({ label: undefined, description: undefined })

    expect(canvas.getAttribute('aria-label')).toBe('Map')
    expect(canvas.hasAttribute('aria-describedby')).toBe(false)
  })

  it('moves a focused draggable marker with the arrow keys, further with `Shift`', async () => {
    const onUpdate = vi.fn<(position: unknown) => void>()
    const onDragend = vi.fn<(position: unknown) => void>()
    const wrapper = await mountMap({
      slots: {
        default: () =>
          h(MapMarker, {
            position: [1, 2],
            label: 'Pickup',
            draggable: true,
            'onUpdate:position': onUpdate,
            onDragend,
          }),
      },
    })

    const marker = markerElements(wrapper)[0]
    const hint = wrapper.get(`[id="${marker.attributes('aria-describedby')}"]`)

    expect(marker.attributes('role')).toBe('button')
    expect(marker.attributes('aria-roledescription')).toBe('draggable marker')
    expect(hint.text()).toContain('arrow keys')

    await marker.trigger('keydown', { key: 'ArrowRight' })

    expect(onUpdate).toHaveBeenLastCalledWith([2, 2])

    await marker.trigger('keydown', { key: 'ArrowUp', shiftKey: true })

    expect(onUpdate).toHaveBeenLastCalledWith([2, 7])
    expect(onDragend).not.toHaveBeenCalled()

    await marker.trigger('keyup', { key: 'ArrowUp' })

    expect(onDragend).toHaveBeenCalledExactlyOnceWith({ long: 2, lat: 7 })
  })

  it('closes a marker popup on `Escape` only with focus in it or on its marker, and not when handled', async () => {
    const wrapper = await mountMap({
      attachTo: document.body,
      slots: {
        default: () =>
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }, () =>
            h(MapMarkerPopup, { open: true }, () => h('button', 'Book')),
          ),
      },
    })

    const outside = document.body.appendChild(document.createElement('input'))
    outside.focus()
    document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape' }))
    await flushPromises()

    expect(document.querySelector('[role="dialog"]')).not.toBeNull()

    const book = document.querySelector<HTMLElement>('[role="dialog"] button')!
    book.focus()
    const handled = new KeyboardEvent('keydown', { key: 'Escape', bubbles: true, cancelable: true })
    handled.preventDefault()
    book.dispatchEvent(handled)
    await flushPromises()

    expect(document.querySelector('[role="dialog"]')).not.toBeNull()

    book.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }))
    await flushPromises()

    expect(markerElements(wrapper)[0].attributes('aria-expanded')).toBe('false')
    outside.remove()
  })

  it('returns focus to the marker when its popup closes through `v-model:open`', async () => {
    const isOpen = ref(true)
    const wrapper = await mountMap({
      attachTo: document.body,
      slots: {
        default: () =>
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }, () =>
            h(
              MapMarkerPopup,
              { open: isOpen.value, 'onUpdate:open': (value: boolean) => (isOpen.value = value) },
              () => h('button', 'Book'),
            ),
          ),
      },
    })

    document.querySelector<HTMLElement>('[role="dialog"] button')!.focus()
    isOpen.value = false
    await flushPromises()

    expect(document.querySelector('[role="dialog"]')).toBeNull()
    expect(document.activeElement).toBe(markerElements(wrapper)[0].element)
  })

  it('names a `MapPopup` without `label` by default', async () => {
    await mountMap({
      attachTo: document.body,
      slots: { default: () => h(MapPopup, { position: [0, 0] }, () => 'Depot') },
    })

    expect(document.querySelector('[role="dialog"]')?.getAttribute('aria-label')).toBe('Map popup')
  })
})
