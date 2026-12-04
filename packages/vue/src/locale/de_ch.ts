import { defineLocale } from './defineLocale'

/** Schweizer Hochdeutsch (`de-CH`). Keys left out fall back to English. */
export const de_ch = defineLocale({
  name: 'Schweizer Hochdeutsch',
  code: 'de-CH',
  messages: {
    alert: {
      close: 'Schliessen',
    },
    alertDialog: {
      close: 'Schliessen',
    },
    autocomplete: {
      searchPlaceholder: 'Suchen…',
    },
    breadcrumbs: {
      label: 'Brotkrümelnavigation',
    },
    carousel: {
      dots: 'Folie zur Anzeige auswählen',
      goto: 'Gehe zu {slide}',
      next: 'Weiter',
      prev: 'Zurück',
      roledescription: 'Karussell',
      slide: 'Folie',
    },
    chainOfThought: {
      active: 'In Bearbeitung:',
      done: 'Erledigt:',
      pending: 'Ausstehend:',
      thinking: 'Denkt nach…',
      thought: 'Gedacht',
      thoughtFor: 'Nachgedacht für {duration}',
    },
    chatAttachment: {
      error: 'Upload fehlgeschlagen',
      failed: 'Upload von {filename} fehlgeschlagen',
      image: 'Bildanhang',
      remove: '{filename} entfernen',
      uploaded: '{filename} hochgeladen',
      uploading: '{filename} wird hochgeladen',
    },
    chatConversation: {
      label: 'Unterhaltung',
      responseComplete: 'Antwort vollständig',
      scrollToBottom: 'Nach unten scrollen',
    },
    chatLoader: {
      label: 'Antwort wird geladen',
    },
    chatMessage: {
      user: 'Sie sagten',
      assistant: 'Der Assistent sagte',
      system: 'Das System sagte',
    },
    chatMessageActions: {
      label: 'Nachrichtenaktionen',
      copy: 'Kopieren',
      copied: 'Kopiert',
      like: 'Gute Antwort',
      dislike: 'Schlechte Antwort',
      regenerate: 'Neu generieren',
      more: 'Weitere Aktionen',
      edit: 'Bearbeiten',
      share: 'Teilen',
    },
    chatSource: {
      source: '{count} Quelle',
      sources: '{count} Quellen',
    },
    chatTool: {
      approval: 'Genehmigung erforderlich:',
      approve: 'Genehmigen',
      call: '{count} Tool-Aufruf',
      calls: '{count} Tool-Aufrufe',
      denied: 'Abgelehnt:',
      deny: 'Ablehnen',
      failed: 'Fehlgeschlagen:',
      running: 'Tool läuft:',
      used: 'Tool verwendet:',
    },
    closeButton: {
      close: 'Schliessen',
    },
    codeBlock: {
      copy: 'Code in die Zwischenablage kopieren',
    },
    comboBox: {
      trigger: 'Optionen anzeigen',
    },
    commandPalette: {
      back: 'Zurück',
      close: 'Schliessen',
      noData: 'Keine Daten',
      placeholder: 'Geben Sie einen Befehl ein oder suchen Sie…',
      results: 'Ergebnisse',
    },
    dashboardSidebar: {
      close: 'Seitenleiste schliessen',
    },
    dashboardSidebarCollapse: {
      collapse: 'Seitenleiste einklappen',
      expand: 'Seitenleiste erweitern',
    },
    dashboardSidebarToggle: {
      close: 'Seitenleiste schliessen',
      open: 'Seitenleiste öffnen',
    },
    dragAndDrop: {
      after: 'Nach {item} ablegen',
      before: 'Vor {item} ablegen',
      boundary: 'In diese Richtung gibt es keine weiteren Ablagepositionen.',
      cancelled: 'Ablegen abgebrochen.',
      expanded: '{item} erweitert.',
      handle: '{item} ziehen',
      inside: 'In {item} ablegen',
      instructions: 'Drücken Sie die Eingabetaste, um das Ziehen zu starten.',
      items: {
        one: '{count} Element',
        other: '{count} Elemente',
      },
      movedAfter: '{item} nach {target} verschoben.',
      movedBefore: '{item} vor {target} verschoben.',
      movedInside: '{item} in {target} verschoben.',
      noTarget: 'Es gibt keine Stelle, an der es abgelegt werden kann.',
      started:
        '{item} aufgenommen. Drücken Sie die Pfeiltasten, um das Ziel zu wählen, Eingabetaste zum Ablegen, Escape zum Abbrechen.',
      startedMany: {
        one: '{count} Element aufgenommen. Drücken Sie die Pfeiltasten, um das Ziel zu wählen, Eingabetaste zum Ablegen, Escape zum Abbrechen.',
        other:
          '{count} Elemente aufgenommen. Drücken Sie die Pfeiltasten, um die Ziele zu wählen, Eingabetaste zum Ablegen, Escape zum Abbrechen.',
      },
    },
    drawer: {
      close: 'Schliessen',
    },
    dropZone: {
      removeFile: '{filename} entfernen',
    },
    editor: {
      cantMove: 'Block kann nicht verschoben werden',
      moved: 'Block verschoben',
      movedDown: 'Block nach unten verschoben',
      movedUp: 'Block nach oben verschoben',
    },
    editorDragHandle: {
      label: 'Zum Verschieben ziehen, zum Auswählen klicken',
    },
    editorMenu: {
      commands: 'Befehle',
      loading: 'Wird geladen',
      mentions: 'Erwähnungen',
      noResults: 'Keine Ergebnisse',
      results: {
        one: '{count} Ergebnis',
        other: '{count} Ergebnisse',
      },
    },
    error: {
      clear: 'Zurück zur Startseite',
    },
    header: {
      close: 'Menü schliessen',
      open: 'Menü öffnen',
    },
    map: {
      closePopup: 'Popup schliessen',
      cooperativeGesturesMac: 'Verwenden Sie ⌘ + Scrollen, um die Karte zu zoomen',
      cooperativeGesturesMobile: 'Verwenden Sie zwei Finger, um die Karte zu verschieben',
      cooperativeGesturesWindows: 'Verwenden Sie Strg + Scrollen, um die Karte zu zoomen',
      dragInstructions:
        'Drücken Sie die Pfeiltasten, um die Markierung zu verschieben. Halten Sie Umschalt gedrückt, um sie weiter zu verschieben.',
      draggableMarker: 'verschiebbare Markierung',
      exitFullscreen: 'Vollbild beenden',
      fullscreen: 'Vollbild aktivieren',
      label: 'Karte',
      locate: 'Meinen Standort finden',
      marker: 'Kartenmarkierung',
      popup: 'Kartenpopup',
      resetBearing: 'Ausrichtung auf Norden zurücksetzen',
      toggleAttribution: 'Quellenangabe umschalten',
      zoomIn: 'Vergrössern',
      zoomOut: 'Verkleinern',
    },
    metric: {
      progress: 'Fortschritt',
    },
    modal: {
      close: 'Schliessen',
    },
    numberField: {
      decrement: 'Verringern',
      increment: 'Erhöhen',
      roledescription: 'Zahlenfeld',
    },
    numberStepper: {
      decrement: 'Verringern',
      increment: 'Erhöhen',
      roledescription: 'Zahlenfeld',
    },
    pagination: {
      next: 'Nächste Seite',
      nextLabel: 'Weiter',
      prev: 'Vorherige Seite',
      prevLabel: 'Zurück',
    },
    pressableFeedback: {
      confirmed: 'Bestätigt',
      holdInstructions: 'Gedrückt halten zum Bestätigen',
    },
    promptInput: {
      attach: 'Datei anhängen',
      edit: 'Bearbeiten',
      failed: 'Antwort fehlgeschlagen',
      label: 'Nachrichteneingabe',
      placeholder: 'Was möchten Sie wissen?',
      queue: 'Nachrichten in der Warteschlange',
      queued: 'Nachricht in Warteschlange',
      remove: 'Aus Warteschlange entfernen',
      retry: 'Erneut versuchen',
      send: 'Nachricht senden',
      sendNow: 'Jetzt senden',
      stop: 'Generierung stoppen',
      stopped: 'Antwort gestoppt',
    },
    richTable: {
      dragColumn: 'Neu anordnen',
      noData: 'Keine Daten',
      reorderLocked: 'Sortierung und Gruppierung aufheben, um Zeilen neu anzuordnen.',
      row: 'Zeile {index}',
    },
    sheet: {
      dismiss: 'Schliessen',
    },
    sidebar: {
      close: 'Seitenleiste schliessen',
      toggle: 'Umschalten',
    },
    spinner: {
      label: 'wird geladen',
    },
    toast: {
      close: 'Schliessen',
    },
    toc: {
      title: 'Auf dieser Seite',
    },
  },
})
