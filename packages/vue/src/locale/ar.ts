import { defineLocale } from './defineLocale'

/** العربية (`ar`). Keys left out fall back to English. */
export const ar = defineLocale({
  name: 'العربية',
  code: 'ar',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'إغلاق',
    },
    alertDialog: {
      close: 'إغلاق',
    },
    autocomplete: {
      searchPlaceholder: 'بحث…',
    },
    breadcrumbs: {
      label: 'مسار التنقل',
    },
    carousel: {
      dots: 'اختر الشريحة المراد عرضها',
      goto: 'الذهاب إلى شريحة {slide}',
      next: 'التالي',
      prev: 'السابق',
      roledescription: 'عرض شرائح',
      slide: 'شريحة',
    },
    chainOfThought: {
      active: 'قيد التنفيذ:',
      done: 'تم:',
      pending: 'قيد الانتظار:',
      thinking: 'جارٍ التفكير…',
      thought: 'تفكير',
      thoughtFor: 'تفكير لمدة {duration}',
    },
    chatAttachment: {
      error: 'فشل الرفع',
      failed: 'فشل رفع {filename}',
      image: 'مرفق صورة',
      remove: 'إزالة {filename}',
      uploaded: 'تم رفع {filename}',
      uploading: 'جارٍ رفع {filename}',
    },
    chatConversation: {
      label: 'المحادثة',
      responseComplete: 'اكتمل الرد',
      scrollToBottom: 'التمرير إلى الأسفل',
    },
    chatLoader: {
      label: 'جارٍ تحميل الرد',
    },
    chatMessage: {
      user: 'قلت:',
      assistant: 'قال المساعد:',
      system: 'قال النظام:',
    },
    chatMessageActions: {
      label: 'إجراءات الرسالة',
      copy: 'نسخ',
      copied: 'تم النسخ',
      like: 'رد جيد',
      dislike: 'رد غير جيد',
      regenerate: 'إعادة الإنشاء',
      more: 'إجراءات أخرى',
      edit: 'تعديل',
      share: 'مشاركة',
    },
    chatSource: {
      source: '{count} مصدر',
      sources: '{count} مصادر',
    },
    chatTool: {
      approval: 'مطلوب الموافقة:',
      approve: 'موافقة',
      call: '{count} استدعاء أداة',
      calls: '{count} استدعاءات أدوات',
      denied: 'مرفوض:',
      deny: 'رفض',
      failed: 'فشل:',
      running: 'جارٍ تشغيل الأداة:',
      used: 'الأداة المستخدمة:',
    },
    closeButton: {
      close: 'إغلاق',
    },
    codeBlock: {
      copy: 'نسخ الكود إلى الحافظة',
    },
    comboBox: {
      trigger: 'إظهار الخيارات',
    },
    commandPalette: {
      back: 'رجوع',
      close: 'إغلاق',
      noData: 'لا توجد بيانات',
      placeholder: 'اكتب أمرًا أو ابحث…',
      results: 'النتائج',
    },
    dashboardSidebar: {
      close: 'إغلاق الشريط الجانبي',
    },
    dashboardSidebarCollapse: {
      collapse: 'طي الشريط الجانبي',
      expand: 'توسيع الشريط الجانبي',
    },
    dashboardSidebarToggle: {
      close: 'إغلاق الشريط الجانبي',
      open: 'فتح الشريط الجانبي',
    },
    dragAndDrop: {
      after: 'أفلِت بعد {item}',
      before: 'أفلِت قبل {item}',
      boundary: 'لا توجد أماكن أخرى للإفلات في هذا الاتجاه.',
      cancelled: 'تم إلغاء الإفلات.',
      expanded: 'تم توسيع {item}.',
      handle: 'اسحب {item}',
      inside: 'أفلِت داخل {item}',
      instructions: 'اضغط Enter لبدء السحب.',
      items: {
        zero: '{count} عنصر',
        one: '{count} عنصر',
        two: '{count} عنصران',
        few: '{count} عناصر',
        many: '{count} عنصرًا',
        other: '{count} عنصر',
      },
      movedAfter: 'تم نقل {item} بعد {target}.',
      movedBefore: 'تم نقل {item} قبل {target}.',
      movedInside: 'تم نقل {item} إلى داخل {target}.',
      noTarget: 'لا يوجد مكان لإفلات العنصر.',
      started:
        'تم التقاط {item}. استخدم مفاتيح الأسهم لاختيار المكان، واضغط Enter للإفلات، واضغط Escape للإلغاء.',
      startedMany: {
        zero: 'تم التقاط {count} عنصر. استخدم مفاتيح الأسهم لاختيار المكان، واضغط Enter لإفلاتها، واضغط Escape للإلغاء.',
        one: 'تم التقاط {count} عنصر. استخدم مفاتيح الأسهم لاختيار المكان، واضغط Enter لإفلاته، واضغط Escape للإلغاء.',
        two: 'تم التقاط {count} عنصران. استخدم مفاتيح الأسهم لاختيار المكان، واضغط Enter لإفلاتهما، واضغط Escape للإلغاء.',
        few: 'تم التقاط {count} عناصر. استخدم مفاتيح الأسهم لاختيار المكان، واضغط Enter لإفلاتها، واضغط Escape للإلغاء.',
        many: 'تم التقاط {count} عنصرًا. استخدم مفاتيح الأسهم لاختيار المكان، واضغط Enter لإفلاتها، واضغط Escape للإلغاء.',
        other:
          'تم التقاط {count} عنصر. استخدم مفاتيح الأسهم لاختيار المكان، واضغط Enter لإفلاتها، واضغط Escape للإلغاء.',
      },
    },
    drawer: {
      close: 'إغلاق',
    },
    dropZone: {
      removeFile: 'إزالة {filename}',
    },
    editor: {
      cantMove: 'تعذّر نقل الكتلة',
      moved: 'تم نقل الكتلة',
      movedDown: 'تم نقل الكتلة للأسفل',
      movedUp: 'تم نقل الكتلة للأعلى',
    },
    editorDragHandle: {
      label: 'اسحب للنقل، وانقر للتحديد',
    },
    editorMenu: {
      commands: 'الأوامر',
      loading: 'جارٍ التحميل',
      mentions: 'الإشارات',
      noResults: 'لا توجد نتائج',
      results: {
        zero: '{count} نتيجة',
        one: '{count} نتيجة',
        two: '{count} نتيجتان',
        few: '{count} نتائج',
        many: '{count} نتيجةً',
        other: '{count} نتيجة',
      },
    },
    error: {
      clear: 'العودة إلى الصفحة الرئيسية',
    },
    header: {
      close: 'إغلاق القائمة',
      open: 'فتح القائمة',
    },
    map: {
      closePopup: 'إغلاق النافذة المنبثقة',
      cooperativeGesturesMac: 'استخدم ⌘ + التمرير لتكبير الخريطة',
      cooperativeGesturesMobile: 'استخدم إصبعين لتحريك الخريطة',
      cooperativeGesturesWindows: 'استخدم Ctrl + التمرير لتكبير الخريطة',
      dragInstructions: 'اضغط مفاتيح الأسهم لتحريك المؤشر. اضغط مع الاستمرار على Shift لتحريكه أبعد.',
      draggableMarker: 'مؤشر قابل للسحب',
      exitFullscreen: 'الخروج من ملء الشاشة',
      fullscreen: 'الدخول إلى ملء الشاشة',
      label: 'خريطة',
      locate: 'تحديد موقعي',
      marker: 'مؤشر على الخريطة',
      popup: 'نافذة منبثقة للخريطة',
      resetBearing: 'إعادة الاتجاه إلى الشمال',
      toggleAttribution: 'إظهار أو إخفاء الإسناد',
      zoomIn: 'تكبير',
      zoomOut: 'تصغير',
    },
    metric: {
      progress: 'التقدم',
    },
    modal: {
      close: 'إغلاق',
    },
    numberField: {
      decrement: 'تقليل',
      increment: 'زيادة',
      roledescription: 'حقل رقمي',
    },
    numberStepper: {
      decrement: 'تقليل',
      increment: 'زيادة',
      roledescription: 'حقل رقمي',
    },
    pagination: {
      next: 'الصفحة التالية',
      nextLabel: 'التالي',
      prev: 'الصفحة السابقة',
      prevLabel: 'السابق',
    },
    pressableFeedback: {
      confirmed: 'تم التأكيد',
      holdInstructions: 'اضغط مع الاستمرار للتأكيد',
    },
    promptInput: {
      attach: 'إرفاق ملف',
      edit: 'تعديل',
      failed: 'فشل الرد',
      label: 'إدخال الرسالة',
      placeholder: 'ماذا تريد أن تعرف؟',
      queue: 'الرسائل في الانتظار',
      queued: 'تمت إضافة الرسالة إلى الانتظار',
      remove: 'إزالة من قائمة الانتظار',
      retry: 'حاول مرة أخرى',
      send: 'إرسال الرسالة',
      sendNow: 'إرسال الآن',
      stop: 'إيقاف التوليد',
      stopped: 'توقف الرد',
    },
    richTable: {
      dragColumn: 'إعادة الترتيب',
      noData: 'لا توجد بيانات',
      reorderLocked: 'امسح الفرز والتجميع لإعادة ترتيب الصفوف.',
      row: 'الصف {index}',
    },
    sheet: {
      dismiss: 'تجاهل',
    },
    sidebar: {
      close: 'إغلاق الشريط الجانبي',
      toggle: 'تبديل',
    },
    spinner: {
      label: 'جارٍ التحميل',
    },
    toast: {
      close: 'إغلاق',
    },
    toc: {
      title: 'في هذه الصفحة',
    },
  },
})
