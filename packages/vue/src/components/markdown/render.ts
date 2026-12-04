import type { MarkedToken, Token, Tokens } from 'marked'
import { defineComponent, h } from 'vue'
import type { PropType, VNodeArrayChildren, VNodeChild } from 'vue'

import CodeBlock from '@/components/code-block/CodeBlock.vue'

import type { MarkdownComponents, MarkdownTag } from './Markdown.types'
import { decodeEntities, toSafeUrl } from './sanitize'

export type RenderContext = {
  classes: Partial<Record<MarkdownTag | 'tableWrapper', string>>
  components: MarkdownComponents
  headingOffset: number
}

type BlockContext = RenderContext & { nextId: () => string }

const isSameRecord = (record: Record<string, unknown>, other: Record<string, unknown>) => {
  const keys = Object.keys(record)

  return (
    keys.length === Object.keys(other).length && keys.every((key) => record[key] === other[key])
  )
}

export const isSameContext = (context: RenderContext, other: RenderContext) =>
  context.headingOffset === other.headingOffset &&
  isSameRecord(context.classes, other.classes) &&
  isSameRecord(context.components, other.components)

type Children = () => VNodeArrayChildren

type ElementOptions = {
  tag: MarkdownTag
  element?: string
  attrs?: Record<string, unknown>
  children?: Children
}

type Renderer<T extends Token = Token> = (context: BlockContext, token: T) => VNodeChild

type Renderers = { [Type in MarkedToken['type']]: Renderer<Extract<MarkedToken, { type: Type }>> }

// A fence's info string: the language, then the rest (`ts title="app.ts"` → `ts`, `title="app.ts"`).
const INFO_STRING = /^(\S*)\s*([\s\S]*)$/

const FINAL_NEWLINE = /\n$/

// An override gets the attributes as props and the content as its default slot, without the theme classes.
const createElement = (
  context: BlockContext,
  { tag, element = tag, attrs = {}, children }: ElementOptions,
) => {
  const override = context.components[tag]
  if (override) return h(override, attrs, children && { default: children })

  return h(element, { ...attrs, class: context.classes[tag] || undefined }, children?.())
}

const renderTokens = (context: BlockContext, tokens: Token[]): VNodeArrayChildren =>
  tokens.map((token) => renderToken(context, token))

const childrenOf =
  (context: BlockContext, tokens: Token[]): Children =>
  () =>
    renderTokens(context, tokens)

const renderCheckbox = (
  context: BlockContext,
  { token, labelledBy }: { token: Tokens.Checkbox; labelledBy?: string },
) =>
  createElement(context, {
    tag: 'input',
    attrs: {
      type: 'checkbox',
      checked: token.checked,
      disabled: true,
      'aria-labelledby': labelledBy,
    },
  })

const renderInline = (context: BlockContext, tokens: Token[]): VNodeArrayChildren => {
  const [first, ...rest] = tokens
  if (first?.type !== 'checkbox') return renderTokens(context, tokens)

  const id = context.nextId()

  return [
    renderCheckbox(context, { token: first as Tokens.Checkbox, labelledBy: id }),
    h('span', { id }, renderTokens(context, rest)),
  ]
}

const renderItem = (context: BlockContext, tokens: Token[]): VNodeArrayChildren => {
  const [first, next, ...rest] = tokens
  if (first?.type !== 'checkbox' || !next || !('tokens' in next) || !next.tokens) {
    return renderTokens(context, tokens)
  }

  const id = context.nextId()
  const label = h('span', { id }, renderTokens(context, next.tokens))
  const labelled =
    next.type === 'paragraph'
      ? createElement(context, { tag: 'p', children: () => [label] })
      : label

  return [
    renderCheckbox(context, { token: first as Tokens.Checkbox, labelledBy: id }),
    labelled,
    ...renderTokens(context, rest),
  ]
}

// An image's alt text: its description with the markup taken out.
const toPlainText = (tokens: Token[]): string =>
  tokens
    .map((token): string => {
      if ('tokens' in token && token.tokens) return toPlainText(token.tokens)
      if (token.type === 'text') return token.escaped ? token.text : decodeEntities(token.text)

      return 'text' in token ? token.text : ''
    })
    .join('')

const toTitle = (title?: string | null) => (title ? decodeEntities(title) : undefined)

const renderRow = (
  context: BlockContext,
  { cells, tag }: { cells: Tokens.TableCell[]; tag: 'th' | 'td' },
) =>
  createElement(context, {
    tag: 'tr',
    children: () =>
      cells.map((cell) =>
        createElement(context, {
          tag,
          attrs: { style: cell.align ? { textAlign: cell.align } : undefined },
          children: childrenOf(context, cell.tokens),
        }),
      ),
  })

