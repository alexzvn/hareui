import { defineLocale } from './defineLocale'

/** Тоҷикӣ (`tg`). Keys left out fall back to English. */
export const tg = defineLocale({
  name: 'Тоҷикӣ',
  code: 'tg',
  messages: {
    alert: {
      close: 'Бастан',
    },
    alertDialog: {
      close: 'Бастан',
    },
    autocomplete: {
      searchPlaceholder: 'Ҷустуҷӯ…',
    },
    breadcrumbs: {
      label: 'занҷираи навигатсия',
    },
    carousel: {
      dots: 'Слайдро барои намоиш интихоб кунед',
      goto: 'Ба слайди {slide} гузаред',
      next: 'Баъдӣ',
      prev: 'Қаблӣ',
      roledescription: 'карусел',
      slide: 'слайд',
    },
    chainOfThought: {
      active: 'Дар ҷараён:',
      done: 'Анҷом ёфт:',
      pending: 'Интизор:',
      thinking: 'Фикр мекунад…',
      thought: 'Фикр',
      thoughtFor: 'Фикр {duration} давом кард',
    },
    chatAttachment: {
      error: 'Бор кардан нокомл шуд',
      failed: 'Бор кардани {filename} нокомл шуд',
      image: 'Замимаи тасвирӣ',
      remove: 'Хориҷ кардани {filename}',
      uploaded: '{filename} бор карда шуд',
      uploading: 'Бор кардани {filename}',
    },
    chatConversation: {
      label: 'Гуфтугӯ',
      responseComplete: 'Ҷавоб анҷом ёфт',
      scrollToBottom: 'Ба поён гузаред',
    },
    chatLoader: {
      label: 'Ҷавоб бор карда мешавад',
    },
    chatMessage: {
      user: 'Шумо гуфтед',
      assistant: 'Ёвар гуфт',
      system: 'Система гуфт',
    },
    chatMessageActions: {
      label: 'Амалҳои паём',
      copy: 'Нусха бардоштан',
      copied: 'Нусха бардошта шуд',
      like: 'Ҷавоби хуб',
      dislike: 'Ҷавоби бад',
      regenerate: 'Аз нав тавлид кардан',
      more: 'Амалҳои бештар',
      edit: 'Таҳрир',
      share: 'Мубодила',
    },
    chatSource: {
      source: '{count} манбаъ',
      sources: '{count} манбаъ',
    },
    chatTool: {
      approval: 'Тасдиқ лозим аст:',
      approve: 'Тасдиқ кардан',
      call: '{count} даъвати абзор',
      calls: '{count} даъвати абзор',
      denied: 'Рад карда шуд:',
      deny: 'Рад кардан',
      failed: 'Нокомл шуд:',
      running: 'Абзор иҷро мешавад:',
      used: 'Абзори истифодашуда:',
    },
    closeButton: {
      close: 'Бастан',
    },
    codeBlock: {
      copy: 'Нусха бардоштан',
    },
    comboBox: {
      trigger: 'Нишон додани имконот',
    },
    commandPalette: {
      back: 'Бозгашт',
      close: 'Бастан',
      noData: 'Маълумот нест',
      placeholder: 'Фармонро нависед ё ҷустуҷӯ кунед…',
      results: 'Натиҷаҳо',
    },
    dashboardSidebar: {
      close: 'Пӯшидан',
    },
    dashboardSidebarCollapse: {
      collapse: 'Кам кардан',
      expand: 'Васеъ кардан',
    },
    dashboardSidebarToggle: {
      close: 'Пӯшидан',
      open: 'Кушодан',
    },
    dragAndDrop: {
      after: 'Пас аз {item} гузоред',
      before: 'Пеш аз {item} гузоред',
      boundary: 'Дар ин самт ҷои дигари гузоштан нест.',
      cancelled: 'Гузоштан бекор карда шуд.',
      expanded: '{item} васеъ карда шуд.',
      handle: 'Кашидани {item}',
      inside: 'Дохили {item} гузоред',
      instructions: 'Барои оғоз кардани кашидан Enter-ро пахш кунед.',
      items: {
        one: '{count} унсур',
        other: '{count} унсур',
      },
      movedAfter: '{item} пас аз {target} гузаронида шуд.',
      movedBefore: '{item} пеш аз {target} гузаронида шуд.',
      movedInside: '{item} ба дохили {target} гузаронида шуд.',
      noTarget: 'Ҷои гузоштани он нест.',
      started:
        '{item} гирифта шуд. Тирҳоро барои интихоби ҷой, Enter барои гузоштан, Escape барои бекор кардан пахш кунед.',
      startedMany: {
        one: '{count} унсур гирифта шуд. Тирҳоро барои интихоби ҷой, Enter барои гузоштан, Escape барои бекор кардан пахш кунед.',
        other:
          '{count} унсур гирифта шуд. Тирҳоро барои интихоби ҷой, Enter барои гузоштан, Escape барои бекор кардан пахш кунед.',
      },
    },
    drawer: {
      close: 'Бастан',
    },
    dropZone: {
      removeFile: '{filename}-ро хориҷ кунед',
    },
    editor: {
      cantMove: 'Блокро ҷойивазкунӣ кардан мумкин нест',
      moved: 'Блок ҷойивазкунӣ шуд',
      movedDown: 'Блок ба поён гузаронида шуд',
      movedUp: 'Блок ба боло гузаронида шуд',
    },
    editorDragHandle: {
      label: 'Барои ҳаракат кашед, барои интихоб клик кунед',
    },
    editorMenu: {
      commands: 'Фармонҳо',
      loading: 'Бор карда мешавад',
      mentions: 'Зикрҳо',
      noResults: 'Натиҷа нест',
      results: {
        one: '{count} натиҷа',
        other: '{count} натиҷа',
      },
    },
    error: {
      clear: 'Тоза кардан',
    },
    header: {
      close: 'Пӯшидан',
      open: 'Кушодан',
    },
    map: {
      closePopup: 'Пӯшидани тирезаи пайдошаванда',
      cooperativeGesturesMac: 'Барои калон кардани харита ⌘ + скроллро истифода баред',
      cooperativeGesturesMobile: 'Барои ҳаракат додани харита бо ду ангушт кор кунед',
      cooperativeGesturesWindows: 'Барои калон кардани харита Ctrl + скроллро истифода баред',
      dragInstructions:
        'Тирҳоро барои ҳаракат додани нишона пахш кунед. Барои ҳаракати дуртар Shift-ро нигоҳ доред.',
      draggableMarker: 'нишонаи кашидашаванда',
      exitFullscreen: 'Баромадан аз ҳолати пурра',
      fullscreen: 'Ҳолати пурра',
      label: 'Харита',
      locate: 'Ёфтани мавқеи ман',
      marker: 'Нишонаи харита',
      popup: 'Тирезаи харита',
      resetBearing: 'Самтро ба шимол баргардонед',
      toggleAttribution: 'Иваз кардани ишораи манбаъ',
      zoomIn: 'Калон кардан',
      zoomOut: 'Хурд кардан',
    },
    metric: {
      progress: 'пешрафт',
    },
    modal: {
      close: 'Бастан',
    },
    numberField: {
      decrement: 'Кам кардан',
      increment: 'Зиёд кардан',
      roledescription: 'майдони рақамӣ',
    },
    numberStepper: {
      decrement: 'Кам кардан',
      increment: 'Зиёд кардан',
      roledescription: 'майдони рақамӣ',
    },
    pagination: {
      next: 'Саҳифаи баъдӣ',
      nextLabel: 'Баъдӣ',
      prev: 'Саҳифаи қаблӣ',
      prevLabel: 'Қаблӣ',
    },
    pressableFeedback: {
      confirmed: 'Тасдиқ шуд',
      holdInstructions: 'Барои тасдиқ нигоҳ доред',
    },
    promptInput: {
      attach: 'Замима кардани файл',
      edit: 'Таҳрир',
      failed: 'Ҷавоб нокомл шуд',
      label: 'Майдони паём',
      placeholder: 'Чиро донистан мехоҳед?',
      queue: 'Паёмҳои навбатдошта',
      queued: 'Паём навбатдошта шуд',
      remove: 'Аз навбат хориҷ кардан',
      retry: 'Аз нав кӯшиш кардан',
      send: 'Фиристодани паём',
      sendNow: 'Ҳоло фиристодан',
      stop: 'Қатъ кардани тавлид',
      stopped: 'Ҷавоб қатъ шуд',
    },
    richTable: {
      dragColumn: 'Тартибро иваз кардан',
      noData: 'Маълумот нест',
      reorderLocked: 'Барои иваз кардани тартиби сатрҳо сортиров ва гурӯҳбандиро тоза кунед.',
      row: 'Сатри {index}',
    },
    sheet: {
      dismiss: 'Бастан',
    },
    sidebar: {
      close: 'Пӯшидан',
      toggle: 'Иваз кардан',
    },
    spinner: {
      label: 'боргирӣ',
    },
    toast: {
      close: 'Бастан',
    },
    toc: {
      title: 'Мундариҷа',
    },
  },
})
