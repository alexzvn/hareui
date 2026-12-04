import { defineLocale } from './defineLocale'

/** Slovenčina (`sk`). Keys left out fall back to English. */
export const sk = defineLocale({
  name: 'Slovenčina',
  code: 'sk',
  messages: {
    alert: {
      close: 'Zatvoriť',
    },
    alertDialog: {
      close: 'Zatvoriť',
    },
    autocomplete: {
      searchPlaceholder: 'Hľadať…',
    },
    breadcrumbs: {
      label: 'navigačná cesta',
    },
    carousel: {
      dots: 'Vyberte snímku na zobrazenie',
      goto: 'Prejsť na {slide}',
      next: 'Nasledujúci',
      prev: 'Predchádzajúci',
      roledescription: 'karusel',
      slide: 'snímka',
    },
    chainOfThought: {
      active: 'Prebieha:',
      done: 'Hotovo:',
      pending: 'Čaká:',
      thinking: 'Premýšľa…',
      thought: 'Myslenie',
      thoughtFor: 'Premýšľanie trvalo {duration}',
    },
    chatAttachment: {
      error: 'Nahrávanie zlyhalo',
      failed: 'Nahrávanie súboru {filename} zlyhalo',
      image: 'Obrázková príloha',
      remove: 'Odstrániť {filename}',
      uploaded: '{filename} bol nahraný',
      uploading: 'Nahrávanie súboru {filename}',
    },
    chatConversation: {
      label: 'Konverzácia',
      responseComplete: 'Odpoveď je dokončená',
      scrollToBottom: 'Posunúť na koniec',
    },
    chatLoader: {
      label: 'Načítava sa odpoveď',
    },
    chatMessage: {
      user: 'Povedali ste',
      assistant: 'Asistent povedal',
      system: 'Systém povedal',
    },
    chatMessageActions: {
      label: 'Akcie správy',
      copy: 'Kopírovať',
      copied: 'Skopírované',
      like: 'Dobrá odpoveď',
      dislike: 'Zlá odpoveď',
      regenerate: 'Vygenerovať znova',
      more: 'Ďalšie akcie',
      edit: 'Upraviť',
      share: 'Zdieľať',
    },
    chatSource: {
      source: '{count} zdroj',
      sources: '{count} zdrojov',
    },
    chatTool: {
      approval: 'Potrebné schválenie:',
      approve: 'Schváliť',
      call: '{count} volanie nástroja',
      calls: '{count} volaní nástroja',
      denied: 'Zamietnuté:',
      deny: 'Zamietnuť',
      failed: 'Zlyhalo:',
      running: 'Spúšťa sa nástroj:',
      used: 'Použitý nástroj:',
    },
    closeButton: {
      close: 'Zatvoriť',
    },
    codeBlock: {
      copy: 'Kopírovať kód do schránky',
    },
    comboBox: {
      trigger: 'Zobraziť možnosti',
    },
    commandPalette: {
      back: 'Späť',
      close: 'Zavrieť',
      noData: 'Žiadne dáta',
      placeholder: 'Zadajte príkaz alebo vyhľadajte…',
      results: 'Výsledky',
    },
    dashboardSidebar: {
      close: 'Zatvoriť bočný panel',
    },
    dashboardSidebarCollapse: {
      collapse: 'Zbaliť bočný panel',
      expand: 'Rozbaliť bočný panel',
    },
    dashboardSidebarToggle: {
      close: 'Zatvoriť bočný panel',
      open: 'Otvoriť bočný panel',
    },
    dragAndDrop: {
      after: 'Pustiť za {item}',
      before: 'Pustiť pred {item}',
      boundary: 'V tomto smere už nie sú ďalšie miesta na pustenie.',
      cancelled: 'Presun zrušený.',
      expanded: '{item} rozbalené.',
      handle: 'Presunúť {item}',
      inside: 'Pustiť dovnútra {item}',
      instructions: 'Stlačte Enter na začatie presúvania.',
      items: {
        one: '{count} položka',
        few: '{count} položky',
        many: '{count} položky',
        other: '{count} položiek',
      },
      movedAfter: '{item} presunuté za {target}.',
      movedBefore: '{item} presunuté pred {target}.',
      movedInside: '{item} presunuté do {target}.',
      noTarget: 'Nie je kam položku pustiť.',
      started: 'Vybraté: {item}. Šípkami zvoľte cieľ, Enter položku pustí, Escape zruší presun.',
      startedMany: {
        one: 'Vybratá položka: {count}. Šípkami zvoľte cieľ, Enter ju pustí, Escape zruší presun.',
        few: 'Vybraté položky: {count}. Šípkami zvoľte cieľ, Enter ich pustí, Escape zruší presun.',
        many: 'Vybraté položky: {count}. Šípkami zvoľte cieľ, Enter ich pustí, Escape zruší presun.',
        other:
          'Vybratých položiek: {count}. Šípkami zvoľte cieľ, Enter ich pustí, Escape zruší presun.',
      },
    },
    drawer: {
      close: 'Zatvoriť',
    },
    dropZone: {
      removeFile: 'Odobrať {filename}',
    },
    editor: {
      cantMove: 'Blok sa nedá presunúť',
      moved: 'Blok presunutý',
      movedDown: 'Blok presunutý nadol',
      movedUp: 'Blok presunutý nahor',
    },
    editorDragHandle: {
      label: 'Potiahnutím presuňte, kliknutím vyberte',
    },
    editorMenu: {
      commands: 'Príkazy',
      loading: 'Načítava sa',
      mentions: 'Zmienky',
      noResults: 'Žiadne výsledky',
      results: {
        one: '{count} výsledok',
        few: '{count} výsledky',
        many: '{count} výsledku',
        other: '{count} výsledkov',
      },
    },
    error: {
      clear: 'Späť na domovskú stránku',
    },
    header: {
      close: 'Zatvoriť menu',
      open: 'Otvoriť menu',
    },
    map: {
      closePopup: 'Zavrieť vyskakovacie okno',
      cooperativeGesturesMac: 'Na priblíženie mapy použite ⌘ + posúvanie',
      cooperativeGesturesMobile: 'Na posun mapy použite dva prsty',
      cooperativeGesturesWindows: 'Na priblíženie mapy použite Ctrl + posúvanie',
      dragInstructions: 'Šípkami posuňte značku. Podržaním Shift ju posuniete ďalej.',
      draggableMarker: 'presuniteľná značka',
      exitFullscreen: 'Ukončiť celú obrazovku',
      fullscreen: 'Zobraziť na celú obrazovku',
      label: 'Mapa',
      locate: 'Nájsť moju polohu',
      marker: 'Značka na mape',
      popup: 'Vyskakovacie okno mapy',
      resetBearing: 'Obnoviť smer na sever',
      toggleAttribution: 'Prepnúť uvádzanie zdrojov',
      zoomIn: 'Priblížiť',
      zoomOut: 'Oddialiť',
    },
    metric: {
      progress: 'priebeh',
    },
    modal: {
      close: 'Zatvoriť',
    },
    numberField: {
      decrement: 'Znížiť',
      increment: 'Zvýšiť',
      roledescription: 'číselné pole',
    },
    numberStepper: {
      decrement: 'Znížiť',
      increment: 'Zvýšiť',
      roledescription: 'číselné pole',
    },
    pagination: {
      next: 'Ďalšia stránka',
      nextLabel: 'Nasledujúci',
      prev: 'Predchádzajúca stránka',
      prevLabel: 'Predchádzajúci',
    },
    pressableFeedback: {
      confirmed: 'Potvrdené',
      holdInstructions: 'Podržte na potvrdenie',
    },
    promptInput: {
      attach: 'Priložiť súbor',
      edit: 'Upraviť',
      failed: 'Odpoveď zlyhala',
      label: 'Vstup správy',
      placeholder: 'Čo chcete vedieť?',
      queue: 'Správy vo fronte',
      queued: 'Správa bola zaradená do fronty',
      remove: 'Odstrániť z fronty',
      retry: 'Skúsiť znova',
      send: 'Odoslať správu',
      sendNow: 'Odoslať hneď',
      stop: 'Zastaviť generovanie',
      stopped: 'Odpoveď bola zastavená',
    },
    richTable: {
      dragColumn: 'Zmeniť poradie',
      noData: 'Žiadne dáta',
      reorderLocked: 'Na zmenu poradia riadkov zrušte triedenie a zoskupenie.',
      row: 'Riadok {index}',
    },
    sheet: {
      dismiss: 'Zavrieť',
    },
    sidebar: {
      close: 'Zatvoriť bočný panel',
      toggle: 'Prepnúť',
    },
    spinner: {
      label: 'načítava sa',
    },
    toast: {
      close: 'Zatvoriť',
    },
    toc: {
      title: 'Na tejto stránke',
    },
  },
})
