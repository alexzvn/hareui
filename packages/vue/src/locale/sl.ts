import { defineLocale } from './defineLocale'

/** Slovenščina (`sl`). Keys left out fall back to English. */
export const sl = defineLocale({
  name: 'Slovenščina',
  code: 'sl',
  messages: {
    alert: {
      close: 'Zapri',
    },
    alertDialog: {
      close: 'Zapri',
    },
    autocomplete: {
      searchPlaceholder: 'Išči…',
    },
    breadcrumbs: {
      label: 'drobtinice',
    },
    carousel: {
      dots: 'Izberite diapozitiv za prikaz',
      goto: 'Pojdi na {slide}',
      next: 'Naprej',
      prev: 'Nazaj',
      roledescription: 'vrtiljak',
      slide: 'diapozitiv',
    },
    chainOfThought: {
      active: 'V teku:',
      done: 'Končano:',
      pending: 'Čaka:',
      thinking: 'Razmišljam…',
      thought: 'Razmislek',
      thoughtFor: 'Razmišljanje je trajalo {duration}',
    },
    chatAttachment: {
      error: 'Nalaganje ni uspelo',
      failed: 'Nalaganje datoteke {filename} ni uspelo',
      image: 'Priloga slike',
      remove: 'Odstrani {filename}',
      uploaded: '{filename} naložena',
      uploading: 'Nalaganje datoteke {filename}',
    },
    chatConversation: {
      label: 'Pogovor',
      responseComplete: 'Odgovor je končan',
      scrollToBottom: 'Pomakni na dno',
    },
    chatLoader: {
      label: 'Nalaganje odgovora',
    },
    chatMessage: {
      user: 'Vi ste rekli',
      assistant: 'Pomočnik je rekel',
      system: 'Sistem je rekel',
    },
    chatMessageActions: {
      label: 'Dejanja sporočila',
      copy: 'Kopiraj',
      copied: 'Kopirano',
      like: 'Dober odgovor',
      dislike: 'Slab odgovor',
      regenerate: 'Ustvari znova',
      more: 'Več dejanj',
      edit: 'Uredi',
      share: 'Deli',
    },
    chatSource: {
      source: '{count} vir',
      sources: '{count} virov',
    },
    chatTool: {
      approval: 'Potrebna odobritev:',
      approve: 'Odobri',
      call: '{count} klic orodja',
      calls: '{count} klicev orodij',
      denied: 'Zavrnjeno:',
      deny: 'Zavrni',
      failed: 'Ni uspelo:',
      running: 'Zaganjam orodje:',
      used: 'Uporabljeno orodje:',
    },
    closeButton: {
      close: 'Zapri',
    },
    codeBlock: {
      copy: 'Kopiraj kodo v odložišče',
    },
    comboBox: {
      trigger: 'Prikaži možnosti',
    },
    commandPalette: {
      back: 'Nazaj',
      close: 'Zapri',
      noData: 'Ni podatkov',
      placeholder: 'Vpiši ukaz ali išči…',
      results: 'Rezultati',
    },
    dashboardSidebar: {
      close: 'Zapri stransko vrstico',
    },
    dashboardSidebarCollapse: {
      collapse: 'Strni stransko vrstico',
      expand: 'Razširi stransko vrstico',
    },
    dashboardSidebarToggle: {
      close: 'Zapri stransko vrstico',
      open: 'Odpri stransko vrstico',
    },
    dragAndDrop: {
      after: 'Spusti za {item}',
      before: 'Spusti pred {item}',
      boundary: 'V tej smeri ni več mest za spust.',
      cancelled: 'Premik preklican.',
      expanded: '{item} razširjeno.',
      handle: 'Premakni {item}',
      inside: 'Spusti v {item}',
      instructions: 'Pritisnite Enter za začetek premikanja.',
      items: {
        one: '{count} element',
        two: '{count} elementa',
        few: '{count} elementi',
        other: '{count} elementov',
      },
      movedAfter: '{item} premaknjen za {target}.',
      movedBefore: '{item} premaknjen pred {target}.',
      movedInside: '{item} premaknjen v {target}.',
      noTarget: 'Ni mesta, kamor bi ga spustili.',
      started:
        'Prijeto: {item}. S puščičnimi tipkami izberite cilj, Enter za spust, Escape za preklic.',
      startedMany: {
        one: 'Prijet element: {count}. S puščičnimi tipkami izberite cilj, Enter za spust, Escape za preklic.',
        two: 'Prijeta elementa: {count}. S puščičnimi tipkami izberite cilj, Enter za spust, Escape za preklic.',
        few: 'Prijeti elementi: {count}. S puščičnimi tipkami izberite cilj, Enter za spust, Escape za preklic.',
        other:
          'Prijetih elementov: {count}. S puščičnimi tipkami izberite cilj, Enter za spust, Escape za preklic.',
      },
    },
    drawer: {
      close: 'Zapri',
    },
    dropZone: {
      removeFile: 'Odstrani {filename}',
    },
    editor: {
      cantMove: 'Bloka ni mogoče premakniti',
      moved: 'Blok premaknjen',
      movedDown: 'Blok premaknjen navzdol',
      movedUp: 'Blok premaknjen navzgor',
    },
    editorDragHandle: {
      label: 'Povlecite za premik, kliknite za izbiro',
    },
    editorMenu: {
      commands: 'Ukazi',
      loading: 'Nalaganje',
      mentions: 'Omembe',
      noResults: 'Ni rezultatov',
      results: {
        one: '{count} rezultat',
        two: '{count} rezultata',
        few: '{count} rezultati',
        other: '{count} rezultatov',
      },
    },
    error: {
      clear: 'Nazaj na domačo stran',
    },
    header: {
      close: 'Zapri meni',
      open: 'Odpri meni',
    },
    map: {
      closePopup: 'Zapri pojavno okno',
      cooperativeGesturesMac: 'Za povečavo zemljevida uporabite ⌘ + drsenje',
      cooperativeGesturesMobile: 'Za premik zemljevida uporabite dva prsta',
      cooperativeGesturesWindows: 'Za povečavo zemljevida uporabite Ctrl + drsenje',
      dragInstructions: 'S puščičnimi tipkami premaknite oznako. Držite Shift za večji premik.',
      draggableMarker: 'oznaka, ki jo lahko premaknete',
      exitFullscreen: 'Zapri celozaslonski način',
      fullscreen: 'Celozaslonski način',
      label: 'Zemljevid',
      locate: 'Najdi mojo lokacijo',
      marker: 'Oznaka na zemljevidu',
      popup: 'Pojavno okno zemljevida',
      resetBearing: 'Ponastavi smer na sever',
      toggleAttribution: 'Preklopi navedbo virov',
      zoomIn: 'Približaj',
      zoomOut: 'Oddalji',
    },
    metric: {
      progress: 'napredek',
    },
    modal: {
      close: 'Zapri',
    },
    numberField: {
      decrement: 'Zmanjšaj',
      increment: 'Povišaj',
      roledescription: 'številsko polje',
    },
    numberStepper: {
      decrement: 'Zmanjšaj',
      increment: 'Povišaj',
      roledescription: 'številsko polje',
    },
    pagination: {
      next: 'Naslednja stran',
      nextLabel: 'Naprej',
      prev: 'Prejšnja stran',
      prevLabel: 'Nazaj',
    },
    pressableFeedback: {
      confirmed: 'Potrjeno',
      holdInstructions: 'Pridržite za potrditev',
    },
    promptInput: {
      attach: 'Priloži datoteko',
      edit: 'Uredi',
      failed: 'Odgovor ni uspel',
      label: 'Vnos sporočila',
      placeholder: 'Kaj želite vedeti?',
      queue: 'Sporočila v čakalni vrsti',
      queued: 'Sporočilo je v čakalni vrsti',
      remove: 'Odstrani iz čakalne vrste',
      retry: 'Poskusi znova',
      send: 'Pošlji sporočilo',
      sendNow: 'Pošlji takoj',
      stop: 'Ustavi generiranje',
      stopped: 'Odgovor je ustavljen',
    },
    richTable: {
      dragColumn: 'Spremeni vrstni red',
      noData: 'Ni podatkov',
      reorderLocked: 'Za spremembo vrstnega reda vrstic počistite razvrščanje in združevanje.',
      row: 'Vrstica {index}',
    },
    sheet: {
      dismiss: 'Zapri',
    },
    sidebar: {
      close: 'Zapri stransko vrstico',
      toggle: 'Preklopi',
    },
    spinner: {
      label: 'nalaganje',
    },
    toast: {
      close: 'Zapri',
    },
    toc: {
      title: 'Na tej strani',
    },
  },
})
