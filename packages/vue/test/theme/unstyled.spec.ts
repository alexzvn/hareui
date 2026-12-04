import { parseDate } from '@internationalized/date'
import type { Editor as TiptapEditor } from '@tiptap/vue-3'
import { flushPromises, mount } from '@vue/test-utils'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { defineComponent, h, inject, nextTick, reactive, ref } from 'vue'

import App from '@/components/app/App.vue'
import BarChart from '@/components/bar-chart/BarChart.vue'
import Button from '@/components/button/Button.vue'
import buttonTheme from '@/components/button/theme'
import Calendar from '@/components/calendar/Calendar.vue'
import Carousel from '@/components/carousel/Carousel.vue'
import ChainOfThought from '@/components/chain-of-thought/ChainOfThought.vue'
import ChartBar from '@/components/chart/ChartBar.vue'
import ChartPie from '@/components/chart/ChartPie.vue'
import ChartTooltip from '@/components/chart/ChartTooltip.vue'
import ChatAttachmentGroup from '@/components/chat-attachment/ChatAttachmentGroup.vue'
import ChatConversation from '@/components/chat-conversation/ChatConversation.vue'
import ChatListView from '@/components/chat-list-view/ChatListView.vue'
import ChatLoader from '@/components/chat-loader/ChatLoader.vue'
import ChatMessageActions from '@/components/chat-message-actions/ChatMessageActions.vue'
import ChatMessage from '@/components/chat-message/ChatMessage.vue'
import ChatSource from '@/components/chat-source/ChatSource.vue'
import ChatTool from '@/components/chat-tool/ChatTool.vue'
import DashboardGroup from '@/components/dashboard-group/DashboardGroup.vue'
import DashboardPanel from '@/components/dashboard-panel/DashboardPanel.vue'
import DashboardResizeHandle from '@/components/dashboard-resize-handle/DashboardResizeHandle.vue'
import DashboardSidebar from '@/components/dashboard-sidebar/DashboardSidebar.vue'
import Description from '@/components/description/Description.vue'
import DropZone from '@/components/drop-zone/DropZone.vue'
import DropZoneFileList from '@/components/drop-zone/DropZoneFileList.vue'
import EditorSuggestionMenu from '@/components/editor-suggestion-menu/EditorSuggestionMenu.vue'
import Editor from '@/components/editor/Editor.vue'
import ItemCard from '@/components/item-card/ItemCard.vue'
import ListView from '@/components/list-view/ListView.vue'
import MapControls from '@/components/map-controls/MapControls.vue'
import MapZoomControl from '@/components/map-controls/MapZoomControl.vue'
import MapMarker from '@/components/map-marker/MapMarker.vue'
import MapMarkerPopup from '@/components/map-marker/MapMarkerPopup.vue'
import MapMarkerTooltip from '@/components/map-marker/MapMarkerTooltip.vue'
import HareMap from '@/components/map/Map.vue'
import Markdown from '@/components/markdown/Markdown.vue'
import Marquee from '@/components/marquee/Marquee.vue'
import NavigationMenu from '@/components/navigation-menu/NavigationMenu.vue'
import PieChart from '@/components/pie-chart/PieChart.vue'
import PressableFeedback from '@/components/pressable-feedback/PressableFeedback.vue'
import PromptInput from '@/components/prompt-input/PromptInput.vue'
import Rating from '@/components/rating/Rating.vue'
import RichTable from '@/components/rich-table/RichTable.vue'
import ScrollArea from '@/components/scroll-area/ScrollArea.vue'
import SearchField from '@/components/search-field/SearchField.vue'
import Select from '@/components/select/Select.vue'
import Sheet from '@/components/sheet/Sheet.vue'
import Sidebar from '@/components/sidebar/Sidebar.vue'
import Splitter from '@/components/splitter/Splitter.vue'
import Table from '@/components/table/Table.vue'
import TextShimmer from '@/components/text-shimmer/TextShimmer.vue'
import Toc from '@/components/toc/Toc.vue'
import TrendChip from '@/components/trend-chip/TrendChip.vue'
import { useComponentUI } from '@/composables/useComponentUI'
import type { HareUIConfig } from '@/config'
import { createHareUI, hareUIConfigKey } from '@/config'

import { fake } from './fake-maplibre'

vi.mock('maplibre-gl', async () => (await import('./fake-maplibre')).fakeMaplibre())

const globals = globalThis as { __HAREUI_UI__?: HareUIConfig['ui'] }

const provideConfig = (config: HareUIConfig) => ({
  global: { provide: { [hareUIConfigKey as symbol]: config } },
})

const items = [
  { value: 'cat', label: 'Cat' },
  { value: 'dog', label: 'Dog' },
]

