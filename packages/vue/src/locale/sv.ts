import { defineLocale } from './defineLocale'

/** Svenska (`sv`). Keys left out fall back to English. */
export const sv = defineLocale({
  name: 'Svenska',
  code: 'sv',
  messages: {
    alert: {
      close: 'Stäng',
    },
    alertDialog: {
      close: 'Stäng',
    },
    autocomplete: {
      searchPlaceholder: 'Sök…',
    },
    breadcrumbs: {
      label: 'brödsmulor',
    },
    carousel: {
      dots: 'Välj bild att visa',
      goto: 'Gå till {slide}',
      next: 'Nästa',
      prev: 'Föregående',
      roledescription: 'karusell',
      slide: 'bild',
    },
    chainOfThought: {
      active: 'Pågår:',
      done: 'Klart:',
      pending: 'Väntar:',
      thinking: 'Tänker…',
      thought: 'Tanke',
      thoughtFor: 'Tänkte i {duration}',
    },
    chatAttachment: {
      error: 'Uppladdningen misslyckades',
      failed: 'Uppladdningen av {filename} misslyckades',
      image: 'Bildbilaga',
      remove: 'Ta bort {filename}',
      uploaded: '{filename} uppladdad',
      uploading: 'Laddar upp {filename}',
    },
    chatConversation: {
      label: 'Konversation',
      responseComplete: 'Svaret är klart',
      scrollToBottom: 'Rulla till botten',
    },
    chatLoader: {
      label: 'Laddar svar',
    },
    chatMessage: {
      user: 'Du sa',
      assistant: 'Assistenten sa',
      system: 'Systemet sa',
    },
    chatMessageActions: {
      label: 'Meddelandeåtgärder',
      copy: 'Kopiera',
      copied: 'Kopierad',
      like: 'Bra svar',
      dislike: 'Dåligt svar',
      regenerate: 'Generera om',
      more: 'Fler åtgärder',
      edit: 'Redigera',
      share: 'Dela',
    },
    chatSource: {
      source: '{count} källa',
      sources: '{count} källor',
    },
    chatTool: {
      approval: 'Godkännande krävs:',
      approve: 'Godkänn',
      call: '{count} verktygsanrop',
      calls: '{count} verktygsanrop',
      denied: 'Nekad:',
      deny: 'Neka',
      failed: 'Misslyckades:',
      running: 'Kör verktyg:',
      used: 'Använt verktyg:',
    },
    closeButton: {
      close: 'Stäng',
    },
    codeBlock: {
      copy: 'Kopiera kod till urklipp',
    },
    comboBox: {
      trigger: 'Visa alternativ',
    },
    commandPalette: {
      back: 'Tillbaka',
      close: 'Stäng',
      noData: 'Inga data',
      placeholder: 'Skriv ett kommando eller sök…',
      results: 'Resultat',
    },
    dashboardSidebar: {
      close: 'Stäng sidofältet',
    },
    dashboardSidebarCollapse: {
      collapse: 'Minimera sidofältet',
      expand: 'Expandera sidofältet',
    },
    dashboardSidebarToggle: {
      close: 'Stäng sidofältet',
      open: 'Öppna sidofältet',
    },
    dragAndDrop: {
      after: 'Släpp efter {item}',
      before: 'Släpp före {item}',
      boundary: 'Det finns inga fler platser att släppa på i den här riktningen.',
      cancelled: 'Släppet avbröts.',
      expanded: '{item} expanderad.',
      handle: 'Dra {item}',
      inside: 'Släpp i {item}',
      instructions: 'Tryck på Enter för att börja dra.',
      items: {
        one: '{count} objekt',
        other: '{count} objekt',
      },
      movedAfter: 'Flyttade {item} efter {target}.',
      movedBefore: 'Flyttade {item} före {target}.',
      movedInside: 'Flyttade {item} in i {target}.',
      noTarget: 'Det finns ingen plats att släppa det på.',
      started:
        'Plockade upp {item}. Använd piltangenterna för att välja plats, Enter för att släppa, Escape för att avbryta.',
      startedMany: {
        one: 'Plockade upp {count} objekt. Använd piltangenterna för att välja plats, Enter för att släppa det, Escape för att avbryta.',
        other:
          'Plockade upp {count} objekt. Använd piltangenterna för att välja plats, Enter för att släppa dem, Escape för att avbryta.',
      },
    },
    drawer: {
      close: 'Stäng',
    },
    dropZone: {
      removeFile: 'Ta bort {filename}',
    },
    editor: {
      cantMove: 'Kan inte flytta block',
      moved: 'Block flyttat',
      movedDown: 'Block flyttat nedåt',
      movedUp: 'Block flyttat uppåt',
    },
    editorDragHandle: {
      label: 'Dra för att flytta, klicka för att markera',
    },
    editorMenu: {
      commands: 'Kommandon',
      loading: 'Laddar',
      mentions: 'Omnämnanden',
      noResults: 'Inga resultat',
      results: {
        one: '{count} resultat',
        other: '{count} resultat',
      },
    },
    error: {
      clear: 'Tillbaka till startsidan',
    },
    header: {
      close: 'Stäng menyn',
      open: 'Öppna menyn',
    },
    map: {
      closePopup: 'Stäng popup',
      cooperativeGesturesMac: 'Använd ⌘ + scroll för att zooma kartan',
      cooperativeGesturesMobile: 'Använd två fingrar för att flytta kartan',
      cooperativeGesturesWindows: 'Använd Ctrl + scroll för att zooma kartan',
      dragInstructions:
        'Tryck på piltangenterna för att flytta markören. Håll ned Shift för att flytta den längre.',
      draggableMarker: 'dragbar markör',
      exitFullscreen: 'Avsluta helskärm',
      fullscreen: 'Starta helskärm',
      label: 'Karta',
      locate: 'Hitta min plats',
      marker: 'Kartmarkör',
      popup: 'Kartpopup',
      resetBearing: 'Återställ riktningen till norr',
      toggleAttribution: 'Visa eller dölj källhänvisning',
      zoomIn: 'Zooma in',
      zoomOut: 'Zooma ut',
    },
    metric: {
      progress: 'förlopp',
    },
    modal: {
      close: 'Stäng',
    },
    numberField: {
      decrement: 'Minska',
      increment: 'Öka',
      roledescription: 'sifferfält',
    },
    numberStepper: {
      decrement: 'Minska',
      increment: 'Öka',
      roledescription: 'sifferfält',
    },
    pagination: {
      next: 'Nästa sida',
      nextLabel: 'Nästa',
      prev: 'Föregående sida',
      prevLabel: 'Föregående',
    },
    pressableFeedback: {
      confirmed: 'Bekräftad',
      holdInstructions: 'Håll inne för att bekräfta',
    },
    promptInput: {
      attach: 'Bifoga fil',
      edit: 'Redigera',
      failed: 'Svaret misslyckades',
      label: 'Meddelandefält',
      placeholder: 'Vad vill du veta?',
      queue: 'Köade meddelanden',
      queued: 'Meddelandet köades',
      remove: 'Ta bort från kön',
      retry: 'Försök igen',
      send: 'Skicka meddelande',
      sendNow: 'Skicka nu',
      stop: 'Stoppa generering',
      stopped: 'Svaret stoppades',
    },
    richTable: {
      dragColumn: 'Ändra ordning',
      noData: 'Inga data',
      reorderLocked: 'Rensa sortering och gruppering för att ändra ordningen på raderna.',
      row: 'Rad {index}',
    },
    sheet: {
      dismiss: 'Stäng',
    },
    sidebar: {
      close: 'Stäng sidofältet',
      toggle: 'Växla',
    },
    spinner: {
      label: 'laddar',
    },
    toast: {
      close: 'Stäng',
    },
    toc: {
      title: 'På denna sida',
    },
  },
})
