import { mount } from '@vue/test-utils'
import { afterEach, describe, expect, it } from 'vitest'

import Markdown from '@/components/markdown/Markdown.vue'

const value = `# Title

Text with a [link](https://example.com) and \`code\`.

- [x] Done
- Plain

> Quote

| A | B |
| --- | --- |
| 1 | 2 |
`

const classesOf = (selector: string) => [...document.querySelector(selector)!.classList]

afterEach(() => {
  document.body.innerHTML = ''
})

describe('Markdown theme', () => {
  it('styles the root and each tag with BEM classes', () => {
    mount(Markdown, { props: { value }, attachTo: document.body })

    expect(classesOf('[data-slot=markdown]')).toEqual(['h-markdown'])
    expect(classesOf('h1')).toEqual(['h-markdown__h1'])
    expect(classesOf('p')).toEqual(['h-markdown__p'])
    expect(classesOf('a')).toEqual(['h-markdown__a'])
    expect(classesOf('p code')).toEqual(['h-markdown__code'])
    expect(classesOf('ul')).toEqual(['h-markdown__ul'])
    expect(classesOf('li')).toEqual(['h-markdown__li'])
    expect(classesOf('input')).toEqual(['h-markdown__input'])
    expect(classesOf('blockquote')).toEqual(['h-markdown__blockquote'])
    expect(classesOf('table')).toEqual(['h-markdown__table'])
    expect(classesOf('th')).toEqual(['h-markdown__th'])
    expect(classesOf('td')).toEqual(['h-markdown__td'])
  })

  it('keeps the class of the source level on a heading moved by `headingOffset`', () => {
    mount(Markdown, {
      props: { value: '# Title\n\n## Section', headingOffset: 2 },
      attachTo: document.body,
    })

    expect(classesOf('h3')).toEqual(['h-markdown__h1'])
    expect(classesOf('h4')).toEqual(['h-markdown__h2'])
  })

  it('keeps the scrolling table wrapper next to its element class', () => {
    mount(Markdown, { props: { value }, attachTo: document.body })

    expect(classesOf('[data-slot=markdown-table]')).toEqual([
      'overflow-x-auto',
      'h-markdown__table-wrapper',
    ])
  })
})
