import { defineLocale } from './defineLocale'

/** Español (`es`). Keys left out fall back to English. */
export const es = defineLocale({
  name: 'Español',
  code: 'es',
  messages: {
    alert: {
      close: 'Cerrar',
    },
    alertDialog: {
      close: 'Cerrar',
    },
    autocomplete: {
      searchPlaceholder: 'Buscar…',
    },
    breadcrumbs: {
      label: 'ruta de navegación',
    },
    carousel: {
      dots: 'Elegir diapositiva a mostrar',
      goto: 'Ir a la diapositiva {slide}',
      next: 'Siguiente',
      prev: 'Anterior',
      roledescription: 'carrusel',
      slide: 'diapositiva',
    },
    chainOfThought: {
      active: 'En curso:',
      done: 'Hecho:',
      pending: 'Pendiente:',
      thinking: 'Pensando…',
      thought: 'Pensamiento',
      thoughtFor: 'Pensado durante {duration}',
    },
    chatAttachment: {
      error: 'Error al subir el archivo',
      failed: 'Error al subir {filename}',
      image: 'Adjunto de imagen',
      remove: 'Eliminar {filename}',
      uploaded: '{filename} subido',
      uploading: 'Subiendo {filename}',
    },
    chatConversation: {
      label: 'Conversación',
      responseComplete: 'Respuesta completa',
      scrollToBottom: 'Ir al final',
    },
    chatLoader: {
      label: 'Cargando respuesta',
    },
    chatMessage: {
      user: 'Tú dijiste',
      assistant: 'El asistente dijo',
      system: 'El sistema dijo',
    },
    chatMessageActions: {
      label: 'Acciones del mensaje',
      copy: 'Copiar',
      copied: 'Copiado',
      like: 'Buena respuesta',
      dislike: 'Mala respuesta',
      regenerate: 'Regenerar',
      more: 'Más acciones',
      edit: 'Editar',
      share: 'Compartir',
    },
    chatSource: {
      source: '{count} fuente',
      sources: '{count} fuentes',
    },
    chatTool: {
      approval: 'Aprobación necesaria:',
      approve: 'Aprobar',
      call: '{count} llamada a herramienta',
      calls: '{count} llamadas a herramientas',
      denied: 'Denegado:',
      deny: 'Denegar',
      failed: 'Error:',
      running: 'Ejecutando herramienta:',
      used: 'Herramienta usada:',
    },
    closeButton: {
      close: 'Cerrar',
    },
    codeBlock: {
      copy: 'Copiar código al portapapeles',
    },
    comboBox: {
      trigger: 'Mostrar opciones',
    },
    commandPalette: {
      back: 'Atrás',
      close: 'Cerrar',
      noData: 'Sin datos',
      placeholder: 'Escribe un comando o busca…',
      results: 'Resultados',
    },
    dashboardSidebar: {
      close: 'Cerrar barra lateral',
    },
    dashboardSidebarCollapse: {
      collapse: 'Colapsar barra lateral',
      expand: 'Expandir barra lateral',
    },
    dashboardSidebarToggle: {
      close: 'Cerrar barra lateral',
      open: 'Abrir barra lateral',
    },
    dragAndDrop: {
      after: 'Soltar después de {item}',
      before: 'Soltar antes de {item}',
      boundary: 'No hay más lugares donde soltar en esta dirección.',
      cancelled: 'Arrastre cancelado.',
      expanded: '{item} expandido.',
      handle: 'Arrastrar {item}',
      inside: 'Soltar dentro de {item}',
      instructions: 'Pulsa Intro para empezar a arrastrar.',
      items: {
        one: '{count} elemento',
        many: '{count} de elementos',
        other: '{count} elementos',
      },
      movedAfter: '{item} movido después de {target}.',
      movedBefore: '{item} movido antes de {target}.',
      movedInside: '{item} movido dentro de {target}.',
      noTarget: 'No hay ningún lugar donde soltarlo.',
      started:
        'Elemento {item} recogido. Usa las flechas para elegir dónde va, Intro para soltarlo, Escape para cancelar.',
      startedMany: {
        one: '{count} elemento recogido. Usa las flechas para elegir dónde va, Intro para soltarlo, Escape para cancelar.',
        many: '{count} de elementos recogidos. Usa las flechas para elegir dónde van, Intro para soltarlos, Escape para cancelar.',
        other:
          '{count} elementos recogidos. Usa las flechas para elegir dónde van, Intro para soltarlos, Escape para cancelar.',
      },
    },
    drawer: {
      close: 'Cerrar',
    },
    dropZone: {
      removeFile: 'Eliminar {filename}',
    },
    editor: {
      cantMove: 'No se puede mover el bloque',
      moved: 'Bloque movido',
      movedDown: 'Bloque movido abajo',
      movedUp: 'Bloque movido arriba',
    },
    editorDragHandle: {
      label: 'Arrastra para mover, haz clic para seleccionar',
    },
    editorMenu: {
      commands: 'Comandos',
      loading: 'Cargando',
      mentions: 'Menciones',
      noResults: 'Sin resultados',
      results: {
        one: '{count} resultado',
        many: '{count} de resultados',
        other: '{count} resultados',
      },
    },
    error: {
      clear: 'Volver al inicio',
    },
    header: {
      close: 'Cerrar menú',
      open: 'Abrir menú',
    },
    map: {
      closePopup: 'Cerrar ventana emergente',
      cooperativeGesturesMac: 'Usa ⌘ + desplazamiento para hacer zoom en el mapa',
      cooperativeGesturesMobile: 'Usa dos dedos para mover el mapa',
      cooperativeGesturesWindows: 'Usa Ctrl + desplazamiento para hacer zoom en el mapa',
      dragInstructions:
        'Pulsa las flechas para mover el marcador. Mantén Mayús pulsado para moverlo más.',
      draggableMarker: 'marcador arrastrable',
      exitFullscreen: 'Salir de pantalla completa',
      fullscreen: 'Entrar en pantalla completa',
      label: 'Mapa',
      locate: 'Encontrar mi ubicación',
      marker: 'Marcador del mapa',
      popup: 'Ventana emergente del mapa',
      resetBearing: 'Restablecer rumbo al norte',
      toggleAttribution: 'Alternar atribución',
      zoomIn: 'Acercar',
      zoomOut: 'Alejar',
    },
    metric: {
      progress: 'progreso',
    },
    modal: {
      close: 'Cerrar',
    },
    numberField: {
      decrement: 'Decrementar',
      increment: 'Incrementar',
      roledescription: 'campo numérico',
    },
    numberStepper: {
      decrement: 'Decrementar',
      increment: 'Incrementar',
      roledescription: 'campo numérico',
    },
    pagination: {
      next: 'Página siguiente',
      nextLabel: 'Siguiente',
      prev: 'Página anterior',
      prevLabel: 'Anterior',
    },
    pressableFeedback: {
      confirmed: 'Confirmado',
      holdInstructions: 'Mantén pulsado para confirmar',
    },
    promptInput: {
      attach: 'Adjuntar archivo',
      edit: 'Editar',
      failed: 'Error en la respuesta',
      label: 'Entrada de mensaje',
      placeholder: '¿Qué quieres saber?',
      queue: 'Mensajes en cola',
      queued: 'Mensaje en cola',
      remove: 'Quitar de la cola',
      retry: 'Intentar de nuevo',
      send: 'Enviar mensaje',
      sendNow: 'Enviar ahora',
      stop: 'Detener generación',
      stopped: 'Respuesta detenida',
    },
    richTable: {
      dragColumn: 'Reordenar',
      noData: 'Sin datos',
      reorderLocked: 'Quita la ordenación y la agrupación para reordenar las filas.',
      row: 'Fila {index}',
    },
    sheet: {
      dismiss: 'Descartar',
    },
    sidebar: {
      close: 'Cerrar barra lateral',
      toggle: 'Alternar',
    },
    spinner: {
      label: 'cargando',
    },
    toast: {
      close: 'Cerrar',
    },
    toc: {
      title: 'En esta página',
    },
  },
})