describe('unstyled: true', () => {
  afterEach(() => {
    delete globals.__HAREUI_UI__
  })

  it('drops the theme, keeping data attributes', () => {
    const wrapper = mount(Button, { global: { plugins: [createHareUI({ unstyled: true })] } })

    expect(wrapper.classes()).toEqual([])
    expect(wrapper.attributes('data-slot')).toBe('button')
  })

  it('drops the build-time and app `ui` overrides', () => {
    globals.__HAREUI_UI__ = { button: { slots: { base: 'px-1' } } }
    const plugin = createHareUI({ unstyled: true, ui: { button: { slots: { base: 'px-2' } } } })

    expect(mount(Button, { global: { plugins: [plugin] } }).classes()).toEqual([])
  })

  it('keeps the `ui` and `class` props, still merged', () => {
    const wrapper = mount(Button, {
      props: { ui: { base: 'px-5 py-1' }, class: 'px-6' },
      global: { plugins: [createHareUI({ unstyled: true })] },
    })

    expect(wrapper.classes()).toEqual(['py-1', 'px-6'])
  })

  it('keeps a slot call’s `class` and `override`', () => {
    const Probe = defineComponent(() => {
      const ui = useComponentUI('button', { theme: buttonTheme, variantProps: () => ({}) })

      return () => h('div', { class: ui.value.base({ class: 'px-3', override: 'py-2' }) })
    })

    const wrapper = mount(Probe, { global: { plugins: [createHareUI({ unstyled: true })] } })

    expect(wrapper.classes()).toEqual(['px-3', 'py-2'])
  })

  it('keeps the markup’s functional classes', () => {
    const wrapper = mount(ChatLoader, { global: { plugins: [createHareUI({ unstyled: true })] } })

    expect(wrapper.findAll('span').at(-1)?.classes()).toEqual(['sr-only'])
  })

  it('reaches components inside `App`', () => {
    const Host = defineComponent(() => () => h(App, null, () => h(Button)))
    const wrapper = mount(Host, { global: { plugins: [createHareUI({ unstyled: true })] } })

    expect(wrapper.get('[data-slot=button]').classes()).toEqual([])
  })
})

