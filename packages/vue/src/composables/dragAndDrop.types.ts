import type { DragPreview } from '@/utils/dragPreview'

import type { DropPosition } from './dragAndDropHelpers'

export type DropTarget = {
  key: string
  position: DropPosition
}

export type UseDragAndDropOptions = {
  root: () => HTMLElement | null | undefined
  keyAttribute: string
  orientation?: 'vertical' | 'horizontal'
  getDragKeys: (key: string) => string[]
  getTargets: (keys: string[]) => DropTarget[]
  canDropInside?: (key: string) => boolean
  normalizeTarget?: (target: DropTarget) => DropTarget
  canDrop?: (keys: string[], target: DropTarget) => boolean
  getLabel: (key: string) => string
  scrollTo?: (key: string) => void
  preparePreview?: (copy: HTMLElement) => void
  expandTarget?: (target: DropTarget) => boolean
  onDrop: (keys: string[], target: DropTarget) => void
  focusItem?: (key: string, target?: DropTarget) => void
}

export type DragState = {
  mode: 'pointer' | 'keyboard' | undefined
  keys: string[]
  target: DropTarget | undefined
}

export type UseDragAndDropReturn = {
  state: Readonly<DragState>
  isDragging: (key: string) => boolean
  getDropPosition: (key: string) => DropPosition | undefined
  onPointerDown: (event: PointerEvent, key: string) => void
  onKeyDown: (event: KeyboardEvent, key: string) => void
  cancel: () => void
}

type Press = {
  key: string
  pointerId: number
  x: number
  y: number
  isLongPress: boolean
  source: HTMLElement | undefined
  timer?: ReturnType<typeof setTimeout>
}

export type Session = {
  press: Press | undefined
  pointer: { x: number; y: number }
  frame: number
  scroller: HTMLElement | undefined
  preview: DragPreview | undefined
  hovered: HTMLElement | undefined
  cursor: HTMLStyleElement | undefined
  isRtl: boolean
  targets: DropTarget[]
  index: number
  bodyStyle: { userSelect: string; webkitUserSelect: string } | undefined
  focusKey: string | undefined
  cleanups: (() => void)[]
}
