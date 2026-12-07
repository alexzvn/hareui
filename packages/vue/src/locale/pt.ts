import { defineLocale } from './defineLocale'

/** Português (`pt`). Keys left out fall back to English. */
export const pt = defineLocale({
  name: 'Português',
  code: 'pt',
  messages: {
    alert: {
      close: 'Fechar',
    },
    alertDialog: {
      close: 'Fechar',
    },
    autocomplete: {
      searchPlaceholder: 'Pesquisar…',
    },
    breadcrumbs: {
      label: 'trilho de navegação',
    },
    carousel: {
      dots: 'Escolher slide para exibir',
      goto: 'Ir ao diapositivo {slide}',
      next: 'Próximo',
      prev: 'Anterior',
      roledescription: 'carrossel',
      slide: 'diapositivo',
    },
    chainOfThought: {
      active: 'Em curso:',
      done: 'Concluído:',
      pending: 'Pendente:',
      thinking: 'A pensar…',
      thought: 'Pensamento',
      thoughtFor: 'Pensou durante {duration}',
    },
    chatAttachment: {
      error: 'Falha no carregamento',
      failed: 'Falha ao carregar {filename}',
      image: 'Anexo de imagem',
      remove: 'Remover {filename}',
      uploaded: '{filename} carregado',
      uploading: 'A carregar {filename}',
    },
    chatConversation: {
      label: 'Conversa',
      responseComplete: 'Resposta concluída',
      scrollToBottom: 'Deslocar para o fim',
    },
    chatLoader: {
      label: 'A carregar resposta',
    },
    chatMessage: {
      user: 'Disseste',
      assistant: 'O assistente disse',
      system: 'O sistema disse',
    },
    chatMessageActions: {
      label: 'Ações da mensagem',
      copy: 'Copiar',
      copied: 'Copiado',
      like: 'Boa resposta',
      dislike: 'Má resposta',
      regenerate: 'Gerar novamente',
      more: 'Mais ações',
      edit: 'Editar',
      share: 'Partilhar',
    },
    chatSource: {
      source: '{count} fonte',
      sources: '{count} fontes',
    },
    chatTool: {
      approval: 'É necessária aprovação:',
      approve: 'Aprovar',
      call: '{count} chamada de ferramenta',
      calls: '{count} chamadas de ferramentas',
      denied: 'Negado:',
      deny: 'Negar',
      failed: 'Falhou:',
      running: 'A executar ferramenta:',
      used: 'Ferramenta utilizada:',
    },
    closeButton: {
      close: 'Fechar',
    },
    codeBlock: {
      copy: 'Copiar código para a área de transferência',
    },
    comboBox: {
      trigger: 'Mostrar opções',
    },
    commandPalette: {
      back: 'Voltar',
      close: 'Fechar',
      noData: 'Sem dados',
      placeholder: 'Digite um comando ou pesquise…',
      results: 'Resultados',
    },
    dashboardSidebar: {
      close: 'Fechar barra lateral',
    },
    dashboardSidebarCollapse: {
      collapse: 'Recolher barra lateral',
      expand: 'Expandir barra lateral',
    },
    dashboardSidebarToggle: {
      close: 'Fechar barra lateral',
      open: 'Abrir barra lateral',
    },
    dragAndDrop: {
      after: 'Largar depois de {item}',
      before: 'Largar antes de {item}',
      boundary: 'Não há mais locais para largar nesta direção.',
      cancelled: 'Largar cancelado.',
      expanded: '{item} expandido.',
      handle: 'Arrastar {item}',
      inside: 'Largar dentro de {item}',
      instructions: 'Prima Enter para começar a arrastar.',
      items: {
        one: '{count} item',
        many: '{count} de itens',
        other: '{count} itens',
      },
      movedAfter: '{item} movido depois de {target}.',
      movedBefore: '{item} movido antes de {target}.',
      movedInside: '{item} movido para dentro de {target}.',
      noTarget: 'Não há local para largar.',
      started:
        '{item} apanhado. Prima as setas para escolher onde fica, Enter para largar, Escape para cancelar.',
      startedMany: {
        one: '{count} item apanhado. Prima as setas para escolher onde fica, Enter para largar, Escape para cancelar.',
        many: '{count} de itens apanhados. Prima as setas para escolher onde ficam, Enter para largar, Escape para cancelar.',
        other:
          '{count} itens apanhados. Prima as setas para escolher onde ficam, Enter para largar, Escape para cancelar.',
      },
    },
    drawer: {
      close: 'Fechar',
    },
    dropZone: {
      removeFile: 'Remover {filename}',
    },
    editor: {
      cantMove: 'Não é possível mover o bloco',
      moved: 'Bloco movido',
      movedDown: 'Bloco movido para baixo',
      movedUp: 'Bloco movido para cima',
    },
    editorDragHandle: {
      label: 'Arraste para mover, clique para selecionar',
    },
    editorMenu: {
      commands: 'Comandos',
      loading: 'A carregar',
      mentions: 'Menções',
      noResults: 'Sem resultados',
      results: {
        one: '{count} resultado',
        many: '{count} de resultados',
        other: '{count} resultados',
      },
    },
    error: {
      clear: 'Voltar para a página inicial',
    },
    header: {
      close: 'Fechar menu',
      open: 'Abrir menu',
    },
    map: {
      closePopup: 'Fechar pop-up',
      cooperativeGesturesMac: 'Utilize ⌘ + deslocar para ampliar o mapa',
      cooperativeGesturesMobile: 'Utilize dois dedos para mover o mapa',
      cooperativeGesturesWindows: 'Utilize Ctrl + deslocar para ampliar o mapa',
      dragInstructions:
        'Prima as setas para mover o marcador. Mantenha Shift premido para o mover mais.',
      draggableMarker: 'marcador arrastável',
      exitFullscreen: 'Sair do ecrã inteiro',
      fullscreen: 'Entrar em ecrã inteiro',
      label: 'Mapa',
      locate: 'Encontrar a minha localização',
      marker: 'Marcador do mapa',
      popup: 'Pop-up do mapa',
      resetBearing: 'Repor orientação para norte',
      toggleAttribution: 'Alternar atribuição',
      zoomIn: 'Ampliar',
      zoomOut: 'Reduzir',
    },
    metric: {
      progress: 'progresso',
    },
    modal: {
      close: 'Fechar',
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
      next: 'Próxima página',
      nextLabel: 'Próximo',
      prev: 'Página anterior',
      prevLabel: 'Anterior',
    },
    pressableFeedback: {
      confirmed: 'Confirmado',
      holdInstructions: 'Prima continuamente para confirmar',
    },
    promptInput: {
      attach: 'Anexar ficheiro',
      edit: 'Editar',
      failed: 'A resposta falhou',
      label: 'Entrada de mensagem',
      placeholder: 'O que queres saber?',
      queue: 'Mensagens em fila',
      queued: 'Mensagem colocada em fila',
      remove: 'Remover da fila',
      retry: 'Tentar novamente',
      send: 'Enviar mensagem',
      sendNow: 'Enviar agora',
      stop: 'Parar geração',
      stopped: 'Resposta interrompida',
    },
    richTable: {
      dragColumn: 'Reordenar',
      noData: 'Sem dados',
      reorderLocked: 'Limpe a ordenação e o agrupamento para reordenar as linhas.',
      row: 'Linha {index}',
    },
    sheet: {
      dismiss: 'Fechar',
    },
    sidebar: {
      close: 'Fechar barra lateral',
      toggle: 'Alternar',
    },
    spinner: {
      label: 'a carregar',
    },
    toast: {
      close: 'Fechar',
    },
    toc: {
      title: 'Nesta página',
    },
  },
})