describe('unstyled: functional markup', () => {
  const plugins = [createHareUI({ unstyled: true })]

  it('Calendar: keeps the closed year picker grid out of the page', async () => {
    const wrapper = mount(Calendar, {
      props: { defaultValue: parseDate('2025-02-08'), yearPicker: true },
      global: { plugins },
    })

    const grid = wrapper.get('[data-slot=calendar-year-picker-grid]')
    expect(grid.attributes('aria-hidden')).toBe('true')
    expect((grid.element as HTMLElement).style.display).toBe('none')

    await wrapper.get('[data-slot=calendar-year-picker-trigger]').trigger('click')
    expect((grid.element as HTMLElement).style.display).toBe('')
  })

  it('Calendar: takes the nav buttons and day grid out of interaction while the year picker is open', async () => {
    const wrapper = mount(Calendar, {
      props: { defaultValue: parseDate('2025-02-08'), yearPicker: true },
      global: { plugins },
    })

    await wrapper.get('[data-slot=calendar-year-picker-trigger]').trigger('click')

    const covered = [
      ...wrapper.findAll('[data-slot=calendar-nav-button]'),
      wrapper.get('[data-slot=calendar-grid]'),
    ]

    expect(covered.map((node) => node.attributes('inert'))).toEqual(['', '', ''])
  })

  it('Calendar: gives the nav buttons and day grid back when the year picker closes', async () => {
    const wrapper = mount(Calendar, {
      props: { defaultValue: parseDate('2025-02-08'), yearPicker: true },
      global: { plugins },
    })

    const trigger = wrapper.get('[data-slot=calendar-year-picker-trigger]')

    await trigger.trigger('click')
    await trigger.trigger('click')

    expect(wrapper.find('[inert]').exists()).toBe(false)
  })

  // happy-dom has no layout and no Tailwind CSS, so this checks the structure the positioning relies on: the resizer
  // sits inside its header cell, which stays the positioned ancestor (`relative`) it is laid out against.
  it('Table: keeps the column resizer inside a positioned header cell', () => {
    const wrapper = mount(Table, {
      props: {
        columns: [{ key: 'name', label: 'Name', resizable: true }],
        rows: [{ id: 1, name: 'Ada' }],
      },
      global: { plugins },
    })

    const header = wrapper.get('[data-slot=table-column]')
    expect(header.find('[data-slot=table-column-resizer]').exists()).toBe(true)
    expect(header.classes()).toContain('relative')
  })

  const mountRichTable = (props: Record<string, unknown>) =>
    mount(RichTable as unknown as Parameters<typeof mount>[0], {
      props: {
        data: [{ name: 'Ada', role: 'Dev' }],
        columns: [
          { accessorKey: 'name', header: 'Name' },
          { accessorKey: 'role', header: 'Role' },
        ],
        ...props,
      },
      global: { plugins },
    })

  it('RichTable: keeps the root as the scroll container', () => {
    const wrapper = mountRichTable({})

    expect(wrapper.get('[data-slot=rich-table]').classes()).toEqual(
      expect.arrayContaining(['relative', 'overflow-auto']),
    )
  })

  it('RichTable: leaves the scrolling to an external scroll element', () => {
    const wrapper = mountRichTable({ virtualize: { getScrollElement: () => document.body } })

    expect(wrapper.get('[data-slot=rich-table]').classes()).not.toContain('overflow-auto')
  })

  it('RichTable: sticks pinned header and body cells to their side', () => {
    const wrapper = mountRichTable({ columnPinning: { left: ['name'] } })

    const stuck = [wrapper.findAll('th')[0]!, wrapper.findAll('td')[0]!]
    for (const cell of stuck) {
      expect(cell.classes()).toEqual(expect.arrayContaining(['sticky', 'left-(--rich-table-pin)']))
    }
  })

  it('RichTable: leaves unpinned cells in the flow', () => {
    const wrapper = mountRichTable({ columnPinning: { left: ['name'] } })

    expect(wrapper.findAll('th')[1]!.classes()).not.toContain('sticky')
    expect(wrapper.findAll('td')[1]!.classes()).not.toContain('sticky')
  })

  it('RichTable: sticks the sticky header', () => {
    const wrapper = mountRichTable({ sticky: 'header' })

    expect(wrapper.get('thead').classes()).toEqual(expect.arrayContaining(['sticky', 'top-0']))
  })

  it('SearchField: takes the hidden clear button out of interaction while empty', () => {
    const wrapper = mount(SearchField, { global: { plugins } })

    expect(wrapper.get('[data-slot=search-field-clear-button]').attributes('inert')).toBe('')
  })

  it('SearchField: makes the clear button interactive once there is text', () => {
    const wrapper = mount(SearchField, { props: { defaultValue: 'cat' }, global: { plugins } })

    expect(wrapper.get('[data-slot=search-field-clear-button]').attributes('inert')).toBeUndefined()
  })

  it('Select: takes the hidden clear button out of interaction without a value', () => {
    const wrapper = mount(Select, { props: { items, clearable: true }, global: { plugins } })

    expect(wrapper.get('[data-slot=select-clear-button]').attributes('inert')).toBe('')
  })

  it('Select: makes the clear button interactive with a value', () => {
    const wrapper = mount(Select, {
      props: { items, clearable: true, defaultValue: 'cat' },
      global: { plugins },
    })

    expect(wrapper.get('[data-slot=select-clear-button]').attributes('inert')).toBeUndefined()
  })

  it('DropZone: keeps the focus target and the file input visually hidden', () => {
    const wrapper = mount(DropZone, { global: { plugins } })

    expect(wrapper.get('[data-slot=drop-zone-focus-target]').classes()).toEqual(['sr-only'])
    expect(wrapper.get('[data-slot=drop-zone-input]').classes()).toEqual(['sr-only'])
  })

  it('DropZoneFileList: keeps the list as the positioned ancestor of leaving items', () => {
    const wrapper = mount(DropZoneFileList, { global: { plugins } })

    expect(wrapper.classes()).toEqual(['relative'])
  })

  it('Rating: stacks the partial fill and the steps over their item', () => {
    const wrapper = mount(Rating, { props: { defaultValue: 2.5, step: 0.5 }, global: { plugins } })

    const item = wrapper.findAll('[data-slot=rating-item]')[2]!
    expect(item.classes()).toEqual(['relative'])

    expect(item.get('[data-slot=rating-fill]').classes()).toEqual([
      'pointer-events-none',
      'absolute',
      'inset-y-0',
      'start-0',
      'overflow-hidden',
    ])

    for (const step of item.findAll('[data-slot=rating-step]')) {
      expect(step.classes()).toEqual(['absolute', 'inset-y-0', 'start-0'])
    }
  })

  it('PieChart: keeps the overlay over the plot and the `#center` content on the center', async () => {
    const wrapper = mount(PieChart, {
      props: { data: [{ name: 'A', value: 1 }], width: 200, height: 200 },
      slots: {
        default: () => [
          h(ChartPie, { dataKey: 'value', nameKey: 'name', isAnimationActive: false }),
        ],
        center: () => 'Total',
      },
      global: { plugins },
      attachTo: document.body,
    })

    await flushPromises()
    await nextTick()
    expect(wrapper.get('[data-slot=chart-plot]').classes()).toContain('relative')

    expect(wrapper.get('[data-slot=chart-overlay]').classes()).toEqual(
      expect.arrayContaining(['pointer-events-none', 'absolute', 'inset-0']),
    )

    expect(wrapper.get('[data-slot=chart-center]').classes()).toEqual(
      expect.arrayContaining([
        'pointer-events-none',
        'absolute',
        '-translate-x-1/2',
        '-translate-y-1/2',
      ]),
    )

    wrapper.unmount()
  })

  it('ChartTooltip: keeps the cursor out of the pointer’s way', async () => {
    const wrapper = mount(BarChart, {
      props: { data: [{ name: 'A', value: 1 }], width: 200, height: 200 },
      slots: {
        default: () => [
          h(ChartBar, { dataKey: 'value', isAnimationActive: false }),
          h(ChartTooltip),
        ],
      },
      global: { plugins },
      attachTo: document.body,
    })

    await flushPromises()
    await nextTick()
    const surface = wrapper.get('[data-slot=chart-surface]').element as SVGElement

    surface.focus()
    surface.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }))
    await flushPromises()
    await nextTick()
    expect(wrapper.get('[data-slot=chart-cursor]').classes()).toEqual(['pointer-events-none'])
    wrapper.unmount()
  })

  it('Marquee: clips only the scrolling axis, so the copies never widen the page', () => {
    const horizontal = mount(Marquee, { global: { plugins } })
    const vertical = mount(Marquee, { props: { orientation: 'vertical' }, global: { plugins } })

    expect(horizontal.classes()).toEqual(['overflow-x-clip', 'contain-inline-size'])
    expect(vertical.classes()).toEqual(['overflow-y-clip'])
  })

  it('TextShimmer: lays the highlight copy over the text, out of interaction', () => {
    const wrapper = mount(TextShimmer, { props: { text: 'Thinking' }, global: { plugins } })

    expect(wrapper.classes()).toEqual(['relative'])

    expect(wrapper.get('[data-slot=text-shimmer-highlight]').classes()).toEqual([
      'pointer-events-none',
      'absolute',
      'inset-0',
      'select-none',
    ])
  })

  it('TrendChip: points the arrow down for the down trend', () => {
    const wrapper = mount(TrendChip, { props: { trend: 'down', label: '3%' }, global: { plugins } })

    expect(wrapper.get('[data-slot=trend-chip-indicator]').classes()).toEqual(['rotate-180'])
  })

  it('DashboardResizeHandle: keeps the hit area and the drag guards', () => {
    expect(mount(DashboardResizeHandle, { global: { plugins } }).classes()).toEqual([
      'relative',
      'z-10',
      'touch-none',
      'select-none',
      'before:absolute',
      'before:inset-y-0',
      'before:-inset-x-1',
      'before:z-1',
    ])
  })

  it('DashboardGroup, DashboardSidebar and DashboardPanel: keep the row and the width a drag sets', () => {
    const wrapper = mount(DashboardGroup, {
      props: { storageKey: 'unstyled', persistent: false },
      slots: {
        default: () => [
          h(DashboardSidebar, { id: 'nav', resizable: true }),
          h(DashboardPanel, { id: 'list', defaultSize: 30, resizable: true }),
        ],
      },
      global: { plugins },
    })

    expect(wrapper.classes()).toEqual(['flex'])

    expect(wrapper.get('[data-slot=dashboard-sidebar]').classes()).toEqual([
      'w-[max(var(--width),3rem)]',
    ])

    expect(wrapper.get('[data-slot=dashboard-panel]').classes()).toEqual(['md:w-(--width)'])
  })

  it('Splitter: keeps the drag guards Reka sets on the handle', () => {
    const wrapper = mount(Splitter, {
      props: { items: [{ defaultSize: 50 }, { defaultSize: 50 }] },
      global: { plugins },
    })

    const handle = wrapper.get<HTMLElement>('[data-slot=splitter-handle]')

    expect(handle.classes()).toEqual([])
    expect(handle.element.style.touchAction).toBe('none')
    expect(handle.element.style.userSelect).toBe('none')
  })

  it('ItemCard: keeps the pressable hit area over the card, under the action', () => {
    const wrapper = mount(ItemCard, {
      props: { title: 'Billing', href: '/billing' },
      slots: { action: () => h('button', 'Edit') },
      global: { plugins },
    })

    expect(wrapper.classes()).toEqual(['relative'])

    expect(wrapper.get('[data-slot=item-card-title]').classes()).toEqual([
      'after:absolute',
      'after:inset-0',
    ])

    expect(wrapper.get('[data-slot=item-card-action]').classes()).toEqual(['relative', 'z-1'])
  })

  it('ItemCard: leaves a card without a press target unpositioned', () => {
    const wrapper = mount(ItemCard, { props: { title: 'Billing' }, global: { plugins } })

    expect(wrapper.classes()).toEqual([])
    expect(wrapper.get('[data-slot=item-card-title]').classes()).toEqual([])
  })

  it('ListView: keeps a virtualized root as the scroll container', () => {
    const wrapper = mount(ListView, {
      props: { items, ariaLabel: 'Pets', virtualize: true },
      global: { plugins },
    })

    expect(wrapper.classes()).toEqual(['overflow-y-auto'])
  })

  it('Carousel: keeps the slides in one clipped row', () => {
    const wrapper = mount(Carousel, {
      props: { items: ['Harbor', 'Canyon'], 'aria-label': 'Places' },
      global: { plugins },
      attachTo: document.body,
    })

    expect(wrapper.get('[data-slot=carousel-viewport]').classes()).toEqual(['overflow-hidden'])
    expect(wrapper.get('[data-slot=carousel-container]').classes()).toEqual(['flex', 'flex-row'])
    expect(wrapper.get('[data-slot=carousel-item]').classes()).toEqual(['min-w-0', 'shrink-0'])
    wrapper.unmount()
  })

  it('Carousel: stacks vertical slides in one column', () => {
    const wrapper = mount(Carousel, {
      props: { items: ['Harbor', 'Canyon'], 'aria-label': 'Places', orientation: 'vertical' },
      global: { plugins },
      attachTo: document.body,
    })

    expect(wrapper.get('[data-slot=carousel-container]').classes()).toEqual(['flex', 'flex-col'])
    wrapper.unmount()
  })

  it('ChatListView: hides the checkbox cell of a single selection', () => {
    const wrapper = mount(ChatListView, {
      props: { items: [{ value: 'trip', label: 'Trip' }], ariaLabel: 'Chats', selectable: true },
      global: { plugins },
    })

    expect(wrapper.get('[data-slot=list-view-selection-cell]').classes()).toEqual(['hidden'])
  })

  it('ChatLoader: keeps the label visually hidden in the skeleton', () => {
    const wrapper = mount(ChatLoader, { props: { variant: 'skeleton' }, global: { plugins } })

    expect(wrapper.findAll('span').at(-1)?.classes()).toEqual(['sr-only'])
  })

  it('Toc: shows one copy of the trigger and the list per breakpoint', () => {
    const wrapper = mount(Toc, {
      props: { links: [{ id: 'packing', text: 'Packing list', depth: 2 }] },
      global: { plugins },
    })

    const [collapsible, label] = wrapper.findAll('[data-slot=toc-trigger]')
    const [collapsibleList, list] = wrapper.findAll('[data-slot=toc-content]')

    expect(collapsible!.classes()).toEqual(['lg:hidden'])
    expect(label!.classes()).toEqual(['hidden', 'lg:flex'])
    expect(collapsibleList!.classes()).toEqual(['lg:hidden'])
    expect(list!.classes()).toEqual(expect.arrayContaining(['hidden', 'lg:flex', 'lg:flex-col']))
  })

  it('NavigationMenu: keeps the viewport under the list and the open panel at its top', async () => {
    const wrapper = mount(NavigationMenu, {
      props: {
        items: [{ label: 'Docs', children: [{ label: 'Intro', href: '#intro' }] }],
        modelValue: 'item-0',
        arrow: true,
      },
      global: { plugins },
      attachTo: document.body,
    })

    await flushPromises()
    expect(wrapper.get('[data-slot=root]').classes()).toEqual(['relative'])

    expect(wrapper.get('[data-slot=viewportWrapper]').classes()).toEqual(
      expect.arrayContaining(['absolute', 'top-full', 'start-0']),
    )

    expect(wrapper.get('[data-slot=indicator]').classes()).toEqual(
      expect.arrayContaining([
        'absolute',
        'translate-x-(--reka-navigation-menu-indicator-position)',
      ]),
    )

    expect(wrapper.get('[data-slot=viewport]').classes()).toEqual(
      expect.arrayContaining([
        'relative',
        'h-(--reka-navigation-menu-viewport-height)',
        'overflow-hidden',
      ]),
    )

    expect(document.querySelector('[data-slot=content]')!.classList).toContain('absolute')
    wrapper.unmount()
  })

  it('NavigationMenu: keeps a closed submenu out of the page', async () => {
    const items = [{ label: 'Guide', children: [{ label: 'Intro', href: '#intro' }] }]
    const horizontal = mount(NavigationMenu, { props: { items }, global: { plugins } })

    const vertical = mount(NavigationMenu, {
      props: { items, orientation: 'vertical' },
      global: { plugins },
    })

    await flushPromises()
    expect(horizontal.text()).not.toContain('Intro')
    expect(vertical.text()).not.toContain('Intro')
  })

  it('ChainOfThought: keeps each step status visually hidden', () => {
    const wrapper = mount(ChainOfThought, {
      props: { defaultOpen: true, steps: [{ label: 'Read', status: 'active' }] },
      global: { plugins },
    })

    expect(wrapper.get('[data-slot=chain-of-thought-step-status]').classes()).toEqual(['sr-only'])
  })

  it('ChatAttachment: keeps the group live region hidden and the thumbnail overlays over the thumbnail', () => {
    const item = {
      name: 'a.png',
      url: 'https://example.com/a.png',
      type: 'image/png',
      variant: 'media' as const,
      status: 'error' as const,
    }

    const group = mount(ChatAttachmentGroup, { props: { items: [item] }, global: { plugins } })

    expect(group.get('[data-slot=chat-attachment-group-live]').classes()).toEqual(['sr-only'])
    expect(group.get('[data-slot=chat-attachment]').classes()).toEqual(['relative'])

    expect(group.get('[data-slot=chat-attachment-error]').classes()).toEqual([
      'absolute',
      'inset-0',
    ])
  })

  it('ChatTool: keeps the tool name that describes approve and deny hidden', () => {
    const wrapper = mount(ChatTool, {
      props: {
        part: {
          type: 'tool-getWeather',
          toolCallId: 'call-1',
          state: 'approval-requested',
          input: {},
        },
      },
      global: { plugins },
    })

    const id = wrapper.get('[data-slot=chat-tool-approve]').attributes('aria-describedby')

    expect(wrapper.get(`[id="${id}"]`).attributes()).toHaveProperty('hidden')
  })

  it('ChatSource: keeps the description that describes the chip hidden', () => {
    const wrapper = mount(ChatSource, {
      props: {
        part: {
          type: 'source-url',
          sourceId: 's1',
          url: 'https://example.com/guide',
          title: 'Guide',
        },
        description: 'How to set up the example.',
      },
      global: { plugins },
    })

    const id = wrapper.get('[data-slot=chat-source-trigger]').attributes('aria-describedby')

    expect(wrapper.get(`[id="${id}"]`).attributes()).toHaveProperty('hidden')
  })

  it('ChatMessage: keeps the author prefix visually hidden', () => {
    const wrapper = mount(ChatMessage, {
      props: { role: 'user', parts: [{ type: 'text', text: 'Hi' }] },
      global: { plugins },
    })

    expect(wrapper.get('[data-slot=chat-message-author]').classes()).toEqual(['sr-only'])
  })

  it('ChatMessageActions: keeps the copy status visually hidden', () => {
    const wrapper = mount(ChatMessageActions, { global: { plugins } })

    expect(wrapper.get('[role=status]').classes()).toEqual(['sr-only'])
  })

  it('Sheet: keeps the hidden dismiss button visually hidden', async () => {
    const wrapper = mount(Sheet, {
      props: { title: 'Details', defaultOpen: true },
      slots: { body: () => 'Body' },
      attachTo: document.body,
      global: { plugins },
    })

    await flushPromises()

    const dismiss = document.querySelector('[data-slot=sheet-dismiss]')!
    expect(dismiss.classList.contains('sr-only')).toBe(true)
    expect(dismiss.closest('[aria-hidden]')).toBeNull()
    wrapper.unmount()
  })

  it('ChatConversation: keeps the scrolling, the sticky footer and the hidden, inert scroll button', () => {
    const wrapper = mount(ChatConversation, { slots: { footer: 'Composer' }, global: { plugins } })

    expect(wrapper.classes()).toEqual([
      'overflow-y-auto',
      '[scroll-padding-bottom:var(--chat-conversation-footer,0px)]',
    ])

    expect(wrapper.get('[data-slot=chat-conversation-footer]').classes()).toEqual([
      'sticky',
      'bottom-0',
    ])

    const container = wrapper.get('[data-slot=chat-conversation-scroll-button-container]')

    expect(container.classes()).toEqual([
      'sticky',
      'bottom-[calc(var(--chat-conversation-footer,0px)+1rem)]',
      'invisible',
      'pointer-events-none',
    ])

    expect(container.attributes()).toHaveProperty('inert')
    expect(wrapper.get('[data-slot=chat-conversation-status]').classes()).toEqual(['sr-only'])
  })

  it('PromptInput: keeps the live region visually hidden', () => {
    const wrapper = mount(PromptInput, { global: { plugins } })

    expect(wrapper.get('[aria-live=polite]').classes()).toEqual(['sr-only'])
  })

  it('PressableFeedback: keeps its layers over the content, out of interaction', () => {
    const wrapper = mount(PressableFeedback, {
      props: { highlight: true, ripple: true, hold: true, progress: true },
      slots: { default: 'Archive' },
      global: { plugins },
    })

    const overlay = ['pointer-events-none', 'absolute', 'inset-0']

    expect(wrapper.classes()).toEqual(['relative'])
    expect(wrapper.get('[data-slot=pressable-feedback-highlight]').classes()).toEqual(overlay)
    expect(wrapper.get('[data-slot=pressable-feedback-hold]').classes()).toEqual(overlay)
    expect(wrapper.get('[data-slot=pressable-feedback-progress]').classes()).toEqual(overlay)

    expect(wrapper.get('[data-slot=pressable-feedback-ripple]').classes()).toEqual([
      ...overlay,
      'overflow-hidden',
    ])
  })

  it('ScrollArea: keeps the root the scroll container and the virtual viewport sized', () => {
    const wrapper = mount(ScrollArea, {
      props: { items: ['Oak', 'Elm'], virtualize: true } as never,
      global: { plugins },
    })

    expect(wrapper.classes()).toEqual(['overflow-x-hidden', 'overflow-y-auto'])

    const viewport = wrapper.get('[data-slot=viewport]').element as HTMLElement
    expect(viewport.style.position).toBe('relative')
  })

  it('Sidebar: keeps the collapsed panel hidden and inert, and the rail hit area', async () => {
    const media = vi.spyOn(window, 'matchMedia').mockImplementation(
      (query: string) =>
        ({
          matches: true,
          media: query,
          addEventListener: () => {},
          removeEventListener: () => {},
        }) as unknown as MediaQueryList,
    )

    const offcanvas = mount(Sidebar, {
      props: { title: 'Atlas', open: false, rail: true },
      global: { plugins },
    })

    await flushPromises()
    expect(offcanvas.get('[data-slot=sidebar]').classes()).toEqual(['hidden', 'md:flex'])

    const container = offcanvas.get('[data-slot=sidebar-container]')
    expect(container.classes()).toEqual(['invisible'])
    expect(container.attributes()).toHaveProperty('inert')

    expect(offcanvas.get('[data-slot=sidebar-rail]').classes()).toEqual([
      'absolute',
      'inset-y-0',
      'z-10',
      'w-4',
      '-end-0.5',
    ])

    const icon = mount(Sidebar, {
      props: { title: 'Atlas', collapsible: 'icon', open: false },
      slots: { actions: () => 'Actions' },
      global: { plugins },
    })

    await flushPromises()

    for (const slot of ['sidebar-wrapper', 'sidebar-actions']) {
      const part = icon.get(`[data-slot=${slot}]`)
      expect(part.classes()).toEqual(['hidden'])
      expect(part.attributes()).toHaveProperty('inert')
    }

    media.mockRestore()
  })

  it('Markdown: keeps a wide table scrolling inside its wrapper', () => {
    const wrapper = mount(Markdown, {
      props: { value: '| A | B |\n| --- | --- |\n| 1 | 2 |' },
      global: { plugins },
    })

    expect(wrapper.get('[data-slot=markdown-table]').classes()).toEqual(['overflow-x-auto'])
  })

  it('Editor and EditorSuggestionMenu: keep the live regions hidden and the open menu placed inline', async () => {
    let instance: TiptapEditor | undefined

    const wrapper = mount(
      defineComponent({
        setup: () => () =>
          h(
            Editor,
            { modelValue: '<p></p>', 'aria-label': 'Notes' },
            {
              default: ({ editor }: { editor: TiptapEditor }) => {
                instance = editor

                return [
                  h(EditorSuggestionMenu, {
                    editor,
                    items: [{ kind: 'paragraph', label: 'Text' }],
                  }),
                ]
              },
            },
          ),
      }),
      { attachTo: document.body, global: { plugins } },
    )

    await vi.waitFor(() => expect(instance).toBeDefined())
    expect(wrapper.get('[data-slot=editor-announcer]').classes()).toEqual(['sr-only'])

    instance!.chain().focus().insertContent('/').run()

    const menu = await vi.waitFor(() => {
      const element = document.querySelector<HTMLElement>('[data-slot=editor-suggestion-menu]')
      expect(element).not.toBeNull()

      return element!
    })

    expect(menu.style.position).toBe('absolute')

    expect(document.querySelector('[data-slot=editor-menu-status]')!.classList.value).toBe(
      'sr-only',
    )

    wrapper.unmount()
  })
})

