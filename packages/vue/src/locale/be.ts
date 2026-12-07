import { defineLocale } from './defineLocale'

/** Беларуская (`be`). Keys left out fall back to English. */
export const be = defineLocale({
  name: 'Беларуская',
  code: 'be',
  messages: {
    alert: {
      close: 'Закрыць',
    },
    alertDialog: {
      close: 'Закрыць',
    },
    autocomplete: {
      searchPlaceholder: 'Пошук…',
    },
    breadcrumbs: {
      label: 'навігацыйны ланцужок',
    },
    carousel: {
      dots: 'Выберыце слайд для адлюстравання',
      goto: 'Перайсці да {slide}',
      next: 'Далей',
      prev: 'Назад',
      roledescription: 'карусель',
      slide: 'слайд',
    },
    chainOfThought: {
      active: 'Выконваецца:',
      done: 'Выканана:',
      pending: 'Чакае:',
      thinking: 'Думаю…',
      thought: 'Думка',
      thoughtFor: 'Думаў {duration}',
    },
    chatAttachment: {
      error: 'Памылка загрузкі',
      failed: 'Не ўдалося загрузіць {filename}',
      image: 'Вложанне-малюнак',
      remove: 'Выдаліць {filename}',
      uploaded: '{filename} загружаны',
      uploading: 'Загрузка {filename}',
    },
    chatConversation: {
      label: 'Размова',
      responseComplete: 'Адказ завершаны',
      scrollToBottom: 'Пракруціць уніз',
    },
    chatLoader: {
      label: 'Загрузка адказу',
    },
    chatMessage: {
      user: 'Вы сказалі',
      assistant: 'Памочнік сказаў',
      system: 'Сістэма сказала',
    },
    chatMessageActions: {
      label: 'Дзеянні з паведамленнем',
      copy: 'Скапіяваць',
      copied: 'Скапіявана',
      like: 'Добры адказ',
      dislike: 'Дрэнны адказ',
      regenerate: 'Перагенерыраваць',
      more: 'Іншыя дзеянні',
      edit: 'Рэдагаваць',
      share: 'Падзяліцца',
    },
    chatSource: {
      source: '{count} крыніца',
      sources: '{count} крыніц',
    },
    chatTool: {
      approval: 'Патрабуецца пацвярджэнне:',
      approve: 'Пацвердзіць',
      call: '{count} выклік інструмента',
      calls: '{count} выклікаў інструментаў',
      denied: 'Адхілена:',
      deny: 'Адхіліць',
      failed: 'Памылка:',
      running: 'Інструмент працуе:',
      used: 'Выкарыстаны інструмент:',
    },
    closeButton: {
      close: 'Закрыць',
    },
    codeBlock: {
      copy: 'Скапіяваць код у буфер абмену',
    },
    comboBox: {
      trigger: 'Паказаць варыянты',
    },
    commandPalette: {
      back: 'Назад',
      close: 'Закрыць',
      noData: 'Няма даных',
      placeholder: 'Увядзіце каманду або выканайце пошук…',
      results: 'Вынікі',
    },
    dashboardSidebar: {
      close: 'Закрыць бакавую панэль',
    },
    dashboardSidebarCollapse: {
      collapse: 'Згарнуць бакавую панэль',
      expand: 'Разгарнуць бакавую панэль',
    },
    dashboardSidebarToggle: {
      close: 'Закрыць бакавую панэль',
      open: 'Адкрыць бакавую панэль',
    },
    dragAndDrop: {
      after: 'Адпусціць пасля {item}',
      before: 'Адпусціць перад {item}',
      boundary: 'У гэтым напрамку больш няма месцаў для адпускання.',
      cancelled: 'Адпусканне скасавана.',
      expanded: '{item} разгорнуты.',
      handle: 'Перацягнуць {item}',
      inside: 'Адпусціць унутры {item}',
      instructions: 'Націсніце Enter, каб пачаць перацягванне.',
      items: {
        one: '{count} элемент',
        few: '{count} элементы',
        many: '{count} элементаў',
        other: '{count} элемента',
      },
      movedAfter: '{item} перамешчаны пасля {target}.',
      movedBefore: '{item} перамешчаны перад {target}.',
      movedInside: '{item} перамешчаны ў {target}.',
      noTarget: 'Няма месца, куды можна адпусціць.',
      started:
        'Узяты {item}. Націскайце клавішы са стрэлкамі, каб выбраць месца, Enter — каб адпусціць, Escape — каб скасаваць.',
      startedMany: {
        one: 'Узяты {count} элемент. Націскайце клавішы са стрэлкамі, каб выбраць месца, Enter — каб адпусціць, Escape — каб скасаваць.',
        few: 'Узята {count} элементы. Націскайце клавішы са стрэлкамі, каб выбраць месцы, Enter — каб адпусціць, Escape — каб скасаваць.',
        many: 'Узята {count} элементаў. Націскайце клавішы са стрэлкамі, каб выбраць месцы, Enter — каб адпусціць, Escape — каб скасаваць.',
        other:
          'Узята {count} элемента. Націскайце клавішы са стрэлкамі, каб выбраць месцы, Enter — каб адпусціць, Escape — каб скасаваць.',
      },
    },
    drawer: {
      close: 'Закрыць',
    },
    dropZone: {
      removeFile: 'Выдаліць {filename}',
    },
    editor: {
      cantMove: 'Не ўдаецца перамясціць блок',
      moved: 'Блок перамешчаны',
      movedDown: 'Блок перамешчаны ўніз',
      movedUp: 'Блок перамешчаны ўверх',
    },
    editorDragHandle: {
      label: 'Перацягніце, каб перамясціць, націсніце, каб выбраць',
    },
    editorMenu: {
      commands: 'Каманды',
      loading: 'Загрузка',
      mentions: 'Згадванні',
      noResults: 'Няма вынікаў',
      results: {
        one: '{count} вынік',
        few: '{count} вынікі',
        many: '{count} вынікаў',
        other: '{count} выніку',
      },
    },
    error: {
      clear: 'Вярнуцца на галоўную',
    },
    header: {
      close: 'Закрыць меню',
      open: 'Адкрыць меню',
    },
    map: {
      closePopup: 'Закрыць усплывальнае акно',
      cooperativeGesturesMac: 'Каб змяніць маштаб карты, выкарыстоўвайце ⌘ + пракрутку',
      cooperativeGesturesMobile: 'Каб перамясціць карту, выкарыстоўвайце два пальцы',
      cooperativeGesturesWindows: 'Каб змяніць маштаб карты, выкарыстоўвайце Ctrl + пракрутку',
      dragInstructions:
        'Націскайце клавішы са стрэлкамі, каб перамясціць маркер. Утрымлівайце Shift, каб перамясціць яго далей.',
      draggableMarker: 'маркер, які можна перацягваць',
      exitFullscreen: 'Выйсці з поўнаэкраннага рэжыму',
      fullscreen: 'Перайсці ў поўнаэкранны рэжым',
      label: 'Карта',
      locate: 'Знайсці маё месцазнаходжанне',
      marker: 'Маркер на карце',
      popup: 'Усплывальнае акно карты',
      resetBearing: 'Скінуць напрамак на поўнач',
      toggleAttribution: 'Пераключыць атрыбуцыю',
      zoomIn: 'Павялічыць',
      zoomOut: 'Паменшыць',
    },
    metric: {
      progress: 'прагрэс',
    },
    modal: {
      close: 'Закрыць',
    },
    numberField: {
      decrement: 'Паменшыць',
      increment: 'Павялічыць',
      roledescription: 'лікавае поле',
    },
    numberStepper: {
      decrement: 'Паменшыць',
      increment: 'Павялічыць',
      roledescription: 'лікавае поле',
    },
    pagination: {
      next: 'Наступная старонка',
      nextLabel: 'Далей',
      prev: 'Папярэдняя старонка',
      prevLabel: 'Назад',
    },
    pressableFeedback: {
      confirmed: 'Пацверджана',
      holdInstructions: 'Націсніце і ўтрымлівайце, каб пацвердзіць',
    },
    promptInput: {
      attach: 'Прыкрэпіць файл',
      edit: 'Рэдагаваць',
      failed: 'Адказ не атрыманы',
      label: 'Поле ўводу паведамлення',
      placeholder: 'Што вы хочаце ведаць?',
      queue: 'Паведамленні ў чарзе',
      queued: 'Паведамленне ў чарзе',
      remove: 'Выдаліць з чаргі',
      retry: 'Паспрабаваць зноў',
      send: 'Адправіць паведамленне',
      sendNow: 'Адправіць зараз',
      stop: 'Спыніць генерацыю',
      stopped: 'Адказ спынены',
    },
    richTable: {
      dragColumn: 'Змяніць парадак',
      noData: 'Няма даных',
      reorderLocked: 'Ачысціце сартаванне і групаванне, каб змяніць парадак радкоў.',
      row: 'Радок {index}',
    },
    sheet: {
      dismiss: 'Закрыць',
    },
    sidebar: {
      close: 'Закрыць бакавую панэль',
      toggle: 'Пераключыць',
    },
    spinner: {
      label: 'загрузка',
    },
    toast: {
      close: 'Закрыць',
    },
    toc: {
      title: 'На гэтай старонцы',
    },
  },
})
