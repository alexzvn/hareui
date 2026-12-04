import { defineLocale } from './defineLocale'

/** Українська (`uk`). Keys left out fall back to English. */
export const uk = defineLocale({
  name: 'Українська',
  code: 'uk',
  messages: {
    alert: {
      close: 'Закрити',
    },
    alertDialog: {
      close: 'Закрити',
    },
    autocomplete: {
      searchPlaceholder: 'Пошук…',
    },
    breadcrumbs: {
      label: 'навігаційний ланцюжок',
    },
    carousel: {
      dots: 'Виберіть слайд для відображення',
      goto: 'Перейти до {slide}',
      next: 'Далі',
      prev: 'Назад',
      roledescription: 'карусель',
      slide: 'слайд',
    },
    chainOfThought: {
      active: 'Виконується:',
      done: 'Виконано:',
      pending: 'Очікує:',
      thinking: 'Думаю…',
      thought: 'Міркування',
      thoughtFor: 'Міркував {duration}',
    },
    chatAttachment: {
      error: 'Не вдалося завантажити',
      failed: 'Не вдалося завантажити {filename}',
      image: 'Вкладене зображення',
      remove: 'Видалити {filename}',
      uploaded: '{filename} завантажено',
      uploading: 'Завантаження {filename}',
    },
    chatConversation: {
      label: 'Розмова',
      responseComplete: 'Відповідь готова',
      scrollToBottom: 'Прокрутити донизу',
    },
    chatLoader: {
      label: 'Завантаження відповіді',
    },
    chatMessage: {
      user: 'Ви написали:',
      assistant: 'Асистент написав:',
      system: 'Система написала:',
    },
    chatMessageActions: {
      label: 'Дії з повідомленням',
      copy: 'Копіювати',
      copied: 'Скопійовано',
      like: 'Гарна відповідь',
      dislike: 'Погана відповідь',
      regenerate: 'Згенерувати знову',
      more: 'Більше дій',
      edit: 'Редагувати',
      share: 'Поділитися',
    },
    chatSource: {
      source: '{count} джерело',
      sources: '{count} джерел',
    },
    chatTool: {
      approval: 'Потрібне підтвердження:',
      approve: 'Підтвердити',
      call: '{count} виклик інструмента',
      calls: '{count} викликів інструмента',
      denied: 'Відхилено:',
      deny: 'Відхилити',
      failed: 'Помилка:',
      running: 'Виконується інструмент:',
      used: 'Використано інструмент:',
    },
    closeButton: {
      close: 'Закрити',
    },
    codeBlock: {
      copy: 'Копіювати код у буфер обміну',
    },
    comboBox: {
      trigger: 'Показати варіанти',
    },
    commandPalette: {
      back: 'Назад',
      close: 'Закрити',
      noData: 'Немає даних',
      placeholder: 'Введіть команду або шукайте…',
      results: 'Результати',
    },
    dashboardSidebar: {
      close: 'Закрити бічну панель',
    },
    dashboardSidebarCollapse: {
      collapse: 'Згорнути бічну панель',
      expand: 'Розгорнути бічну панель',
    },
    dashboardSidebarToggle: {
      close: 'Закрити бічну панель',
      open: 'Відкрити бічну панель',
    },
    dragAndDrop: {
      after: 'Перемістити після {item}',
      before: 'Перемістити перед {item}',
      boundary: 'У цьому напрямку більше немає місць для переміщення.',
      cancelled: 'Переміщення скасовано.',
      expanded: '{item} розгорнуто.',
      handle: 'Перетягнути {item}',
      inside: 'Перемістити всередину {item}',
      instructions: 'Натисніть Enter, щоб почати перетягування.',
      items: {
        one: '{count} елемент',
        few: '{count} елементи',
        many: '{count} елементів',
        other: '{count} елемента',
      },
      movedAfter: '{item} переміщено після {target}.',
      movedBefore: '{item} переміщено перед {target}.',
      movedInside: '{item} переміщено всередину {target}.',
      noTarget: 'Немає місця, куди це можна перемістити.',
      started:
        'Взято {item}. Клавішами зі стрілками оберіть місце, Enter — щоб перемістити, Escape — щоб скасувати.',
      startedMany: {
        one: 'Взято {count} елемент. Клавішами зі стрілками оберіть місце, Enter — щоб перемістити, Escape — щоб скасувати.',
        few: 'Взято {count} елементи. Клавішами зі стрілками оберіть місце, Enter — щоб перемістити, Escape — щоб скасувати.',
        many: 'Взято {count} елементів. Клавішами зі стрілками оберіть місце, Enter — щоб перемістити, Escape — щоб скасувати.',
        other:
          'Взято {count} елемента. Клавішами зі стрілками оберіть місце, Enter — щоб перемістити, Escape — щоб скасувати.',
      },
    },
    drawer: {
      close: 'Закрити',
    },
    dropZone: {
      removeFile: 'Видалити {filename}',
    },
    editor: {
      cantMove: 'Не вдається перемістити блок',
      moved: 'Блок переміщено',
      movedDown: 'Блок переміщено вниз',
      movedUp: 'Блок переміщено вгору',
    },
    editorDragHandle: {
      label: 'Перетягніть, щоб перемістити, клацніть, щоб вибрати',
    },
    editorMenu: {
      commands: 'Команди',
      loading: 'Завантаження',
      mentions: 'Згадки',
      noResults: 'Немає результатів',
      results: {
        one: '{count} результат',
        few: '{count} результати',
        many: '{count} результатів',
        other: '{count} результату',
      },
    },
    error: {
      clear: 'Повернутися на головну',
    },
    header: {
      close: 'Закрити меню',
      open: 'Відкрити меню',
    },
    map: {
      closePopup: 'Закрити спливаюче вікно',
      cooperativeGesturesMac: 'Використовуйте ⌘ + прокрутку, щоб масштабувати карту',
      cooperativeGesturesMobile: 'Використовуйте два пальці, щоб переміщувати карту',
      cooperativeGesturesWindows: 'Використовуйте Ctrl + прокрутку, щоб масштабувати карту',
      dragInstructions:
        'Клавішами зі стрілками перемістіть маркер. Утримуйте Shift, щоб перемістити далі.',
      draggableMarker: 'маркер, який можна перетягувати',
      exitFullscreen: 'Вийти з повноекранного режиму',
      fullscreen: 'Перейти в повноекранний режим',
      label: 'Карта',
      locate: 'Знайти моє місцезнаходження',
      marker: 'Маркер на карті',
      popup: 'Спливаюче вікно карти',
      resetBearing: 'Скинути орієнтацію на північ',
      toggleAttribution: 'Перемкнути атрибуцію',
      zoomIn: 'Збільшити',
      zoomOut: 'Зменшити',
    },
    metric: {
      progress: 'прогрес',
    },
    modal: {
      close: 'Закрити',
    },
    numberField: {
      decrement: 'Зменшити',
      increment: 'Збільшити',
      roledescription: 'числове поле',
    },
    numberStepper: {
      decrement: 'Зменшити',
      increment: 'Збільшити',
      roledescription: 'числове поле',
    },
    pagination: {
      next: 'Наступна сторінка',
      nextLabel: 'Далі',
      prev: 'Попередня сторінка',
      prevLabel: 'Назад',
    },
    pressableFeedback: {
      confirmed: 'Підтверджено',
      holdInstructions: 'Натисніть і утримуйте, щоб підтвердити',
    },
    promptInput: {
      attach: 'Прикріпити файл',
      edit: 'Редагувати',
      failed: 'Помилка відповіді',
      label: 'Поле введення повідомлення',
      placeholder: 'Що ви хочете дізнатися?',
      queue: 'Повідомлення в черзі',
      queued: 'Повідомлення додано до черги',
      remove: 'Видалити з черги',
      retry: 'Спробувати ще раз',
      send: 'Надіслати повідомлення',
      sendNow: 'Надіслати зараз',
      stop: 'Зупинити генерування',
      stopped: 'Відповідь зупинено',
    },
    richTable: {
      dragColumn: 'Змінити порядок',
      noData: 'Немає даних',
      reorderLocked: 'Скиньте сортування та групування, щоб змінити порядок рядків.',
      row: 'Рядок {index}',
    },
    sheet: {
      dismiss: 'Відхилити',
    },
    sidebar: {
      close: 'Закрити бічну панель',
      toggle: 'Перемикнути',
    },
    spinner: {
      label: 'завантаження',
    },
    toast: {
      close: 'Закрити',
    },
    toc: {
      title: 'На цій сторінці',
    },
  },
})