describe('unstyled: Map placement', () => {
  const plugins = [createHareUI({ unstyled: true })]

  const mountMap = async (options: Parameters<typeof mount>[1]) => {
    const wrapper = mount(HareMap, { ...options, global: { plugins } })

    const map = await vi.waitFor(() => {
      const created = fake.maps.find((candidate) => wrapper.element.contains(candidate.container))
      expect(created).toBeDefined()

      return created!
    })

    await flushPromises()

    return { wrapper, map }
  }

  it('keeps the loader over the map, with the canvas focus outline inside it', async () => {
    const { wrapper } = await mountMap({})

    expect(wrapper.get('[data-slot=map-loader]').classes()).toEqual(
      expect.arrayContaining(['absolute', 'inset-0', 'z-20', 'flex', 'items-center']),
    )

    expect(wrapper.get('[data-slot=map-canvas]').classes()).toContain(
      '[&_.maplibregl-canvas:focus-visible]:-outline-offset-2',
    )
  })

  it('keeps the root a clipped positioning context filling its parent', async () => {
    const { wrapper } = await mountMap({})

    expect(wrapper.classes()).toEqual(
      expect.arrayContaining(['relative', 'isolate', 'size-full', 'overflow-hidden']),
    )
  })

  it.each([
    ['top-left', ['top-2', 'left-2']],
    ['top-right', ['top-2', 'right-2']],
    ['bottom-left', ['bottom-2', 'left-2']],
    ['bottom-right', ['right-2', 'bottom-9']],
  ] as const)('keeps the controls in the %s corner', async (position, corner) => {
    const { wrapper, map } = await mountMap({
      slots: { default: () => h(MapControls, { position }, () => h(MapZoomControl)) },
    })

    map.load()
    await flushPromises()

    expect(wrapper.get('[data-slot=map-controls]').classes()).toEqual(
      expect.arrayContaining([
        'pointer-events-none',
        'absolute',
        'z-10',
        '*:pointer-events-auto',
        ...corner,
      ]),
    )
  })

  it('keeps markers and popups on their anchor with the popup tip hidden, and the marker hit area', async () => {
    const { wrapper, map } = await mountMap({
      props: { markers: [{ position: [-9.13, 38.711], label: 'Alfama' }], onMarkerClick: () => {} },
    })

    map.load()
    await flushPromises()

    expect(wrapper.get('[data-slot=map-canvas]').classes()).toEqual(
      expect.arrayContaining([
        '[&_.maplibregl-marker]:absolute',
        '[&_.maplibregl-marker]:top-0',
        '[&_.maplibregl-marker]:left-0',
        '[&_.maplibregl-marker]:will-change-transform',
        '[&_.maplibregl-popup]:absolute',
        '[&_.maplibregl-popup]:top-0',
        '[&_.maplibregl-popup]:left-0',
        '[&_.maplibregl-popup-tip]:hidden',
      ]),
    )

    expect(wrapper.get('[data-slot=map-marker]').classes()).toEqual([
      'relative',
      '[&[role=button]]:before:absolute',
      '[&[role=button]]:before:-inset-1',
      '[&[role=button]]:before:rounded-full',
    ])
  })

  it('keeps marker labels and tooltips beside the marker, and the popup close button in its corner', async () => {
    const { wrapper, map } = await mountMap({
      attachTo: document.body,
      slots: {
        default: () =>
          h(MapMarker, { position: [-9.13, 38.711], label: 'Alfama' }, () => [
            h(MapMarkerTooltip, { side: 'right' }, () => 'Open until 23:00'),
            h(MapMarkerPopup, { open: true, closeButton: true }, () => 'Steep lanes'),
          ]),
      },
    })

    map.load()
    await flushPromises()

    const classes = (selector: string) => [...(document.querySelector(selector)?.classList ?? [])]

    expect(classes('[data-slot=map-marker]')).toContain('relative')

    expect(classes('[data-slot=map-marker-label]')).toEqual(
      expect.arrayContaining(['pointer-events-none', 'absolute', 'bottom-full', 'left-1/2']),
    )

    expect(classes('[role=tooltip]')).toEqual(
      expect.arrayContaining(['absolute', 'z-10', 'left-full', 'top-1/2']),
    )

    expect(classes('[role=dialog]')).toContain('relative')

    expect(classes('[data-slot=map-popup-close]')).toEqual(
      expect.arrayContaining(['absolute', 'end-2', 'top-2', 'z-10']),
    )

    wrapper.unmount()
  })
})

