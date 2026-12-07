---
title: Chat Tool
description: A collapsible card for one tool call of an assistant message, with its input, output, error and approval.
links:
  source: chat-tool/ChatTool.vue
  styles: chat-tool/theme.ts
---

## Usage

Pass a tool part of a message to the `part` prop, and render it in the `#tool` slot of a [ChatMessage](/docs/components/chat-message). The card shows the tool's name and its state. Expanding it shows the input and output as JSON.

Short input stays on one line. Output is indented.

The name comes from the part's `type`, which has the form `tool-<name>`, or from its `toolName`.

```ts
import { ChatTool, ChatToolGroup } from '@hareui/vue'
```

<ComponentPreview name="chat-tool/basic" />

## Anatomy

```vue
<ChatTool :part="part">
  <template #icon="{ name, state }" />              <!-- optional: the status icon -->
  <template #label="{ name, state }" />             <!-- optional: the trigger text -->
  <template #input="{ name, state, input }" />      <!-- optional -->
  <template #output="{ name, state, output }" />    <!-- optional -->
  <template #error="{ name, state, errorText }" />  <!-- optional -->
  <template #approval="{ approve, deny }" />        <!-- optional: the approval actions -->
</ChatTool>
```

The trigger is a button with `aria-expanded`. A call with no input, output or error yet renders the trigger alone and doesn't expand.

These props override the part, or replace it for calls that don't come from a message:

- `toolName`
- `state`
- `input`
- `output`
- `errorText`

Set `label` to replace the text before the name, and `suffix` to add muted text after it. On a narrow card the name keeps its room and the suffix truncates first.

### Streaming

Update the part as the call progresses. The card follows it.

While the call is `input-streaming`, pass the partial JSON text as `input`. A string shows as it is, so the arguments appear as the model writes them. Once they are complete, pass the parsed object.

<ComponentPreview name="chat-tool/streaming" />

### Approval

In the `approval-requested` state, the card opens and shows Approve and Deny buttons. They emit `approve` and `deny` with the part's `toolCallId`. Screen readers hear the tool name with each button, so two pending calls stay apart.

To answer, move the part to `approval-responded` and then `output-available`. To refuse, move it to `output-denied`. When the buttons go, focus moves from them to the card's trigger.

<ComponentPreview name="chat-tool/approval" />

### Error

In the `output-error` state, the card shows the part's `errorText` under the input.

<ComponentPreview name="chat-tool/error" />

### Custom output

Use the `#output` slot to render a result as something other than JSON.

<ComponentPreview name="chat-tool/output-slot" />

### Group

`ChatToolGroup` folds several calls behind one trigger that counts them. Set `label` to show your own text instead of the count. The group renders a `ChatTool` per part and forwards `approve` and `deny` with the part. To render your own cards, pass them in the default slot instead.

The demo below opens the group when a call failed, so the error is in view.

<ComponentPreview name="chat-tool/group" />

### States

The `state` sets the icon and the text before the name. The label shimmers while the call runs: while input streams in, once it is complete, and after an approval answer until the result arrives.

The cards below pass `:default-open="false"`, so the `approval-requested` one stays collapsed.

<ComponentPreview name="chat-tool/states" />

## Styling Reference

### CSS Classes

HareUI follows the [BEM](https://getbem.com/) methodology to keep component variants and states reusable and easy to customize. The ChatTool and ChatToolGroup components use these CSS classes ([View source styles](https://github.com/alexzvn/hareui/blob/main/packages/vue/src/components/chat-tool/chat-tool.css)):

#### Base Classes

- `.h-chat-tool` - The bordered card of one call
- `.h-chat-tool-group` - The card that groups several calls

#### ChatTool Element Classes

- `.h-chat-tool__heading` - The heading around the trigger
- `.h-chat-tool__trigger` - The row that opens the card
- `.h-chat-tool__label` - The status and the text
- `.h-chat-tool__shimmer` - Wraps the status and the text, and shimmers them while the call runs
- `.h-chat-tool__status` - The status icon's box
- `.h-chat-tool__status-icon` - The status icon, in the state's colour
- `.h-chat-tool__text` - The prefix, the name and the suffix
- `.h-chat-tool__prefix` - The state label, such as "Used"
- `.h-chat-tool__name` - The tool name
- `.h-chat-tool__suffix` - The muted text after the name
- `.h-chat-tool__indicator` - The chevron
- `.h-chat-tool__body` - The panel's content
- `.h-chat-tool__input` - The input block
- `.h-chat-tool__output` - The output block
- `.h-chat-tool__code` - The JSON block's surface
- `.h-chat-tool__pre` - The JSON text
- `.h-chat-tool__json-key` - A JSON key
- `.h-chat-tool__json-string` - A JSON string
- `.h-chat-tool__json-number` - A JSON number
- `.h-chat-tool__json-punctuation` - JSON punctuation
- `.h-chat-tool__error` - The error text
- `.h-chat-tool__approval` - The approval area
- `.h-chat-tool__actions` - The approve and deny buttons

#### ChatTool State Classes

- `.h-chat-tool--input-streaming` - The input is streaming
- `.h-chat-tool--input-available` - The call is running
- `.h-chat-tool--approval-requested` - Waiting for approval, with a warning border
- `.h-chat-tool--approval-responded` - Approved and running
- `.h-chat-tool--output-error` - Failed, with a danger border
- `.h-chat-tool--output-denied` - Denied

The default `output-available` state adds no class.

#### ChatToolGroup Element Classes

- `.h-chat-tool-group__heading` - The heading around the trigger
- `.h-chat-tool-group__trigger` - The row that opens the group
- `.h-chat-tool-group__label` - The group label
- `.h-chat-tool-group__indicator` - The chevron
- `.h-chat-tool-group__body` - The panel's padding
- `.h-chat-tool-group__body-inner` - The column of calls

The classes sit in `@layer components`, so a utility you pass through `class` or `ui` wins over them.

## API

### ChatTool props

<ApiTable component="ChatTool" kind="props" />

### ChatTool slots

<ApiTable component="ChatTool" kind="slots" />

### ChatTool emits

<ApiTable component="ChatTool" kind="emits" />

### ChatToolGroup props

<ApiTable component="ChatToolGroup" kind="props" />

### ChatToolGroup slots

<ApiTable component="ChatToolGroup" kind="slots" />

### ChatToolGroup emits

<ApiTable component="ChatToolGroup" kind="emits" />

## Theme

<ApiTheme component="ChatTool" />
