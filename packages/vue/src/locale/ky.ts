import { defineLocale } from './defineLocale'

/** Кыргызча (`ky`). Keys left out fall back to English. */
export const ky = defineLocale({
  name: 'Кыргызча',
  code: 'ky',
  messages: {
    alert: {
      close: 'Жабуу',
    },
    alertDialog: {
      close: 'Жабуу',
    },
    autocomplete: {
      searchPlaceholder: 'Издөө…',
    },
    breadcrumbs: {
      label: 'навигациялык жол',
    },
    carousel: {
      dots: 'Көрсөтүү үчүн слайдды тандаңыз',
      goto: '{slide} слайдга өтүү',
      next: 'Кийинки',
      prev: 'Алдыңкы',
      roledescription: 'карусель',
      slide: 'слайд',
    },
    chainOfThought: {
      active: 'Аткарылып жатат:',
      done: 'Бүттү:',
      pending: 'Күтүүдө:',
      thinking: 'Ойлонуп жатат…',
      thought: 'Ойлонулду',
      thoughtFor: '{duration} ойлонулду',
    },
    chatAttachment: {
      error: 'Жүктөө ишке ашкан жок',
      failed: '{filename} жүктөө ишке ашкан жок',
      image: 'Сүрөт тиркемеси',
      remove: '{filename} алып салуу',
      uploaded: '{filename} жүктөлдү',
      uploading: '{filename} жүктөлүп жатат',
    },
    chatConversation: {
      label: 'Сүйлөшүү',
      responseComplete: 'Жооп даяр',
      scrollToBottom: 'Ылдыйга айлантуу',
    },
    chatLoader: {
      label: 'Жооп жүктөлүп жатат',
    },
    chatMessage: {
      user: 'Сиз айттыңыз',
      assistant: 'Жардамчы айтты',
      system: 'Система айтты',
    },
    chatMessageActions: {
      label: 'Билдирүү аракеттери',
      copy: 'Көчүрүү',
      copied: 'Көчүрүлдү',
      like: 'Жакшы жооп',
      dislike: 'Жаман жооп',
      regenerate: 'Кайра түзүү',
      more: 'Дагы аракеттер',
      edit: 'Түзөтүү',
      share: 'Бөлүшүү',
    },
    chatSource: {
      source: '{count} булак',
      sources: '{count} булак',
    },
    chatTool: {
      approval: 'Уруксат керек:',
      approve: 'Уруксат берүү',
      call: '{count} куралды чакыруу',
      calls: '{count} куралды чакыруу',
      denied: 'Четке кагылды:',
      deny: 'Четке кагуу',
      failed: 'Ишке ашкан жок:',
      running: 'Курал иштеп жатат:',
      used: 'Колдонулган курал:',
    },
    closeButton: {
      close: 'Жабуу',
    },
    codeBlock: {
      copy: 'Кодду алмашуу буферине көчүрүү',
    },
    comboBox: {
      trigger: 'Варианттарды көрсөтүү',
    },
    commandPalette: {
      back: 'Артка',
      close: 'Жабуу',
      noData: 'Маалымат жок',
      placeholder: 'Буйрук киргизиңиз же издөө…',
      results: 'Жыйынтыктар',
    },
    dashboardSidebar: {
      close: 'Каптал тилкесин жабуу',
    },
    dashboardSidebarCollapse: {
      collapse: 'Каптал тилкесин жыйноо',
      expand: 'Каптал тилкесин кеңейтүү',
    },
    dashboardSidebarToggle: {
      close: 'Каптал тилкесин жабуу',
      open: 'Каптал тилкесин ачуу',
    },
    dragAndDrop: {
      after: '{item} артына таштаңыз',
      before: '{item} алдына таштаңыз',
      boundary: 'Бул багытта таштоо үчүн башка жер жок.',
      cancelled: 'Таштоо жокко чыгарылды.',
      expanded: '{item} ачылды.',
      handle: '{item} сүйрөө',
      inside: '{item} ичине таштаңыз',
      instructions: 'Сүйрөөнү баштоо үчүн Enter басыңыз.',
      items: {
        one: '{count} элемент',
        other: '{count} элемент',
      },
      movedAfter: '{item} {target} артына жылдырылды.',
      movedBefore: '{item} {target} алдына жылдырылды.',
      movedInside: '{item} {target} ичине жылдырылды.',
      noTarget: 'Аны таштоо үчүн жер жок.',
      started:
        '{item} алынды. Жебе баскычтары менен жерин тандап, Enter менен таштаңыз, Escape менен жокко чыгарыңыз.',
      startedMany: {
        one: '{count} элемент алынды. Жебе баскычтары менен жерин тандап, Enter менен таштаңыз, Escape менен жокко чыгарыңыз.',
        other:
          '{count} элемент алынды. Жебе баскычтары менен жерлерин тандап, Enter менен таштаңыз, Escape менен жокко чыгарыңыз.',
      },
    },
    drawer: {
      close: 'Жабуу',
    },
    dropZone: {
      removeFile: '{filename} өчүрүү',
    },
    editor: {
      cantMove: 'Блокту жылдыруу мүмкүн эмес',
      moved: 'Блок жылдырылды',
      movedDown: 'Блок ылдыйга жылдырылды',
      movedUp: 'Блок өйдөгө жылдырылды',
    },
    editorDragHandle: {
      label: 'Жылдыруу үчүн сүйрөңүз, тандоо үчүн басыңыз',
    },
    editorMenu: {
      commands: 'Буйруктар',
      loading: 'Жүктөлүүдө',
      mentions: 'Эскертүүлөр',
      noResults: 'Натыйжа жок',
      results: {
        one: '{count} натыйжа',
        other: '{count} натыйжа',
      },
    },
    error: {
      clear: 'Башкы бетке кайтуу',
    },
    header: {
      close: 'Менюну жабуу',
      open: 'Менюну ачуу',
    },
    map: {
      closePopup: 'Калкыма терезени жабуу',
      cooperativeGesturesMac: 'Картаны чоңойтуу үчүн ⌘ + айлантууну колдонуңуз',
      cooperativeGesturesMobile: 'Картаны жылдыруу үчүн эки манжаны колдонуңуз',
      cooperativeGesturesWindows: 'Картаны чоңойтуу үчүн Ctrl + айлантууну колдонуңуз',
      dragInstructions:
        'Маркерди жылдыруу үчүн жебе баскычтарын басыңыз. Аны алыстатуу үчүн Shift баскычын кармап туруңуз.',
      draggableMarker: 'сүйрөлүүчү маркер',
      exitFullscreen: 'Толук экрандан чыгуу',
      fullscreen: 'Толук экранга өтүү',
      label: 'Карта',
      locate: 'Менин жайгашкан жеримди табуу',
      marker: 'Карта маркери',
      popup: 'Карта калкыма терезеси',
      resetBearing: 'Багытты түндүккө кайтаруу',
      toggleAttribution: 'Булакты көрсөтүүнү которуу',
      zoomIn: 'Чоңойтуу',
      zoomOut: 'Кичирейтүү',
    },
    metric: {
      progress: 'прогресс',
    },
    modal: {
      close: 'Жабуу',
    },
    numberField: {
      decrement: 'Азайтуу',
      increment: 'Кошуу',
      roledescription: 'сандык талаа',
    },
    numberStepper: {
      decrement: 'Азайтуу',
      increment: 'Кошуу',
      roledescription: 'сандык талаа',
    },
    pagination: {
      next: 'Кийинки бет',
      nextLabel: 'Кийинки',
      prev: 'Алдыңкы бет',
      prevLabel: 'Алдыңкы',
    },
    pressableFeedback: {
      confirmed: 'Тастыкталды',
      holdInstructions: 'Тастыктоо үчүн басып кармап туруңуз',
    },
    promptInput: {
      attach: 'Файл тиркөө',
      edit: 'Түзөтүү',
      failed: 'Жооп ишке ашкан жок',
      label: 'Билдирүү киргизүү',
      placeholder: 'Эмнени билгиңиз келет?',
      queue: 'Кезектеги билдирүүлөр',
      queued: 'Билдирүү кезекке коюлду',
      remove: 'Кезектен алып салуу',
      retry: 'Кайра аракет кылуу',
      send: 'Билдирүү жөнөтүү',
      sendNow: 'Азыр жөнөтүү',
      stop: 'Түзүүнү токтотуу',
      stopped: 'Жооп токтотулду',
    },
    richTable: {
      dragColumn: 'Кайра иргөө',
      noData: 'Маалымат жок',
      reorderLocked: 'Катарларды кайра иргөө үчүн сорттоо жана топтоону тазалаңыз.',
      row: '{index}-катар',
    },
    sheet: {
      dismiss: 'Жабуу',
    },
    sidebar: {
      close: 'Каптал тилкесин жабуу',
      toggle: 'Которуу',
    },
    spinner: {
      label: 'жүктөлүүдө',
    },
    toast: {
      close: 'Жабуу',
    },
    toc: {
      title: 'Бул бетте',
    },
  },
})