describe('unstyled: array of theme keys', () => {
  it('strips only the listed components', () => {
    const plugins = [createHareUI({ unstyled: ['button'] })]

    expect(mount(Button, { global: { plugins } }).classes()).toEqual([])
    expect(mount(Description, { global: { plugins } }).classes()).toEqual(['h-description'])
  })
})

describe('toggling unstyled', () => {
  it('restyles mounted instances both ways', async () => {
    const config: HareUIConfig = reactive({})
    const wrapper = mount(Button, provideConfig(config))
    expect(wrapper.classes()).toContain('h-button')

    config.unstyled = true
    await nextTick()
    expect(wrapper.classes()).toEqual([])

    config.unstyled = ['description']
    await nextTick()
    expect(wrapper.classes()).toContain('h-button')

    config.unstyled = ['button']
    await nextTick()
    expect(wrapper.classes()).toEqual([])
  })

  it('resolves the current variant when the theme comes back', async () => {
    const config: HareUIConfig = reactive({ unstyled: true })
    const size = ref<'sm' | 'lg'>('sm')
    const Host = defineComponent(() => () => h(Button, { size: size.value }))
    const wrapper = mount(Host, provideConfig(config))

    size.value = 'lg'
    await nextTick()
    expect(wrapper.classes()).toEqual([])

    config.unstyled = false
    await nextTick()
    expect(wrapper.classes()).toContain('h-button--lg')
  })

  it.each([
    ['with createHareUI()', [createHareUI()]],
    ['without createHareUI()', []],
  ])('restyles every App when set through a nested App’s config, %s', async (_, plugins) => {
    let config: HareUIConfig | undefined
    const Inner = defineComponent(() => {
      config = inject(hareUIConfigKey)

      return () => h(Button, { id: 'inner' })
    })

    const Host = defineComponent(
      () => () => h(App, null, () => [h(Button, { id: 'outer' }), h(App, null, () => h(Inner))]),
    )

    const wrapper = mount(Host, { global: { plugins } })
    const classes = () => [wrapper.get('#outer').classes(), wrapper.get('#inner').classes()]
    const styled = [expect.arrayContaining(['h-button']), expect.arrayContaining(['h-button'])]
    expect(classes()).toEqual(styled)

    config!.unstyled = true
    await nextTick()
    expect(classes()).toEqual([[], []])

    config!.unstyled = false
    await nextTick()
    expect(classes()).toEqual(styled)
  })
})
