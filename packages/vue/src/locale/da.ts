import { defineLocale } from './defineLocale'

/** Dansk (`da`). Keys left out fall back to English. */
export const da = defineLocale({
  name: 'Dansk',
  code: 'da',
  messages: {
    alert: {
      close: 'Luk',
    },
    alertDialog: {
      close: 'Luk',
    },
    autocomplete: {
      searchPlaceholder: 'Søg…',
    },
    breadcrumbs: {
      label: 'brødkrummesti',
    },
    carousel: {
      dots: 'Vælg dias til visning',
      goto: 'Gå til slide {slide}',
      next: 'Næste',
      prev: 'Forrige',
      roledescription: 'karrusel',
      slide: 'dias',
    },
    chainOfThought: {
      active: 'I gang:',
      done: 'Færdig:',
      pending: 'Afventer:',
      thinking: 'Tænker…',
      thought: 'Tænkt',
      thoughtFor: 'Tænkte i {duration}',
    },
    chatAttachment: {
      error: 'Upload mislykkedes',
      failed: 'Upload af {filename} mislykkedes',
      image: 'Billedvedhæftning',
      remove: 'Fjern {filename}',
      uploaded: '{filename} uploadet',
      uploading: 'Uploader {filename}',
    },
    chatConversation: {
      label: 'Samtale',
      responseComplete: 'Svar fuldført',
      scrollToBottom: 'Rul til bunden',
    },
    chatLoader: {
      label: 'Indlæser svar',
    },
    chatMessage: {
      user: 'Du sagde',
      assistant: 'Assistenten sagde',
      system: 'Systemet sagde',
    },
    chatMessageActions: {
      label: 'Handlinger for besked',
      copy: 'Kopiér',
      copied: 'Kopieret',
      like: 'Godt svar',
      dislike: 'Dårligt svar',
      regenerate: 'Generer igen',
      more: 'Flere handlinger',
      edit: 'Rediger',
      share: 'Del',
    },
    chatSource: {
      source: '{count} kilde',
      sources: '{count} kilder',
    },
    chatTool: {
      approval: 'Godkendelse påkrævet:',
      approve: 'Godkend',
      call: '{count} værktøjskald',
      calls: '{count} værktøjskald',
      denied: 'Afvist:',
      deny: 'Afvis',
      failed: 'Mislykkedes:',
      running: 'Kører værktøj:',
      used: 'Brugte værktøj:',
    },
    closeButton: {
      close: 'Luk',
    },
    codeBlock: {
      copy: 'Kopiér kode til udklipsholder',
    },
    comboBox: {
      trigger: 'Vis muligheder',
    },
    commandPalette: {
      back: 'Tilbage',
      close: 'Luk',
      noData: 'Ingen data',
      placeholder: 'Skriv en kommando eller søg…',
      results: 'Resultater',
    },
    dashboardSidebar: {
      close: 'Luk sidemenu',
    },
    dashboardSidebarCollapse: {
      collapse: 'Sammenfold sidemenu',
      expand: 'Udvid sidemenu',
    },
    dashboardSidebarToggle: {
      close: 'Luk sidemenu',
      open: 'Åbn sidemenu',
    },
    dragAndDrop: {
      after: 'Slip efter {item}',
      before: 'Slip før {item}',
      boundary: 'Der er ingen flere pladser at slippe i denne retning.',
      cancelled: 'Slip annulleret.',
      expanded: '{item} udvidet.',
      handle: 'Træk {item}',
      inside: 'Slip inde i {item}',
      instructions: 'Tryk på Enter for at begynde at trække.',
      items: {
        one: '{count} element',
        other: '{count} elementer',
      },
      movedAfter: 'Flyttede {item} efter {target}.',
      movedBefore: 'Flyttede {item} før {target}.',
      movedInside: 'Flyttede {item} ind i {target}.',
      noTarget: 'Der er ingen plads at slippe det.',
      started:
        'Løftede {item}. Tryk på piletasterne for at vælge, hvor det skal hen, Enter for at slippe det, Escape for at annullere.',
      startedMany: {
        one: 'Løftede {count} element. Tryk på piletasterne for at vælge, hvor det skal hen, Enter for at slippe det, Escape for at annullere.',
        other:
          'Løftede {count} elementer. Tryk på piletasterne for at vælge, hvor de skal hen, Enter for at slippe dem, Escape for at annullere.',
      },
    },
    drawer: {
      close: 'Luk',
    },
    dropZone: {
      removeFile: 'Fjern {filename}',
    },
    editor: {
      cantMove: 'Kan ikke flytte blok',
      moved: 'Flyttede blok',
      movedDown: 'Flyttede blok ned',
      movedUp: 'Flyttede blok op',
    },
    editorDragHandle: {
      label: 'Træk for at flytte, klik for at vælge',
    },
    editorMenu: {
      commands: 'Kommandoer',
      loading: 'Indlæser',
      mentions: 'Omtaler',
      noResults: 'Ingen resultater',
      results: {
        one: '{count} resultat',
        other: '{count} resultater',
      },
    },
    error: {
      clear: 'Tilbage til forsiden',
    },
    header: {
      close: 'Luk menu',
      open: 'Åbn menu',
    },
    map: {
      closePopup: 'Luk pop-up',
      cooperativeGesturesMac: 'Brug ⌘ + rulning for at zoome kortet',
      cooperativeGesturesMobile: 'Brug to fingre for at flytte kortet',
      cooperativeGesturesWindows: 'Brug Ctrl + rulning for at zoome kortet',
      dragInstructions:
        'Tryk på piletasterne for at flytte markøren. Hold Shift nede for at flytte den længere.',
      draggableMarker: 'trækbar markør',
      exitFullscreen: 'Afslut fuld skærm',
      fullscreen: 'Gå til fuld skærm',
      label: 'Kort',
      locate: 'Find min placering',
      marker: 'Kortmarkør',
      popup: 'Kortpop-up',
      resetBearing: 'Nulstil retning mod nord',
      toggleAttribution: 'Skift kildeangivelse',
      zoomIn: 'Zoom ind',
      zoomOut: 'Zoom ud',
    },
    metric: {
      progress: 'fremskridt',
    },
    modal: {
      close: 'Luk',
    },
    numberField: {
      decrement: 'Reducer',
      increment: 'Øg',
      roledescription: 'talfelt',
    },
    numberStepper: {
      decrement: 'Reducer',
      increment: 'Øg',
      roledescription: 'talfelt',
    },
    pagination: {
      next: 'Næste side',
      nextLabel: 'Næste',
      prev: 'Forrige side',
      prevLabel: 'Forrige',
    },
    pressableFeedback: {
      confirmed: 'Bekræftet',
      holdInstructions: 'Tryk og hold for at bekræfte',
    },
    promptInput: {
      attach: 'Vedhæft fil',
      edit: 'Rediger',
      failed: 'Svaret mislykkedes',
      label: 'Beskedinput',
      placeholder: 'Hvad vil du vide?',
      queue: 'Beskeder i kø',
      queued: 'Besked sat i kø',
      remove: 'Fjern fra køen',
      retry: 'Prøv igen',
      send: 'Send besked',
      sendNow: 'Send nu',
      stop: 'Stop generering',
      stopped: 'Svar stoppet',
    },
    richTable: {
      dragColumn: 'Omarranger',
      noData: 'Ingen data',
      reorderLocked: 'Ryd sortering og gruppering for at omarrangere rækker.',
      row: 'Række {index}',
    },
    sheet: {
      dismiss: 'Afvis',
    },
    sidebar: {
      close: 'Luk sidemenu',
      toggle: 'Skift',
    },
    spinner: {
      label: 'indlæser',
    },
    toast: {
      close: 'Luk',
    },
    toc: {
      title: 'På denne side',
    },
  },
})
