import { defineLocale } from './defineLocale'

/** Čeština (`cs`). Keys left out fall back to English. */
export const cs = defineLocale({
  name: 'Čeština',
  code: 'cs',
  messages: {
    alert: {
      close: 'Zavřít',
    },
    alertDialog: {
      close: 'Zavřít',
    },
    autocomplete: {
      searchPlaceholder: 'Hledat…',
    },
    breadcrumbs: {
      label: 'drobečková navigace',
    },
    carousel: {
      dots: 'Vyberte snímek k zobrazení',
      goto: 'Přejít na {slide}',
      next: 'Další',
      prev: 'Předchozí',
      roledescription: 'karusel',
      slide: 'snímek',
    },
    chainOfThought: {
      active: 'Probíhá:',
      done: 'Hotovo:',
      pending: 'Čeká:',
      thinking: 'Přemýšlí…',
      thought: 'Přemýšlení',
      thoughtFor: 'Přemýšleno {duration}',
    },
    chatAttachment: {
      error: 'Nahrání se nezdařilo',
      failed: 'Nahrání souboru {filename} se nezdařilo',
      image: 'Obrazová příloha',
      remove: 'Odebrat {filename}',
      uploaded: '{filename} nahrán',
      uploading: 'Nahrávání souboru {filename}',
    },
    chatConversation: {
      label: 'Konverzace',
      responseComplete: 'Odpověď dokončena',
      scrollToBottom: 'Posunout dolů',
    },
    chatLoader: {
      label: 'Načítání odpovědi',
    },
    chatMessage: {
      user: 'Řekli jste',
      assistant: 'Asistent řekl',
      system: 'Systém řekl',
    },
    chatMessageActions: {
      label: 'Akce zprávy',
      copy: 'Kopírovat',
      copied: 'Zkopírováno',
      like: 'Dobrá odpověď',
      dislike: 'Špatná odpověď',
      regenerate: 'Vygenerovat znovu',
      more: 'Další akce',
      edit: 'Upravit',
      share: 'Sdílet',
    },
    chatSource: {
      source: '{count} zdroj',
      sources: '{count} zdrojů',
    },
    chatTool: {
      approval: 'Vyžaduje schválení:',
      approve: 'Schválit',
      call: '{count} volání nástroje',
      calls: '{count} volání nástrojů',
      denied: 'Zamítnuto:',
      deny: 'Zamítnout',
      failed: 'Selhalo:',
      running: 'Spouštění nástroje:',
      used: 'Použitý nástroj:',
    },
    closeButton: {
      close: 'Zavřít',
    },
    codeBlock: {
      copy: 'Kopírovat kód do schránky',
    },
    comboBox: {
      trigger: 'Zobrazit možnosti',
    },
    commandPalette: {
      back: 'Zpět',
      close: 'Zavřít',
      noData: 'Žádná data',
      placeholder: 'Zadejte příkaz nebo hledejte…',
      results: 'Výsledky',
    },
    dashboardSidebar: {
      close: 'Zavřít postranní panel',
    },
    dashboardSidebarCollapse: {
      collapse: 'Sbalit postranní panel',
      expand: 'Rozbalit postranní panel',
    },
    dashboardSidebarToggle: {
      close: 'Zavřít postranní panel',
      open: 'Otevřít postranní panel',
    },
    dragAndDrop: {
      after: 'Pustit za {item}',
      before: 'Pustit před {item}',
      boundary: 'V tomto směru už nejsou žádná další místa pro puštění.',
      cancelled: 'Přetažení zrušeno.',
      expanded: '{item} rozbalen.',
      handle: 'Přetáhnout {item}',
      inside: 'Pustit dovnitř {item}',
      instructions: 'Stisknutím Enter zahajte přetahování.',
      items: {
        one: '{count} položka',
        few: '{count} položky',
        many: '{count} položky',
        other: '{count} položek',
      },
      movedAfter: '{item} přesunut za {target}.',
      movedBefore: '{item} přesunut před {target}.',
      movedInside: '{item} přesunut do {target}.',
      noTarget: 'Není kam položku pustit.',
      started: 'Zvednuto: {item}. Šipkami vyberte místo, Enter pro pustení, Escape pro zrušení.',
      startedMany: {
        one: 'Zvednuta položka: {count}. Šipkami vyberte místo, Enter pro pustení, Escape pro zrušení.',
        few: 'Zvednuty položky: {count}. Šipkami vyberte místo, Enter pro pustení, Escape pro zrušení.',
        many: 'Zvednuty položky: {count}. Šipkami vyberte místo, Enter pro pustení, Escape pro zrušení.',
        other:
          'Zvednuto položek: {count}. Šipkami vyberte místo, Enter pro pustení, Escape pro zrušení.',
      },
    },
    drawer: {
      close: 'Zavřít',
    },
    dropZone: {
      removeFile: 'Odebrat {filename}',
    },
    editor: {
      cantMove: 'Blok nelze přesunout',
      moved: 'Blok přesunut',
      movedDown: 'Blok přesunut dolů',
      movedUp: 'Blok přesunut nahoru',
    },
    editorDragHandle: {
      label: 'Přetažením přesunete, kliknutím vyberete',
    },
    editorMenu: {
      commands: 'Příkazy',
      loading: 'Načítání',
      mentions: 'Zmínky',
      noResults: 'Žádné výsledky',
      results: {
        one: '{count} výsledek',
        few: '{count} výsledky',
        many: '{count} výsledku',
        other: '{count} výsledků',
      },
    },
    error: {
      clear: 'Zpět na úvod',
    },
    header: {
      close: 'Zavřít menu',
      open: 'Otevřít menu',
    },
    map: {
      closePopup: 'Zavřít vyskakovací okno',
      cooperativeGesturesMac: 'Pro přiblížení mapy použijte ⌘ + posun kolečkem',
      cooperativeGesturesMobile: 'Pro posun mapy použijte dva prsty',
      cooperativeGesturesWindows: 'Pro přiblížení mapy použijte Ctrl + posun kolečkem',
      dragInstructions: 'Stisknutím šipek posunete značku. Podržením Shift ji posunete dále.',
      draggableMarker: 'přetahovatelná značka',
      exitFullscreen: 'Ukončit celou obrazovku',
      fullscreen: 'Přejít na celou obrazovku',
      label: 'Mapa',
      locate: 'Najít moji polohu',
      marker: 'Značka na mapě',
      popup: 'Vyskakovací okno mapy',
      resetBearing: 'Obnovit natočení na sever',
      toggleAttribution: 'Přepnout zobrazení zdrojů',
      zoomIn: 'Přiblížit',
      zoomOut: 'Oddálit',
    },
    metric: {
      progress: 'průběh',
    },
    modal: {
      close: 'Zavřít',
    },
    numberField: {
      decrement: 'Snížit',
      increment: 'Zvýšit',
      roledescription: 'číselné pole',
    },
    numberStepper: {
      decrement: 'Snížit',
      increment: 'Zvýšit',
      roledescription: 'číselné pole',
    },
    pagination: {
      next: 'Další stránka',
      nextLabel: 'Další',
      prev: 'Předchozí stránka',
      prevLabel: 'Předchozí',
    },
    pressableFeedback: {
      confirmed: 'Potvrzeno',
      holdInstructions: 'Pro potvrzení podržte',
    },
    promptInput: {
      attach: 'Připojit soubor',
      edit: 'Upravit',
      failed: 'Odpověď selhala',
      label: 'Vstup zprávy',
      placeholder: 'Co chcete vědět?',
      queue: 'Zprávy ve frontě',
      queued: 'Zpráva zařazena do fronty',
      remove: 'Odebrat z fronty',
      retry: 'Zkusit znovu',
      send: 'Odeslat zprávu',
      sendNow: 'Odeslat hned',
      stop: 'Zastavit generování',
      stopped: 'Odpověď zastavena',
    },
    richTable: {
      dragColumn: 'Změnit pořadí',
      noData: 'Žádná data',
      reorderLocked: 'Pro změnu pořadí řádků zrušte třídění a seskupení.',
      row: 'Řádek {index}',
    },
    sheet: {
      dismiss: 'Zavřít',
    },
    sidebar: {
      close: 'Zavřít postranní panel',
      toggle: 'Přepnout',
    },
    spinner: {
      label: 'načítání',
    },
    toast: {
      close: 'Zavřít',
    },
    toc: {
      title: 'Na této stránce',
    },
  },
})
