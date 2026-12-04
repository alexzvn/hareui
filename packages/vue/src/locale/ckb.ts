import { defineLocale } from './defineLocale'

/** کوردی (`ckb`). Keys left out fall back to English. */
export const ckb = defineLocale({
  name: 'کوردی',
  code: 'ckb',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'داخستن',
    },
    alertDialog: {
      close: 'داخستن',
    },
    autocomplete: {
      searchPlaceholder: 'گەڕان…',
    },
    breadcrumbs: {
      label: 'ڕێڕەوی پەڕەکان',
    },
    carousel: {
      dots: 'سلایدێک هەڵبژێرە بۆ پیشاندان',
      goto: 'بڕۆ بۆ سلایدی {slide}',
      next: 'دواتر',
      prev: 'پێشتر',
      roledescription: 'کارۆسێل',
      slide: 'سلاید',
    },
    chainOfThought: {
      active: 'لە جێبەجێکردندایە:',
      done: 'تەواوبوو:',
      pending: 'چاوەڕوانی:',
      thinking: 'بیر دەکاتەوە…',
      thought: 'بیرکردنەوە',
      thoughtFor: 'بۆ ماوەی {duration} بیری کردەوە',
    },
    chatAttachment: {
      error: 'بارکردن سەرکەوتوو نەبوو',
      failed: 'بارکردنی {filename} سەرکەوتوو نەبوو',
      image: 'پاشکۆی وێنە',
      remove: '{filename} بسڕەوە',
      uploaded: '{filename} بارکرا',
      uploading: '{filename} بار دەکرێت',
    },
    chatConversation: {
      label: 'گفتوگۆ',
      responseComplete: 'وەڵام تەواو بوو',
      scrollToBottom: 'بڕۆ بۆ خوارەوە',
    },
    chatLoader: {
      label: 'بارکردنی وەڵام',
    },
    chatMessage: {
      user: 'تۆ وتت',
      assistant: 'یاریدەدەر وتی',
      system: 'سیستەم وتی',
    },
    chatMessageActions: {
      label: 'کردارەکانی نامە',
      copy: 'لەبەرگرتنەوە',
      copied: 'لەبەرگیرایەوە',
      like: 'وەڵامی باش',
      dislike: 'وەڵامی خراپ',
      regenerate: 'دووبارە دروستکردنەوە',
      more: 'کردارەکانی تر',
      edit: 'دەستکاری',
      share: 'هاوبەشکردن',
    },
    chatSource: {
      source: '{count} سەرچاوە',
      sources: '{count} سەرچاوە',
    },
    chatTool: {
      approval: 'پەسەندکردن پێویستە:',
      approve: 'پەسەندکردن',
      call: '{count} بانگکردنی ئامراز',
      calls: '{count} بانگکردنی ئامراز',
      denied: 'ڕەتکرایەوە:',
      deny: 'ڕەتکردنەوە',
      failed: 'سەرکەوتوو نەبوو:',
      running: 'ئامراز کار دەکات:',
      used: 'ئامرازی بەکارهاتوو:',
    },
    closeButton: {
      close: 'داخستن',
    },
    codeBlock: {
      copy: 'لەبەرگرتنەوەی کۆد',
    },
    comboBox: {
      trigger: 'پیشاندانی هەڵبژاردەکان',
    },
    commandPalette: {
      back: 'گەڕانەوە',
      close: 'داخستن',
      noData: 'هیچ داتایەک نییە',
      placeholder: 'فەرمانێک بنووسە یان بگەڕێ…',
      results: 'ئەنجامەکان',
    },
    dashboardSidebar: {
      close: 'داخستنی لاتەنیشت',
    },
    dashboardSidebarCollapse: {
      collapse: 'داخستنی لای تەنیشت',
      expand: 'فراوانکردنی لای تەنیشت',
    },
    dashboardSidebarToggle: {
      close: 'داخستنی لاتەنیشت',
      open: 'کردنەوەی لاتەنیشت',
    },
    dragAndDrop: {
      after: 'دوای {item} دایبنێ',
      before: 'پێش {item} دایبنێ',
      boundary: 'لەم ئاراستەیەدا جێگەی زیاتری دانان نییە.',
      cancelled: 'دانان هەڵوەشێندرایەوە.',
      expanded: '{item} فراوان کرا.',
      handle: 'ڕاکێشانی {item}',
      inside: 'لە ناو {item} دایبنێ',
      instructions: 'Enter بدە بۆ دەستپێکردنی ڕاکێشان.',
      items: {
        one: '{count} بابەت',
        other: '{count} بابەت',
      },
      movedAfter: '{item} دوای {target} گوازرایەوە.',
      movedBefore: '{item} پێش {target} گوازرایەوە.',
      movedInside: '{item} بۆ ناو {target} گوازرایەوە.',
      noTarget: 'جێگەیەک نییە بۆ دانانی.',
      started:
        '{item} هەڵگیرا. تیرەکان بەکاربهێنە بۆ هەڵبژاردنی شوێن، Enter بۆ دانان، Escape بۆ هەڵوەشاندنەوە.',
      startedMany: {
        one: '{count} بابەت هەڵگیرا. تیرەکان بەکاربهێنە بۆ هەڵبژاردنی شوێن، Enter بۆ دانان، Escape بۆ هەڵوەشاندنەوە.',
        other:
          '{count} بابەت هەڵگیرا. تیرەکان بەکاربهێنە بۆ هەڵبژاردنی شوێنەکان، Enter بۆ دانان، Escape بۆ هەڵوەشاندنەوە.',
      },
    },
    drawer: {
      close: 'داخستن',
    },
    dropZone: {
      removeFile: '{filename} بسڕەوە',
    },
    editor: {
      cantMove: 'ناتوانرێت بلۆک بجوڵێندرێت',
      moved: 'بلۆک جوڵێندرا',
      movedDown: 'بلۆک بۆ خوارەوە جوڵێندرا',
      movedUp: 'بلۆک بۆ سەرەوە جوڵێندرا',
    },
    editorDragHandle: {
      label: 'ڕاکێشە بۆ جووڵاندن، کرتە بکە بۆ هەڵبژاردن',
    },
    editorMenu: {
      commands: 'فەرمانەکان',
      loading: 'بارکردن',
      mentions: 'ئاماژەکان',
      noResults: 'هیچ ئەنجامێک نییە',
      results: {
        one: '{count} ئەنجام',
        other: '{count} ئەنجام',
      },
    },
    error: {
      clear: 'گەڕانەوە بۆ سەرەتا',
    },
    header: {
      close: 'داخستنی پێڕست',
      open: 'کردنەوەی پێڕست',
    },
    map: {
      closePopup: 'داخستنی پۆپئاپ',
      cooperativeGesturesMac: 'بۆ زووم کردنی نەخشە ⌘ + سکرۆڵ بەکاربهێنە',
      cooperativeGesturesMobile: 'بۆ جووڵاندنی نەخشە دوو پەنجە بەکاربهێنە',
      cooperativeGesturesWindows: 'بۆ زووم کردنی نەخشە Ctrl + سکرۆڵ بەکاربهێنە',
      dragInstructions: 'تیرەکان بەکاربهێنە بۆ جووڵاندنی نیشانەر. Shift ڕابگرە بۆ جووڵاندنی زیاتر.',
      draggableMarker: 'نیشانەری ڕاکێشراو',
      exitFullscreen: 'دەرچوون لە پڕ شاشە',
      fullscreen: 'چوونە پڕ شاشە',
      label: 'نەخشە',
      locate: 'شوێنەکەم بدۆزەرەوە',
      marker: 'نیشانەری نەخشە',
      popup: 'پۆپئاپی نەخشە',
      resetBearing: 'ڕاستکردنەوەی ئاراستە بۆ باکوور',
      toggleAttribution: 'گۆڕینی ئاماژەی سەرچاوە',
      zoomIn: 'نزیککردنەوە',
      zoomOut: 'دوورخستنەوە',
    },
    metric: {
      progress: 'پێشکەوتن',
    },
    modal: {
      close: 'داخستن',
    },
    numberField: {
      decrement: 'کەمکردنەوە',
      increment: 'زیادکردن',
      roledescription: 'خانەی ژمارە',
    },
    numberStepper: {
      decrement: 'کەمکردنەوە',
      increment: 'زیادکردن',
      roledescription: 'خانەی ژمارە',
    },
    pagination: {
      next: 'پەڕەی دواتر',
      nextLabel: 'دواتر',
      prev: 'پەڕەی پێشوو',
      prevLabel: 'پێشتر',
    },
    pressableFeedback: {
      confirmed: 'پشتڕاستکرایەوە',
      holdInstructions: 'بۆ پشتڕاستکردنەوە دایگرە',
    },
    promptInput: {
      attach: 'پاشکۆی فایل',
      edit: 'دەستکاری',
      failed: 'وەڵام سەرکەوتوو نەبوو',
      label: 'خانەی نووسینی نامە',
      placeholder: 'دەتەوێت چی بزانیت؟',
      queue: 'نامەکانی چاوەڕوانی',
      queued: 'نامە خرایە ڕیزەوە',
      remove: 'لە ڕیزەکە لابدە',
      retry: 'دووبارە هەوڵ بدەرەوە',
      send: 'ناردنی نامە',
      sendNow: 'ئێستا بینێرە',
      stop: 'وەستاندنی دروستکردن',
      stopped: 'وەڵام وەستێنرا',
    },
    richTable: {
      dragColumn: 'دووبارە ڕیزکردن',
      noData: 'هیچ داتایەک نییە',
      reorderLocked: 'ڕێکخستن و گرووپکردن بسڕەوە بۆ دووبارە ڕیزکردنی ڕیزەکان.',
      row: 'ڕیزی {index}',
    },
    sheet: {
      dismiss: 'داخستن',
    },
    sidebar: {
      close: 'داخستنی لاتەنیشت',
      toggle: 'گۆڕین',
    },
    spinner: {
      label: 'بارکردن',
    },
    toast: {
      close: 'داخستن',
    },
    toc: {
      title: 'لەم پەڕەیەدا',
    },
  },
})
