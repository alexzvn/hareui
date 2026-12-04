import { defineLocale } from './defineLocale'

/** ქართული (`ka`). Keys left out fall back to English. */
export const ka = defineLocale({
  name: 'ქართული',
  code: 'ka',
  messages: {
    alert: {
      close: 'დახურვა',
    },
    alertDialog: {
      close: 'დახურვა',
    },
    autocomplete: {
      searchPlaceholder: 'ძიება…',
    },
    breadcrumbs: {
      label: 'ნავიგაციის ბილიკი',
    },
    carousel: {
      dots: 'აირჩიეთ სლაიდი საჩვენებლად',
      goto: 'გადასვლა სლაიდ {slide}-ზე',
      next: 'შემდეგი',
      prev: 'წინა',
      roledescription: 'კარუსელი',
      slide: 'სლაიდი',
    },
    chainOfThought: {
      active: 'მიმდინარე:',
      done: 'დასრულებული:',
      pending: 'მოლოდინში:',
      thinking: 'ფიქრობს…',
      thought: 'ფიქრი',
      thoughtFor: 'ფიქრობდა {duration}',
    },
    chatAttachment: {
      error: 'ატვირთვა ვერ შესრულდა',
      failed: '{filename}-ის ატვირთვა ვერ შესრულდა',
      image: 'სურათის დანართი',
      remove: '{filename}-ის წაშლა',
      uploaded: '{filename} აიტვირთა',
      uploading: 'იტვირთება {filename}',
    },
    chatConversation: {
      label: 'საუბარი',
      responseComplete: 'პასუხი დასრულდა',
      scrollToBottom: 'ქვემოთ გადახვევა',
    },
    chatLoader: {
      label: 'პასუხი იტვირთება',
    },
    chatMessage: {
      user: 'თქვენ თქვით:',
      assistant: 'ასისტენტმა თქვა:',
      system: 'სისტემამ თქვა:',
    },
    chatMessageActions: {
      label: 'შეტყობინების მოქმედებები',
      copy: 'კოპირება',
      copied: 'დაკოპირებულია',
      like: 'კარგი პასუხი',
      dislike: 'ცუდი პასუხი',
      regenerate: 'თავიდან გენერირება',
      more: 'სხვა მოქმედებები',
      edit: 'რედაქტირება',
      share: 'გაზიარება',
    },
    chatSource: {
      source: '{count} წყარო',
      sources: '{count} წყარო',
    },
    chatTool: {
      approval: 'საჭიროა დადასტურება:',
      approve: 'დადასტურება',
      call: '{count} ინსტრუმენტის გამოძახება',
      calls: '{count} ინსტრუმენტის გამოძახება',
      denied: 'უარყოფილია:',
      deny: 'უარყოფა',
      failed: 'ვერ შესრულდა:',
      running: 'ინსტრუმენტი მუშაობს:',
      used: 'გამოყენებული ინსტრუმენტი:',
    },
    closeButton: {
      close: 'დახურვა',
    },
    codeBlock: {
      copy: 'კოდის კოპირება ბუფერში',
    },
    comboBox: {
      trigger: 'ვარიანტების ჩვენება',
    },
    commandPalette: {
      back: 'უკან',
      close: 'დახურვა',
      noData: 'მონაცემები არ არის',
      placeholder: 'ჩაწერეთ ბრძანება ან ძიება…',
      results: 'შედეგები',
    },
    dashboardSidebar: {
      close: 'გვერდითი ზოლის დახურვა',
    },
    dashboardSidebarCollapse: {
      collapse: 'გვერდითი ზოლის ჩაკეცვა',
      expand: 'გვერდითი ზოლის გაშლა',
    },
    dashboardSidebarToggle: {
      close: 'გვერდითი ზოლის დახურვა',
      open: 'გვერდითი ზოლის გახსნა',
    },
    dragAndDrop: {
      after: 'ჩაგდება {item}-ის შემდეგ',
      before: 'ჩაგდება {item}-ის წინ',
      boundary: 'ამ მიმართულებით ჩაგდების სხვა ადგილი აღარ არის.',
      cancelled: 'ჩაგდება გაუქმდა.',
      expanded: '{item} გაიშალა.',
      handle: '{item}-ის გადატანა',
      inside: 'ჩაგდება {item}-ის შიგნით',
      instructions: 'დააჭირეთ Enter-ს გადატანის დასაწყებად.',
      items: {
        one: '{count} ელემენტი',
        other: '{count} ელემენტი',
      },
      movedAfter: '{item} გადატანილია {target}-ის შემდეგ.',
      movedBefore: '{item} გადატანილია {target}-ის წინ.',
      movedInside: '{item} გადატანილია {target}-ის შიგნით.',
      noTarget: 'ჩასაგდები ადგილი არ არის.',
      started:
        'აიღეთ {item}. ისრის ღილაკებით აირჩიეთ ადგილი, Enter-ით ჩააგდეთ, Escape-ით გააუქმეთ.',
      startedMany: {
        one: 'აიღეთ {count} ელემენტი. ისრის ღილაკებით აირჩიეთ ადგილი, Enter-ით ჩააგდეთ, Escape-ით გააუქმეთ.',
        other:
          'აიღეთ {count} ელემენტი. ისრის ღილაკებით აირჩიეთ ადგილი, Enter-ით ჩააგდეთ, Escape-ით გააუქმეთ.',
      },
    },
    drawer: {
      close: 'დახურვა',
    },
    dropZone: {
      removeFile: 'მოაშორე {filename}',
    },
    editor: {
      cantMove: 'ბლოკის გადატანა შეუძლებელია',
      moved: 'ბლოკი გადატანილია',
      movedDown: 'ბლოკი ქვემოთ გადატანილია',
      movedUp: 'ბლოკი ზემოთ გადატანილია',
    },
    editorDragHandle: {
      label: 'გადასატანად ჩავლებით, ასარჩევად დააწკაპუნეთ',
    },
    editorMenu: {
      commands: 'ბრძანებები',
      loading: 'იტვირთება',
      mentions: 'მოხსენიებები',
      noResults: 'შედეგები არ არის',
      results: {
        one: '{count} შედეგი',
        other: '{count} შედეგი',
      },
    },
    error: {
      clear: 'მთავარზე დაბრუნება',
    },
    header: {
      close: 'მენიუს დახურვა',
      open: 'მენიუს გახსნა',
    },
    map: {
      closePopup: 'ამომხტარი ფანჯრის დახურვა',
      cooperativeGesturesMac: 'რუკის გასადიდებლად გამოიყენეთ ⌘ + გადახვევა',
      cooperativeGesturesMobile: 'რუკის გადასატანად გამოიყენეთ ორი თითი',
      cooperativeGesturesWindows: 'რუკის გასადიდებლად გამოიყენეთ Ctrl + გადახვევა',
      dragInstructions:
        'მარკერის გადასატანად გამოიყენეთ ისრის ღილაკები. Shift-ის დაჭერით გადაანაცვლებთ უფრო შორს.',
      draggableMarker: 'გადასატანი მარკერი',
      exitFullscreen: 'სრულ ეკრანზე გამოსვლა',
      fullscreen: 'სრულ ეკრანზე გადასვლა',
      label: 'რუკა',
      locate: 'ჩემი ადგილმდებარეობის პოვნა',
      marker: 'რუკის მარკერი',
      popup: 'რუკის ამომხტარი ფანჯარა',
      resetBearing: 'მიმართულების ჩრდილოეთზე დაყენება',
      toggleAttribution: 'ავტორობის ჩვენება/დამალვა',
      zoomIn: 'გადიდება',
      zoomOut: 'შემცირება',
    },
    metric: {
      progress: 'პროგრესი',
    },
    modal: {
      close: 'დახურვა',
    },
    numberField: {
      decrement: 'დაკლება',
      increment: 'დამატება',
      roledescription: 'რიცხვითი ველი',
    },
    numberStepper: {
      decrement: 'დაკლება',
      increment: 'დამატება',
      roledescription: 'რიცხვითი ველი',
    },
    pagination: {
      next: 'შემდეგი გვერდი',
      nextLabel: 'შემდეგი',
      prev: 'წინა გვერდი',
      prevLabel: 'წინა',
    },
    pressableFeedback: {
      confirmed: 'დადასტურებულია',
      holdInstructions: 'დააჭირეთ და დაიჭირეთ დასადასტურებლად',
    },
    promptInput: {
      attach: 'ფაილის მიმაგრება',
      edit: 'რედაქტირება',
      failed: 'პასუხი ვერ შესრულდა',
      label: 'შეტყობინების ველი',
      placeholder: 'რის შესახებ გსურთ შეტყობინება?',
      queue: 'რიგში მდგომი შეტყობინებები',
      queued: 'შეტყობინება რიგში დაემატა',
      remove: 'რიგიდან წაშლა',
      retry: 'ხელახლა ცდა',
      send: 'შეტყობინების გაგზავნა',
      sendNow: 'ახლავე გაგზავნა',
      stop: 'გენერირების შეწყვეტა',
      stopped: 'პასუხი შეწყდა',
    },
    richTable: {
      dragColumn: 'თანმიმდევრობის შეცვლა',
      noData: 'მონაცემები არ არის',
      reorderLocked: 'მწკრივების თანმიმდევრობის შესაცვლელად მოხსენით დალაგება და დაჯგუფება.',
      row: 'მწკრივი {index}',
    },
    sheet: {
      dismiss: 'დახურვა',
    },
    sidebar: {
      close: 'გვერდითი ზოლის დახურვა',
      toggle: 'გადართვა',
    },
    spinner: {
      label: 'იტვირთება',
    },
    toast: {
      close: 'დახურვა',
    },
    toc: {
      title: 'ამ გვერდზე',
    },
  },
})
