import { defineLocale } from './defineLocale'

/** Nederlands (`nl`). Keys left out fall back to English. */
export const nl = defineLocale({
  name: 'Nederlands',
  code: 'nl',
  messages: {
    alert: {
      close: 'Sluiten',
    },
    alertDialog: {
      close: 'Sluiten',
    },
    autocomplete: {
      searchPlaceholder: 'Zoeken…',
    },
    breadcrumbs: {
      label: 'kruimelpad',
    },
    carousel: {
      dots: 'Kies dia om weer te geven',
      goto: 'Ga naar dia {slide}',
      next: 'Volgende',
      prev: 'Vorige',
      roledescription: 'carrousel',
      slide: 'dia',
    },
    chainOfThought: {
      active: 'Bezig:',
      done: 'Klaar:',
      pending: 'In behandeling:',
      thinking: 'Denkt na…',
      thought: 'Gedachte',
      thoughtFor: 'Nagedacht gedurende {duration}',
    },
    chatAttachment: {
      error: 'Uploaden mislukt',
      failed: 'Uploaden van {filename} mislukt',
      image: 'Afbeeldingsbijlage',
      remove: '{filename} verwijderen',
      uploaded: '{filename} geüpload',
      uploading: '{filename} uploaden',
    },
    chatConversation: {
      label: 'Gesprek',
      responseComplete: 'Antwoord voltooid',
      scrollToBottom: 'Naar beneden scrollen',
    },
    chatLoader: {
      label: 'Antwoord laden',
    },
    chatMessage: {
      user: 'Jij zei',
      assistant: 'Assistent zei',
      system: 'Systeem zei',
    },
    chatMessageActions: {
      label: 'Berichtacties',
      copy: 'Kopiëren',
      copied: 'Gekopieerd',
      like: 'Goed antwoord',
      dislike: 'Slecht antwoord',
      regenerate: 'Opnieuw genereren',
      more: 'Meer acties',
      edit: 'Bewerken',
      share: 'Delen',
    },
    chatSource: {
      source: '{count} bron',
      sources: '{count} bronnen',
    },
    chatTool: {
      approval: 'Goedkeuring nodig:',
      approve: 'Goedkeuren',
      call: '{count} toolaanroep',
      calls: '{count} toolaanroepen',
      denied: 'Geweigerd:',
      deny: 'Weigeren',
      failed: 'Mislukt:',
      running: 'Tool wordt uitgevoerd:',
      used: 'Tool gebruikt:',
    },
    closeButton: {
      close: 'Sluiten',
    },
    codeBlock: {
      copy: 'Code naar klembord kopiëren',
    },
    comboBox: {
      trigger: 'Opties tonen',
    },
    commandPalette: {
      back: 'Terug',
      close: 'Sluiten',
      noData: 'Geen gegevens',
      placeholder: 'Typ een commando of zoek…',
      results: 'Resultaten',
    },
    dashboardSidebar: {
      close: 'Zijbalk sluiten',
    },
    dashboardSidebarCollapse: {
      collapse: 'Zijbalk invouwen',
      expand: 'Zijbalk uitvouwen',
    },
    dashboardSidebarToggle: {
      close: 'Zijbalk sluiten',
      open: 'Zijbalk openen',
    },
    dragAndDrop: {
      after: 'Neerzetten na {item}',
      before: 'Neerzetten voor {item}',
      boundary: 'Er zijn geen plekken meer om in deze richting neer te zetten.',
      cancelled: 'Slepen geannuleerd.',
      expanded: '{item} uitgeklapt.',
      handle: '{item} slepen',
      inside: 'Neerzetten in {item}',
      instructions: 'Druk op Enter om te beginnen met slepen.',
      items: {
        one: '{count} item',
        other: '{count} items',
      },
      movedAfter: '{item} verplaatst na {target}.',
      movedBefore: '{item} verplaatst voor {target}.',
      movedInside: '{item} verplaatst naar {target}.',
      noTarget: 'Er is geen plek om het neer te zetten.',
      started:
        '{item} opgepakt. Gebruik de pijltjestoetsen om te kiezen waar het naartoe gaat, Enter om neer te zetten, Escape om te annuleren.',
      startedMany: {
        one: '{count} item opgepakt. Gebruik de pijltjestoetsen om te kiezen waar het naartoe gaat, Enter om het neer te zetten, Escape om te annuleren.',
        other:
          '{count} items opgepakt. Gebruik de pijltjestoetsen om te kiezen waar ze naartoe gaan, Enter om ze neer te zetten, Escape om te annuleren.',
      },
    },
    drawer: {
      close: 'Sluiten',
    },
    dropZone: {
      removeFile: '{filename} verwijderen',
    },
    editor: {
      cantMove: 'Blok kan niet worden verplaatst',
      moved: 'Blok verplaatst',
      movedDown: 'Blok naar beneden verplaatst',
      movedUp: 'Blok naar boven verplaatst',
    },
    editorDragHandle: {
      label: 'Slepen om te verplaatsen, klikken om te selecteren',
    },
    editorMenu: {
      commands: 'Opdrachten',
      loading: 'Laden',
      mentions: 'Vermeldingen',
      noResults: 'Geen resultaten',
      results: {
        one: '{count} resultaat',
        other: '{count} resultaten',
      },
    },
    error: {
      clear: 'Terug naar home',
    },
    header: {
      close: 'Menu sluiten',
      open: 'Menu openen',
    },
    map: {
      closePopup: 'Pop-up sluiten',
      cooperativeGesturesMac: 'Gebruik ⌘ + scrollen om de kaart te zoomen',
      cooperativeGesturesMobile: 'Gebruik twee vingers om de kaart te verplaatsen',
      cooperativeGesturesWindows: 'Gebruik Ctrl + scrollen om de kaart te zoomen',
      dragInstructions:
        'Druk op de pijltjestoetsen om de markering te verplaatsen. Houd Shift ingedrukt om hem verder te verplaatsen.',
      draggableMarker: 'verplaatsbare markering',
      exitFullscreen: 'Volledig scherm verlaten',
      fullscreen: 'Volledig scherm openen',
      label: 'Kaart',
      locate: 'Mijn locatie zoeken',
      marker: 'Kaartmarkering',
      popup: 'Kaart-pop-up',
      resetBearing: 'Richting terugzetten naar noord',
      toggleAttribution: 'Bronvermelding wisselen',
      zoomIn: 'Inzoomen',
      zoomOut: 'Uitzoomen',
    },
    metric: {
      progress: 'voortgang',
    },
    modal: {
      close: 'Sluiten',
    },
    numberField: {
      decrement: 'Verlagen',
      increment: 'Verhogen',
      roledescription: 'getalveld',
    },
    numberStepper: {
      decrement: 'Verlagen',
      increment: 'Verhogen',
      roledescription: 'getalveld',
    },
    pagination: {
      next: 'Volgende pagina',
      nextLabel: 'Volgende',
      prev: 'Vorige pagina',
      prevLabel: 'Vorige',
    },
    pressableFeedback: {
      confirmed: 'Bevestigd',
      holdInstructions: 'Houd ingedrukt om te bevestigen',
    },
    promptInput: {
      attach: 'Bestand bijvoegen',
      edit: 'Bewerken',
      failed: 'Antwoord mislukt',
      label: 'Berichtinvoer',
      placeholder: 'Wat wil je weten?',
      queue: 'Berichten in wachtrij',
      queued: 'Bericht in wachtrij geplaatst',
      remove: 'Uit wachtrij verwijderen',
      retry: 'Opnieuw proberen',
      send: 'Bericht verzenden',
      sendNow: 'Nu verzenden',
      stop: 'Genereren stoppen',
      stopped: 'Antwoord gestopt',
    },
    richTable: {
      dragColumn: 'Opnieuw ordenen',
      noData: 'Geen gegevens',
      reorderLocked: 'Wis sortering en groepering om rijen opnieuw te ordenen.',
      row: 'Rij {index}',
    },
    sheet: {
      dismiss: 'Sluiten',
    },
    sidebar: {
      close: 'Zijbalk sluiten',
      toggle: 'Schakelen',
    },
    spinner: {
      label: 'laden',
    },
    toast: {
      close: 'Sluiten',
    },
    toc: {
      title: 'Op deze pagina',
    },
  },
})
