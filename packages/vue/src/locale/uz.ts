import { defineLocale } from './defineLocale'

/** Oʻzbek (`uz`). Keys left out fall back to English. */
export const uz = defineLocale({
  name: 'Oʻzbek',
  code: 'uz',
  messages: {
    alert: {
      close: 'Yopish',
    },
    alertDialog: {
      close: 'Yopish',
    },
    autocomplete: {
      searchPlaceholder: 'Qidirish…',
    },
    breadcrumbs: {
      label: 'navigatsiya zanjiri',
    },
    carousel: {
      dots: 'Koʻrsatish uchun slaydni tanlang',
      goto: "{slide}-slaydga o'tish",
      next: 'Oldinga',
      prev: 'Ortga',
      roledescription: 'karusel',
      slide: 'slayd',
    },
    chainOfThought: {
      active: 'Jarayonda:',
      done: 'Bajarildi:',
      pending: 'Kutilmoqda:',
      thinking: 'Oʻylanmoqda…',
      thought: 'Fikr',
      thoughtFor: '{duration} davomida oʻylandi',
    },
    chatAttachment: {
      error: 'Yuklash amalga oshmadi',
      failed: '{filename} yuklanmadi',
      image: 'Rasm ilovasi',
      remove: '{filename}ni oʻchirish',
      uploaded: '{filename} yuklandi',
      uploading: '{filename} yuklanmoqda',
    },
    chatConversation: {
      label: 'Suhbat',
      responseComplete: 'Javob tugadi',
      scrollToBottom: 'Pastga aylantirish',
    },
    chatLoader: {
      label: 'Javob yuklanmoqda',
    },
    chatMessage: {
      user: 'Siz dedingiz',
      assistant: 'Yordamchi dedi',
      system: 'Tizim dedi',
    },
    chatMessageActions: {
      label: 'Xabar amallari',
      copy: 'Nusxalash',
      copied: 'Nusxalandi',
      like: 'Yaxshi javob',
      dislike: 'Yomon javob',
      regenerate: 'Qayta yaratish',
      more: 'Boshqa amallar',
      edit: 'Tahrirlash',
      share: 'Ulashish',
    },
    chatSource: {
      source: '{count} ta manba',
      sources: '{count} ta manba',
    },
    chatTool: {
      approval: 'Tasdiq kerak:',
      approve: 'Tasdiqlash',
      call: '{count} ta asbob chaqiruvi',
      calls: '{count} ta asbob chaqiruvi',
      denied: 'Rad etildi:',
      deny: 'Rad etish',
      failed: 'Xato:',
      running: 'Asbob ishlamoqda:',
      used: 'Ishlatilgan asbob:',
    },
    closeButton: {
      close: 'Yopish',
    },
    codeBlock: {
      copy: 'Koddan buferga nusxa olish',
    },
    comboBox: {
      trigger: 'Variantlarni koʻrsatish',
    },
    commandPalette: {
      back: 'Orqaga',
      close: 'Yopish',
      noData: 'Maʼlumot yoʻq',
      placeholder: 'Buyruq kiriting yoki qidiring…',
      results: 'Natijalar',
    },
    dashboardSidebar: {
      close: 'Yon panelni yopish',
    },
    dashboardSidebarCollapse: {
      collapse: "Yon panelni yig'ish",
      expand: 'Yon panelni kengaytirish',
    },
    dashboardSidebarToggle: {
      close: 'Yon panelni yopish',
      open: 'Yon panelni ochish',
    },
    dragAndDrop: {
      after: '{item}dan keyin tashlang',
      before: '{item}dan oldin tashlang',
      boundary: 'Bu yoʻnalishda tashlash uchun boshqa joy yoʻq.',
      cancelled: 'Tashlash bekor qilindi.',
      expanded: '{item} kengaytirildi.',
      handle: '{item}ni sudrang',
      inside: '{item} ichiga tashlang',
      instructions: 'Sudrashni boshlash uchun Enter tugmasini bosing.',
      items: {
        one: '{count} ta element',
        other: '{count} ta element',
      },
      movedAfter: '{item} {target}dan keyin koʻchirildi.',
      movedBefore: '{item} {target}dan oldin koʻchirildi.',
      movedInside: '{item} {target} ichiga koʻchirildi.',
      noTarget: 'Uni tashlash uchun joy yoʻq.',
      started:
        '{item} olindi. Joyni tanlash uchun oʻq tugmalarini bosing, tashlash uchun Enter, bekor qilish uchun Escape.',
      startedMany: {
        one: '{count} ta element olindi. Joyni tanlash uchun oʻq tugmalarini bosing, tashlash uchun Enter, bekor qilish uchun Escape.',
        other:
          '{count} ta element olindi. Joyni tanlash uchun oʻq tugmalarini bosing, tashlash uchun Enter, bekor qilish uchun Escape.',
      },
    },
    drawer: {
      close: 'Yopish',
    },
    dropZone: {
      removeFile: '{filename}ni oʻchirish',
    },
    editor: {
      cantMove: 'Blokni siljitib boʻlmaydi',
      moved: 'Blok siljitildi',
      movedDown: 'Blok pastga siljitildi',
      movedUp: 'Blok yuqoriga siljitildi',
    },
    editorDragHandle: {
      label: 'Siljitish uchun sudrang, tanlash uchun bosing',
    },
    editorMenu: {
      commands: 'Buyruqlar',
      loading: 'Yuklanmoqda',
      mentions: 'Eslatmalar',
      noResults: 'Natija yoʻq',
      results: {
        one: '{count} ta natija',
        other: '{count} ta natija',
      },
    },
    error: {
      clear: 'Bosh sahifaga qaytish',
    },
    header: {
      close: 'Menyuni yopish',
      open: 'Menyuni ochish',
    },
    map: {
      closePopup: 'Oynani yopish',
      cooperativeGesturesMac: 'Xaritani kattalashtirish uchun ⌘ + aylantirish',
      cooperativeGesturesMobile: 'Xaritani siljitish uchun ikki barmoqdan foydalaning',
      cooperativeGesturesWindows: 'Xaritani kattalashtirish uchun Ctrl + aylantirish',
      dragInstructions:
        'Markerni siljitish uchun oʻq tugmalarini bosing. Uzoqroq siljitish uchun Shiftni ushlab turing.',
      draggableMarker: 'sudralishi mumkin boʻlgan marker',
      exitFullscreen: 'Toʻliq ekrandan chiqish',
      fullscreen: 'Toʻliq ekranga oʻtish',
      label: 'Xarita',
      locate: 'Mening joylashuvimni topish',
      marker: 'Xarita markeri',
      popup: 'Xarita oynasi',
      resetBearing: 'Yoʻnalishni shimolga qaytarish',
      toggleAttribution: 'Mualliflikni almashtirish',
      zoomIn: 'Kattalashtirish',
      zoomOut: 'Kichraytirish',
    },
    metric: {
      progress: 'jarayon',
    },
    modal: {
      close: 'Yopish',
    },
    numberField: {
      decrement: 'Ayirish',
      increment: 'Qoʻshish',
      roledescription: 'raqamli maydon',
    },
    numberStepper: {
      decrement: 'Ayirish',
      increment: 'Qoʻshish',
      roledescription: 'raqamli maydon',
    },
    pagination: {
      next: 'Keyingi sahifa',
      nextLabel: 'Oldinga',
      prev: 'Oldingi sahifa',
      prevLabel: 'Ortga',
    },
    pressableFeedback: {
      confirmed: 'Tasdiqlandi',
      holdInstructions: 'Tasdiqlash uchun bosib turing',
    },
    promptInput: {
      attach: 'Fayl biriktirish',
      edit: 'Tahrirlash',
      failed: 'Javob xatosi',
      label: 'Xabar kiritish',
      placeholder: 'Nimani bilmoqchisiz?',
      queue: 'Navbatdagi xabarlar',
      queued: 'Xabar navbatga qoʻshildi',
      remove: 'Navbatdan oʻchirish',
      retry: 'Qayta urinish',
      send: 'Xabar yuborish',
      sendNow: 'Hozir yuborish',
      stop: 'Yaratishni toʻxtatish',
      stopped: 'Javob toʻxtatildi',
    },
    richTable: {
      dragColumn: 'Tartibni oʻzgartirish',
      noData: 'Maʼlumot yoʻq',
      reorderLocked: 'Qatorlar tartibini oʻzgartirish uchun saralash va guruhlashni tozalang.',
      row: '{index}-qator',
    },
    sheet: {
      dismiss: 'Yopish',
    },
    sidebar: {
      close: 'Yon panelni yopish',
      toggle: 'Almashtirish',
    },
    spinner: {
      label: 'yuklanmoqda',
    },
    toast: {
      close: 'Yopish',
    },
    toc: {
      title: 'Ushbu sahifada',
    },
  },
})
