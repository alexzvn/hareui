import { defineLocale } from './defineLocale'

/** اردو (`ur`). Keys left out fall back to English. */
export const ur = defineLocale({
  name: 'اردو',
  code: 'ur',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'بند کریں',
    },
    alertDialog: {
      close: 'بند کریں',
    },
    autocomplete: {
      searchPlaceholder: 'تلاش کریں…',
    },
    breadcrumbs: {
      label: 'نیویگیشن کا راستہ',
    },
    carousel: {
      dots: 'دکھانے کے لیے سلائیڈ منتخب کریں',
      goto: 'سلائیڈ {slide} پر جائیں',
      next: 'اگلا',
      prev: 'پچھلا',
      roledescription: 'کیروسل',
      slide: 'سلائیڈ',
    },
    chainOfThought: {
      active: 'جاری ہے:',
      done: 'مکمل:',
      pending: 'زیر التواء:',
      thinking: 'سوچ رہا ہے…',
      thought: 'سوچ',
      thoughtFor: '{duration} تک سوچا',
    },
    chatAttachment: {
      error: 'اپ لوڈ ناکام ہوا',
      failed: '{filename} کا اپ لوڈ ناکام ہوا',
      image: 'منسلک تصویر',
      remove: '{filename} ہٹائیں',
      uploaded: '{filename} اپ لوڈ ہو گیا',
      uploading: '{filename} اپ لوڈ ہو رہا ہے',
    },
    chatConversation: {
      label: 'گفتگو',
      responseComplete: 'جواب مکمل ہو گیا',
      scrollToBottom: 'نیچے تک اسکرول کریں',
    },
    chatLoader: {
      label: 'جواب لوڈ ہو رہا ہے',
    },
    chatMessage: {
      user: 'آپ نے کہا',
      assistant: 'اسسٹنٹ نے کہا',
      system: 'سسٹم نے کہا',
    },
    chatMessageActions: {
      label: 'پیغام کے اقدامات',
      copy: 'کاپی کریں',
      copied: 'کاپی ہو گیا',
      like: 'اچھا جواب',
      dislike: 'برا جواب',
      regenerate: 'دوبارہ بنائیں',
      more: 'مزید اقدامات',
      edit: 'ترمیم کریں',
      share: 'شیئر کریں',
    },
    chatSource: {
      source: '{count} ماخذ',
      sources: '{count} ماخذ',
    },
    chatTool: {
      approval: 'منظوری درکار ہے:',
      approve: 'منظور کریں',
      call: '{count} ٹول کال',
      calls: '{count} ٹول کالز',
      denied: 'مسترد:',
      deny: 'مسترد کریں',
      failed: 'ناکام:',
      running: 'ٹول چل رہا ہے:',
      used: 'ٹول استعمال ہوا:',
    },
    closeButton: {
      close: 'بند کریں',
    },
    codeBlock: {
      copy: 'کوڈ کاپی کریں',
    },
    comboBox: {
      trigger: 'اختیارات دکھائیں',
    },
    commandPalette: {
      back: 'واپس',
      close: 'بند کریں',
      noData: 'کوئی ڈیٹا نہیں',
      placeholder: 'کمانڈ ٹائپ کریں یا تلاش کریں…',
      results: 'نتائج',
    },
    dashboardSidebar: {
      close: 'سائیڈ بار بند کریں',
    },
    dashboardSidebarCollapse: {
      collapse: 'سائیڈ بار کو سکیڑیں',
      expand: 'سائیڈ بار کو پھیلائیں',
    },
    dashboardSidebarToggle: {
      close: 'سائیڈ بار بند کریں',
      open: 'سائیڈ بار کھولیں',
    },
    dragAndDrop: {
      after: '{item} کے بعد چھوڑیں',
      before: '{item} سے پہلے چھوڑیں',
      boundary: 'اس سمت میں چھوڑنے کی مزید جگہ نہیں ہے۔',
      cancelled: 'چھوڑنا منسوخ ہو گیا۔',
      expanded: '{item} پھیلا دیا گیا۔',
      handle: '{item} کو گھسیٹیں',
      inside: '{item} کے اندر چھوڑیں',
      instructions: 'گھسیٹنا شروع کرنے کے لیے Enter دبائیں۔',
      items: {
        one: '{count} آئٹم',
        other: '{count} آئٹمز',
      },
      movedAfter: '{item} کو {target} کے بعد منتقل کیا گیا۔',
      movedBefore: '{item} کو {target} سے پہلے منتقل کیا گیا۔',
      movedInside: '{item} کو {target} کے اندر منتقل کیا گیا۔',
      noTarget: 'اسے چھوڑنے کی کوئی جگہ نہیں ہے۔',
      started:
        '{item} اٹھا لیا گیا۔ جگہ منتخب کرنے کے لیے تیر کے بٹن دبائیں، چھوڑنے کے لیے Enter، منسوخ کرنے کے لیے Escape۔',
      startedMany: {
        one: '{count} آئٹم اٹھا لیا گیا۔ جگہ منتخب کرنے کے لیے تیر کے بٹن دبائیں، چھوڑنے کے لیے Enter، منسوخ کرنے کے لیے Escape۔',
        other:
          '{count} آئٹمز اٹھا لیے گئے۔ جگہ منتخب کرنے کے لیے تیر کے بٹن دبائیں، چھوڑنے کے لیے Enter، منسوخ کرنے کے لیے Escape۔',
      },
    },
    drawer: {
      close: 'بند کریں',
    },
    dropZone: {
      removeFile: '{filename} ہٹائیں',
    },
    editor: {
      cantMove: 'بلاک منتقل نہیں ہو سکتا',
      moved: 'بلاک منتقل ہو گیا',
      movedDown: 'بلاک نیچے منتقل ہو گیا',
      movedUp: 'بلاک اوپر منتقل ہو گیا',
    },
    editorDragHandle: {
      label: 'منتقل کرنے کے لیے گھسیٹیں، منتخب کرنے کے لیے کلک کریں',
    },
    editorMenu: {
      commands: 'کمانڈز',
      loading: 'لوڈ ہو رہا ہے',
      mentions: 'ذکر',
      noResults: 'کوئی نتیجہ نہیں',
      results: {
        one: '{count} نتیجہ',
        other: '{count} نتائج',
      },
    },
    error: {
      clear: 'ہوم پیج پر واپس جائیں',
    },
    header: {
      close: 'مینو بند کریں',
      open: 'مینو کھولیں',
    },
    map: {
      closePopup: 'پاپ اپ بند کریں',
      cooperativeGesturesMac: 'نقشہ زوم کرنے کے لیے ⌘ + اسکرول استعمال کریں',
      cooperativeGesturesMobile: 'نقشہ منتقل کرنے کے لیے دو انگلیاں استعمال کریں',
      cooperativeGesturesWindows: 'نقشہ زوم کرنے کے لیے Ctrl + اسکرول استعمال کریں',
      dragInstructions:
        'مارکر منتقل کرنے کے لیے تیر کے بٹن دبائیں۔ مزید دور لے جانے کے لیے Shift دبائے رکھیں۔',
      draggableMarker: 'گھسیٹنے کے قابل مارکر',
      exitFullscreen: 'فل اسکرین سے باہر نکلیں',
      fullscreen: 'فل اسکرین میں جائیں',
      label: 'نقشہ',
      locate: 'میرا مقام تلاش کریں',
      marker: 'نقشے کا مارکر',
      popup: 'نقشے کا پاپ اپ',
      resetBearing: 'رخ کو شمال کی طرف واپس کریں',
      toggleAttribution: 'حوالہ ٹوگل کریں',
      zoomIn: 'زوم ان کریں',
      zoomOut: 'زوم آؤٹ کریں',
    },
    metric: {
      progress: 'پیش رفت',
    },
    modal: {
      close: 'بند کریں',
    },
    numberField: {
      decrement: 'کمی',
      increment: 'اضافہ',
      roledescription: 'عددی فیلڈ',
    },
    numberStepper: {
      decrement: 'کمی',
      increment: 'اضافہ',
      roledescription: 'عددی فیلڈ',
    },
    pagination: {
      next: 'اگلا صفحہ',
      nextLabel: 'اگلا',
      prev: 'پچھلا صفحہ',
      prevLabel: 'پچھلا',
    },
    pressableFeedback: {
      confirmed: 'تصدیق ہو گئی',
      holdInstructions: 'تصدیق کے لیے دبا کر رکھیں',
    },
    promptInput: {
      attach: 'فائل منسلک کریں',
      edit: 'ترمیم کریں',
      failed: 'جواب ناکام ہوا',
      label: 'پیغام ان پٹ',
      placeholder: 'آپ کیا جاننا چاہتے ہیں؟',
      queue: 'قطار میں پیغامات',
      queued: 'پیغام قطار میں شامل ہو گیا',
      remove: 'قطار سے ہٹائیں',
      retry: 'دوبارہ کوشش کریں',
      send: 'پیغام بھیجیں',
      sendNow: 'ابھی بھیجیں',
      stop: 'جواب بنانا روکیں',
      stopped: 'جواب روک دیا گیا',
    },
    richTable: {
      dragColumn: 'ترتیب بدلیں',
      noData: 'کوئی ڈیٹا نہیں',
      reorderLocked: 'قطاروں کی ترتیب بدلنے کے لیے ترتیب اور گروپنگ ہٹائیں۔',
      row: 'قطار {index}',
    },
    sheet: {
      dismiss: 'بند کریں',
    },
    sidebar: {
      close: 'سائیڈ بار بند کریں',
      toggle: 'ٹوگل کریں',
    },
    spinner: {
      label: 'لوڈ ہو رہا ہے',
    },
    toast: {
      close: 'بند کریں',
    },
    toc: {
      title: 'اس صفحے پر',
    },
  },
})
