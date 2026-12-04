---
title: Unreleased
description: Changes merged since the last release.
---

## New

- Editor takes `block-keymap` to turn the Alt+Shift+Up/Down block moves on or off.
- Markdown takes `heading-offset` to move every heading down that many levels, up to `h6`. A heading keeps the size of its source level, which it carries as `data-level`.
- ChatMessage takes `author-label`, the hidden author that screen readers hear before each message. It defaults to "You said" or "Assistant said".
- Disclosure takes `heading-level` for the heading around its trigger (default 3). Pass `false` to render the trigger without a heading.
- ChatAttachment takes `alt` for an image thumbnail. Without it, or when it's empty, the thumbnail falls back to the file name, or "Image attachment" without one.
- ChatAttachmentInput emits `reject` with the files that `accept` or `multiple` left out, and the reason. `useChatAttachmentInput` takes the same callback as `onReject`.
- ChatAttachmentGroup emits `empty` when its last attachment is removed.
- ScrollArea takes `list-as` and `item-as`, such as `ul` and `li`, to render its items as a list. Virtualized items then carry `aria-setsize` and `aria-posinset`, so screen readers announce each item's place in the full list.
- Sheet takes `aria-label` to name a sheet without a `title`. The `#header` and `#content` slots also pass `titleId` for your own heading. A sheet with no name warns in development.
- Map takes `label` and `description` for screen readers.
- A focused draggable MapMarker moves with the arrow keys, and with Shift by a larger step. It emits `update:position` as it moves and `dragend` when the key is released.
- A locale message can be a plural object, `{ one, few, other, … }` keyed by `Intl.PluralRules` categories with `other` required, and `t()` picks the form for `count`. The new `PluralMessage` type describes it. The drag-and-drop count strings now use each language's plural forms.
- New `ui` slots: ChatMessage `author`, ChainOfThought `stepStatus`, ChatConversation `status` and ChatAttachment `errorIcon`. ChatAttachmentGroup takes `live` for its announcements.

## Changes

### Short component classes

- 76 more components render short BEM classes. They come from 66 stylesheets, since the seven chart roots share one and so do a few component families:
  - Layout: Container, Main, Footer, Error, Widget, NumberValue, TrendChip, TextShimmer and Marquee.
  - Dashboard: DashboardGroup, DashboardToolbar, DashboardNavbar, DashboardPanel, DashboardResizeHandle, DashboardSidebar, DashboardSidebarCollapse, DashboardSidebarToggle, Splitter, Metric and MetricGroup.
  - Collections and forms: ItemCard, ItemCardGroup, ListView, ActionBar, FormField, NativeSelect, InlineSelect, Rating, DropZone, CellSwitch, CellSlider, CellSelect and CellColorPicker.
  - Charts: AreaChart, BarChart, ComposedChart, LineChart, PieChart, RadarChart, RadialChart, ChartLegend and ChartTooltip.
  - Navigation and content: NavigationMenu, Timeline, CodeBlock, Stepper, Carousel, Toc, CommandPalette, ScrollArea, PressableFeedback and Sidebar.
  - Map: Map, MapControls, MapMarker and MapPopup.
  - Chat: ChatLoader, ChatListView, PromptSuggestion, ChatConversation, PromptInput, ChatSource, ChatSources, ChatAttachment, ChatAttachmentGroup, ChatTool, ChatToolGroup, ChainOfThought, ChatMessageActions, ChatMessage and Markdown.
  - Editor: Editor, EditorToolbar, EditorSuggestionMenu, EditorMentionMenu and EditorDragHandle.
