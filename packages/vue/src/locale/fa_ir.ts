import { defineLocale } from './defineLocale'

/** فارسی (`fa-IR`). Keys left out fall back to English. */
export const fa_ir = defineLocale({
  name: 'فارسی',
  code: 'fa-IR',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'بستن',
    },
    alertDialog: {
      close: 'بستن',
    },
    autocomplete: {
      searchPlaceholder: 'جستجو…',
    },
    breadcrumbs: {
      label: 'مسیر ناوبری',
    },
    carousel: {
      dots: 'اسلاید مورد نظر برای نمایش را انتخاب کنید',
      goto: 'رفتن به اسلاید {slide}',
      next: 'بعدی',
      prev: 'قبلی',
      roledescription: 'کاروسل',
      slide: 'اسلاید',
    },
    chainOfThought: {
      active: 'در حال انجام:',
      done: 'انجام شد:',
      pending: 'در انتظار:',
      thinking: 'در حال فکر کردن…',
      thought: 'فکر',
      thoughtFor: 'به مدت {duration} فکر کرد',
    },
    chatAttachment: {
      error: 'بارگذاری ناموفق بود',
      failed: 'بارگذاری {filename} ناموفق بود',
      image: 'پیوست تصویر',
      remove: 'حذف {filename}',
      uploaded: '{filename} بارگذاری شد',
      uploading: 'در حال بارگذاری {filename}',
    },
    chatConversation: {
      label: 'گفتگو',
      responseComplete: 'پاسخ کامل شد',
      scrollToBottom: 'رفتن به پایین',
    },
    chatLoader: {
      label: 'در حال بارگذاری پاسخ',
    },
    chatMessage: {
      user: 'شما گفتید',
      assistant: 'دستیار گفت',
      system: 'سیستم گفت',
    },
    chatMessageActions: {
      label: 'اقدامات پیام',
      copy: 'کپی',
      copied: 'کپی شد',
      like: 'پاسخ خوب',
      dislike: 'پاسخ بد',
      regenerate: 'تولید دوباره',
      more: 'اقدامات بیشتر',
      edit: 'ویرایش',
      share: 'اشتراک‌گذاری',
    },
    chatSource: {
      source: '{count} منبع',
      sources: '{count} منبع',
    },
    chatTool: {
      approval: 'نیاز به تأیید:',
      approve: 'تأیید',
      call: '{count} فراخوانی ابزار',
      calls: '{count} فراخوانی ابزار',
      denied: 'رد شد:',
      deny: 'رد',
      failed: 'ناموفق:',
      running: 'در حال اجرای ابزار:',
      used: 'ابزار استفاده‌شده:',
    },
    closeButton: {
      close: 'بستن',
    },
    codeBlock: {
      copy: 'کپی کد در کلیپ‌بورد',
    },
    comboBox: {
      trigger: 'نمایش گزینه‌ها',
    },
    commandPalette: {
      back: 'بازگشت',
      close: 'بستن',
      noData: 'داده‌ای موجود نیست',
      placeholder: 'یک دستور وارد کنید یا جستجو کنید…',
      results: 'نتایج',
    },
    dashboardSidebar: {
      close: 'بستن نوار کناری',
    },
    dashboardSidebarCollapse: {
      collapse: 'جمع کردن نوار کناری',
      expand: 'گسترش نوار کناری',
    },
    dashboardSidebarToggle: {
      close: 'بستن نوار کناری',
      open: 'باز کردن نوار کناری',
    },
    dragAndDrop: {
      after: 'پس از {item} رها کنید',
      before: 'قبل از {item} رها کنید',
      boundary: 'در این جهت مکان دیگری برای رها کردن نیست.',
      cancelled: 'رها کردن لغو شد.',
      expanded: '{item} باز شد.',
      handle: 'کشیدن {item}',
      inside: 'درون {item} رها کنید',
      instructions: 'برای شروع کشیدن Enter را فشار دهید.',
      items: {
        one: '{count} مورد',
        other: '{count} مورد',
      },
      movedAfter: '{item} پس از {target} منتقل شد.',
      movedBefore: '{item} قبل از {target} منتقل شد.',
      movedInside: '{item} به درون {target} منتقل شد.',
      noTarget: 'جایی برای رها کردن آن وجود ندارد.',
      started:
        '{item} برداشته شد. با کلیدهای جهت‌نما محل آن را انتخاب کنید، Enter را برای رها کردن و Escape را برای لغو فشار دهید.',
      startedMany: {
        one: '{count} مورد برداشته شد. با کلیدهای جهت‌نما محل آن را انتخاب کنید، Enter را برای رها کردن و Escape را برای لغو فشار دهید.',
        other:
          '{count} مورد برداشته شد. با کلیدهای جهت‌نما محل آن‌ها را انتخاب کنید، Enter را برای رها کردن و Escape را برای لغو فشار دهید.',
      },
    },
    drawer: {
      close: 'بستن',
    },
    dropZone: {
      removeFile: 'حذف {filename}',
    },
    editor: {
      cantMove: 'امکان جابه‌جایی بلوک نیست',
      moved: 'بلوک جابه‌جا شد',
      movedDown: 'بلوک به پایین جابه‌جا شد',
      movedUp: 'بلوک به بالا جابه‌جا شد',
    },
    editorDragHandle: {
      label: 'برای جابه‌جایی بکشید، برای انتخاب کلیک کنید',
    },
    editorMenu: {
      commands: 'دستورات',
      loading: 'در حال بارگذاری',
      mentions: 'اشاره‌ها',
      noResults: 'نتیجه‌ای یافت نشد',
      results: {
        one: '{count} نتیجه',
        other: '{count} نتیجه',
      },
    },
    error: {
      clear: 'بازگشت به صفحه اصلی',
    },
    header: {
      close: 'بستن منو',
      open: 'باز کردن منو',
    },
    map: {
      closePopup: 'بستن پنجره‌ی بازشو',
      cooperativeGesturesMac: 'برای بزرگ‌نمایی نقشه از ⌘ + اسکرول استفاده کنید',
      cooperativeGesturesMobile: 'برای جابه‌جایی نقشه با دو انگشت حرکت دهید',
      cooperativeGesturesWindows: 'برای بزرگ‌نمایی نقشه از Ctrl + اسکرول استفاده کنید',
      dragInstructions:
        'کلیدهای جهت‌نما را فشار دهید تا نشانگر جابه‌جا شود. برای جابه‌جایی بیشتر Shift را نگه دارید.',
      draggableMarker: 'نشانگر قابل کشیدن',
      exitFullscreen: 'خروج از تمام‌صفحه',
      fullscreen: 'ورود به تمام‌صفحه',
      label: 'نقشه',
      locate: 'یافتن موقعیت من',
      marker: 'نشانگر نقشه',
      popup: 'پنجره‌ی بازشوی نقشه',
      resetBearing: 'بازنشانی جهت به شمال',
      toggleAttribution: 'نمایش یا پنهان‌سازی اعتبار',
      zoomIn: 'بزرگ‌نمایی',
      zoomOut: 'کوچک‌نمایی',
    },
    metric: {
      progress: 'پیشرفت',
    },
    modal: {
      close: 'بستن',
    },
    numberField: {
      decrement: 'کاهش',
      increment: 'افزایش',
      roledescription: 'فیلد عددی',
    },
    numberStepper: {
      decrement: 'کاهش',
      increment: 'افزایش',
      roledescription: 'فیلد عددی',
    },
    pagination: {
      next: 'صفحه‌ی بعد',
      nextLabel: 'بعدی',
      prev: 'صفحه‌ی قبلی',
      prevLabel: 'قبلی',
    },
    pressableFeedback: {
      confirmed: 'تأیید شد',
      holdInstructions: 'برای تأیید فشار دهید و نگه دارید',
    },
    promptInput: {
      attach: 'پیوست فایل',
      edit: 'ویرایش',
      failed: 'پاسخ ناموفق بود',
      label: 'ورودی پیام',
      placeholder: 'چه چیزی می‌خواهید بدانید؟',
      queue: 'پیام‌های در صف',
      queued: 'پیام در صف قرار گرفت',
      remove: 'حذف از صف',
      retry: 'تلاش دوباره',
      send: 'ارسال پیام',
      sendNow: 'ارسال فوری',
      stop: 'توقف تولید',
      stopped: 'پاسخ متوقف شد',
    },
    richTable: {
      dragColumn: 'مرتب‌سازی مجدد',
      noData: 'داده‌ای موجود نیست',
      reorderLocked: 'برای مرتب‌سازی مجدد ردیف‌ها، مرتب‌سازی و گروه‌بندی را پاک کنید.',
      row: 'ردیف {index}',
    },
    sheet: {
      dismiss: 'رد کردن',
    },
    sidebar: {
      close: 'بستن نوار کناری',
      toggle: 'تغییر وضعیت',
    },
    spinner: {
      label: 'در حال بارگذاری',
    },
    toast: {
      close: 'بستن',
    },
    toc: {
      title: 'در این صفحه',
    },
  },
})
