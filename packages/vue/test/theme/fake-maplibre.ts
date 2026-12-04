import { vi } from 'vitest'

const imports = { count: 0 }
const maps: FakeMap[] = []
const markers: FakeMarker[] = []
const setWorkerUrl = vi.fn<(url: string) => void>()

type Listener = (event?: unknown) => void
type SourceData = { features?: { geometry: { coordinates: unknown } }[] }

class Emitter {
  readonly listeners = new Map<string, Listener[]>()

  readonly on = (type: string, listener: Listener) => {
    this.listeners.set(type, [...(this.listeners.get(type) ?? []), listener])

    return this
  }

  readonly off = (type: string, listener: Listener) => {
    this.listeners.set(
      type,
      (this.listeners.get(type) ?? []).filter((other) => other !== listener),
    )

    return this
  }

  readonly fire = (type: string, event?: unknown) => {
    for (const listener of this.listeners.get(type) ?? []) listener(event)
  }
}

const handler = () => ({ enable: vi.fn<() => void>(), disable: vi.fn<() => void>() })

class FakeMap extends Emitter {
  readonly container: HTMLElement
  readonly canvas = document.createElement('canvas')
  readonly sources = new Map<string, { data: SourceData }>()
  readonly layers = new Set<string>()
  center = { lng: 0, lat: 0 }
  zoom = 1
  readonly boxZoom = handler()
  readonly doubleClickZoom = handler()
  readonly dragPan = handler()
  readonly dragRotate = handler()
  readonly keyboard = handler()
  readonly scrollZoom = handler()
  readonly touchPitch = handler()
  readonly touchZoomRotate = handler()
  readonly remove = vi.fn<() => void>()
  readonly flyTo = vi.fn<() => void>()
  readonly easeTo = vi.fn<() => void>()
  readonly fitBounds = vi.fn<() => void>()
  readonly resetNorthPitch = vi.fn<() => void>()
  readonly setFeatureState = vi.fn<() => void>()
  readonly setLayoutProperty = vi.fn<() => void>()
  readonly setPaintProperty = vi.fn<() => void>()
  readonly setProjection = vi.fn<() => void>()
  readonly setStyle = vi.fn<() => void>()
  readonly setMinZoom = vi.fn<() => void>()
  readonly setMaxZoom = vi.fn<() => void>()
  readonly getCanvas = () => this.canvas
  readonly getContainer = () => this.container
  readonly getBearing = () => 0
  readonly getPitch = () => 0
  readonly getCenter = () => this.center
  readonly getZoom = () => this.zoom
  readonly getMinZoom = () => 0
  readonly getMaxZoom = () => 22
  readonly getStyle = () => ({ layers: [] })
  readonly getLayer = (id: string) => (this.layers.has(id) ? { id } : undefined)
  readonly getSource = (id: string) => this.sources.get(id)
  readonly queryRenderedFeatures = () => []

  readonly addSource = (id: string, source: { data: SourceData }) => {
    const stored = { ...source, setData: (data: SourceData) => (stored.data = data) }
    this.sources.set(id, stored)
  }

  readonly removeSource = (id: string) => this.sources.delete(id)
  readonly addLayer = (layer: { id: string }) => this.layers.add(layer.id)
  readonly removeLayer = (id: string) => this.layers.delete(id)
  readonly zoomTo = vi.fn<(zoom: number) => void>()

  readonly project = ({ lng, lat }: { lng: number; lat: number }) => ({ x: lng * 10, y: -lat * 10 })
  readonly unproject = ([x, y]: [number, number]) => [x / 10, -y / 10]

  readonly jumpTo = (camera: { center?: [number, number]; zoom?: number }) => {
    if (camera.center) this.center = { lng: camera.center[0], lat: camera.center[1] }
    if (camera.zoom !== undefined) this.zoom = camera.zoom
  }

  constructor(
    readonly options: {
      container: HTMLElement
      center: [number, number]
      zoom: number
      locale?: Record<string, string>
    },
  ) {
    super()
    this.container = options.container
    this.center = { lng: options.center[0], lat: options.center[1] }
    this.zoom = options.zoom
    maps.push(this)
  }

  readonly load = () => {
    this.fire('style.load')
    this.fire('load')
  }

  readonly moveTo = (lng: number, lat: number) => {
    this.center = { lng, lat }
    this.fire('move')
  }
}

class FakeMarker extends Emitter {
  readonly element: HTMLElement
  lngLat: [number, number] = [0, 0]
  readonly setDraggable = vi.fn<() => void>()

  readonly getLngLat = () => ({
    lng: this.lngLat[0],
    lat: this.lngLat[1],
    toArray: () => this.lngLat,
  })

  constructor(options: { element: HTMLElement }) {
    super()
    this.element = options.element
    markers.push(this)
  }

  readonly setLngLat = (lngLat: [number, number] | { lng: number; lat: number }) => {
    this.lngLat = Array.isArray(lngLat) ? lngLat : [lngLat.lng, lngLat.lat]

    return this
  }

  readonly addTo = (map: FakeMap) => {
    map.container.append(this.element)

    return this
  }

  readonly remove = () => {
    this.element.remove()

    return this
  }
}

class FakePopup {
  content: HTMLElement | undefined
  readonly setLngLat = () => this

  readonly setDOMContent = (content: HTMLElement) => {
    this.content = content

    return this
  }

  readonly addTo = (map: FakeMap) => {
    if (this.content) map.container.append(this.content)

    return this
  }

  readonly remove = () => {
    this.content?.remove()

    return this
  }
}

export const fake = { FakeMap, FakeMarker, FakePopup, imports, maps, markers, setWorkerUrl }

export const fakeMaplibre = () => ({
  Map: FakeMap,
  Marker: FakeMarker,
  Popup: FakePopup,
  getWorkerUrl: () => '',
  setWorkerUrl,
})
