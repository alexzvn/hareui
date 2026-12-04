import { defineLocale } from './defineLocale'

/** Íslenska (`is`). Keys left out fall back to English. */
export const is = defineLocale({
  name: 'Íslenska',
  code: 'is',
  messages: {
    alert: {
      close: 'Loka',
    },
    alertDialog: {
      close: 'Loka',
    },
    autocomplete: {
      searchPlaceholder: 'Leita…',
    },
    breadcrumbs: {
      label: 'brauðmolaslóð',
    },
    carousel: {
      dots: 'Veldu mynd til að sýna',
      goto: 'Fara á mynd {slide}',
      next: 'Næsta',
      prev: 'Fyrri',
      roledescription: 'hringekja',
      slide: 'mynd',
    },
    chainOfThought: {
      active: 'Í vinnslu:',
      done: 'Lokið:',
      pending: 'Í bið:',
      thinking: 'Hugsar…',
      thought: 'Hugsun',
      thoughtFor: 'Hugsaði í {duration}',
    },
    chatAttachment: {
      error: 'Upphleðsla mistókst',
      failed: 'Upphleðsla á {filename} mistókst',
      image: 'Myndaviðhengi',
      remove: 'Fjarlægja {filename}',
      uploaded: '{filename} hlaðið upp',
      uploading: 'Hleð upp {filename}',
    },
    chatConversation: {
      label: 'Samtal',
      responseComplete: 'Svari lokið',
      scrollToBottom: 'Skruna niður',
    },
    chatLoader: {
      label: 'Hleð svari',
    },
    chatMessage: {
      user: 'Þú sagðir:',
      assistant: 'Aðstoðarmaðurinn sagði:',
      system: 'Kerfið sagði:',
    },
    chatMessageActions: {
      label: 'Aðgerðir skilaboða',
      copy: 'Afrita',
      copied: 'Afritað',
      like: 'Gott svar',
      dislike: 'Slæmt svar',
      regenerate: 'Búa til aftur',
      more: 'Fleiri aðgerðir',
      edit: 'Breyta',
      share: 'Deila',
    },
    chatSource: {
      source: '{count} heimild',
      sources: '{count} heimildir',
    },
    chatTool: {
      approval: 'Samþykkis þörf:',
      approve: 'Samþykkja',
      call: '{count} verkfæraköll',
      calls: '{count} verkfæraköll',
      denied: 'Hafnað:',
      deny: 'Hafna',
      failed: 'Mistókst:',
      running: 'Keyri verkfæri:',
      used: 'Notað verkfæri:',
    },
    closeButton: {
      close: 'Loka',
    },
    codeBlock: {
      copy: 'Afrita kóða á klippiborð',
    },
    comboBox: {
      trigger: 'Sýna valkosti',
    },
    commandPalette: {
      back: 'Til baka',
      close: 'Loka',
      noData: 'Engin gögn',
      placeholder: 'Sláðu inn skipun eða leitaðu…',
      results: 'Niðurstöður',
    },
    dashboardSidebar: {
      close: 'Loka hliðarstiku',
    },
    dashboardSidebarCollapse: {
      collapse: 'Fella hliðarstiku saman',
      expand: 'Stækka hliðarstiku',
    },
    dashboardSidebarToggle: {
      close: 'Loka hliðarstiku',
      open: 'Opna hliðarstiku',
    },
    dragAndDrop: {
      after: 'Sleppa eftir {item}',
      before: 'Sleppa fyrir framan {item}',
      boundary: 'Engir fleiri staðir til að sleppa í þessa átt.',
      cancelled: 'Hætt við að sleppa.',
      expanded: '{item} opnað.',
      handle: 'Draga {item}',
      inside: 'Sleppa inni í {item}',
      instructions: 'Ýttu á Enter til að byrja að draga.',
      items: {
        one: '{count} atriði',
        other: '{count} atriði',
      },
      movedAfter: 'Færði {item} eftir {target}.',
      movedBefore: 'Færði {item} fyrir framan {target}.',
      movedInside: 'Færði {item} inn í {target}.',
      noTarget: 'Það er enginn staður til að sleppa því á.',
      started:
        'Tók upp {item}. Ýttu á örvatakkana til að velja staðinn, Enter til að sleppa, Escape til að hætta við.',
      startedMany: {
        one: 'Tók upp {count} atriði. Ýttu á örvatakkana til að velja staðinn, Enter til að sleppa, Escape til að hætta við.',
        other:
          'Tók upp {count} atriði. Ýttu á örvatakkana til að velja staðinn, Enter til að sleppa, Escape til að hætta við.',
      },
    },
    drawer: {
      close: 'Loka',
    },
    dropZone: {
      removeFile: 'Fjarlægja {filename}',
    },
    editor: {
      cantMove: 'Ekki hægt að færa reit',
      moved: 'Reit fluttur',
      movedDown: 'Reit fluttur niður',
      movedUp: 'Reit fluttur upp',
    },
    editorDragHandle: {
      label: 'Draga til að færa, smella til að velja',
    },
    editorMenu: {
      commands: 'Skipanir',
      loading: 'Hleð',
      mentions: 'Tilvísanir',
      noResults: 'Engar niðurstöður',
      results: {
        one: '{count} niðurstaða',
        other: '{count} niðurstöður',
      },
    },
    error: {
      clear: 'Til baka heim',
    },
    header: {
      close: 'Loka valmynd',
      open: 'Opna valmynd',
    },
    map: {
      closePopup: 'Loka sprettglugga',
      cooperativeGesturesMac: 'Notaðu ⌘ + skrun til að þysja kortið',
      cooperativeGesturesMobile: 'Notaðu tvo fingur til að hreyfa kortið',
      cooperativeGesturesWindows: 'Notaðu Ctrl + skrun til að þysja kortið',
      dragInstructions:
        'Ýttu á örvatakkana til að færa merkið. Haltu Shift inni til að færa það lengra.',
      draggableMarker: 'draganlegt merki',
      exitFullscreen: 'Hætta á öllum skjánum',
      fullscreen: 'Fara á allan skjáinn',
      label: 'Kort',
      locate: 'Finna staðsetningu mína',
      marker: 'Kortamerki',
      popup: 'Sprettigluggi korts',
      resetBearing: 'Endurstilla stefnu á norður',
      toggleAttribution: 'Sýna eða fela uppruna',
      zoomIn: 'Þysja inn',
      zoomOut: 'Þysja út',
    },
    metric: {
      progress: 'framvinda',
    },
    modal: {
      close: 'Loka',
    },
    numberField: {
      decrement: 'Minnka',
      increment: 'Auka',
      roledescription: 'talnareitur',
    },
    numberStepper: {
      decrement: 'Minnka',
      increment: 'Auka',
      roledescription: 'talnareitur',
    },
    pagination: {
      next: 'Næsta síða',
      nextLabel: 'Næsta',
      prev: 'Fyrri síða',
      prevLabel: 'Fyrri',
    },
    pressableFeedback: {
      confirmed: 'Staðfest',
      holdInstructions: 'Ýttu og haltu inni til að staðfesta',
    },
    promptInput: {
      attach: 'Hengja við skrá',
      edit: 'Breyta',
      failed: 'Svar mistókst',
      label: 'Skilaboðainnsláttur',
      placeholder: 'Hvað vilt þú vita?',
      queue: 'Skilaboð í biðröð',
      queued: 'Skilaboð sett í biðröð',
      remove: 'Fjarlægja úr biðröð',
      retry: 'Reyna aftur',
      send: 'Senda skilaboð',
      sendNow: 'Senda núna',
      stop: 'Hætta að búa til',
      stopped: 'Svari hætt',
    },
    richTable: {
      dragColumn: 'Raða upp á nýtt',
      noData: 'Engin gögn',
      reorderLocked: 'Hreinsaðu röðun og hópun til að raða röðum upp á nýtt.',
      row: 'Röð {index}',
    },
    sheet: {
      dismiss: 'Loka',
    },
    sidebar: {
      close: 'Loka hliðarstiku',
      toggle: 'Skipta',
    },
    spinner: {
      label: 'hleður',
    },
    toast: {
      close: 'Loka',
    },
    toc: {
      title: 'Á þessari síðu',
    },
  },
})