- As with the components converted in v0.7.0, the styles live next to each component as `<name>.css`, and each page lists its classes under "CSS Classes". The rendered result is unchanged unless a utility you pass through `class` or `ui` conflicts with one of the component's own rules: that utility now wins. For example, a `gap-*` in DashboardPanel `ui.body` now beats the panel's own `sm:gap-6`.
- Under `unstyled`, these components keep what they need to work:
  - DashboardGroup lays its children out in a row, so the sidebar and panel resize handles still drag.
  - DashboardSidebar and DashboardPanel keep their widths, and DashboardResizeHandle keeps its hit area. Splitter still drags.
  - A pressable ItemCard keeps its full-card hit area, and a virtualized ListView still scrolls.
  - Rating keeps its stars in place. DropZone keeps its file input hidden and its file list positioned.
  - Marquee clips only the axis it scrolls on, so its copies never widen the page.
  - TextShimmer lays its highlight over the text, and TrendChip's arrow points down for a down trend.
  - PieChart keeps its overlay over the plot and its `#center` content in the center. The ChartTooltip cursor lets the pointer through.
  - Carousel slides keep their width and stay in one clipped row.
  - ChatListView hides its selection cell unless `multiple` is set.
  - Toc shows only one copy of its list, below and above the `lg` breakpoint.
  - ChatAttachment keeps its uploading and error overlays over the attachment.
  - Sidebar still hides below its breakpoint and hides its panel while collapsed off-canvas. In icon mode it hides the title and actions, and the rail keeps its hit area.
  - PressableFeedback keeps its layers over the content, and ScrollArea stays the scroll container.
  - Map keeps its canvas, markers, marker labels and tooltips, popups, the popup close button, controls and loader in place. A marker keeps its 24px hit area.
  - ChatConversation keeps scrolling with a sticky footer, and its scroll button stays hidden until needed.
  - A Markdown table still scrolls sideways.
- Editor prose shares its heading, link, code, list and quote rules with Markdown. A Markdown heading moved by `heading-offset` keeps the class of its source level.
- A ChatMessage `ui.body` padding utility such as `pe-0` now overrides the space kept after the body on screens 640px and wider.
- Markdown heading margins passed through `ui` now override the built-in `first:mt-0`. Add `first:mt-0` to keep a leading heading flush with the top.

### Other changes

- Alt+Shift+Up/Down moves Editor blocks only while an EditorDragHandle is mounted. Without one, the keys select to the paragraph's start or end on macOS again. Set `block-keymap` to choose yourself.
- A Sheet without `title` no longer renders an empty title.
- ChatTool, ChainOfThought and ChatSource no longer render headings, so they stay out of the page's outline.
- Markers from Map's `markers` prop are buttons only when you listen to `@marker-click`.
- Chat, Map, PromptInput, drag-and-drop and EditorDragHandle strings are now translated in the 62 built-in locales besides English.

## Breaking changes

Six theme options are gone, so a `createHareUI({ ui })` override of them no longer applies:

- TrendChip's `trend` variant. The down arrow turns by itself. Style by trend with the root's `data-trend` attribute instead.
- ChatListView's `multiple` variant. The selection cell hides by itself unless `multiple` is set.
- Sidebar's `breakpoint` variant. Sidebar hides below its breakpoint by itself.
- ScrollArea's `externalScroll` variant. The root stays the scroll container by itself.
- MapControls' `position` variant. The `position` prop places the controls in their corner by itself.
- ChatAttachment's `live` slot. An attachment no longer has its own live region. ChatAttachmentGroup announces uploads instead, and its own `live` slot styles that region.

## Bug Fixes

