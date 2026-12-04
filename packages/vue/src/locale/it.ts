import { defineLocale } from './defineLocale'

/** Italiano (`it`). Keys left out fall back to English. */
export const it = defineLocale({
  name: 'Italiano',
  code: 'it',
  messages: {
    alert: {
      close: 'Chiudi',
    },
    alertDialog: {
      close: 'Chiudi',
    },
    autocomplete: {
      searchPlaceholder: 'Cerca…',
    },
    breadcrumbs: {
      label: 'percorso di navigazione',
    },
    carousel: {
      dots: 'Scegli diapositiva da visualizzare',
      goto: 'Vai alla slide {slide}',
      next: 'Successiva',
      prev: 'Precedente',
      roledescription: 'carosello',
      slide: 'diapositiva',
    },
    chainOfThought: {
      active: 'In corso:',
      done: 'Completato:',
      pending: 'In attesa:',
      thinking: 'Sto pensando…',
      thought: 'Ragionamento',
      thoughtFor: 'Ragionamento per {duration}',
    },
    chatAttachment: {
      error: 'Caricamento non riuscito',
      failed: 'Caricamento di {filename} non riuscito',
      image: 'Allegato immagine',
      remove: 'Rimuovi {filename}',
      uploaded: '{filename} caricato',
      uploading: 'Caricamento di {filename}',
    },
    chatConversation: {
      label: 'Conversazione',
      responseComplete: 'Risposta completata',
      scrollToBottom: 'Scorri in fondo',
    },
    chatLoader: {
      label: 'Caricamento risposta',
    },
    chatMessage: {
      user: 'Hai detto:',
      assistant: "L'assistente ha detto:",
      system: 'Il sistema ha detto:',
    },
    chatMessageActions: {
      label: 'Azioni messaggio',
      copy: 'Copia',
      copied: 'Copiato',
      like: 'Risposta utile',
      dislike: 'Risposta non utile',
      regenerate: 'Rigenera',
      more: 'Altre azioni',
      edit: 'Modifica',
      share: 'Condividi',
    },
    chatSource: {
      source: '{count} fonte',
      sources: '{count} fonti',
    },
    chatTool: {
      approval: 'Approvazione richiesta:',
      approve: 'Approva',
      call: '{count} chiamata di strumento',
      calls: '{count} chiamate di strumento',
      denied: 'Negato:',
      deny: 'Nega',
      failed: 'Non riuscito:',
      running: 'Strumento in esecuzione:',
      used: 'Strumento usato:',
    },
    closeButton: {
      close: 'Chiudi',
    },
    codeBlock: {
      copy: 'Copia codice negli appunti',
    },
    comboBox: {
      trigger: 'Mostra opzioni',
    },
    commandPalette: {
      back: 'Indietro',
      close: 'Chiudi',
      noData: 'Nessun dato',
      placeholder: 'Digita un comando o cerca…',
      results: 'Risultati',
    },
    dashboardSidebar: {
      close: 'Chiudi barra laterale',
    },
    dashboardSidebarCollapse: {
      collapse: 'Comprimi barra laterale',
      expand: 'Espandi barra laterale',
    },
    dashboardSidebarToggle: {
      close: 'Chiudi barra laterale',
      open: 'Apri barra laterale',
    },
    dragAndDrop: {
      after: 'Rilascia dopo {item}',
      before: 'Rilascia prima di {item}',
      boundary: 'Non ci sono altri punti di rilascio in questa direzione.',
      cancelled: 'Rilascio annullato.',
      expanded: '{item} espanso.',
      handle: 'Trascina {item}',
      inside: 'Rilascia dentro {item}',
      instructions: 'Premi Invio per iniziare a trascinare.',
      items: {
        one: '{count} elemento',
        many: '{count} di elementi',
        other: '{count} elementi',
      },
      movedAfter: '{item} spostato dopo {target}.',
      movedBefore: '{item} spostato prima di {target}.',
      movedInside: '{item} spostato dentro {target}.',
      noTarget: "Non c'è un punto in cui rilasciarlo.",
      started:
        'Preso {item}. Usa i tasti freccia per scegliere dove metterlo, Invio per rilasciarlo, Esc per annullare.',
      startedMany: {
        one: 'Preso {count} elemento. Usa i tasti freccia per scegliere dove metterlo, Invio per rilasciarlo, Esc per annullare.',
        many: 'Presi {count} di elementi. Usa i tasti freccia per scegliere dove metterli, Invio per rilasciarli, Esc per annullare.',
        other:
          'Presi {count} elementi. Usa i tasti freccia per scegliere dove metterli, Invio per rilasciarli, Esc per annullare.',
      },
    },
    drawer: {
      close: 'Chiudi',
    },
    dropZone: {
      removeFile: 'Rimuovi {filename}',
    },
    editor: {
      cantMove: 'Impossibile spostare il blocco',
      moved: 'Blocco spostato',
      movedDown: 'Blocco spostato giù',
      movedUp: 'Blocco spostato su',
    },
    editorDragHandle: {
      label: 'Trascina per spostare, clic per selezionare',
    },
    editorMenu: {
      commands: 'Comandi',
      loading: 'Caricamento',
      mentions: 'Menzioni',
      noResults: 'Nessun risultato',
      results: {
        one: '{count} risultato',
        many: '{count} di risultati',
        other: '{count} risultati',
      },
    },
    error: {
      clear: 'Torna alla home',
    },
    header: {
      close: 'Chiudi menu',
      open: 'Apri menu',
    },
    map: {
      closePopup: 'Chiudi popup',
      cooperativeGesturesMac: 'Usa ⌘ + scorrimento per ingrandire la mappa',
      cooperativeGesturesMobile: 'Usa due dita per spostare la mappa',
      cooperativeGesturesWindows: 'Usa Ctrl + scorrimento per ingrandire la mappa',
      dragInstructions:
        'Premi i tasti freccia per spostare il marcatore. Tieni premuto Maiusc per spostarlo di più.',
      draggableMarker: 'marcatore trascinabile',
      exitFullscreen: 'Esci da schermo intero',
      fullscreen: 'Schermo intero',
      label: 'Mappa',
      locate: 'Trova la mia posizione',
      marker: 'Marcatore mappa',
      popup: 'Popup mappa',
      resetBearing: 'Reimposta orientamento a nord',
      toggleAttribution: 'Mostra o nascondi attribuzione',
      zoomIn: 'Ingrandisci',
      zoomOut: 'Riduci',
    },
    metric: {
      progress: 'avanzamento',
    },
    modal: {
      close: 'Chiudi',
    },
    numberField: {
      decrement: 'Diminuisci',
      increment: 'Aumenta',
      roledescription: 'campo numerico',
    },
    numberStepper: {
      decrement: 'Diminuisci',
      increment: 'Aumenta',
      roledescription: 'campo numerico',
    },
    pagination: {
      next: 'Pagina seguente',
      nextLabel: 'Successiva',
      prev: 'Pagina precedente',
      prevLabel: 'Precedente',
    },
    pressableFeedback: {
      confirmed: 'Confermato',
      holdInstructions: 'Tieni premuto per confermare',
    },
    promptInput: {
      attach: 'Allega file',
      edit: 'Modifica',
      failed: 'Risposta non riuscita',
      label: 'Campo messaggio',
      placeholder: 'Cosa vuoi sapere?',
      queue: 'Messaggi in coda',
      queued: 'Messaggio in coda',
      remove: 'Rimuovi dalla coda',
      retry: 'Riprova',
      send: 'Invia messaggio',
      sendNow: 'Invia ora',
      stop: 'Interrompi generazione',
      stopped: 'Risposta interrotta',
    },
    richTable: {
      dragColumn: 'Riordina',
      noData: 'Nessun dato',
      reorderLocked: 'Rimuovi ordinamento e raggruppamento per riordinare le righe.',
      row: 'Riga {index}',
    },
    sheet: {
      dismiss: 'Chiudi',
    },
    sidebar: {
      close: 'Chiudi barra laterale',
      toggle: 'Alterna',
    },
    spinner: {
      label: 'caricamento',
    },
    toast: {
      close: 'Chiudi',
    },
    toc: {
      title: 'In questa pagina',
    },
  },
})
