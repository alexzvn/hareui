import { defineLocale } from './defineLocale'

/** Français (`fr`). Keys left out fall back to English. */
export const fr = defineLocale({
  name: 'Français',
  code: 'fr',
  messages: {
    alert: {
      close: 'Fermer',
    },
    alertDialog: {
      close: 'Fermer',
    },
    autocomplete: {
      searchPlaceholder: 'Rechercher…',
    },
    breadcrumbs: {
      label: "fil d'Ariane",
    },
    carousel: {
      dots: 'Choisir la diapositive à afficher',
      goto: 'Aller à {slide}',
      next: 'Suivant',
      prev: 'Précédent',
      roledescription: 'carrousel',
      slide: 'diapositive',
    },
    chainOfThought: {
      active: 'En cours :',
      done: 'Terminé :',
      pending: 'En attente :',
      thinking: 'Réflexion…',
      thought: 'Réflexion',
      thoughtFor: 'Réflexion pendant {duration}',
    },
    chatAttachment: {
      error: 'Échec du téléversement',
      failed: 'Échec du téléversement de {filename}',
      image: 'Pièce jointe image',
      remove: 'Supprimer {filename}',
      uploaded: '{filename} téléversé',
      uploading: 'Téléversement de {filename}',
    },
    chatConversation: {
      label: 'Conversation',
      responseComplete: 'Réponse terminée',
      scrollToBottom: 'Aller en bas',
    },
    chatLoader: {
      label: 'Chargement de la réponse',
    },
    chatMessage: {
      user: 'Vous avez dit',
      assistant: "L'assistant a dit",
      system: 'Le système a dit',
    },
    chatMessageActions: {
      label: 'Actions du message',
      copy: 'Copier',
      copied: 'Copié',
      like: 'Bonne réponse',
      dislike: 'Mauvaise réponse',
      regenerate: 'Régénérer',
      more: "Plus d'actions",
      edit: 'Modifier',
      share: 'Partager',
    },
    chatSource: {
      source: '{count} source',
      sources: '{count} sources',
    },
    chatTool: {
      approval: 'Approbation requise :',
      approve: 'Approuver',
      call: "{count} appel d'outil",
      calls: "{count} appels d'outil",
      denied: 'Refusé :',
      deny: 'Refuser',
      failed: 'Échec :',
      running: 'Outil en cours :',
      used: 'Outil utilisé :',
    },
    closeButton: {
      close: 'Fermer',
    },
    codeBlock: {
      copy: 'Copier le code dans le presse-papiers',
    },
    comboBox: {
      trigger: 'Afficher les options',
    },
    commandPalette: {
      back: 'Retour',
      close: 'Fermer',
      noData: 'Aucune donnée',
      placeholder: 'Tapez une commande ou recherchez…',
      results: 'Résultats',
    },
    dashboardSidebar: {
      close: 'Fermer la barre latérale',
    },
    dashboardSidebarCollapse: {
      collapse: 'Replier la barre latérale',
      expand: 'Déployer la barre latérale',
    },
    dashboardSidebarToggle: {
      close: 'Fermer la barre latérale',
      open: 'Ouvrir la barre latérale',
    },
    dragAndDrop: {
      after: 'Déposer après {item}',
      before: 'Déposer avant {item}',
      boundary: "Plus d'emplacement où déposer dans cette direction.",
      cancelled: 'Dépôt annulé.',
      expanded: '{item} développé.',
      handle: 'Faire glisser {item}',
      inside: 'Déposer dans {item}',
      instructions: 'Appuyez sur Entrée pour commencer à faire glisser.',
      items: {
        one: '{count} élément',
        many: '{count} d’éléments',
        other: '{count} éléments',
      },
      movedAfter: '{item} déplacé après {target}.',
      movedBefore: '{item} déplacé avant {target}.',
      movedInside: '{item} déplacé dans {target}.',
      noTarget: "Il n'y a pas d'emplacement où le déposer.",
      started:
        "{item} sélectionné. Utilisez les flèches pour choisir l'emplacement, Entrée pour déposer, Échap pour annuler.",
      startedMany: {
        one: '{count} élément sélectionné. Utilisez les flèches pour choisir son emplacement, Entrée pour le déposer, Échap pour annuler.',
        many: "{count} d’éléments sélectionnés. Utilisez les flèches pour choisir l'emplacement, Entrée pour les déposer, Échap pour annuler.",
        other:
          "{count} éléments sélectionnés. Utilisez les flèches pour choisir l'emplacement, Entrée pour les déposer, Échap pour annuler.",
      },
    },
    drawer: {
      close: 'Fermer',
    },
    dropZone: {
      removeFile: 'Supprimer {filename}',
    },
    editor: {
      cantMove: 'Impossible de déplacer le bloc',
      moved: 'Bloc déplacé',
      movedDown: 'Bloc déplacé vers le bas',
      movedUp: 'Bloc déplacé vers le haut',
    },
    editorDragHandle: {
      label: 'Faire glisser pour déplacer, cliquer pour sélectionner',
    },
    editorMenu: {
      commands: 'Commandes',
      loading: 'Chargement',
      mentions: 'Mentions',
      noResults: 'Aucun résultat',
      results: {
        one: '{count} résultat',
        many: '{count} de résultats',
        other: '{count} résultats',
      },
    },
    error: {
      clear: "Retour à l'accueil",
    },
    header: {
      close: 'Fermer le menu',
      open: 'Ouvrir le menu',
    },
    map: {
      closePopup: 'Fermer la fenêtre contextuelle',
      cooperativeGesturesMac: 'Utilisez ⌘ + défilement pour zoomer sur la carte',
      cooperativeGesturesMobile: 'Utilisez deux doigts pour déplacer la carte',
      cooperativeGesturesWindows: 'Utilisez Ctrl + défilement pour zoomer sur la carte',
      dragInstructions:
        'Appuyez sur les flèches pour déplacer le marqueur. Maintenez Maj pour le déplacer plus loin.',
      draggableMarker: 'marqueur déplaçable',
      exitFullscreen: 'Quitter le plein écran',
      fullscreen: 'Passer en plein écran',
      label: 'Carte',
      locate: 'Me localiser',
      marker: 'Marqueur de carte',
      popup: 'Fenêtre contextuelle de carte',
      resetBearing: "Réinitialiser l'orientation vers le nord",
      toggleAttribution: 'Afficher ou masquer les crédits',
      zoomIn: 'Zoom avant',
      zoomOut: 'Zoom arrière',
    },
    metric: {
      progress: 'progression',
    },
    modal: {
      close: 'Fermer',
    },
    numberField: {
      decrement: 'Diminuer',
      increment: 'Augmenter',
      roledescription: 'champ numérique',
    },
    numberStepper: {
      decrement: 'Diminuer',
      increment: 'Augmenter',
      roledescription: 'champ numérique',
    },
    pagination: {
      next: 'Page suivante',
      nextLabel: 'Suivant',
      prev: 'Page précédente',
      prevLabel: 'Précédent',
    },
    pressableFeedback: {
      confirmed: 'Confirmé',
      holdInstructions: 'Appuyez longuement pour confirmer',
    },
    promptInput: {
      attach: 'Joindre un fichier',
      edit: 'Modifier',
      failed: 'Échec de la réponse',
      label: 'Saisie du message',
      placeholder: 'Que voulez-vous savoir ?',
      queue: "Messages en file d'attente",
      queued: "Message mis en file d'attente",
      remove: "Retirer de la file d'attente",
      retry: 'Réessayer',
      send: 'Envoyer le message',
      sendNow: 'Envoyer maintenant',
      stop: 'Arrêter la génération',
      stopped: 'Réponse arrêtée',
    },
    richTable: {
      dragColumn: 'Réordonner',
      noData: 'Aucune donnée',
      reorderLocked: 'Effacez le tri et le regroupement pour réordonner les lignes.',
      row: 'Ligne {index}',
    },
    sheet: {
      dismiss: 'Ignorer',
    },
    sidebar: {
      close: 'Fermer la barre latérale',
      toggle: 'Basculer',
    },
    spinner: {
      label: 'chargement',
    },
    toast: {
      close: 'Fermer',
    },
    toc: {
      title: 'Sur cette page',
    },
  },
})
