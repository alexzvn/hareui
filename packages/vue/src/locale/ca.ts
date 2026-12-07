import { defineLocale } from './defineLocale'

/** Català (`ca`). Keys left out fall back to English. */
export const ca = defineLocale({
  name: 'Català',
  code: 'ca',
  messages: {
    alert: {
      close: 'Tancar',
    },
    alertDialog: {
      close: 'Tancar',
    },
    autocomplete: {
      searchPlaceholder: 'Cerca…',
    },
    breadcrumbs: {
      label: 'ruta de navegació',
    },
    carousel: {
      dots: 'Tria la diapositiva a mostrar',
      goto: 'Anar a la diapositiva {slide}',
      next: 'Següent',
      prev: 'Anterior',
      roledescription: 'carrusel',
      slide: 'diapositiva',
    },
    chainOfThought: {
      active: 'En curs:',
      done: 'Fet:',
      pending: 'Pendent:',
      thinking: 'Pensant…',
      thought: 'Pensament',
      thoughtFor: 'Pensat durant {duration}',
    },
    chatAttachment: {
      error: 'Ha fallat la pujada',
      failed: 'Ha fallat la pujada de {filename}',
      image: "Adjunt d'imatge",
      remove: 'Elimina {filename}',
      uploaded: '{filename} pujat',
      uploading: 'Pujant {filename}',
    },
    chatConversation: {
      label: 'Conversa',
      responseComplete: 'Resposta completada',
      scrollToBottom: "Desplaça't cap avall",
    },
    chatLoader: {
      label: 'Carregant la resposta',
    },
    chatMessage: {
      user: 'Has dit',
      assistant: "L'assistent ha dit",
      system: 'El sistema ha dit',
    },
    chatMessageActions: {
      label: 'Accions del missatge',
      copy: 'Copiar',
      copied: 'Copiat',
      like: 'Resposta bona',
      dislike: 'Resposta dolenta',
      regenerate: 'Regenera',
      more: 'Més accions',
      edit: 'Edita',
      share: 'Comparteix',
    },
    chatSource: {
      source: '{count} font',
      sources: '{count} fonts',
    },
    chatTool: {
      approval: 'Cal aprovació:',
      approve: 'Aprova',
      call: "{count} crida d'eina",
      calls: "{count} crides d'eina",
      denied: 'Denegat:',
      deny: 'Denega',
      failed: 'Ha fallat:',
      running: "Executant l'eina:",
      used: 'Eina utilitzada:',
    },
    closeButton: {
      close: 'Tancar',
    },
    codeBlock: {
      copy: 'Copiar codi al portapapers',
    },
    comboBox: {
      trigger: 'Mostra les opcions',
    },
    commandPalette: {
      back: 'Enrere',
      close: 'Tancar',
      noData: 'Sense dades',
      placeholder: 'Escriu una ordre o cerca…',
      results: 'Resultats',
    },
    dashboardSidebar: {
      close: 'Tancar barra lateral',
    },
    dashboardSidebarCollapse: {
      collapse: 'Contraure barra lateral',
      expand: 'Expandir barra lateral',
    },
    dashboardSidebarToggle: {
      close: 'Tancar barra lateral',
      open: 'Obrir barra lateral',
    },
    dragAndDrop: {
      after: 'Deixa després de {item}',
      before: 'Deixa abans de {item}',
      boundary: 'No hi ha més llocs on deixar-lo en aquesta direcció.',
      cancelled: 'Desplaçament cancel·lat.',
      expanded: '{item} expandit.',
      handle: 'Arrossega {item}',
      inside: 'Deixa dins de {item}',
      instructions: 'Prem Enter per començar a arrossegar.',
      items: {
        one: '{count} element',
        many: "{count} d'elements",
        other: '{count} elements',
      },
      movedAfter: "{item} s'ha mogut després de {target}.",
      movedBefore: "{item} s'ha mogut abans de {target}.",
      movedInside: "{item} s'ha mogut dins de {target}.",
      noTarget: 'No hi ha cap lloc on deixar-lo.',
      started:
        "S'ha agafat {item}. Prem les tecles de fletxa per triar on va, Enter per deixar-lo, Escape per cancel·lar.",
      startedMany: {
        one: "S'ha agafat {count} element. Prem les tecles de fletxa per triar on va, Enter per deixar-lo, Escape per cancel·lar.",
        many: "S'han agafat {count} d'elements. Prem les tecles de fletxa per triar on van, Enter per deixar-los, Escape per cancel·lar.",
        other:
          "S'han agafat {count} elements. Prem les tecles de fletxa per triar on van, Enter per deixar-los, Escape per cancel·lar.",
      },
    },
    drawer: {
      close: 'Tancar',
    },
    dropZone: {
      removeFile: 'Eliminar {filename}',
    },
    editor: {
      cantMove: 'No es pot moure el bloc',
      moved: 'Bloc mogut',
      movedDown: 'Bloc mogut cap avall',
      movedUp: 'Bloc mogut cap amunt',
    },
    editorDragHandle: {
      label: 'Arrossega per moure, fes clic per seleccionar',
    },
    editorMenu: {
      commands: 'Ordres',
      loading: 'Carregant',
      mentions: 'Mencions',
      noResults: 'Cap resultat',
      results: {
        one: '{count} resultat',
        many: '{count} de resultats',
        other: '{count} resultats',
      },
    },
    error: {
      clear: "Tornar a l'inici",
    },
    header: {
      close: 'Tancar menú',
      open: 'Obrir menú',
    },
    map: {
      closePopup: 'Tanca la finestra emergent',
      cooperativeGesturesMac: 'Fes servir ⌘ + desplaçament per fer zoom al mapa',
      cooperativeGesturesMobile: 'Fes servir dos dits per moure el mapa',
      cooperativeGesturesWindows: 'Fes servir Ctrl + desplaçament per fer zoom al mapa',
      dragInstructions:
        "Prem les tecles de fletxa per moure el marcador. Mantén premut Shift per moure'l més lluny.",
      draggableMarker: 'marcador arrossegable',
      exitFullscreen: 'Surt de la pantalla completa',
      fullscreen: 'Entra a la pantalla completa',
      label: 'Mapa',
      locate: 'Troba la meva ubicació',
      marker: 'Marcador del mapa',
      popup: 'Finestra emergent del mapa',
      resetBearing: 'Restableix el nord',
      toggleAttribution: "Mostra o amaga l'atribució",
      zoomIn: 'Amplia',
      zoomOut: 'Redueix',
    },
    metric: {
      progress: 'progrés',
    },
    modal: {
      close: 'Tancar',
    },
    numberField: {
      decrement: 'Decrementar',
      increment: 'Incrementar',
      roledescription: 'camp numèric',
    },
    numberStepper: {
      decrement: 'Decrementar',
      increment: 'Incrementar',
      roledescription: 'camp numèric',
    },
    pagination: {
      next: 'Pàgina següent',
      nextLabel: 'Següent',
      prev: 'Pàgina anterior',
      prevLabel: 'Anterior',
    },
    pressableFeedback: {
      confirmed: 'Confirmat',
      holdInstructions: 'Mantén premut per confirmar',
    },
    promptInput: {
      attach: 'Adjunta un fitxer',
      edit: 'Edita',
      failed: 'Ha fallat la resposta',
      label: 'Entrada de missatge',
      placeholder: 'Què vols saber?',
      queue: 'Missatges en cua',
      queued: 'Missatge en cua',
      remove: 'Treu de la cua',
      retry: 'Torna-ho a provar',
      send: 'Envia el missatge',
      sendNow: 'Envia ara',
      stop: 'Atura la generació',
      stopped: 'Resposta aturada',
    },
    richTable: {
      dragColumn: 'Reordena',
      noData: 'Sense dades',
      reorderLocked: "Esborra l'ordenació i l'agrupació per reordenar les files.",
      row: 'Fila {index}',
    },
    sheet: {
      dismiss: 'Tanca',
    },
    sidebar: {
      close: 'Tancar barra lateral',
      toggle: 'Canviar',
    },
    spinner: {
      label: 'carregant',
    },
    toast: {
      close: 'Tancar',
    },
    toc: {
      title: 'En aquesta pàgina',
    },
  },
})
