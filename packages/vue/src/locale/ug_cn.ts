import { defineLocale } from './defineLocale'

/** ئۇيغۇرچە (`ug-CN`). Keys left out fall back to English. */
export const ug_cn = defineLocale({
  name: 'ئۇيغۇرچە',
  code: 'ug-CN',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'تاقاش',
    },
    alertDialog: {
      close: 'تاقاش',
    },
    autocomplete: {
      searchPlaceholder: 'ئىزدەش…',
    },
    breadcrumbs: {
      label: 'يېتەكلەش يولى',
    },
    carousel: {
      dots: 'كۆرسىتىدىغان سلايدنى تاللاڭ',
      goto: '{slide}-بەتكە ئاتلاش',
      next: 'كېيىنكى بەت',
      prev: 'ئالدىنقى بەت',
      roledescription: 'ئايلانما كۆرسەتكۈچ',
      slide: 'سلايد',
    },
    chainOfThought: {
      active: 'ئىجرا بولۇۋاتىدۇ:',
      done: 'تاماملاندى:',
      pending: 'كۈتۈۋاتىدۇ:',
      thinking: 'ئويلىنىۋاتىدۇ…',
      thought: 'ئويلىنىش',
      thoughtFor: '{duration} ئويلاندى',
    },
    chatAttachment: {
      error: 'يۈكلەش مەغلۇب بولدى',
      failed: '{filename} نى يۈكلەش مەغلۇب بولدى',
      image: 'رەسىم جەلپ قىلىنمىسى',
      remove: '{filename} نى ئۆچۈرۈش',
      uploaded: '{filename} يۈكلەندى',
      uploading: '{filename} يۈكلىنىۋاتىدۇ',
    },
    chatConversation: {
      label: 'سۆھبەت',
      responseComplete: 'جاۋاب تاماملاندى',
      scrollToBottom: 'ئاستىغا ئايلاندۇرۇش',
    },
    chatLoader: {
      label: 'جاۋاب يۈكلىنىۋاتىدۇ',
    },
    chatMessage: {
      user: 'سىز دېدىڭىز',
      assistant: 'ياردەمچى دېدى',
      system: 'سىستېما دېدى',
    },
    chatMessageActions: {
      label: 'ئۇچۇر مەشغۇلاتى',
      copy: 'كۆچۈرۈش',
      copied: 'كۆچۈرۈلدى',
      like: 'ياخشى جاۋاب',
      dislike: 'يامان جاۋاب',
      regenerate: 'قايتا ھاسىل قىلىش',
      more: 'باشقا مەشغۇلاتلار',
      edit: 'تەھرىرلەش',
      share: 'ھەمبەھىرلەش',
    },
    chatSource: {
      source: '{count} مەنبە',
      sources: '{count} مەنبە',
    },
    chatTool: {
      approval: 'تەستىقلاش كېرەك:',
      approve: 'تەستىقلاش',
      call: '{count} قورال چاقىرىش',
      calls: '{count} قورال چاقىرىش',
      denied: 'رەت قىلىندى:',
      deny: 'رەت قىلىش',
      failed: 'مەغلۇب بولدى:',
      running: 'قورال ئىجرا بولۇۋاتىدۇ:',
      used: 'ئىشلىتىلگەن قورال:',
    },
    closeButton: {
      close: 'تاقاش',
    },
    codeBlock: {
      copy: 'كۆچۈرۈش',
    },
    comboBox: {
      trigger: 'تاللانمىلارنى كۆرسىتىش',
    },
    commandPalette: {
      back: 'قايتىش',
      close: 'تاقاش',
      noData: 'سانلىق مەلۇمات يوق',
      placeholder: 'بۇيرۇق كىرگۈزۈڭ ياكى ئىزدەڭ…',
      results: 'نەتىجىلەر',
    },
    dashboardSidebar: {
      close: 'تاقاش',
    },
    dashboardSidebarCollapse: {
      collapse: 'تارايتىش',
      expand: 'كېڭەيتىش',
    },
    dashboardSidebarToggle: {
      close: 'تاقاش',
      open: 'ئېچىش',
    },
    dragAndDrop: {
      after: '{item} نىڭ كېيىنگە قويۇش',
      before: '{item} نىڭ ئالدىغا قويۇش',
      boundary: 'بۇ يۆنىلىشتە قويىدىغان يەر قالمىدى.',
      cancelled: 'قويۇش بىكار قىلىندى.',
      expanded: '{item} كېڭەيتىلدى.',
      handle: '{item} نى سۆرەش',
      inside: '{item} نىڭ ئىچىگە قويۇش',
      instructions: 'سۆرەشنى باشلاش ئۈچۈن Enter نى بېسىڭ.',
      items: {
        one: '{count} تۈر',
        other: '{count} تۈر',
      },
      movedAfter: '{item} نى {target} نىڭ كېيىنگە يۆتكىدى.',
      movedBefore: '{item} نى {target} نىڭ ئالدىغا يۆتكىدى.',
      movedInside: '{item} نى {target} نىڭ ئىچىگە يۆتكىدى.',
      noTarget: 'قويىدىغان يەر يوق.',
      started:
        '{item} ئېلىندى. يۆنىلىش ئۈچۈن ئوقنى، قويۇش ئۈچۈن Enter نى، بىكار قىلىش ئۈچۈن Escape نى بېسىڭ.',
      startedMany: {
        one: '{count} تۈر ئېلىندى. يۆنىلىش ئۈچۈن ئوقنى، قويۇش ئۈچۈن Enter نى، بىكار قىلىش ئۈچۈن Escape نى بېسىڭ.',
        other:
          '{count} تۈر ئېلىندى. يۆنىلىش ئۈچۈن ئوقنى، قويۇش ئۈچۈن Enter نى، بىكار قىلىش ئۈچۈن Escape نى بېسىڭ.',
      },
    },
    drawer: {
      close: 'تاقاش',
    },
    dropZone: {
      removeFile: '{filename} ئۆچۈرۈش',
    },
    editor: {
      cantMove: 'بۆلەكنى يۆتكەشكە بولمايدۇ',
      moved: 'بۆلەك يۆتكەلدى',
      movedDown: 'بۆلەك تۆۋەنگە يۆتكەلدى',
      movedUp: 'بۆلەك يۇقىرىغا يۆتكەلدى',
    },
    editorDragHandle: {
      label: 'يۆتكەش ئۈچۈن سۆرەڭ، تاللاش ئۈچۈن چېكىڭ',
    },
    editorMenu: {
      commands: 'بۇيرۇقلار',
      loading: 'يۈكلىنىۋاتىدۇ',
      mentions: 'تىلغا ئېلىشلار',
      noResults: 'نەتىجە يوق',
      results: {
        one: '{count} نەتىجە',
        other: '{count} نەتىجە',
      },
    },
    error: {
      clear: 'تازىلاش',
    },
    header: {
      close: 'تاقاش',
      open: 'ئېچىش',
    },
    map: {
      closePopup: 'كۆزنەكنى تاقاش',
      cooperativeGesturesMac: 'خەرىتىنى چوڭايتىش ئۈچۈن ⌘ + سىيرىلغۇچ ئىشلىتىڭ',
      cooperativeGesturesMobile: 'خەرىتىنى يۆتكەش ئۈچۈن ئىككى بارماق ئىشلىتىڭ',
      cooperativeGesturesWindows: 'خەرىتىنى چوڭايتىش ئۈچۈن Ctrl + سىيرىلغۇچ ئىشلىتىڭ',
      dragInstructions:
        'بەلگىنى يۆتكەش ئۈچۈن ئوقنى بېسىڭ. يىراقراق يۆتكەش ئۈچۈن Shift نى بېسىپ تۇرۇڭ.',
      draggableMarker: 'سۆرىلىدىغان بەلگە',
      exitFullscreen: 'تولۇق ئېكراندىن چېكىنىش',
      fullscreen: 'تولۇق ئېكراندا ئېچىش',
      label: 'خەرىتە',
      locate: 'ئورنۇمنى تېپىش',
      marker: 'خەرىتە بەلگىسى',
      popup: 'خەرىتە كۆزنىكى',
      resetBearing: 'يۆنىلىشنى شىمالغا قايتۇرۇش',
      toggleAttribution: 'مەنبە ئۇچۇرىنى ئېچىش/تاقاش',
      zoomIn: 'چوڭايتىش',
      zoomOut: 'كىچىكلىتىش',
    },
    metric: {
      progress: 'ئىلگىرىلەش',
    },
    modal: {
      close: 'تاقاش',
    },
    numberField: {
      decrement: 'ئازايتىش',
      increment: 'كۆپەيتىش',
      roledescription: 'سان بۆلىكى',
    },
    numberStepper: {
      decrement: 'ئازايتىش',
      increment: 'كۆپەيتىش',
      roledescription: 'سان بۆلىكى',
    },
    pagination: {
      next: 'كېيىنكى بەت',
      nextLabel: 'كېيىنكى بەت',
      prev: 'ئالدىنقى بەت',
      prevLabel: 'ئالدىنقى بەت',
    },
    pressableFeedback: {
      confirmed: 'جەزملەندى',
      holdInstructions: 'جەزملەش ئۈچۈن بېسىپ تۇرۇڭ',
    },
    promptInput: {
      attach: 'ھۆججەت قوشۇش',
      edit: 'تەھرىرلەش',
      failed: 'جاۋاب مەغلۇب بولدى',
      label: 'ئۇچۇر كىرگۈزۈش',
      placeholder: 'نېمە بىلمەكچى سىز؟',
      queue: 'نۆۋەتتىكى ئۇچۇرلار',
      queued: 'ئۇچۇر نۆۋەتكە قويۇلدى',
      remove: 'نۆۋەتتىن ئۆچۈرۈش',
      retry: 'قايتا سىناڭ',
      send: 'ئۇچۇر ئەۋەتىش',
      sendNow: 'ھازىر ئەۋەتىش',
      stop: 'ھاسىل قىلىشنى توختىتىش',
      stopped: 'جاۋاب توختىتىلدى',
    },
    richTable: {
      dragColumn: 'تەرتىپنى ئۆزگەرتىش',
      noData: 'سانلىق مەلۇمات يوق',
      reorderLocked: 'قۇرلارنىڭ تەرتىپىنى ئۆزگەرتىش ئۈچۈن تەرتىپلەش ۋە گۇرۇپپىلاشنى تازىلاڭ.',
      row: 'قۇر {index}',
    },
    sheet: {
      dismiss: 'تاقاش',
    },
    sidebar: {
      close: 'تاقاش',
      toggle: 'ئالماشتۇرۇش',
    },
    spinner: {
      label: 'يۈكلىنىۋاتىدۇ',
    },
    toast: {
      close: 'تاقاش',
    },
    toc: {
      title: 'مەزمۇن',
    },
  },
})
