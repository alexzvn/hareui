import { defineLocale } from './defineLocale'

/** Română (`ro`). Keys left out fall back to English. */
export const ro = defineLocale({
  name: 'Română',
  code: 'ro',
  messages: {
    alert: {
      close: 'Închide',
    },
    alertDialog: {
      close: 'Închide',
    },
    autocomplete: {
      searchPlaceholder: 'Caută…',
    },
    breadcrumbs: {
      label: 'traseu de navigare',
    },
    carousel: {
      dots: 'Alegeți diapozitivul de afișat',
      goto: 'Mergi la diapozitivul {slide}',
      next: 'Următor',
      prev: 'Anterior',
      roledescription: 'carusel',
      slide: 'diapozitiv',
    },
    chainOfThought: {
      active: 'În curs:',
      done: 'Gata:',
      pending: 'În așteptare:',
      thinking: 'Se gândește…',
      thought: 'Gând',
      thoughtFor: 'A gândit timp de {duration}',
    },
    chatAttachment: {
      error: 'Încărcarea a eșuat',
      failed: 'Încărcarea {filename} a eșuat',
      image: 'Atașament imagine',
      remove: 'Elimină {filename}',
      uploaded: '{filename} încărcat',
      uploading: 'Se încarcă {filename}',
    },
    chatConversation: {
      label: 'Conversație',
      responseComplete: 'Răspuns complet',
      scrollToBottom: 'Derulează la final',
    },
    chatLoader: {
      label: 'Se încarcă răspunsul',
    },
    chatMessage: {
      user: 'Ai spus',
      assistant: 'Asistentul a spus',
      system: 'Sistemul a spus',
    },
    chatMessageActions: {
      label: 'Acțiuni mesaj',
      copy: 'Copiază',
      copied: 'Copiat',
      like: 'Răspuns bun',
      dislike: 'Răspuns slab',
      regenerate: 'Regenerează',
      more: 'Mai multe acțiuni',
      edit: 'Editează',
      share: 'Trimite',
    },
    chatSource: {
      source: '{count} sursă',
      sources: '{count} surse',
    },
    chatTool: {
      approval: 'Aprobare necesară:',
      approve: 'Aprobă',
      call: '{count} apel de instrument',
      calls: '{count} apeluri de instrument',
      denied: 'Refuzat:',
      deny: 'Refuză',
      failed: 'Eșuat:',
      running: 'Se rulează instrumentul:',
      used: 'Instrument folosit:',
    },
    closeButton: {
      close: 'Închide',
    },
    codeBlock: {
      copy: 'Copiază codul în clipboard',
    },
    comboBox: {
      trigger: 'Afișează opțiunile',
    },
    commandPalette: {
      back: 'Înapoi',
      close: 'Închide',
      noData: 'Nu există date',
      placeholder: 'Tastează o comandă sau caută…',
      results: 'Rezultate',
    },
    dashboardSidebar: {
      close: 'Închide bara laterală',
    },
    dashboardSidebarCollapse: {
      collapse: 'Restrânge bara laterală',
      expand: 'Extinde bara laterală',
    },
    dashboardSidebarToggle: {
      close: 'Închide bara laterală',
      open: 'Deschide bara laterală',
    },
    dragAndDrop: {
      after: 'Plasează după {item}',
      before: 'Plasează înainte de {item}',
      boundary: 'Nu mai există locuri de plasare în această direcție.',
      cancelled: 'Plasare anulată.',
      expanded: '{item} extins.',
      handle: 'Trage {item}',
      inside: 'Plasează în {item}',
      instructions: 'Apasă Enter pentru a începe tragerea.',
      items: {
        one: '{count} element',
        few: '{count} elemente',
        other: '{count} de elemente',
      },
      movedAfter: '{item} mutat după {target}.',
      movedBefore: '{item} mutat înainte de {target}.',
      movedInside: '{item} mutat în {target}.',
      noTarget: 'Nu există loc în care să fie plasat.',
      started:
        '{item} a fost ridicat. Apasă tastele săgeți pentru a alege locul, Enter pentru a plasa, Escape pentru a anula.',
      startedMany: {
        one: '{count} element a fost ridicat. Apasă tastele săgeți pentru a alege locul, Enter pentru a-l plasa, Escape pentru a anula.',
        few: '{count} elemente au fost ridicate. Apasă tastele săgeți pentru a alege locul, Enter pentru a le plasa, Escape pentru a anula.',
        other:
          '{count} de elemente au fost ridicate. Apasă tastele săgeți pentru a alege locul, Enter pentru a le plasa, Escape pentru a anula.',
      },
    },
    drawer: {
      close: 'Închide',
    },
    dropZone: {
      removeFile: 'Elimină {filename}',
    },
    editor: {
      cantMove: 'Blocul nu poate fi mutat',
      moved: 'Bloc mutat',
      movedDown: 'Bloc mutat în jos',
      movedUp: 'Bloc mutat în sus',
    },
    editorDragHandle: {
      label: 'Trage pentru a muta, fă clic pentru a selecta',
    },
    editorMenu: {
      commands: 'Comenzi',
      loading: 'Se încarcă',
      mentions: 'Mențiuni',
      noResults: 'Niciun rezultat',
      results: {
        one: '{count} rezultat',
        few: '{count} rezultate',
        other: '{count} de rezultate',
      },
    },
    error: {
      clear: 'Înapoi la pagina principală',
    },
    header: {
      close: 'Închide meniul',
      open: 'Deschide meniul',
    },
    map: {
      closePopup: 'Închide fereastra',
      cooperativeGesturesMac: 'Folosește ⌘ + derulare pentru a mări harta',
      cooperativeGesturesMobile: 'Folosește două degete pentru a muta harta',
      cooperativeGesturesWindows: 'Folosește Ctrl + derulare pentru a mări harta',
      dragInstructions:
        'Apasă tastele săgeți pentru a muta markerul. Ține apăsat Shift pentru a-l muta mai departe.',
      draggableMarker: 'marker care poate fi tras',
      exitFullscreen: 'Ieși din ecran complet',
      fullscreen: 'Intră în ecran complet',
      label: 'Hartă',
      locate: 'Găsește locația mea',
      marker: 'Marker pe hartă',
      popup: 'Fereastră hartă',
      resetBearing: 'Resetează direcția la nord',
      toggleAttribution: 'Comută atribuirea',
      zoomIn: 'Mărește',
      zoomOut: 'Micșorează',
    },
    metric: {
      progress: 'progres',
    },
    modal: {
      close: 'Închide',
    },
    numberField: {
      decrement: 'Scade',
      increment: 'Crește',
      roledescription: 'câmp numeric',
    },
    numberStepper: {
      decrement: 'Scade',
      increment: 'Crește',
      roledescription: 'câmp numeric',
    },
    pagination: {
      next: 'Pagina următoare',
      nextLabel: 'Următor',
      prev: 'Pagina anterioară',
      prevLabel: 'Anterior',
    },
    pressableFeedback: {
      confirmed: 'Confirmat',
      holdInstructions: 'Apasă și ține apăsat pentru a confirma',
    },
    promptInput: {
      attach: 'Atașează fișier',
      edit: 'Editează',
      failed: 'Răspunsul a eșuat',
      label: 'Introducere mesaj',
      placeholder: 'Ce vrei să afli?',
      queue: 'Mesaje în coadă',
      queued: 'Mesaj pus în coadă',
      remove: 'Elimină din coadă',
      retry: 'Încearcă din nou',
      send: 'Trimite mesajul',
      sendNow: 'Trimite acum',
      stop: 'Oprește generarea',
      stopped: 'Răspuns oprit',
    },
    richTable: {
      dragColumn: 'Reordonează',
      noData: 'Nu există date',
      reorderLocked: 'Șterge sortarea și gruparea pentru a reordona rândurile.',
      row: 'Rândul {index}',
    },
    sheet: {
      dismiss: 'Închide',
    },
    sidebar: {
      close: 'Închide bara laterală',
      toggle: 'Comutare',
    },
    spinner: {
      label: 'se încarcă',
    },
    toast: {
      close: 'Închide',
    },
    toc: {
      title: 'Pe această pagină',
    },
  },
})
