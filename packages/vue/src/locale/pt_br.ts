import { defineLocale } from './defineLocale'

/** Português (Brasil) (`pt-BR`). Keys left out fall back to English. */
export const pt_br = defineLocale({
  name: 'Português (Brasil)',
  code: 'pt-BR',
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
      label: 'trilha de navegação',
    },
    carousel: {
      dots: 'Escolher slide para exibir',
      goto: 'Ir para a slide {slide}',
      next: 'Próximo',
      prev: 'Anterior',
      roledescription: 'carrossel',
      slide: 'slide',
    },
    chainOfThought: {
      active: 'Em andamento:',
      done: 'Concluído:',
      pending: 'Pendente:',
      thinking: 'Pensando…',
      thought: 'Pensamento',
      thoughtFor: 'Pensou por {duration}',
    },
    chatAttachment: {
      error: 'Falha no envio',
      failed: 'Falha no envio de {filename}',
      image: 'Anexo de imagem',
      remove: 'Remover {filename}',
      uploaded: '{filename} enviado',
      uploading: 'Enviando {filename}',
    },
    chatConversation: {
      label: 'Conversa',
      responseComplete: 'Resposta concluída',
      scrollToBottom: 'Rolar até o final',
    },
    chatLoader: {
      label: 'Carregando resposta',
    },
    chatMessage: {
      user: 'Você disse',
      assistant: 'O assistente disse',
      system: 'O sistema disse',
    },
    chatMessageActions: {
      label: 'Ações da mensagem',
      copy: 'Copiar',
      copied: 'Copiado',
      like: 'Boa resposta',
      dislike: 'Resposta ruim',
      regenerate: 'Gerar novamente',
      more: 'Mais ações',
      edit: 'Editar',
      share: 'Compartilhar',
    },
    chatSource: {
      source: '{count} fonte',
      sources: '{count} fontes',
    },
    chatTool: {
      approval: 'Aprovação necessária:',
      approve: 'Aprovar',
      call: '{count} chamada de ferramenta',
      calls: '{count} chamadas de ferramenta',
      denied: 'Negado:',
      deny: 'Negar',
      failed: 'Falhou:',
      running: 'Executando ferramenta:',
      used: 'Ferramenta usada:',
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
      noData: 'Nenhum dado',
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
      after: 'Soltar depois de {item}',
      before: 'Soltar antes de {item}',
      boundary: 'Não há mais locais para soltar nessa direção.',
      cancelled: 'Soltura cancelada.',
      expanded: '{item} expandido.',
      handle: 'Arrastar {item}',
      inside: 'Soltar dentro de {item}',
      instructions: 'Pressione Enter para começar a arrastar.',
      items: {
        one: '{count} item',
        many: '{count} de itens',
        other: '{count} itens',
      },
      movedAfter: '{item} movido depois de {target}.',
      movedBefore: '{item} movido antes de {target}.',
      movedInside: '{item} movido para dentro de {target}.',
      noTarget: 'Não há lugar para soltar.',
      started:
        '{item} selecionado. Use as setas para escolher onde ficará, Enter para soltar, Escape para cancelar.',
      startedMany: {
        one: '{count} item selecionado. Use as setas para escolher onde ficará, Enter para soltar, Escape para cancelar.',
        many: '{count} de itens selecionados. Use as setas para escolher onde ficarão, Enter para soltar, Escape para cancelar.',
        other:
          '{count} itens selecionados. Use as setas para escolher onde ficarão, Enter para soltar, Escape para cancelar.',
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
      loading: 'Carregando',
      mentions: 'Menções',
      noResults: 'Nenhum resultado',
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
      cooperativeGesturesMac: 'Use ⌘ + rolagem para dar zoom no mapa',
      cooperativeGesturesMobile: 'Use dois dedos para mover o mapa',
      cooperativeGesturesWindows: 'Use Ctrl + rolagem para dar zoom no mapa',
      dragInstructions: 'Pressione as setas para mover o marcador. Segure Shift para mover mais.',
      draggableMarker: 'marcador arrastável',
      exitFullscreen: 'Sair da tela cheia',
      fullscreen: 'Entrar em tela cheia',
      label: 'Mapa',
      locate: 'Encontrar minha localização',
      marker: 'Marcador do mapa',
      popup: 'Pop-up do mapa',
      resetBearing: 'Redefinir direção para o norte',
      toggleAttribution: 'Alternar atribuição',
      zoomIn: 'Aumentar zoom',
      zoomOut: 'Diminuir zoom',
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
      holdInstructions: 'Pressione e segure para confirmar',
    },
    promptInput: {
      attach: 'Anexar arquivo',
      edit: 'Editar',
      failed: 'A resposta falhou',
      label: 'Entrada de mensagem',
      placeholder: 'O que você quer saber?',
      queue: 'Mensagens na fila',
      queued: 'Mensagem adicionada à fila',
      remove: 'Remover da fila',
      retry: 'Tentar novamente',
      send: 'Enviar mensagem',
      sendNow: 'Enviar agora',
      stop: 'Parar geração',
      stopped: 'Resposta interrompida',
    },
    richTable: {
      dragColumn: 'Reordenar',
      noData: 'Nenhum dado',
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
      label: 'carregando',
    },
    toast: {
      close: 'Fechar',
    },
    toc: {
      title: 'Nesta página',
    },
  },
})
