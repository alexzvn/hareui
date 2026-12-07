import { defineLocale } from './defineLocale'

/** Lëtzebuergesch (`lb`). Keys left out fall back to English. */
export const lb = defineLocale({
  name: 'Lëtzebuergesch',
  code: 'lb',
  messages: {
    alert: {
      close: 'Zoumaachen',
    },
    alertDialog: {
      close: 'Zoumaachen',
    },
    autocomplete: {
      searchPlaceholder: 'Sichen…',
    },
    breadcrumbs: {
      label: 'Navigatiounswee',
    },
    carousel: {
      dots: 'Wielt Dia fir ze weisen',
      goto: "Gitt op d'Slide {slide}",
      next: 'Näch.',
      prev: 'Präz.',
      roledescription: 'Karussell',
      slide: 'Dia',
    },
    chainOfThought: {
      active: 'Am Gaang:',
      done: 'Fäerdeg:',
      pending: 'Waart:',
      thinking: 'Denkt nach…',
      thought: 'Gedacht',
      thoughtFor: 'Gedacht während {duration}',
    },
    chatAttachment: {
      error: 'Upload fehlgeschloen',
      failed: 'Upload vu {filename} fehlgeschloen',
      image: 'Bildannexe',
      remove: '{filename} ewechhuelen',
      uploaded: '{filename} higelueden',
      uploading: '{filename} gëtt higelueden',
    },
    chatConversation: {
      label: 'Gespréich',
      responseComplete: 'Äntwert fäerdeg',
      scrollToBottom: 'No ënnen scrollen',
    },
    chatLoader: {
      label: 'Äntwert gëtt gelueden',
    },
    chatMessage: {
      user: 'Dir hutt gesot',
      assistant: 'Assistent huet gesot',
      system: 'System huet gesot',
    },
    chatMessageActions: {
      label: 'Message-Aktiounen',
      copy: 'Kopéieren',
      copied: 'Kopéiert',
      like: 'Gutt Äntwert',
      dislike: 'Schlecht Äntwert',
      regenerate: 'Nei generéieren',
      more: 'Méi Aktiounen',
      edit: 'Änneren',
      share: 'Deelen',
    },
    chatSource: {
      source: '{count} Quell',
      sources: '{count} Quellen',
    },
    chatTool: {
      approval: 'Genehmegung néideg:',
      approve: 'Genehmegen',
      call: '{count} Tool-Opruff',
      calls: '{count} Tool-Opruffe',
      denied: 'Refuséiert:',
      deny: 'Refuséieren',
      failed: 'Feelgeschloen:',
      running: 'Tool leeft:',
      used: 'Benotzt Tool:',
    },
    closeButton: {
      close: 'Zoumaachen',
    },
    codeBlock: {
      copy: "Code an d'Zwëschspäicher kopéieren",
    },
    comboBox: {
      trigger: 'Optiounen uweisen',
    },
    commandPalette: {
      back: 'Zréck',
      close: 'Zoumaachen',
      noData: 'Keng Donnéeën',
      placeholder: 'Tippt e Befeel oder sicht…',
      results: 'Resultater',
    },
    dashboardSidebar: {
      close: 'Sidebar zoumaachen',
    },
    dashboardSidebarCollapse: {
      collapse: 'Sidebar zouklappen',
      expand: 'Sidebar opklappen',
    },
    dashboardSidebarToggle: {
      close: 'Sidebar zoumaachen',
      open: 'Sidebar opmaachen',
    },
    dragAndDrop: {
      after: 'Ofleeën no {item}',
      before: 'Ofleeën virun {item}',
      boundary: 'Et gi keng weider Plazen fir an dës Richtung ofzeleeën.',
      cancelled: 'Ofleeën ofgebrach.',
      expanded: '{item} opgeklappt.',
      handle: '{item} zéien',
      inside: 'An {item} ofleeën',
      instructions: 'Dréckt Enter fir ze zéien.',
      items: {
        one: '{count} Element',
        other: '{count} Elementer',
      },
      movedAfter: '{item} no {target} geréckelt.',
      movedBefore: '{item} virun {target} geréckelt.',
      movedInside: '{item} an {target} geréckelt.',
      noTarget: 'Et gëtt keng Plaz fir dat ofzeleeën.',
      started:
        "{item} opgeholl. Benotzt d'Pfeiltasten fir d'Plaz ze wielen, Enter fir ofzeleeën, Escape fir ofzebriechen.",
      startedMany: {
        one: "{count} Element opgeholl. Benotzt d'Pfeiltasten fir d'Plaz ze wielen, Enter fir ofzeleeën, Escape fir ofzebriechen.",
        other:
          "{count} Elementer opgeholl. Benotzt d'Pfeiltasten fir d'Plazen ze wielen, Enter fir ofzeleeën, Escape fir ofzebriechen.",
      },
    },
    drawer: {
      close: 'Zoumaachen',
    },
    dropZone: {
      removeFile: '{filename} ewechhuelen',
    },
    editor: {
      cantMove: 'Block kann net geréckelt ginn',
      moved: 'Block geréckelt',
      movedDown: 'Block no ënnen geréckelt',
      movedUp: 'Block no uewen geréckelt',
    },
    editorDragHandle: {
      label: 'Zéien fir ze réckelen, klickt fir ze wielen',
    },
    editorMenu: {
      commands: 'Befeeler',
      loading: 'Gëtt gelueden',
      mentions: 'Erwäänungen',
      noResults: 'Keng Resultater',
      results: {
        one: '{count} Resultat',
        other: '{count} Resultater',
      },
    },
    error: {
      clear: "Zréck op d'Startsäit",
    },
    header: {
      close: 'Menü zoumaachen',
      open: 'Menü opmaachen',
    },
    map: {
      closePopup: 'Popup zoumaachen',
      cooperativeGesturesMac: "⌘ + Scroll benotze fir d'Kaart ze zoomen",
      cooperativeGesturesMobile: "Mat zwee Fanger d'Kaart réckelen",
      cooperativeGesturesWindows: "Ctrl + Scroll benotze fir d'Kaart ze zoomen",
      dragInstructions:
        "Dréckt d'Pfeiltasten fir de Maartker ze réckelen. Hält Shift gedréckt fir en weider ze réckelen.",
      draggableMarker: 'zéibare Maartker',
      exitFullscreen: 'Vollbild verloossen',
      fullscreen: 'Vollbild',
      label: 'Kaart',
      locate: 'Mäi Standuert fannen',
      marker: 'Kaartemaartker',
      popup: 'Kaartepopup',
      resetBearing: 'Richtung op Norden zrécksetzen',
      toggleAttribution: 'Quellenangab ëmschalten',
      zoomIn: 'Erop zoomen',
      zoomOut: 'Erof zoomen',
    },
    metric: {
      progress: 'Fortschrëtt',
    },
    modal: {
      close: 'Zoumaachen',
    },
    numberField: {
      decrement: 'Dekrementéieren',
      increment: 'Inkrementéieren',
      roledescription: 'Zuelefeld',
    },
    numberStepper: {
      decrement: 'Dekrementéieren',
      increment: 'Inkrementéieren',
      roledescription: 'Zuelefeld',
    },
    pagination: {
      next: 'Nächst Säit',
      nextLabel: 'Näch.',
      prev: 'Vireg Säit',
      prevLabel: 'Präz.',
    },
    pressableFeedback: {
      confirmed: 'Bestätegt',
      holdInstructions: 'Gedréckt halen fir ze bestätegen',
    },
    promptInput: {
      attach: 'Datei uhänken',
      edit: 'Änneren',
      failed: 'Äntwert fehlgeschloen',
      label: 'Noriichtenagab',
      placeholder: 'Wat wëllt Dir wëssen?',
      queue: 'Gewaart Noriichten',
      queued: 'Noriicht an der Waardeschlaang',
      remove: 'Aus der Waardeschlaang huelen',
      retry: 'Nach eng Kéier probéieren',
      send: 'Noriicht schécken',
      sendNow: 'Elo schécken',
      stop: 'Generéiere stoppen',
      stopped: 'Äntwert gestoppt',
    },
    richTable: {
      dragColumn: 'Nei sortéieren',
      noData: 'Keng Donnéeën',
      reorderLocked: 'Sortéierung an Gruppéierung ewechhuelen fir Zeilen nei ze sortéieren.',
      row: 'Zeil {index}',
    },
    sheet: {
      dismiss: 'Zoumaachen',
    },
    sidebar: {
      close: 'Sidebar zoumaachen',
      toggle: 'Ëmschalten',
    },
    spinner: {
      label: 'Lueden',
    },
    toast: {
      close: 'Zoumaachen',
    },
    toc: {
      title: 'Op dëser Säit',
    },
  },
})
