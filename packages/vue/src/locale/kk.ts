import { defineLocale } from './defineLocale'

/** Қазақша (`kk`). Keys left out fall back to English. */
export const kk = defineLocale({
  name: 'Қазақша',
  code: 'kk',
  messages: {
    alert: {
      close: 'Жабу',
    },
    alertDialog: {
      close: 'Жабу',
    },
    autocomplete: {
      searchPlaceholder: 'Іздеу…',
    },
    breadcrumbs: {
      label: 'навигациялық жол',
    },
    carousel: {
      dots: 'Көрсету үшін слайдты таңдаңыз',
      goto: '{slide} слайдқа өту',
      next: 'Келесі',
      prev: 'Алдыңғы',
      roledescription: 'карусель',
      slide: 'слайд',
    },
    chainOfThought: {
      active: 'Орындалуда:',
      done: 'Аяқталды:',
      pending: 'Күтуде:',
      thinking: 'Ойланып жатыр…',
      thought: 'Ой',
      thoughtFor: '{duration} ойланды',
    },
    chatAttachment: {
      error: 'Жүктеу сәтсіз аяқталды',
      failed: '{filename} жүктелмеді',
      image: 'Сурет тіркемесі',
      remove: '{filename} жою',
      uploaded: '{filename} жүктелді',
      uploading: '{filename} жүктелуде',
    },
    chatConversation: {
      label: 'Сөйлесу',
      responseComplete: 'Жауап аяқталды',
      scrollToBottom: 'Төмен айналдыру',
    },
    chatLoader: {
      label: 'Жауап жүктелуде',
    },
    chatMessage: {
      user: 'Сіз айттыңыз:',
      assistant: 'Көмекші айтты:',
      system: 'Жүйе айтты:',
    },
    chatMessageActions: {
      label: 'Хабарлама әрекеттері',
      copy: 'Көшіру',
      copied: 'Көшірілді',
      like: 'Жақсы жауап',
      dislike: 'Нашар жауап',
      regenerate: 'Қайта жасау',
      more: 'Басқа әрекеттер',
      edit: 'Өңдеу',
      share: 'Бөлісу',
    },
    chatSource: {
      source: '{count} дереккөз',
      sources: '{count} дереккөз',
    },
    chatTool: {
      approval: 'Растау қажет:',
      approve: 'Растау',
      call: '{count} құрал шақыруы',
      calls: '{count} құрал шақыруы',
      denied: 'Бас тартылды:',
      deny: 'Бас тарту',
      failed: 'Сәтсіз:',
      running: 'Құрал іске қосылуда:',
      used: 'Пайдаланылған құрал:',
    },
    closeButton: {
      close: 'Жабу',
    },
    codeBlock: {
      copy: 'Кодты алмасу буферіне көшіру',
    },
    comboBox: {
      trigger: 'Нұсқаларды көрсету',
    },
    commandPalette: {
      back: 'Артқа',
      close: 'Жабу',
      noData: 'Деректер жоқ',
      placeholder: 'Команда енгізіңіз немесе іздеңіз…',
      results: 'Нәтижелер',
    },
    dashboardSidebar: {
      close: 'Жабу',
    },
    dashboardSidebarCollapse: {
      collapse: 'Жию',
      expand: 'Кеңейту',
    },
    dashboardSidebarToggle: {
      close: 'Жабу',
      open: 'Ашу',
    },
    dragAndDrop: {
      after: '{item} соңына тастау',
      before: '{item} алдына тастау',
      boundary: 'Бұл бағытта тастайтын басқа орын жоқ.',
      cancelled: 'Тастау болдырылмады.',
      expanded: '{item} ашылды.',
      handle: '{item} сүйреу',
      inside: '{item} ішіне тастау',
      instructions: 'Сүйреуді бастау үшін Enter басыңыз.',
      items: {
        one: '{count} элемент',
        other: '{count} элемент',
      },
      movedAfter: '{item} {target} соңына жылжытылды.',
      movedBefore: '{item} {target} алдына жылжытылды.',
      movedInside: '{item} {target} ішіне жылжытылды.',
      noTarget: 'Тастайтын орын жоқ.',
      started:
        '{item} алынды. Орынды бағыттар батырмаларымен таңдаңыз, Enter — тастау, Escape — болдырмау.',
      startedMany: {
        one: '{count} элемент алынды. Орынды бағыттар батырмаларымен таңдаңыз, Enter — тастау, Escape — болдырмау.',
        other:
          '{count} элемент алынды. Орынды бағыттар батырмаларымен таңдаңыз, Enter — тастау, Escape — болдырмау.',
      },
    },
    drawer: {
      close: 'Жабу',
    },
    dropZone: {
      removeFile: '{filename} жою',
    },
    editor: {
      cantMove: 'Блокты жылжыту мүмкін емес',
      moved: 'Блок жылжытылды',
      movedDown: 'Блок төмен жылжытылды',
      movedUp: 'Блок жоғары жылжытылды',
    },
    editorDragHandle: {
      label: 'Жылжыту үшін сүйреңіз, таңдау үшін басыңыз',
    },
    editorMenu: {
      commands: 'Командалар',
      loading: 'Жүктелуде',
      mentions: 'Аталулар',
      noResults: 'Нәтиже жоқ',
      results: {
        one: '{count} нәтиже',
        other: '{count} нәтиже',
      },
    },
    error: {
      clear: 'Тазалау',
    },
    header: {
      close: 'Жабу',
      open: 'Ашу',
    },
    map: {
      closePopup: 'Қалқымалы терезені жабу',
      cooperativeGesturesMac: 'Картаны масштабтау үшін ⌘ + айналдыруды пайдаланыңыз',
      cooperativeGesturesMobile: 'Картаны жылжыту үшін екі саусақты пайдаланыңыз',
      cooperativeGesturesWindows: 'Картаны масштабтау үшін Ctrl + айналдыруды пайдаланыңыз',
      dragInstructions:
        'Белгішені жылжыту үшін бағыттар батырмаларын басыңыз. Одан әрі жылжыту үшін Shift ұстап тұрыңыз.',
      draggableMarker: 'сүйреуге болатын белгі',
      exitFullscreen: 'Толық экраннан шығу',
      fullscreen: 'Толық экранға өту',
      label: 'Карта',
      locate: 'Менің орнымды табу',
      marker: 'Карта белгісі',
      popup: 'Карта қалқымалы терезесі',
      resetBearing: 'Бағытты солтүстікке қайта орнату',
      toggleAttribution: 'Дереккөзді көрсету/жасыру',
      zoomIn: 'Ұлғайту',
      zoomOut: 'Кішірейту',
    },
    metric: {
      progress: 'прогресс',
    },
    modal: {
      close: 'Жабу',
    },
    numberField: {
      decrement: 'Азайту',
      increment: 'Арттыру',
      roledescription: 'сандық өріс',
    },
    numberStepper: {
      decrement: 'Азайту',
      increment: 'Арттыру',
      roledescription: 'сандық өріс',
    },
    pagination: {
      next: 'Келесі бет',
      nextLabel: 'Келесі',
      prev: 'Алдыңғы бет',
      prevLabel: 'Алдыңғы',
    },
    pressableFeedback: {
      confirmed: 'Расталды',
      holdInstructions: 'Растау үшін басып тұрыңыз',
    },
    promptInput: {
      attach: 'Файл тіркеу',
      edit: 'Өңдеу',
      failed: 'Жауап сәтсіз аяқталды',
      label: 'Хабарлама енгізу өрісі',
      placeholder: 'Нені білгіңіз келеді?',
      queue: 'Кезекке қойылған хабарламалар',
      queued: 'Хабарлама кезекке қойылды',
      remove: 'Кезектен жою',
      retry: 'Қайталап көру',
      send: 'Хабарлама жіберу',
      sendNow: 'Қазір жіберу',
      stop: 'Генерацияны тоқтату',
      stopped: 'Жауап тоқтатылды',
    },
    richTable: {
      dragColumn: 'Қайта реттеу',
      noData: 'Деректер жоқ',
      reorderLocked: 'Жолдарды қайта реттеу үшін сұрыптау мен топтауды алып тастаңыз.',
      row: '{index}-жол',
    },
    sheet: {
      dismiss: 'Жабу',
    },
    sidebar: {
      close: 'Жабу',
      toggle: 'Ауыстыру',
    },
    spinner: {
      label: 'жүктелуде',
    },
    toast: {
      close: 'Жабу',
    },
    toc: {
      title: 'Мазмұны',
    },
  },
})
