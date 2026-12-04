---
title: Container
description: A container that centers and constrains the width of your content.
links:
  source: container/Container.vue
  styles: container/theme.ts
---

## Usage

Use the default slot to center and constrain the width of your content. It uses the same width and padding as [`Header`](/docs/components/header) and [`Footer`](/docs/components/footer), so page content lines up with them.

```ts
import { Container } from '@hareui/vue'
```

<ComponentPreview name="container/basic" />

Set these CSS variables on `:root` to change the width of Container, Header and Footer together:

- `--container-max-width`: defaults to `64rem`
- `--container-padding`: defaults to `1.5rem`

To widen a single container, use the `class` prop, e.g. `class="max-w-7xl"`.

## Customization

### Global theme override

Override the `container` theme app-wide with `createHareUI`:

```ts
app.use(
  createHareUI({
    ui: {
      container: {
        slots: { base: 'max-w-7xl' },
      },
    },
  }),
)
```

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The Container component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/container/container.css)):

#### Base Classes

- `.h-container` - Centred, full-width block with the shared `--container-max-width` and `--container-padding`

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API

### Container Props

<ApiTable component="Container" kind="props" />

### Container Slots

<ApiTable component="Container" kind="slots" />

## Theme

<ApiTheme component="Container" />
