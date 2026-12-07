import { defineLocale } from './defineLocale'

/** Русский (`ru`). Keys left out fall back to English. */
export const ru = defineLocale({
  name: 'Русский',
  code: 'ru',
  messages: {
    alert: {
      close: 'Закрыть',
    },
    alertDialog: {
      close: 'Закрыть',
    },
    autocomplete: {
      searchPlaceholder: 'Поиск…',
    },
    breadcrumbs: {
      label: 'навигационная цепочка',
    },
    carousel: {
      dots: 'Выберите слайд для отображения',
      goto: 'Перейти к {slide}',
      next: 'Далее',
      prev: 'Назад',
      roledescription: 'карусель',
      slide: 'слайд',
    },
    chainOfThought: {
      active: 'Выполняется:',
      done: 'Готово:',
      pending: 'Ожидает:',
      thinking: 'Думаю…',
      thought: 'Мысль',
      thoughtFor: 'Думал {duration}',
    },
    chatAttachment: {
      error: 'Ошибка загрузки',
      failed: 'Не удалось загрузить {filename}',
      image: 'Вложение-изображение',
      remove: 'Удалить {filename}',
      uploaded: '{filename} загружен',
      uploading: 'Загрузка {filename}',
    },
    chatConversation: {
      label: 'Беседа',
      responseComplete: 'Ответ завершён',
      scrollToBottom: 'Прокрутить вниз',
    },
    chatLoader: {
      label: 'Загрузка ответа',
    },
    chatMessage: {
      user: 'Вы написали',
      assistant: 'Ассистент написал',
      system: 'Система написала',
    },
    chatMessageActions: {
      label: 'Действия с сообщением',
      copy: 'Копировать',
      copied: 'Скопировано',
      like: 'Хороший ответ',
      dislike: 'Плохой ответ',
      regenerate: 'Сгенерировать заново',
      more: 'Другие действия',
      edit: 'Изменить',
      share: 'Поделиться',
    },
    chatSource: {
      source: '{count} источник',
      sources: '{count} источников',
    },
    chatTool: {
      approval: 'Нужно подтверждение:',
      approve: 'Подтвердить',
      call: '{count} вызов инструмента',
      calls: '{count} вызовов инструментов',
      denied: 'Отклонено:',
      deny: 'Отклонить',
      failed: 'Ошибка:',
      running: 'Выполняется инструмент:',
      used: 'Использован инструмент:',
    },
    closeButton: {
      close: 'Закрыть',
    },
    codeBlock: {
      copy: 'Скопировать код в буфер обмена',
    },
    comboBox: {
      trigger: 'Показать варианты',
    },
    commandPalette: {
      back: 'Назад',
      close: 'Закрыть',
      noData: 'Нет данных',
      placeholder: 'Введите команду или выполните поиск…',
      results: 'Результаты',
    },
    dashboardSidebar: {
      close: 'Закрыть боковую панель',
    },
    dashboardSidebarCollapse: {
      collapse: 'Свернуть боковую панель',
      expand: 'Развернуть боковую панель',
    },
    dashboardSidebarToggle: {
      close: 'Закрыть боковую панель',
      open: 'Открыть боковую панель',
    },
    dragAndDrop: {
      after: 'Переместить после {item}',
      before: 'Переместить перед {item}',
      boundary: 'В этом направлении больше нет мест для перемещения.',
      cancelled: 'Перемещение отменено.',
      expanded: '{item} развёрнут.',
      handle: 'Перетащить {item}',
      inside: 'Переместить внутрь {item}',
      instructions: 'Нажмите Enter, чтобы начать перетаскивание.',
      items: {
        one: '{count} элемент',
        few: '{count} элемента',
        many: '{count} элементов',
        other: '{count} элемента',
      },
      movedAfter: '{item} перемещён после {target}.',
      movedBefore: '{item} перемещён перед {target}.',
      movedInside: '{item} перемещён в {target}.',
      noTarget: 'Нет места, куда можно переместить элемент.',
      started:
        'Взят элемент {item}. Стрелками выберите место, Enter — переместить, Escape — отменить.',
      startedMany: {
        one: 'Взят элемент: {count}. Стрелками выберите место, Enter — переместить, Escape — отменить.',
        few: 'Взяты элементы: {count}. Стрелками выберите место, Enter — переместить, Escape — отменить.',
        many: 'Взято элементов: {count}. Стрелками выберите место, Enter — переместить, Escape — отменить.',
        other:
          'Взято элемента: {count}. Стрелками выберите место, Enter — переместить, Escape — отменить.',
      },
    },
    drawer: {
      close: 'Закрыть',
    },
    dropZone: {
      removeFile: 'Удалить {filename}',
    },
    editor: {
      cantMove: 'Не удаётся переместить блок',
      moved: 'Блок перемещён',
      movedDown: 'Блок перемещён вниз',
      movedUp: 'Блок перемещён вверх',
    },
    editorDragHandle: {
      label: 'Перетащите, чтобы переместить, нажмите, чтобы выбрать',
    },
    editorMenu: {
      commands: 'Команды',
      loading: 'Загрузка',
      mentions: 'Упоминания',
      noResults: 'Нет результатов',
      results: {
        one: '{count} результат',
        few: '{count} результата',
        many: '{count} результатов',
        other: '{count} результата',
      },
    },
    error: {
      clear: 'Вернуться на главную',
    },
    header: {
      close: 'Закрыть меню',
      open: 'Открыть меню',
    },
    map: {
      closePopup: 'Закрыть всплывающее окно',
      cooperativeGesturesMac: 'Используйте ⌘ + прокрутку, чтобы масштабировать карту',
      cooperativeGesturesMobile: 'Используйте два пальца, чтобы перемещать карту',
      cooperativeGesturesWindows: 'Используйте Ctrl + прокрутку, чтобы масштабировать карту',
      dragInstructions:
        'Стрелками перемещайте маркер. Удерживайте Shift, чтобы переместить его дальше.',
      draggableMarker: 'перетаскиваемый маркер',
      exitFullscreen: 'Выйти из полноэкранного режима',
      fullscreen: 'Перейти в полноэкранный режим',
      label: 'Карта',
      locate: 'Найти моё местоположение',
      marker: 'Маркер на карте',
      popup: 'Всплывающее окно карты',
      resetBearing: 'Сбросить направление на север',
      toggleAttribution: 'Переключить атрибуцию',
      zoomIn: 'Увеличить',
      zoomOut: 'Уменьшить',
    },
    metric: {
      progress: 'прогресс',
    },
    modal: {
      close: 'Закрыть',
    },
    numberField: {
      decrement: 'Уменьшить',
      increment: 'Увеличить',
      roledescription: 'числовое поле',
    },
    numberStepper: {
      decrement: 'Уменьшить',
      increment: 'Увеличить',
      roledescription: 'числовое поле',
    },
    pagination: {
      next: 'Следующая страница',
      nextLabel: 'Далее',
      prev: 'Предыдущая страница',
      prevLabel: 'Назад',
    },
    pressableFeedback: {
      confirmed: 'Подтверждено',
      holdInstructions: 'Нажмите и удерживайте, чтобы подтвердить',
    },
    promptInput: {
      attach: 'Прикрепить файл',
      edit: 'Изменить',
      failed: 'Ошибка ответа',
      label: 'Ввод сообщения',
      placeholder: 'Что вы хотите узнать?',
      queue: 'Сообщения в очереди',
      queued: 'Сообщение добавлено в очередь',
      remove: 'Удалить из очереди',
      retry: 'Повторить попытку',
      send: 'Отправить сообщение',
      sendNow: 'Отправить сейчас',
      stop: 'Остановить генерацию',
      stopped: 'Ответ остановлен',
    },
    richTable: {
      dragColumn: 'Изменить порядок',
      noData: 'Нет данных',
      reorderLocked: 'Сбросьте сортировку и группировку, чтобы изменить порядок строк.',
      row: 'Строка {index}',
    },
    sheet: {
      dismiss: 'Закрыть',
    },
    sidebar: {
      close: 'Закрыть боковую панель',
      toggle: 'Переключить',
    },
    spinner: {
      label: 'загрузка',
    },
    toast: {
      close: 'Закрыть',
    },
    toc: {
      title: 'На этой странице',
    },
  },
})