- Pressing the trigger of an open non-modal Popover (`:modal="false"`) closes it. Before, the press closed it and the click right after reopened it.
- Toasts and other live regions stay readable and usable while a Modal, Sheet or Popover is open, also inside a shadow root. Before, the open overlay made them inert and hid them from screen readers.
- A toast's close button shows when the toast has keyboard focus, and it's 24px. Before, it appeared only on hover and was 20px.
- Toasts set their own text colour. Before, custom toast content took the colour of the surrounding page.
- Scroll keys no longer slide a Sheet out of view and dismiss it.
- A Sheet body with only text that overflows can be focused and scrolled from the keyboard. Screen readers name it by the sheet's title.
- A dismissible Sheet without `closeButton` has a visually hidden "Dismiss" button. Screen reader users can reach it, and Tab skips it.
- PressableFeedback confirms `hold` at once on a click from a screen reader, switch or voice control. Screen readers hear the hold instructions as the element's description, and they hear the confirm.
- PressableFeedback's `hold` and `progress` overlays are `inert`. With `as="a"` and an `href` it stays a link, and sectioning elements such as `article` no longer get `role="button"`.
- Screen readers hear Editor block moves and drops. Pressing the EditorDragHandle grip from the keyboard selects the block at the cursor.
- EditorSuggestionMenu and EditorMentionMenu no longer put an unsupported `aria-expanded` on the editor. Their list is named "Commands", "Mentions" or your `aria-label`. Separators no longer break the list, and an empty or loading menu doesn't show screen readers an empty list.
- EditorSuggestionMenu and EditorMentionMenu announce "Loading", "No results" and the result count once typing pauses. With several triggers, closing one menu no longer clears what screen readers know about the open one.
- Removing a queued prompt in PromptInput moves focus to the next row, the previous row or the input.
- PromptInput passes `id` to its textarea, or to the input of the `body` slot, instead of its root `div`. A `<label for>` then names the textarea. The default "Message input" name gives way to `aria-labelledby` or `id`.
- Screen readers hear when PromptInput queues a prompt, stops a response or a response fails.
- PromptInput and PromptInputEditor no longer render `aria-describedby="undefined"`.
- Markdown task-list checkboxes take their name from the item text.
- ChatConversation's message area is a focusable, named scroll region. The footer sits outside the message log, and screen readers hear "Response complete" once when a reply finishes streaming. After a Stop from a PromptInput in the `#footer` slot, they hear only "Response stopped".
- In ChatConversation, a focused element scrolls clear of the footer and the top fade. The scroll-to-bottom button moves focus to the last message, and it's `inert` while hidden, also under `unstyled`.
- Answering a ChatTool approval moves focus to the card's trigger. Screen readers describe Approve and Deny by the tool name.
- Removing a ChatAttachment moves focus to the next remove button, or the previous one.
- A ChatAttachmentGroup announces each upload step once: "Uploading …", "… uploaded" and "Upload of … failed". `chatAttachment.uploading` is now "Uploading {filename}", so add `{filename}` to it in a custom locale.
- A failed ChatAttachment upload shows "Upload failed" or an error icon.
- Screen readers hear the status of each ChainOfThought step.
- A ChatSource chip is described by its source's description, with or without the preview.
- ScrollArea takes a tab stop when its content overflows and holds nothing focusable, so keyboard users can scroll it in every browser. With `aria-label` or `aria-labelledby`, it's a `region` landmark. An outer scroller passed as `virtualize.getScrollElement` needs its own `tabindex="0"` and name.
- A virtualized ScrollArea keeps the focused item rendered while it's scrolled out of view. Before, focus dropped to the page.
- A collapsed `offcanvas` Sidebar is `inert`, and so are the title and actions of a collapsed `icon` Sidebar. They stay out of the Tab order under `unstyled` too.
- The empty Autocomplete clear button is `inert`, like the SearchField and Select ones.
- After a keyboard drag in a virtualized Tree or RichTable, focus returns to the moved row or its drag handle, on drop and on Escape. Before, focus dropped to the page once the row scrolled out of view.
- Keyboard drags in Tree and RichTable announce when no spot takes the item and when an arrow key reaches the last spot. Pressing Right on a folder announces that it opened.
- RichTable announces a dragged column by its header text, also for headers rendered by a function or slot. Before, it read the column id.
- Pinned edge headers in a RichTable with `reorderable-columns` show a focus ring.
- While rows are sorted or grouped, RichTable's disabled drag handles say why: "Clear sorting and grouping to reorder rows."
- A Map zoom button at the zoom limit stays focusable, and screen readers hear it as unavailable. Before, focus dropped.
- The Map canvas draws its focus outline inside its edges, so the map's clipping doesn't cut it, also under `unstyled`.
- MapMarkerTooltip closes on Escape and stays open while the pointer is over it. It always describes its marker, and a marker with only a tooltip can take focus.
- MapPopup closes on Escape only when focus is in it or on its marker, and only if nothing else handled the key. It has a default name for screen readers.
- MapMarkerPopup returns focus to its marker however it closes. Interactive markers have a 24px hit area.
- Map's attribution and gesture hints follow the app's locale.
