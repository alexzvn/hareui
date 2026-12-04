import { defineLocale } from './defineLocale'

/** Galego (`gl`). Keys left out fall back to English. */
export const gl = defineLocale({
  name: 'Galego',
  code: 'gl',
  messages: {
    alert: {
      close: 'Pechar',
    },
    alertDialog: {
      close: 'Pechar',
    },
    autocomplete: {
      searchPlaceholder: 'Buscar…',
    },
    breadcrumbs: {
      label: 'ruta de navegación',
    },
    carousel: {
      dots: 'Escoller diapositiva a amostrar',
      goto: 'Ir á diapositiva {slide}',
      next: 'Seguinte',
      prev: 'Anterior',
      roledescription: 'carrusel',
      slide: 'diapositiva',
    },
    chainOfThought: {
      active: 'En curso:',
      done: 'Feito:',
      pending: 'Pendente:',
      thinking: 'Pensando…',
      thought: 'Pensamento',
      thoughtFor: 'Pensado durante {duration}',
    },
    chatAttachment: {
      error: 'A subida fallou',
      failed: 'A subida de {filename} fallou',
      image: 'Anexo de imaxe',
      remove: 'Eliminar {filename}',
      uploaded: '{filename} subido',
      uploading: 'Subindo {filename}',
    },
    chatConversation: {
      label: 'Conversa',
      responseComplete: 'Resposta completa',
      scrollToBottom: 'Desprazar ata abaixo',
    },
    chatLoader: {
      label: 'Cargando resposta',
    },
    chatMessage: {
      user: 'Ti dixeches',
      assistant: 'O asistente dixo',
      system: 'O sistema dixo',
    },
    chatMessageActions: {
      label: 'Accións da mensaxe',
      copy: 'Copiar',
      copied: 'Copiado',
      like: 'Boa resposta',
      dislike: 'Mala resposta',
      regenerate: 'Xerar de novo',
      more: 'Máis accións',
      edit: 'Editar',
      share: 'Compartir',
    },
    chatSource: {
      source: '{count} fonte',
      sources: '{count} fontes',
    },
    chatTool: {
      approval: 'Necesítase aprobación:',
      approve: 'Aprobar',
      call: '{count} chamada de ferramenta',
      calls: '{count} chamadas de ferramenta',
      denied: 'Denegado:',
      deny: 'Denegar',
      failed: 'Fallou:',
      running: 'Ferramenta en execución:',
      used: 'Ferramenta usada:',
    },
    closeButton: {
      close: 'Pechar',
    },
    codeBlock: {
      copy: 'Copiar código ao portapapeis',
    },
    comboBox: {
      trigger: 'Mostrar opcións',
    },
    commandPalette: {
      back: 'Atrás',
      close: 'Pechar',
      noData: 'Sen datos',
      placeholder: 'Escribe un comando ou busca…',
      results: 'Resultados',
    },
    dashboardSidebar: {
      close: 'Pechar barra lateral',
    },
    dashboardSidebarCollapse: {
      collapse: 'Contraer barra lateral',
      expand: 'Despregar barra lateral',
    },
    dashboardSidebarToggle: {
      close: 'Pechar barra lateral',
      open: 'Abrir barra lateral',
    },
    dragAndDrop: {
      after: 'Soltar despois de {item}',
      before: 'Soltar antes de {item}',
      boundary: 'Non hai máis lugares onde soltar nesta dirección.',
      cancelled: 'Soltar cancelado.',
      expanded: '{item} expandido.',
      handle: 'Arrastrar {item}',
      inside: 'Soltar dentro de {item}',
      instructions: 'Preme Intro para comezar a arrastrar.',
      items: {
        one: '{count} elemento',
        other: '{count} elementos',
      },
      movedAfter: '{item} movido despois de {target}.',
      movedBefore: '{item} movido antes de {target}.',
      movedInside: '{item} movido dentro de {target}.',
      noTarget: 'Non hai lugar onde soltalo.',
      started:
        'Recollido {item}. Preme as flechas para escoller onde vai, Intro para soltalo e Escape para cancelar.',
      startedMany: {
        one: 'Recollido {count} elemento. Preme as flechas para escoller onde vai, Intro para soltalo e Escape para cancelar.',
        other:
          'Recollidos {count} elementos. Preme as flechas para escoller onde van, Intro para soltalos e Escape para cancelar.',
      },
    },
    drawer: {
      close: 'Pechar',
    },
    dropZone: {
      removeFile: 'Eliminar {filename}',
    },
    editor: {
      cantMove: 'Non se pode mover o bloque',
      moved: 'Bloque movido',
      movedDown: 'Bloque movido cara abaixo',
      movedUp: 'Bloque movido cara arriba',
    },
    editorDragHandle: {
      label: 'Arrastra para mover, preme para seleccionar',
    },
    editorMenu: {
      commands: 'Comandos',
      loading: 'Cargando',
      mentions: 'Mencións',
      noResults: 'Sen resultados',
      results: {
        one: '{count} resultado',
        other: '{count} resultados',
      },
    },
    error: {
      clear: 'Volver ao inicio',
    },
    header: {
      close: 'Pechar menú',
      open: 'Abrir menú',
    },
    map: {
      closePopup: 'Pechar xanela emerxente',
      cooperativeGesturesMac: 'Usa ⌘ + desprazamento para ampliar o mapa',
      cooperativeGesturesMobile: 'Usa dous dedos para mover o mapa',
      cooperativeGesturesWindows: 'Usa Ctrl + desprazamento para ampliar o mapa',
      dragInstructions:
        'Preme as flechas para mover o marcador. Mantén Maiús para movelo máis lonxe.',
      draggableMarker: 'marcador arrastrable',
      exitFullscreen: 'Saír de pantalla completa',
      fullscreen: 'Entrar en pantalla completa',
      label: 'Mapa',
      locate: 'Atopar a miña localización',
      marker: 'Marcador do mapa',
      popup: 'Xanela emerxente do mapa',
      resetBearing: 'Restablecer o rumbo ao norte',
      toggleAttribution: 'Alternar atribución',
      zoomIn: 'Ampliar',
      zoomOut: 'Reducir',
    },
    metric: {
      progress: 'progreso',
    },
    modal: {
      close: 'Pechar',
    },
    numberField: {
      decrement: 'Diminuír',
      increment: 'Aumentar',
      roledescription: 'campo numérico',
    },
    numberStepper: {
      decrement: 'Diminuír',
      increment: 'Aumentar',
      roledescription: 'campo numérico',
    },
    pagination: {
      next: 'Páxina seguinte',
      nextLabel: 'Seguinte',
      prev: 'Páxina anterior',
      prevLabel: 'Anterior',
    },
    pressableFeedback: {
      confirmed: 'Confirmado',
      holdInstructions: 'Preme e mantén para confirmar',
    },
    promptInput: {
      attach: 'Anexar ficheiro',
      edit: 'Editar',
      failed: 'A resposta fallou',
      label: 'Entrada de mensaxe',
      placeholder: 'Que queres saber?',
      queue: 'Mensaxes en cola',
      queued: 'Mensaxe en cola',
      remove: 'Retirar da cola',
      retry: 'Tentar de novo',
      send: 'Enviar mensaxe',
      sendNow: 'Enviar agora',
      stop: 'Deter a xeración',
      stopped: 'Resposta detida',
    },
    richTable: {
      dragColumn: 'Reordenar',
      noData: 'Sen datos',
      reorderLocked: 'Borra a ordenación e a agrupación para reordenar as filas.',
      row: 'Fila {index}',
    },
    sheet: {
      dismiss: 'Descartar',
    },
    sidebar: {
      close: 'Pechar barra lateral',
      toggle: 'Alternar',
    },
    spinner: {
      label: 'cargando',
    },
    toast: {
      close: 'Pechar',
    },
    toc: {
      title: 'Nesta páxina',
    },
  },
})
