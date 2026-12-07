import { defineLocale } from './defineLocale'

/** Norsk Bokmål (`nb-NO`). Keys left out fall back to English. */
export const nb_no = defineLocale({
  name: 'Norsk Bokmål',
  code: 'nb-NO',
  messages: {
    alert: {
      close: 'Lukk',
    },
    alertDialog: {
      close: 'Lukk',
    },
    autocomplete: {
      searchPlaceholder: 'Søk…',
    },
    breadcrumbs: {
      label: 'brødsmulesti',
    },
    carousel: {
      dots: 'Velg lysbilde som skal vises',
      goto: 'Gå til lysbilde {slide}',
      next: 'Neste',
      prev: 'Forrige',
      roledescription: 'karusell',
      slide: 'lysbilde',
    },
    chainOfThought: {
      active: 'Pågår:',
      done: 'Fullført:',
      pending: 'Venter:',
      thinking: 'Tenker…',
      thought: 'Tanke',
      thoughtFor: 'Tenkte i {duration}',
    },
    chatAttachment: {
      error: 'Opplasting mislyktes',
      failed: 'Opplasting av {filename} mislyktes',
      image: 'Bildevedlegg',
      remove: 'Fjern {filename}',
      uploaded: '{filename} lastet opp',
      uploading: 'Laster opp {filename}',
    },
    chatConversation: {
      label: 'Samtale',
      responseComplete: 'Svar fullført',
      scrollToBottom: 'Rull til bunnen',
    },
    chatLoader: {
      label: 'Laster inn svar',
    },
    chatMessage: {
      user: 'Du sa',
      assistant: 'Assistenten sa',
      system: 'Systemet sa',
    },
    chatMessageActions: {
      label: 'Meldingshandlinger',
      copy: 'Kopier',
      copied: 'Kopiert',
      like: 'Godt svar',
      dislike: 'Dårlig svar',
      regenerate: 'Generer på nytt',
      more: 'Flere handlinger',
      edit: 'Rediger',
      share: 'Del',
    },
    chatSource: {
      source: '{count} kilde',
      sources: '{count} kilder',
    },
    chatTool: {
      approval: 'Godkjenning nødvendig:',
      approve: 'Godkjenn',
      call: '{count} verktøykall',
      calls: '{count} verktøykall',
      denied: 'Avvist:',
      deny: 'Avslå',
      failed: 'Mislyktes:',
      running: 'Kjører verktøy:',
      used: 'Brukte verktøy:',
    },
    closeButton: {
      close: 'Lukk',
    },
    codeBlock: {
      copy: 'Kopier kode til utklippstavle',
    },
    comboBox: {
      trigger: 'Vis alternativer',
    },
    commandPalette: {
      back: 'Tilbake',
      close: 'Lukk',
      noData: 'Ingen data',
      placeholder: 'Skriv inn en kommando eller søk…',
      results: 'Resultater',
    },
    dashboardSidebar: {
      close: 'Lukk sidepanel',
    },
    dashboardSidebarCollapse: {
      collapse: 'Skjul sidepanel',
      expand: 'Utvid sidepanel',
    },
    dashboardSidebarToggle: {
      close: 'Lukk sidepanel',
      open: 'Åpne sidepanel',
    },
    dragAndDrop: {
      after: 'Slipp etter {item}',
      before: 'Slipp før {item}',
      boundary: 'Ingen flere steder å slippe i denne retningen.',
      cancelled: 'Slepping avbrutt.',
      expanded: '{item} utvidet.',
      handle: 'Dra {item}',
      inside: 'Slipp inni {item}',
      instructions: 'Trykk Enter for å begynne å dra.',
      items: {
        one: '{count} element',
        other: '{count} elementer',
      },
      movedAfter: 'Flyttet {item} etter {target}.',
      movedBefore: 'Flyttet {item} før {target}.',
      movedInside: 'Flyttet {item} inn i {target}.',
      noTarget: 'Det finnes ingen plass å slippe det.',
      started:
        'Plukket opp {item}. Trykk piltastene for å velge hvor det skal, Enter for å slippe, Escape for å avbryte.',
      startedMany: {
        one: 'Plukket opp {count} element. Trykk piltastene for å velge hvor det skal, Enter for å slippe det, Escape for å avbryte.',
        other:
          'Plukket opp {count} elementer. Trykk piltastene for å velge hvor de skal, Enter for å slippe dem, Escape for å avbryte.',
      },
    },
    drawer: {
      close: 'Lukk',
    },
    dropZone: {
      removeFile: 'Fjern {filename}',
    },
    editor: {
      cantMove: 'Kan ikke flytte blokken',
      moved: 'Blokk flyttet',
      movedDown: 'Blokk flyttet ned',
      movedUp: 'Blokk flyttet opp',
    },
    editorDragHandle: {
      label: 'Dra for å flytte, klikk for å velge',
    },
    editorMenu: {
      commands: 'Kommandoer',
      loading: 'Laster inn',
      mentions: 'Omtaler',
      noResults: 'Ingen resultater',
      results: {
        one: '{count} resultat',
        other: '{count} resultater',
      },
    },
    error: {
      clear: 'Tilbake til forsiden',
    },
    header: {
      close: 'Lukk meny',
      open: 'Åpne meny',
    },
    map: {
      closePopup: 'Lukk popup',
      cooperativeGesturesMac: 'Bruk ⌘ + rulling for å zoome kartet',
      cooperativeGesturesMobile: 'Bruk to fingre for å flytte kartet',
      cooperativeGesturesWindows: 'Bruk Ctrl + rulling for å zoome kartet',
      dragInstructions:
        'Trykk piltastene for å flytte markøren. Hold Shift for å flytte den lenger.',
      draggableMarker: 'dra-markør',
      exitFullscreen: 'Avslutt fullskjerm',
      fullscreen: 'Gå til fullskjerm',
      label: 'Kart',
      locate: 'Finn min posisjon',
      marker: 'Kartmarkør',
      popup: 'Kartpopup',
      resetBearing: 'Tilbakestill retning til nord',
      toggleAttribution: 'Vis eller skjul kildeangivelse',
      zoomIn: 'Zoom inn',
      zoomOut: 'Zoom ut',
    },
    metric: {
      progress: 'fremdrift',
    },
    modal: {
      close: 'Lukk',
    },
    numberField: {
      decrement: 'Reduser',
      increment: 'Øk',
      roledescription: 'tallfelt',
    },
    numberStepper: {
      decrement: 'Reduser',
      increment: 'Øk',
      roledescription: 'tallfelt',
    },
    pagination: {
      next: 'Neste side',
      nextLabel: 'Neste',
      prev: 'Forrige side',
      prevLabel: 'Forrige',
    },
    pressableFeedback: {
      confirmed: 'Bekreftet',
      holdInstructions: 'Trykk og hold for å bekrefte',
    },
    promptInput: {
      attach: 'Legg ved fil',
      edit: 'Rediger',
      failed: 'Svaret mislyktes',
      label: 'Meldingsfelt',
      placeholder: 'Hva vil du vite?',
      queue: 'Meldinger i kø',
      queued: 'Melding satt i kø',
      remove: 'Fjern fra køen',
      retry: 'Prøv igjen',
      send: 'Send melding',
      sendNow: 'Send nå',
      stop: 'Stopp generering',
      stopped: 'Svar stoppet',
    },
    richTable: {
      dragColumn: 'Omorganiser',
      noData: 'Ingen data',
      reorderLocked: 'Fjern sortering og gruppering for å omorganisere rader.',
      row: 'Rad {index}',
    },
    sheet: {
      dismiss: 'Lukk',
    },
    sidebar: {
      close: 'Lukk sidepanel',
      toggle: 'Veksle',
    },
    spinner: {
      label: 'laster inn',
    },
    toast: {
      close: 'Lukk',
    },
    toc: {
      title: 'På denne siden',
    },
  },
})
