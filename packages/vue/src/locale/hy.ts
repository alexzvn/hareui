import { defineLocale } from './defineLocale'

/** Հայերեն (`hy`). Keys left out fall back to English. */
export const hy = defineLocale({
  name: 'Հայերեն',
  code: 'hy',
  messages: {
    alert: {
      close: 'Փակել',
    },
    alertDialog: {
      close: 'Փակել',
    },
    autocomplete: {
      searchPlaceholder: 'Որոնում…',
    },
    breadcrumbs: {
      label: 'նավիգացիոն ուղի',
    },
    carousel: {
      dots: 'Ընտրեք ցուցադրելու սլայդը',
      goto: 'Անցնել {slide}-ին',
      next: 'Առաջ',
      prev: 'Հետ',
      roledescription: 'կարուսել',
      slide: 'սլայդ',
    },
    chainOfThought: {
      active: 'Ընթացքում է:',
      done: 'Ավարտված է:',
      pending: 'Սպասման մեջ է:',
      thinking: 'Մտածում է…',
      thought: 'Մտածում',
      thoughtFor: 'Մտածել է {duration}',
    },
    chatAttachment: {
      error: 'Բեռնումը ձախողվեց',
      failed: '{filename}-ի բեռնումը ձախողվեց',
      image: 'Պատկերի կցորդ',
      remove: 'Հեռացնել {filename}-ը',
      uploaded: '{filename}-ը բեռնված է',
      uploading: 'Բեռնվում է {filename}-ը',
    },
    chatConversation: {
      label: 'Զրույց',
      responseComplete: 'Պատասխանն ավարտված է',
      scrollToBottom: 'Ոլորել դեպի ներքև',
    },
    chatLoader: {
      label: 'Պատասխանը բեռնվում է',
    },
    chatMessage: {
      user: 'Դուք ասացիք․',
      assistant: 'Օգնականն ասաց․',
      system: 'Համակարգն ասաց․',
    },
    chatMessageActions: {
      label: 'Հաղորդագրության գործողություններ',
      copy: 'Պատճենել',
      copied: 'Պատճենված է',
      like: 'Լավ պատասխան',
      dislike: 'Վատ պատասխան',
      regenerate: 'Նորից գեներացնել',
      more: 'Այլ գործողություններ',
      edit: 'Խմբագրել',
      share: 'Կիսվել',
    },
    chatSource: {
      source: '{count} աղբյուր',
      sources: '{count} աղբյուր',
    },
    chatTool: {
      approval: 'Հաստատում է պահանջվում․',
      approve: 'Հաստատել',
      call: '{count} գործիքի կանչ',
      calls: '{count} գործիքի կանչ',
      denied: 'Մերժված է․',
      deny: 'Մերժել',
      failed: 'Ձախողված է․',
      running: 'Գործիքն աշխատում է․',
      used: 'Օգտագործված գործիք․',
    },
    closeButton: {
      close: 'Փակել',
    },
    codeBlock: {
      copy: 'Պատճենել կոդը սեղմատախտակին',
    },
    comboBox: {
      trigger: 'Ցույց տալ տարբերակները',
    },
    commandPalette: {
      back: 'Հետ',
      close: 'Փակել',
      noData: 'Տվյալներ չկան',
      placeholder: 'Մուտքագրեք հրաման կամ որոնեք…',
      results: 'Արդյունքներ',
    },
    dashboardSidebar: {
      close: 'Փակել կողային վահանակը',
    },
    dashboardSidebarCollapse: {
      collapse: 'Կոլապսել կողային վահանակը',
      expand: 'Ընդլայնել կողային վահանակը',
    },
    dashboardSidebarToggle: {
      close: 'Փակել կողային վահանակը',
      open: 'Բացել կողային վահանակը',
    },
    dragAndDrop: {
      after: 'Թողնել {item}-ից հետո',
      before: 'Թողնել {item}-ից առաջ',
      boundary: 'Այս ուղղությամբ թողնելու այլ տեղ չկա։',
      cancelled: 'Թողնելը չեղարկված է։',
      expanded: '{item}-ը բացված է։',
      handle: 'Քաշել {item}-ը',
      inside: 'Թողնել {item}-ի ներսում',
      instructions: 'Սեղմեք Enter՝ քաշելը սկսելու համար։',
      items: {
        one: '{count} տարր',
        other: '{count} տարր',
      },
      movedAfter: '{item}-ը տեղափոխված է {target}-ից հետո։',
      movedBefore: '{item}-ը տեղափոխված է {target}-ից առաջ։',
      movedInside: '{item}-ը տեղափոխված է {target}-ի ներսում։',
      noTarget: 'Թողնելու տեղ չկա։',
      started:
        'Վերցվեց {item}-ը։ Սլաքի ստեղներով ընտրեք տեղը, Enter՝ թողնելու, Escape՝ չեղարկելու համար։',
      startedMany: {
        one: 'Վերցվեց {count} տարր։ Սլաքի ստեղներով ընտրեք տեղը, Enter՝ թողնելու, Escape՝ չեղարկելու համար։',
        other:
          'Վերցվեցին {count} տարր։ Սլաքի ստեղներով ընտրեք տեղը, Enter՝ թողնելու, Escape՝ չեղարկելու համար։',
      },
    },
    drawer: {
      close: 'Փակել',
    },
    dropZone: {
      removeFile: 'Ջնջել {filename}',
    },
    editor: {
      cantMove: 'Բլոկը հնարավոր չէ տեղափոխել',
      moved: 'Բլոկը տեղափոխված է',
      movedDown: 'Բլոկը տեղափոխված է ներքև',
      movedUp: 'Բլոկը տեղափոխված է վերև',
    },
    editorDragHandle: {
      label: 'Քաշեք՝ տեղափոխելու, սեղմեք՝ ընտրելու համար',
    },
    editorMenu: {
      commands: 'Հրամաններ',
      loading: 'Բեռնվում է',
      mentions: 'Նշումներ',
      noResults: 'Արդյունքներ չկան',
      results: {
        one: '{count} արդյունք',
        other: '{count} արդյունք',
      },
    },
    error: {
      clear: 'Վերադառնալ գլխավոր էջ',
    },
    header: {
      close: 'Փակել ընտրացանկը',
      open: 'Բացել ընտրացանկը',
    },
    map: {
      closePopup: 'Փակել հայտնվող պատուհանը',
      cooperativeGesturesMac: 'Օգտագործեք ⌘ + ոլորումը՝ քարտեզը մեծացնելու համար',
      cooperativeGesturesMobile: 'Օգտագործեք երկու մատ՝ քարտեզը տեղափոխելու համար',
      cooperativeGesturesWindows: 'Օգտագործեք Ctrl + ոլորումը՝ քարտեզը մեծացնելու համար',
      dragInstructions:
        'Սլաքի ստեղներով տեղափոխեք նշիչը։ Shift սեղմած պահեք՝ ավելի հեռու տեղափոխելու համար։',
      draggableMarker: 'քաշվող նշիչ',
      exitFullscreen: 'Դուրս գալ լիաէկրան ռեժիմից',
      fullscreen: 'Անցնել լիաէկրան ռեժիմի',
      label: 'Քարտեզ',
      locate: 'Գտնել իմ գտնվելու վայրը',
      marker: 'Քարտեզի նշիչ',
      popup: 'Քարտեզի հայտնվող պատուհան',
      resetBearing: 'Վերականգնել հյուսիսային ուղղությունը',
      toggleAttribution: 'Միացնել կամ անջատել վերագրումը',
      zoomIn: 'Մեծացնել',
      zoomOut: 'Փոքրացնել',
    },
    metric: {
      progress: 'առաջընթաց',
    },
    modal: {
      close: 'Փակել',
    },
    numberField: {
      decrement: 'Պակասեցնել',
      increment: 'Ավելացնել',
      roledescription: 'թվային դաշտ',
    },
    numberStepper: {
      decrement: 'Պակասեցնել',
      increment: 'Ավելացնել',
      roledescription: 'թվային դաշտ',
    },
    pagination: {
      next: 'Հաջորդ էջ',
      nextLabel: 'Առաջ',
      prev: 'Նախորդ էջ',
      prevLabel: 'Հետ',
    },
    pressableFeedback: {
      confirmed: 'Հաստատված է',
      holdInstructions: 'Սեղմած պահեք՝ հաստատելու համար',
    },
    promptInput: {
      attach: 'Կցել ֆայլ',
      edit: 'Խմբագրել',
      failed: 'Պատասխանը ձախողվեց',
      label: 'Հաղորդագրության դաշտ',
      placeholder: 'Ի՞նչ եք ուզում իմանալ։',
      queue: 'Հերթում գտնվող հաղորդագրություններ',
      queued: 'Հաղորդագրությունը հերթում է',
      remove: 'Հեռացնել հերթից',
      retry: 'Կրկին փորձել',
      send: 'Ուղարկել հաղորդագրություն',
      sendNow: 'Ուղարկել հիմա',
      stop: 'Դադարեցնել գեներացումը',
      stopped: 'Պատասխանը դադարեցված է',
    },
    richTable: {
      dragColumn: 'Վերադասավորել',
      noData: 'Տվյալներ չկան',
      reorderLocked: 'Վերադասավորելու համար հեռացրեք տեսակավորումն ու խմբավորումը։',
      row: 'Տող {index}',
    },
    sheet: {
      dismiss: 'Փակել',
    },
    sidebar: {
      close: 'Փակել կողային վահանակը',
      toggle: 'Փոխարկել',
    },
    spinner: {
      label: 'բեռնում',
    },
    toast: {
      close: 'Փակել',
    },
    toc: {
      title: 'Այս էջում',
    },
  },
})
