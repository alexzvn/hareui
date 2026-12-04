import { defineLocale } from './defineLocale'

/** Български (`bg`). Keys left out fall back to English. */
export const bg = defineLocale({
  name: 'Български',
  code: 'bg',
  messages: {
    alert: {
      close: 'Затворете',
    },
    alertDialog: {
      close: 'Затворете',
    },
    autocomplete: {
      searchPlaceholder: 'Потърсете…',
    },
    breadcrumbs: {
      label: 'навигационна пътека',
    },
    carousel: {
      dots: 'Изберете слайд за показване',
      goto: 'Отидете на слайд {slide}',
      next: 'Напред',
      prev: 'Назад',
      roledescription: 'карусел',
      slide: 'слайд',
    },
    chainOfThought: {
      active: 'В процес:',
      done: 'Готово:',
      pending: 'Предстои:',
      thinking: 'Мисли…',
      thought: 'Мисъл',
      thoughtFor: 'Мисли {duration}',
    },
    chatAttachment: {
      error: 'Качването не успя',
      failed: 'Качването на {filename} не успя',
      image: 'Прикачено изображение',
      remove: 'Премахнете {filename}',
      uploaded: '{filename} е качен',
      uploading: 'Качване на {filename}',
    },
    chatConversation: {
      label: 'Разговор',
      responseComplete: 'Отговорът е завършен',
      scrollToBottom: 'Превъртете до края',
    },
    chatLoader: {
      label: 'Зареждане на отговор',
    },
    chatMessage: {
      user: 'Вие казахте',
      assistant: 'Асистентът каза',
      system: 'Системата каза',
    },
    chatMessageActions: {
      label: 'Действия със съобщението',
      copy: 'Копирайте',
      copied: 'Копирано',
      like: 'Добър отговор',
      dislike: 'Лош отговор',
      regenerate: 'Генерирайте отново',
      more: 'Още действия',
      edit: 'Редактирайте',
      share: 'Споделете',
    },
    chatSource: {
      source: '{count} източник',
      sources: '{count} източника',
    },
    chatTool: {
      approval: 'Нужно е одобрение:',
      approve: 'Одобрете',
      call: '{count} извикване на инструмент',
      calls: '{count} извиквания на инструменти',
      denied: 'Отказано:',
      deny: 'Откажете',
      failed: 'Неуспешно:',
      running: 'Изпълнява се инструмент:',
      used: 'Използван инструмент:',
    },
    closeButton: {
      close: 'Затворете',
    },
    codeBlock: {
      copy: 'Копирай кода в клипборда',
    },
    comboBox: {
      trigger: 'Показване на опциите',
    },
    commandPalette: {
      back: 'Назад',
      close: 'Затворете',
      noData: 'Няма данни',
      placeholder: 'Въведете команда или потърсете…',
      results: 'Резултати',
    },
    dashboardSidebar: {
      close: 'Затвори',
    },
    dashboardSidebarCollapse: {
      collapse: 'Свий',
      expand: 'Разшири',
    },
    dashboardSidebarToggle: {
      close: 'Затвори',
      open: 'Отвори',
    },
    dragAndDrop: {
      after: 'Пуснете след {item}',
      before: 'Пуснете преди {item}',
      boundary: 'Няма повече места за пускане в тази посока.',
      cancelled: 'Пускането е отменено.',
      expanded: '{item} е разгънат.',
      handle: 'Плъзнете {item}',
      inside: 'Пуснете вътре в {item}',
      instructions: 'Натиснете Enter, за да започнете да влачите.',
      items: {
        one: '{count} елемент',
        other: '{count} елемента',
      },
      movedAfter: '{item} е преместен след {target}.',
      movedBefore: '{item} е преместен преди {target}.',
      movedInside: '{item} е преместен в {target}.',
      noTarget: 'Няма място, където да се пусне.',
      started:
        'Взехте {item}. Натиснете стрелките, за да изберете къде да отиде, Enter за пускане, Escape за отказ.',
      startedMany: {
        one: 'Взехте {count} елемент. Натиснете стрелките, за да изберете къде да отиде, Enter за пускане, Escape за отказ.',
        other:
          'Взехте {count} елемента. Натиснете стрелките, за да изберете къде да отидат, Enter за пускане, Escape за отказ.',
      },
    },
    drawer: {
      close: 'Затворете',
    },
    dropZone: {
      removeFile: 'Премахни {filename}',
    },
    editor: {
      cantMove: 'Блокът не може да бъде преместен',
      moved: 'Блокът е преместен',
      movedDown: 'Блокът е преместен надолу',
      movedUp: 'Блокът е преместен нагоре',
    },
    editorDragHandle: {
      label: 'Плъзнете, за да преместите, щракнете, за да изберете',
    },
    editorMenu: {
      commands: 'Команди',
      loading: 'Зареждане',
      mentions: 'Споменавания',
      noResults: 'Няма резултати',
      results: {
        one: '{count} резултат',
        other: '{count} резултата',
      },
    },
    error: {
      clear: 'Изчисти',
    },
    header: {
      close: 'Затвори',
      open: 'Отвори',
    },
    map: {
      closePopup: 'Затворете изскачащия прозорец',
      cooperativeGesturesMac: 'Използвайте ⌘ + превъртане, за да увеличите картата',
      cooperativeGesturesMobile: 'Използвайте два пръста, за да преместите картата',
      cooperativeGesturesWindows: 'Използвайте Ctrl + превъртане, за да увеличите картата',
      dragInstructions:
        'Натиснете стрелките, за да преместите маркера. Задръжте Shift, за да го преместите по-далеч.',
      draggableMarker: 'маркер, който може да се влачи',
      exitFullscreen: 'Излизане от цял екран',
      fullscreen: 'Преминаване на цял екран',
      label: 'Карта',
      locate: 'Намерете моето местоположение',
      marker: 'Маркер на картата',
      popup: 'Изскачащ прозорец на картата',
      resetBearing: 'Нулиране на посоката към север',
      toggleAttribution: 'Превключване на атрибуцията',
      zoomIn: 'Увеличаване',
      zoomOut: 'Намаляване',
    },
    metric: {
      progress: 'напредък',
    },
    modal: {
      close: 'Затворете',
    },
    numberField: {
      decrement: 'Намаляване',
      increment: 'Увеличаване',
      roledescription: 'числово поле',
    },
    numberStepper: {
      decrement: 'Намаляване',
      increment: 'Увеличаване',
      roledescription: 'числово поле',
    },
    pagination: {
      next: 'Следваща страница',
      nextLabel: 'Напред',
      prev: 'Предишна страница',
      prevLabel: 'Назад',
    },
    pressableFeedback: {
      confirmed: 'Потвърдено',
      holdInstructions: 'Натиснете и задръжте, за да потвърдите',
    },
    promptInput: {
      attach: 'Прикачете файл',
      edit: 'Редактирайте',
      failed: 'Отговорът не успя',
      label: 'Поле за съобщение',
      placeholder: 'Какво искате да знаете?',
      queue: 'Съобщения в опашка',
      queued: 'Съобщението е в опашка',
      remove: 'Премахване от опашката',
      retry: 'Опитайте отново',
      send: 'Изпратете съобщение',
      sendNow: 'Изпратете сега',
      stop: 'Спиране на генерирането',
      stopped: 'Отговорът е спрян',
    },
    richTable: {
      dragColumn: 'Пренаредете',
      noData: 'Няма данни',
      reorderLocked: 'Изчистете сортирането и групирането, за да пренаредите редовете.',
      row: 'Ред {index}',
    },
    sheet: {
      dismiss: 'Затворете',
    },
    sidebar: {
      close: 'Затвори',
      toggle: 'Превключване',
    },
    spinner: {
      label: 'зареждане',
    },
    toast: {
      close: 'Затворете',
    },
    toc: {
      title: 'Съдържание',
    },
  },
})
