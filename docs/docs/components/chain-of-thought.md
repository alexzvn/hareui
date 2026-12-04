---
title: Chain of Thought
description: A collapsible timeline of the assistant's reasoning, with a streaming state and the time it took.
links:
  source: chain-of-thought/ChainOfThought.vue
  styles: chain-of-thought/theme.ts
---

## Usage

Pass the reasoning as `steps`. Each step has a `label` and a `content`. The trigger reads "Thought for 6 seconds" from `duration`. Render it in a `ChatMessage` `#reasoning` slot so it sits above the answer.

```ts
import { ChainOfThought } from '@hareui/vue'
```

<ComponentPreview name="chain-of-thought/basic" />

## Anatomy

```vue
<ChainOfThought :steps="steps">
  <template #label="{ streaming, duration }" />  <!-- optional: the trigger text -->
  <template #step-label="{ step, index }" />     <!-- optional -->
  <template #step-content="{ step, index }" />   <!-- optional -->
</ChainOfThought>
```

The trigger is a button with `aria-expanded`. The steps sit on a rail below it.

### Reasoning text

A reasoning part is one block of text: pass its `text` and it renders as a single step, collapsed above the answer.

<ComponentPreview name="chain-of-thought/text" />

### Streaming

Set `streaming` while the reasoning arrives. The trigger shimmers "Thinking…" and the timeline opens.

When `streaming` turns off, the trigger shows the measured time. The timeline collapses after `auto.closeDelay`, 500 ms by default. If the user toggles it during the stream, it stays as they left it.

Set `auto.open` to `false` to stay collapsed, or `auto.closeDelay` to `0` to stay open.

<ComponentPreview name="chain-of-thought/streaming" />

### Custom steps

Use the `#step-content` slot to render more than text in a step.

<ComponentPreview name="chain-of-thought/step-slot" />

### Agent trace

Give a step an `icon` to replace its dot, and use `#step-content` for file lists or a generated result.

<ComponentPreview name="chain-of-thought/agent-trace" />

### Agent trace streaming

Set a step's `status` while an agent works: `active` shimmers its label, `pending` mutes it, and `done` (the default) shows it plainly. Here `auto.closeDelay` is `0`, so the trace stays open when the run ends.

<ComponentPreview name="chain-of-thought/agent-trace-streaming" />

## Accessibility

- Screen readers hear each step's status before it: "In progress", "Pending" or "Done". The status is hidden on screen.

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The ChainOfThought component uses these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/chain-of-thought/chain-of-thought.css)):

#### Base Classes

- `.h-chain-of-thought` - The collapsible block

#### Element Classes

- `.h-chain-of-thought__trigger` - The button with the label and the chevron
- `.h-chain-of-thought__indicator` - The chevron
- `.h-chain-of-thought__body` - The panel's padding
- `.h-chain-of-thought__steps` - The timeline of steps
- `.h-chain-of-thought__step` - One step
- `.h-chain-of-thought__step-header` - The step's icon and label
- `.h-chain-of-thought__step-indicator` - The dot of a step without an icon
- `.h-chain-of-thought__step-icon` - The step's icon
- `.h-chain-of-thought__step-label` - The step's label
- `.h-chain-of-thought__step-content` - The step's text

#### Modifier Classes

- `.h-chain-of-thought--streaming` - While the model is thinking. The trigger turns `foreground`.
- `.h-chain-of-thought__step--pending` - A step that hasn't started, at half opacity

With `unstyled`, each step's status stays hidden on screen.

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API

### Props

<ApiTable component="ChainOfThought" kind="props" />

### Slots

<ApiTable component="ChainOfThought" kind="slots" />

### Emits

<ApiTable component="ChainOfThought" kind="emits" />

## Theme

<ApiTheme component="ChainOfThought" />