// Fenced and indented code render as CodeBlock, or as the `pre` override with the code, its language and the rest of
// the info string.
const renderCode: Renderer<Tokens.Code> = (context, token) => {
  const [, lang = '', meta = ''] = INFO_STRING.exec(decodeEntities(token.lang ?? '')) ?? []
  const code = token.text.replace(FINAL_NEWLINE, '')
  const override = context.components.pre
  if (override) return h(override, { code, lang, meta })

  return h(CodeBlock, { code, lang: lang || undefined, class: context.classes.pre || undefined })
}

const RENDERERS = {
  space: () => null,
  def: () => null,
  heading: (context, token) => {
    const level = Math.min(Math.max(token.depth + context.headingOffset, 1), 6)

    return createElement(context, {
      tag: `h${Math.min(token.depth, 6)}` as MarkdownTag,
      element: `h${level}`,
      attrs: { 'data-level': token.depth },
      children: childrenOf(context, token.tokens),
    })
  },
  paragraph: (context, token) =>
    createElement(context, { tag: 'p', children: () => renderInline(context, token.tokens) }),
  // Tight list items hold their inline content in a block-level text token.
  text: (context, token) => {
    if (token.tokens) return renderInline(context, token.tokens)

    return token.escaped ? token.text : decodeEntities(token.text)
  },
  escape: (_context, token) => token.text,
  // Raw HTML shows as the text it is written as.
  html: (context, token) =>
    token.block ? createElement(context, { tag: 'p', children: () => [token.text] }) : token.text,
  blockquote: (context, token) =>
    createElement(context, { tag: 'blockquote', children: childrenOf(context, token.tokens) }),
  list: (context, token) =>
    createElement(context, {
      tag: token.ordered ? 'ol' : 'ul',
      attrs: {
        start: typeof token.start === 'number' && token.start !== 1 ? token.start : undefined,
      },
      children: () => token.items.map((item) => renderToken(context, item)),
    }),
  list_item: (context, token) =>
    createElement(context, { tag: 'li', children: () => renderItem(context, token.tokens) }),
  checkbox: (context, token) => renderCheckbox(context, { token }),
  table: (context, token) =>
    h(
      'div',
      { 'data-slot': 'markdown-table', class: ['overflow-x-auto', context.classes.tableWrapper] },
      [
        createElement(context, {
          tag: 'table',
          children: () => [
            createElement(context, {
              tag: 'thead',
              children: () => [renderRow(context, { cells: token.header, tag: 'th' })],
            }),
            token.rows.length > 0
              ? createElement(context, {
                  tag: 'tbody',
                  children: () =>
                    token.rows.map((cells) => renderRow(context, { cells, tag: 'td' })),
                })
              : null,
          ],
        }),
      ],
    ),
  hr: (context) => createElement(context, { tag: 'hr' }),
  code: renderCode,
  codespan: (context, token) =>
    createElement(context, { tag: 'code', children: () => [token.text] }),
  strong: (context, token) =>
    createElement(context, { tag: 'strong', children: childrenOf(context, token.tokens) }),
  em: (context, token) =>
    createElement(context, { tag: 'em', children: childrenOf(context, token.tokens) }),
  del: (context, token) =>
    createElement(context, { tag: 'del', children: childrenOf(context, token.tokens) }),
  br: () => h('br'),
  link: (context, token) =>
    createElement(context, {
      tag: 'a',
      attrs: { href: toSafeUrl(token.href), title: toTitle(token.title) },
      children: childrenOf(context, token.tokens),
    }),
  image: (context, token) =>
    createElement(context, {
      tag: 'img',
      attrs: {
        src: toSafeUrl(token.href),
        alt: toPlainText(token.tokens),
        title: toTitle(token.title),
      },
    }),
} satisfies Renderers

// Tokens of a type no renderer knows (from extensions on a custom lexer) render nothing.
const renderToken: Renderer = (context, token) => {
  const render = RENDERERS[token.type as MarkedToken['type']] as Renderer | undefined

  return render?.(context, token)
}

/**
 * One top-level block. Each block is its own component, so when the document changes, a block whose token and context
 * are unchanged skips re-rendering.
 */
export const MarkdownBlock = defineComponent({
  name: 'MarkdownBlock',
  props: {
    /** The block's token. */
    token: { type: Object as PropType<Token>, required: true },
    /** The classes and component overrides the block renders with. */
    context: { type: Object as PropType<RenderContext>, required: true },
    id: { type: String, required: true },
  },
  setup(props) {
    return () => {
      let count = 0
      const nextId = () => `${props.id}-${++count}`

      return renderToken({ ...props.context, nextId }, props.token)
    }
  },
})
