import { defineLocale } from './defineLocale'

/** Eesti (`et`). Keys left out fall back to English. */
export const et = defineLocale({
  name: 'Eesti',
  code: 'et',
  messages: {
    alert: {
      close: 'Sulge',
    },
    alertDialog: {
      close: 'Sulge',
    },
    autocomplete: {
      searchPlaceholder: 'Otsi…',
    },
    breadcrumbs: {
      label: 'navigeerimisrada',
    },
    carousel: {
      dots: 'Valige kuvatav slaid',
      goto: 'Mine slaidile {slide}',
      next: 'Järg',
      prev: 'Eel',
      roledescription: 'karussell',
      slide: 'slaid',
    },
    chainOfThought: {
      active: 'Pooleli:',
      done: 'Valmis:',
      pending: 'Ootel:',
      thinking: 'Mõtleb…',
      thought: 'Mõte',
      thoughtFor: 'Mõeldud {duration}',
    },
    chatAttachment: {
      error: 'Üleslaadimine ebaõnnestus',
      failed: 'Faili {filename} üleslaadimine ebaõnnestus',
      image: 'Pildi manus',
      remove: 'Eemalda {filename}',
      uploaded: '{filename} üles laaditud',
      uploading: 'Laadin üles {filename}',
    },
    chatConversation: {
      label: 'Vestlus',
      responseComplete: 'Vastus valmis',
      scrollToBottom: 'Keri lõppu',
    },
    chatLoader: {
      label: 'Vastust laaditakse',
    },
    chatMessage: {
      user: 'Kasutaja ütles',
      assistant: 'Assistent ütles',
      system: 'Süsteem ütles',
    },
    chatMessageActions: {
      label: 'Sõnumi tegevused',
      copy: 'Kopeeri',
      copied: 'Kopeeritud',
      like: 'Hea vastus',
      dislike: 'Halb vastus',
      regenerate: 'Genereeri uuesti',
      more: 'Rohkem toiminguid',
      edit: 'Muuda',
      share: 'Jaga',
    },
    chatSource: {
      source: '{count} allikas',
      sources: '{count} allikat',
    },
    chatTool: {
      approval: 'Vaja on kinnitust:',
      approve: 'Kinnita',
      call: '{count} tööriistakutse',
      calls: '{count} tööriistakutset',
      denied: 'Keelatud:',
      deny: 'Keela',
      failed: 'Ebaõnnestus:',
      running: 'Käivitab tööriista:',
      used: 'Kasutatud tööriist:',
    },
    closeButton: {
      close: 'Sulge',
    },
    codeBlock: {
      copy: 'Kopeeri kood lõikelauale',
    },
    comboBox: {
      trigger: 'Kuva valikud',
    },
    commandPalette: {
      back: 'Tagasi',
      close: 'Sulge',
      noData: 'Pole andmeid',
      placeholder: 'Sisesta käsk või otsi…',
      results: 'Tulemused',
    },
    dashboardSidebar: {
      close: 'Sulge külgriba',
    },
    dashboardSidebarCollapse: {
      collapse: 'Ahenda külgriba',
      expand: 'Laienda külgriba',
    },
    dashboardSidebarToggle: {
      close: 'Sulge külgriba',
      open: 'Ava külgriba',
    },
    dragAndDrop: {
      after: 'Aseta pärast elementi {item}',
      before: 'Aseta enne elementi {item}',
      boundary: 'Selles suunas pole rohkem kohti, kuhu asetada.',
      cancelled: 'Asetamine tühistati.',
      expanded: '{item} laiendatud.',
      handle: 'Lohista {item}',
      inside: 'Aseta elemendi {item} sisse',
      instructions: 'Lohistamise alustamiseks vajuta Enter.',
      items: {
        one: '{count} element',
        other: '{count} elementi',
      },
      movedAfter: 'Teisaldati {item} pärast elementi {target}.',
      movedBefore: 'Teisaldati {item} enne elementi {target}.',
      movedInside: 'Teisaldati {item} elementi {target}.',
      noTarget: 'Pole kohta, kuhu seda asetada.',
      started:
        '{item} võetud. Vajuta nooleklahve, et valida koht, Enter asetamiseks, Escape tühistamiseks.',
      startedMany: {
        one: '{count} element võetud. Vajuta nooleklahve, et valida koht, Enter asetamiseks, Escape tühistamiseks.',
        other:
          '{count} elementi võetud. Vajuta nooleklahve, et valida kohad, Enter asetamiseks, Escape tühistamiseks.',
      },
    },
    drawer: {
      close: 'Sulge',
    },
    dropZone: {
      removeFile: 'Eemalda {filename}',
    },
    editor: {
      cantMove: 'Plokki ei saa liigutada',
      moved: 'Plokk liigutatud',
      movedDown: 'Plokk liigutatud alla',
      movedUp: 'Plokk liigutatud üles',
    },
    editorDragHandle: {
      label: 'Lohista liigutamiseks, klõpsa valimiseks',
    },
    editorMenu: {
      commands: 'Käsud',
      loading: 'Laadimine',
      mentions: 'Mainimised',
      noResults: 'Tulemusi pole',
      results: {
        one: '{count} tulemus',
        other: '{count} tulemust',
      },
    },
    error: {
      clear: 'Tagasi avalehele',
    },
    header: {
      close: 'Sulge menüü',
      open: 'Ava menüü',
    },
    map: {
      closePopup: 'Sulge hüpikaken',
      cooperativeGesturesMac: 'Kaardi suumimiseks kasuta ⌘ + kerimist',
      cooperativeGesturesMobile: 'Kaardi liigutamiseks kasuta kahte sõrme',
      cooperativeGesturesWindows: 'Kaardi suumimiseks kasuta Ctrl + kerimist',
      dragInstructions:
        'Markeri liigutamiseks vajuta nooleklahve. Kauem liigutamiseks hoia all Shift.',
      draggableMarker: 'lohistatav marker',
      exitFullscreen: 'Välju täisekraanilt',
      fullscreen: 'Ava täisekraan',
      label: 'Kaart',
      locate: 'Leia minu asukoht',
      marker: 'Kaardimarker',
      popup: 'Kaardi hüpikaken',
      resetBearing: 'Lähtesta suund põhjasuunda',
      toggleAttribution: 'Lülita allikaviide',
      zoomIn: 'Suumi sisse',
      zoomOut: 'Suumi välja',
    },
    metric: {
      progress: 'edenemine',
    },
    modal: {
      close: 'Sulge',
    },
    numberField: {
      decrement: 'Vähenda',
      increment: 'Suurenda',
      roledescription: 'numbriväli',
    },
    numberStepper: {
      decrement: 'Vähenda',
      increment: 'Suurenda',
      roledescription: 'numbriväli',
    },
    pagination: {
      next: 'Järgmine lehekülg',
      nextLabel: 'Järg',
      prev: 'Eelmine lehekülg',
      prevLabel: 'Eel',
    },
    pressableFeedback: {
      confirmed: 'Kinnitatud',
      holdInstructions: 'Kinnitamiseks hoia all',
    },
    promptInput: {
      attach: 'Lisa fail',
      edit: 'Muuda',
      failed: 'Vastus ebaõnnestus',
      label: 'Sõnumi sisend',
      placeholder: 'Mida soovid teada?',
      queue: 'Järjekorras sõnumid',
      queued: 'Sõnum järjekorras',
      remove: 'Eemalda järjekorrast',
      retry: 'Proovi uuesti',
      send: 'Saada sõnum',
      sendNow: 'Saada kohe',
      stop: 'Peata genereerimine',
      stopped: 'Vastus peatatud',
    },
    richTable: {
      dragColumn: 'Järjesta ümber',
      noData: 'Pole andmeid',
      reorderLocked: 'Rea ümberjärjestamiseks tühista sortimine ja rühmitamine.',
      row: 'Rida {index}',
    },
    sheet: {
      dismiss: 'Loobu',
    },
    sidebar: {
      close: 'Sulge külgriba',
      toggle: 'Lülita',
    },
    spinner: {
      label: 'laadimine',
    },
    toast: {
      close: 'Sulge',
    },
    toc: {
      title: 'Sellel lehel',
    },
  },
})
