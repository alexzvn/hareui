import { defineLocale } from './defineLocale'

/** English (United Kingdom) (`en-GB`). Keys left out fall back to English. */
export const en_gb = defineLocale({
  name: 'English (United Kingdom)',
  code: 'en-GB',
  messages: {
    alert: {
      close: 'Close',
    },
    alertDialog: {
      close: 'Close',
    },
    autocomplete: {
      searchPlaceholder: 'Search…',
    },
    breadcrumbs: {
      label: 'breadcrumb',
    },
    carousel: {
      goto: 'Go to slide {slide}',
      roledescription: 'carousel',
      slide: 'slide',
    },
    chainOfThought: {
      active: 'In progress:',
      done: 'Done:',
      pending: 'Pending:',
      thinking: 'Thinking…',
      thought: 'Thought',
      thoughtFor: 'Thought for {duration}',
    },
    chatAttachment: {
      error: 'Upload failed',
      failed: 'Upload of {filename} failed',
      image: 'Image attachment',
      remove: 'Remove {filename}',
      uploaded: '{filename} uploaded',
      uploading: 'Uploading {filename}',
    },
    chatConversation: {
      label: 'Conversation',
      responseComplete: 'Response complete',
      scrollToBottom: 'Scroll to bottom',
    },
    chatLoader: {
      label: 'Loading response',
    },
    chatMessage: {
      user: 'You said',
      assistant: 'Assistant said',
      system: 'System said',
    },
    chatMessageActions: {
      label: 'Message actions',
      copy: 'Copy',
      copied: 'Copied',
      like: 'Good response',
      dislike: 'Bad response',
      regenerate: 'Regenerate',
      more: 'More actions',
      edit: 'Edit',
      share: 'Share',
    },
    chatSource: {
      source: '{count} source',
      sources: '{count} sources',
    },
    chatTool: {
      approval: 'Approval needed:',
      approve: 'Approve',
      call: '{count} tool call',
      calls: '{count} tool calls',
      denied: 'Denied:',
      deny: 'Deny',
      failed: 'Failed:',
      running: 'Running tool:',
      used: 'Used tool:',
    },
    closeButton: {
      close: 'Close',
    },
    commandPalette: {
      back: 'Back',
      close: 'Close',
      noData: 'No data',
      placeholder: 'Type a command or search…',
      results: 'Results',
    },
    dashboardSidebar: {
      close: 'Close sidebar',
    },
    dashboardSidebarCollapse: {
      collapse: 'Collapse sidebar',
      expand: 'Expand sidebar',
    },
    dashboardSidebarToggle: {
      close: 'Close sidebar',
      open: 'Open sidebar',
    },
    dragAndDrop: {
      after: 'Drop after {item}',
      before: 'Drop before {item}',
      boundary: 'No more places to drop in this direction.',
      cancelled: 'Drop cancelled.',
      expanded: '{item} expanded.',
      handle: 'Drag {item}',
      inside: 'Drop inside {item}',
      instructions: 'Press Enter to start dragging.',
      items: {
        one: '{count} item',
        other: '{count} items',
      },
      movedAfter: 'Moved {item} after {target}.',
      movedBefore: 'Moved {item} before {target}.',
      movedInside: 'Moved {item} into {target}.',
      noTarget: 'There is no place to drop it.',
      started:
        'Picked up {item}. Press the arrow keys to choose where it goes, Enter to drop it, Escape to cancel.',
      startedMany: {
        one: 'Picked up {count} item. Press the arrow keys to choose where it goes, Enter to drop it, Escape to cancel.',
        other:
          'Picked up {count} items. Press the arrow keys to choose where they go, Enter to drop them, Escape to cancel.',
      },
    },
    drawer: {
      close: 'Close',
    },
    dropZone: {
      removeFile: 'Remove {filename}',
    },
    editor: {
      cantMove: "Can't move block",
      moved: 'Moved block',
      movedDown: 'Moved block down',
      movedUp: 'Moved block up',
    },
    editorDragHandle: {
      label: 'Drag to move, click to select',
    },
    editorMenu: {
      commands: 'Commands',
      loading: 'Loading',
      mentions: 'Mentions',
      noResults: 'No results',
      results: {
        one: '{count} result',
        other: '{count} results',
      },
    },
    error: {
      clear: 'Back to home',
    },
    header: {
      close: 'Close menu',
      open: 'Open menu',
    },
    map: {
      closePopup: 'Close popup',
      cooperativeGesturesMac: 'Use ⌘ + scroll to zoom the map',
      cooperativeGesturesMobile: 'Use two fingers to move the map',
      cooperativeGesturesWindows: 'Use Ctrl + scroll to zoom the map',
      dragInstructions: 'Press the arrow keys to move the marker. Hold Shift to move it further.',
      draggableMarker: 'draggable marker',
      exitFullscreen: 'Exit fullscreen',
      fullscreen: 'Enter fullscreen',
      label: 'Map',
      locate: 'Find my location',
      marker: 'Map marker',
      popup: 'Map popup',
      resetBearing: 'Reset bearing to north',
      toggleAttribution: 'Toggle attribution',
      zoomIn: 'Zoom in',
      zoomOut: 'Zoom out',
    },
    metric: {
      progress: 'progress',
    },
    modal: {
      close: 'Close',
    },
    pagination: {
      next: 'Next page',
      prev: 'Previous page',
    },
    pressableFeedback: {
      confirmed: 'Confirmed',
      holdInstructions: 'Press and hold to confirm',
    },
    promptInput: {
      attach: 'Attach file',
      edit: 'Edit',
      failed: 'Response failed',
      label: 'Message input',
      placeholder: 'What do you want to know?',
      queue: 'Queued messages',
      queued: 'Message queued',
      remove: 'Remove from queue',
      retry: 'Try again',
      send: 'Send message',
      sendNow: 'Send now',
      stop: 'Stop generating',
      stopped: 'Response stopped',
    },
    richTable: {
      dragColumn: 'Reorder',
      noData: 'No data',
      reorderLocked: 'Clear sorting and grouping to reorder rows.',
      row: 'Row {index}',
    },
    sheet: {
      dismiss: 'Dismiss',
    },
    sidebar: {
      close: 'Close sidebar',
    },
    spinner: {
      label: 'loading',
    },
    toast: {
      close: 'Close',
    },
    toc: {
      title: 'On this page',
    },
  },
})
