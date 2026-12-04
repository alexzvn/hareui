import { defineLocale } from './defineLocale'

/** Монгол (`mn`). Keys left out fall back to English. */
export const mn = defineLocale({
  name: 'Монгол',
  code: 'mn',
  messages: {
    alert: {
      close: 'Хаах',
    },
    alertDialog: {
      close: 'Хаах',
    },
    autocomplete: {
      searchPlaceholder: 'Хайх…',
    },
    breadcrumbs: {
      label: 'навигацийн зам',
    },
    carousel: {
      dots: 'Харуулах слайдыг сонгоно уу',
      goto: '{slide}-р хуудсанд шилжих',
      next: 'Дараах',
      prev: 'Өмнөх',
      roledescription: 'карусель',
      slide: 'слайд',
    },
    chainOfThought: {
      active: 'Явагдаж байна:',
      done: 'Дууссан:',
      pending: 'Хүлээгдэж буй:',
      thinking: 'Бодож байна…',
      thought: 'Бодсон',
      thoughtFor: '{duration} бодсон',
    },
    chatAttachment: {
      error: 'Байршуулалт амжилтгүй боллоо',
      failed: '{filename} байршуулалт амжилтгүй боллоо',
      image: 'Зургийн хавсралт',
      remove: '{filename} устгах',
      uploaded: '{filename} байршуулагдлаа',
      uploading: '{filename} байршуулж байна',
    },
    chatConversation: {
      label: 'Харилцан яриа',
      responseComplete: 'Хариулт дууслаа',
      scrollToBottom: 'Доош гүйлгэх',
    },
    chatLoader: {
      label: 'Хариулт ачаалж байна',
    },
    chatMessage: {
      user: 'Та хэлсэн',
      assistant: 'Туслах хэлсэн',
      system: 'Систем хэлсэн',
    },
    chatMessageActions: {
      label: 'Мессежийн үйлдлүүд',
      copy: 'Хуулах',
      copied: 'Хуулагдлаа',
      like: 'Сайн хариулт',
      dislike: 'Муу хариулт',
      regenerate: 'Дахин үүсгэх',
      more: 'Бусад үйлдлүүд',
      edit: 'Засах',
      share: 'Хуваалцах',
    },
    chatSource: {
      source: '{count} эх сурвалж',
      sources: '{count} эх сурвалж',
    },
    chatTool: {
      approval: 'Зөвшөөрөл шаардлагатай:',
      approve: 'Зөвшөөрөх',
      call: '{count} хэрэгслийн дуудалт',
      calls: '{count} хэрэгслийн дуудалт',
      denied: 'Татгалзсан:',
      deny: 'Татгалзах',
      failed: 'Амжилтгүй:',
      running: 'Хэрэгсэл ажиллаж байна:',
      used: 'Ашигласан хэрэгсэл:',
    },
    closeButton: {
      close: 'Хаах',
    },
    codeBlock: {
      copy: 'Кодыг санах ойд хуулах',
    },
    comboBox: {
      trigger: 'Сонголтуудыг харуулах',
    },
    commandPalette: {
      back: 'Буцах',
      close: 'Хаах',
      noData: 'Мэдээлэл байхгүй',
      placeholder: 'Комманд бичих эсвэл хайлт хийх…',
      results: 'Үр дүн',
    },
    dashboardSidebar: {
      close: 'Хажуугийн самбарыг хаах',
    },
    dashboardSidebarCollapse: {
      collapse: 'Хажуугийн самбарыг хураах',
      expand: 'Хажуугийн самбарыг дэлгэх',
    },
    dashboardSidebarToggle: {
      close: 'Хажуугийн самбарыг хаах',
      open: 'Хажуугийн самбарыг нээх',
    },
    dragAndDrop: {
      after: '{item}-ийн ард буулгах',
      before: '{item}-ийн өмнө буулгах',
      boundary: 'Энэ чиглэлд буулгах өөр газар алга.',
      cancelled: 'Буулгахыг цуцаллаа.',
      expanded: '{item} дэлгэгдлээ.',
      handle: '{item}-ийг чирэх',
      inside: '{item}-ийн дотор буулгах',
      instructions: 'Чирэлт эхлүүлэхийн тулд Enter дарна уу.',
      items: {
        one: '{count} зүйл',
        other: '{count} зүйл',
      },
      movedAfter: '{item}-ийг {target}-ийн ард зөөлөө.',
      movedBefore: '{item}-ийг {target}-ийн өмнө зөөлөө.',
      movedInside: '{item}-ийг {target}-ийн дотор зөөлөө.',
      noTarget: 'Буулгах газар алга.',
      started:
        '{item}-ийг авлаа. Сумны товчлуураар газраа сонгоод, Enter-ээр буулгаж, Escape-ээр цуцална уу.',
      startedMany: {
        one: '{count} зүйлийг авлаа. Сумны товчлуураар газраа сонгоод, Enter-ээр буулгаж, Escape-ээр цуцална уу.',
        other:
          '{count} зүйлийг авлаа. Сумны товчлуураар газруудаа сонгоод, Enter-ээр буулгаж, Escape-ээр цуцална уу.',
      },
    },
    drawer: {
      close: 'Хаах',
    },
    dropZone: {
      removeFile: '{filename} устгах',
    },
    editor: {
      cantMove: 'Блокийг зөөх боломжгүй',
      moved: 'Блок зөөгдлөө',
      movedDown: 'Блокийг доош зөөлөө',
      movedUp: 'Блокийг дээш зөөлөө',
    },
    editorDragHandle: {
      label: 'Зөөхийн тулд чирнэ үү, сонгохын тулд дарна уу',
    },
    editorMenu: {
      commands: 'Командууд',
      loading: 'Ачаалж байна',
      mentions: 'Дурдалтууд',
      noResults: 'Үр дүн алга',
      results: {
        one: '{count} үр дүн',
        other: '{count} үр дүн',
      },
    },
    error: {
      clear: 'Нүүр хуудас руу буцах',
    },
    header: {
      close: 'Цэсийг хаах',
      open: 'Цэсийг нээх',
    },
    map: {
      closePopup: 'Попапыг хаах',
      cooperativeGesturesMac: 'Газрын зургийг томруулахдаа ⌘ + гүйлгэх ашиглана уу',
      cooperativeGesturesMobile: 'Газрын зургийг зөөхдөө хоёр хурууг ашиглана уу',
      cooperativeGesturesWindows: 'Газрын зургийг томруулахдаа Ctrl + гүйлгэх ашиглана уу',
      dragInstructions:
        'Маркерыг зөөхийн тулд сумны товчлуурууд дарна уу. Илүү холдуулах бол Shift-ийг барина уу.',
      draggableMarker: 'чирж болох маркер',
      exitFullscreen: 'Бүтэн дэлгэцээс гарах',
      fullscreen: 'Бүтэн дэлгэц рүү орох',
      label: 'Газрын зураг',
      locate: 'Миний байршлыг олох',
      marker: 'Газрын зургийн маркер',
      popup: 'Газрын зургийн попап',
      resetBearing: 'Чиглэлийг хойд тал руу буцаах',
      toggleAttribution: 'Эх сурвалжийн мэдээллийг харуулах/нуух',
      zoomIn: 'Томруулах',
      zoomOut: 'Жижигрүүлэх',
    },
    metric: {
      progress: 'явц',
    },
    modal: {
      close: 'Хаах',
    },
    numberField: {
      decrement: 'Хасах',
      increment: 'Нэмэх',
      roledescription: 'тоон талбар',
    },
    numberStepper: {
      decrement: 'Хасах',
      increment: 'Нэмэх',
      roledescription: 'тоон талбар',
    },
    pagination: {
      next: 'Дараах хуудас',
      nextLabel: 'Дараах',
      prev: 'Өмнөх хуудас',
      prevLabel: 'Өмнөх',
    },
    pressableFeedback: {
      confirmed: 'Баталгаажлаа',
      holdInstructions: 'Баталгаажуулахын тулд дарж удаан барина уу',
    },
    promptInput: {
      attach: 'Файл хавсаргах',
      edit: 'Засах',
      failed: 'Хариулт амжилтгүй боллоо',
      label: 'Мессеж оруулах хэсэг',
      placeholder: 'Та юу мэдмээр байна вэ?',
      queue: 'Дарааллын мессежүүд',
      queued: 'Мессеж дараалалд орлоо',
      remove: 'Дараалалаас хасах',
      retry: 'Дахин оролдох',
      send: 'Мессеж илгээх',
      sendNow: 'Одоо илгээх',
      stop: 'Үүсгэхийг зогсоох',
      stopped: 'Хариулт зогслоо',
    },
    richTable: {
      dragColumn: 'Дахин эрэмбэлэх',
      noData: 'Мэдээлэл байхгүй',
      reorderLocked: 'Мөрийг дахин эрэмбэлэхийн тулд эрэмбэлэлт болон бүлэглэлтийг цэвэрлэнэ үү.',
      row: '{index}-р мөр',
    },
    sheet: {
      dismiss: 'Хаах',
    },
    sidebar: {
      close: 'Хажуугийн самбарыг хаах',
      toggle: 'Сэлгэх',
    },
    spinner: {
      label: 'ачаалж байна',
    },
    toast: {
      close: 'Хаах',
    },
    toc: {
      title: 'Энэ хуудсанд',
    },
  },
})
