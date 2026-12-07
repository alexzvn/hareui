import { defineLocale } from './defineLocale'

/** Magyar (`hu`). Keys left out fall back to English. */
export const hu = defineLocale({
  name: 'Magyar',
  code: 'hu',
  messages: {
    alert: {
      close: 'Bezárás',
    },
    alertDialog: {
      close: 'Bezárás',
    },
    autocomplete: {
      searchPlaceholder: 'Keresés…',
    },
    breadcrumbs: {
      label: 'navigációs útvonal',
    },
    carousel: {
      dots: 'Válassza ki a megjelenítendő diát',
      goto: 'Ugrás ide {slide}',
      next: 'Következő',
      prev: 'Előző',
      roledescription: 'körhinta',
      slide: 'dia',
    },
    chainOfThought: {
      active: 'Folyamatban:',
      done: 'Kész:',
      pending: 'Függőben:',
      thinking: 'Gondolkodik…',
      thought: 'Gondolatmenet',
      thoughtFor: 'Gondolkodás ideje: {duration}',
    },
    chatAttachment: {
      error: 'Feltöltés sikertelen',
      failed: '{filename} feltöltése sikertelen',
      image: 'Képmelléklet',
      remove: '{filename} eltávolítása',
      uploaded: '{filename} feltöltve',
      uploading: '{filename} feltöltése',
    },
    chatConversation: {
      label: 'Beszélgetés',
      responseComplete: 'A válasz kész',
      scrollToBottom: 'Görgetés az aljára',
    },
    chatLoader: {
      label: 'Válasz betöltése',
    },
    chatMessage: {
      user: 'Ön mondta:',
      assistant: 'Az asszisztens mondta:',
      system: 'A rendszer mondta:',
    },
    chatMessageActions: {
      label: 'Üzenetműveletek',
      copy: 'Másolás',
      copied: 'Másolva',
      like: 'Jó válasz',
      dislike: 'Rossz válasz',
      regenerate: 'Újragenerálás',
      more: 'További műveletek',
      edit: 'Szerkesztés',
      share: 'Megosztás',
    },
    chatSource: {
      source: '{count} forrás',
      sources: '{count} forrás',
    },
    chatTool: {
      approval: 'Jóváhagyás szükséges:',
      approve: 'Jóváhagyás',
      call: '{count} eszközhívás',
      calls: '{count} eszközhívás',
      denied: 'Elutasítva:',
      deny: 'Elutasítás',
      failed: 'Sikertelen:',
      running: 'Eszköz futtatása:',
      used: 'Használt eszköz:',
    },
    closeButton: {
      close: 'Bezárás',
    },
    codeBlock: {
      copy: 'Kód másolása a vágólapra',
    },
    comboBox: {
      trigger: 'Lehetőségek megjelenítése',
    },
    commandPalette: {
      back: 'Vissza',
      close: 'Bezárás',
      noData: 'Nincs adat',
      placeholder: 'Írjon be egy parancsot vagy keressen…',
      results: 'Eredmények',
    },
    dashboardSidebar: {
      close: 'Oldalsáv bezárása',
    },
    dashboardSidebarCollapse: {
      collapse: 'Oldalsáv összecsukása',
      expand: 'Oldalsáv kinyitása',
    },
    dashboardSidebarToggle: {
      close: 'Oldalsáv bezárása',
      open: 'Oldalsáv megnyitása',
    },
    dragAndDrop: {
      after: 'Ejtés {item} után',
      before: 'Ejtés {item} elé',
      boundary: 'Ebben az irányban nincs több célhely.',
      cancelled: 'Ejtés megszakítva.',
      expanded: '{item} kibontva.',
      handle: '{item} húzása',
      inside: 'Ejtés {item} belsejébe',
      instructions: 'Nyomja meg az Entert a húzás indításához.',
      items: {
        one: '{count} elem',
        other: '{count} elem',
      },
      movedAfter: '{item} áthelyezve {target} mögé.',
      movedBefore: '{item} áthelyezve {target} elé.',
      movedInside: '{item} áthelyezve {target} belsejébe.',
      noTarget: 'Nincs hely, ahová ejteni lehetne.',
      started:
        'Felvette: {item}. Nyilakkal válassza ki, hová kerül, Enterrel ejtse le, Escape-pel szakítsa meg.',
      startedMany: {
        one: 'Felvett elem: {count}. Nyilakkal válassza ki, hová kerül, Enterrel ejtse le, Escape-pel szakítsa meg.',
        other:
          'Felvett elemek: {count}. Nyilakkal válassza ki, hová kerüljenek, Enterrel ejtse le őket, Escape-pel szakítsa meg.',
      },
    },
    drawer: {
      close: 'Bezárás',
    },
    dropZone: {
      removeFile: '{filename} eltávolítása',
    },
    editor: {
      cantMove: 'A blokk nem mozgatható',
      moved: 'Blokk áthelyezve',
      movedDown: 'Blokk lefelé helyezve',
      movedUp: 'Blokk felfelé helyezve',
    },
    editorDragHandle: {
      label: 'Húzás a mozgatáshoz, kattintás a kijelöléshez',
    },
    editorMenu: {
      commands: 'Parancsok',
      loading: 'Betöltés',
      mentions: 'Megemlítések',
      noResults: 'Nincs találat',
      results: {
        one: '{count} találat',
        other: '{count} találat',
      },
    },
    error: {
      clear: 'Vissza a főoldalra',
    },
    header: {
      close: 'Menü bezárása',
      open: 'Menü megnyitása',
    },
    map: {
      closePopup: 'Felugró ablak bezárása',
      cooperativeGesturesMac: 'Használja a ⌘ + görgetést a térkép nagyításához',
      cooperativeGesturesMobile: 'Használjon két ujjat a térkép mozgatásához',
      cooperativeGesturesWindows: 'Használja a Ctrl + görgetést a térkép nagyításához',
      dragInstructions: 'Nyilakkal mozgassa a jelölőt. Shift lenyomásával távolabbra mozgatja.',
      draggableMarker: 'húzható jelölő',
      exitFullscreen: 'Kilépés a teljes képernyőből',
      fullscreen: 'Teljes képernyő',
      label: 'Térkép',
      locate: 'Saját helyzetem keresése',
      marker: 'Térképjelölő',
      popup: 'Térképes felugró ablak',
      resetBearing: 'Irány visszaállítása északra',
      toggleAttribution: 'Forrásmegjelölés váltása',
      zoomIn: 'Nagyítás',
      zoomOut: 'Kicsinyítés',
    },
    metric: {
      progress: 'előrehaladás',
    },
    modal: {
      close: 'Bezárás',
    },
    numberField: {
      decrement: 'Csökkent',
      increment: 'Növel',
      roledescription: 'számmező',
    },
    numberStepper: {
      decrement: 'Csökkent',
      increment: 'Növel',
      roledescription: 'számmező',
    },
    pagination: {
      next: 'Következő oldal',
      nextLabel: 'Következő',
      prev: 'Előző oldal',
      prevLabel: 'Előző',
    },
    pressableFeedback: {
      confirmed: 'Megerősítve',
      holdInstructions: 'Tartsa lenyomva a megerősítéshez',
    },
    promptInput: {
      attach: 'Fájl csatolása',
      edit: 'Szerkesztés',
      failed: 'A válasz sikertelen',
      label: 'Üzenet beviteli mező',
      placeholder: 'Mit szeretne tudni?',
      queue: 'Sorba állított üzenetek',
      queued: 'Üzenet sorba állítva',
      remove: 'Eltávolítás a sorból',
      retry: 'Próbálja újra',
      send: 'Üzenet küldése',
      sendNow: 'Küldés most',
      stop: 'Generálás leállítása',
      stopped: 'A válasz leállítva',
    },
    richTable: {
      dragColumn: 'Átrendezés',
      noData: 'Nincs adat',
      reorderLocked: 'A sorok átrendezéséhez törölje a rendezést és a csoportosítást.',
      row: '{index}. sor',
    },
    sheet: {
      dismiss: 'Elvetés',
    },
    sidebar: {
      close: 'Oldalsáv bezárása',
      toggle: 'Váltás',
    },
    spinner: {
      label: 'betöltés',
    },
    toast: {
      close: 'Bezárás',
    },
    toc: {
      title: 'Ezen az oldalon',
    },
  },
})
