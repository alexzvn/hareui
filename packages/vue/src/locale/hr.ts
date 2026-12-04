import { defineLocale } from './defineLocale'

/** Hrvatski (`hr`). Keys left out fall back to English. */
export const hr = defineLocale({
  name: 'Hrvatski',
  code: 'hr',
  messages: {
    alert: {
      close: 'Zatvori',
    },
    alertDialog: {
      close: 'Zatvori',
    },
    autocomplete: {
      searchPlaceholder: 'Pretraživanje…',
    },
    breadcrumbs: {
      label: 'navigacijski put',
    },
    carousel: {
      dots: 'Odaberite slajd za prikaz',
      goto: 'Idi na slajd {slide}',
      next: 'Sljedeći',
      prev: 'Prethodni',
      roledescription: 'vrtuljak',
      slide: 'slajd',
    },
    chainOfThought: {
      active: 'U tijeku:',
      done: 'Gotovo:',
      pending: 'Na čekanju:',
      thinking: 'Razmišljam…',
      thought: 'Razmišljanje',
      thoughtFor: 'Razmišljao {duration}',
    },
    chatAttachment: {
      error: 'Prijenos nije uspio',
      failed: 'Prijenos datoteke {filename} nije uspio',
      image: 'Slikovni privitak',
      remove: 'Ukloni {filename}',
      uploaded: '{filename} prenesen',
      uploading: 'Prenosim {filename}',
    },
    chatConversation: {
      label: 'Razgovor',
      responseComplete: 'Odgovor dovršen',
      scrollToBottom: 'Pomakni na dno',
    },
    chatLoader: {
      label: 'Učitavam odgovor',
    },
    chatMessage: {
      user: 'Rekli ste',
      assistant: 'Asistent je rekao',
      system: 'Sustav je rekao',
    },
    chatMessageActions: {
      label: 'Radnje poruke',
      copy: 'Kopiraj',
      copied: 'Kopirano',
      like: 'Dobar odgovor',
      dislike: 'Loš odgovor',
      regenerate: 'Ponovno generiraj',
      more: 'Više radnji',
      edit: 'Uredi',
      share: 'Podijeli',
    },
    chatSource: {
      source: '{count} izvor',
      sources: '{count} izvora',
    },
    chatTool: {
      approval: 'Potrebno odobrenje:',
      approve: 'Odobri',
      call: '{count} poziv alata',
      calls: '{count} poziva alata',
      denied: 'Odbijeno:',
      deny: 'Odbij',
      failed: 'Neuspjelo:',
      running: 'Pokrećem alat:',
      used: 'Korišten alat:',
    },
    closeButton: {
      close: 'Zatvori',
    },
    codeBlock: {
      copy: 'Kopiraj kod u međuspremnik',
    },
    comboBox: {
      trigger: 'Prikaži opcije',
    },
    commandPalette: {
      back: 'Natrag',
      close: 'Zatvori',
      noData: 'Nema podataka',
      placeholder: 'Upišite naredbu ili pretraživanje…',
      results: 'Rezultati',
    },
    dashboardSidebar: {
      close: 'Zatvori bočnu traku',
    },
    dashboardSidebarCollapse: {
      collapse: 'Smanji bočnu traku',
      expand: 'Proširi bočnu traku',
    },
    dashboardSidebarToggle: {
      close: 'Zatvori bočnu traku',
      open: 'Otvori bočnu traku',
    },
    dragAndDrop: {
      after: 'Spusti nakon {item}',
      before: 'Spusti prije {item}',
      boundary: 'Nema više mjesta za spuštanje u ovom smjeru.',
      cancelled: 'Spuštanje otkazano.',
      expanded: '{item} proširen.',
      handle: 'Povuci {item}',
      inside: 'Spusti unutar {item}',
      instructions: 'Pritisnite Enter za početak povlačenja.',
      items: {
        one: '{count} stavka',
        few: '{count} stavke',
        other: '{count} stavki',
      },
      movedAfter: '{item} premješten nakon {target}.',
      movedBefore: '{item} premješten prije {target}.',
      movedInside: '{item} premješten unutar {target}.',
      noTarget: 'Nema mjesta za spuštanje.',
      started:
        'Preuzet {item}. Strelicama odaberite mjesto, Enter za spuštanje, Escape za otkazivanje.',
      startedMany: {
        one: 'Preuzeta {count} stavka. Strelicama odaberite mjesto, Enter za spuštanje, Escape za otkazivanje.',
        few: 'Preuzete {count} stavke. Strelicama odaberite mjesta, Enter za spuštanje, Escape za otkazivanje.',
        other:
          'Preuzeto {count} stavki. Strelicama odaberite mjesta, Enter za spuštanje, Escape za otkazivanje.',
      },
    },
    drawer: {
      close: 'Zatvori',
    },
    dropZone: {
      removeFile: 'Ukloni {filename}',
    },
    editor: {
      cantMove: 'Blok se ne može premjestiti',
      moved: 'Blok premješten',
      movedDown: 'Blok premješten dolje',
      movedUp: 'Blok premješten gore',
    },
    editorDragHandle: {
      label: 'Povucite za premještanje, kliknite za odabir',
    },
    editorMenu: {
      commands: 'Naredbe',
      loading: 'Učitavanje',
      mentions: 'Spominjanja',
      noResults: 'Nema rezultata',
      results: {
        one: '{count} rezultat',
        few: '{count} rezultata',
        other: '{count} rezultata',
      },
    },
    error: {
      clear: 'Natrag na početnu',
    },
    header: {
      close: 'Zatvori izbornik',
      open: 'Otvori izbornik',
    },
    map: {
      closePopup: 'Zatvori skočni prozor',
      cooperativeGesturesMac: 'Za zumiranje karte koristite ⌘ + pomicanje kotačića',
      cooperativeGesturesMobile: 'Za pomicanje karte koristite dva prsta',
      cooperativeGesturesWindows: 'Za zumiranje karte koristite Ctrl + pomicanje kotačića',
      dragInstructions: 'Pritisnite strelice za pomicanje markera. Držite Shift za veći pomak.',
      draggableMarker: 'marker koji se može povlačiti',
      exitFullscreen: 'Izađi iz cijelog zaslona',
      fullscreen: 'Prijeđi na cijeli zaslon',
      label: 'Karta',
      locate: 'Pronađi moju lokaciju',
      marker: 'Marker na karti',
      popup: 'Skočni prozor karte',
      resetBearing: 'Vrati smjer na sjever',
      toggleAttribution: 'Prikaži ili sakrij atribuciju',
      zoomIn: 'Uvećaj',
      zoomOut: 'Umanji',
    },
    metric: {
      progress: 'napredak',
    },
    modal: {
      close: 'Zatvori',
    },
    numberField: {
      decrement: 'Smanji',
      increment: 'Povećaj',
      roledescription: 'brojčano polje',
    },
    numberStepper: {
      decrement: 'Smanji',
      increment: 'Povećaj',
      roledescription: 'brojčano polje',
    },
    pagination: {
      next: 'Sljedeća stranica',
      nextLabel: 'Sljedeći',
      prev: 'Prethodna stranica',
      prevLabel: 'Prethodni',
    },
    pressableFeedback: {
      confirmed: 'Potvrđeno',
      holdInstructions: 'Pritisnite i držite za potvrdu',
    },
    promptInput: {
      attach: 'Priloži datoteku',
      edit: 'Uredi',
      failed: 'Odgovor nije uspio',
      label: 'Unos poruke',
      placeholder: 'Što želite znati?',
      queue: 'Poruke u redu čekanja',
      queued: 'Poruka je u redu čekanja',
      remove: 'Ukloni iz reda čekanja',
      retry: 'Pokušaj ponovno',
      send: 'Pošalji poruku',
      sendNow: 'Pošalji odmah',
      stop: 'Zaustavi generiranje',
      stopped: 'Odgovor zaustavljen',
    },
    richTable: {
      dragColumn: 'Promijeni redoslijed',
      noData: 'Nema podataka',
      reorderLocked: 'Poništite sortiranje i grupiranje da biste promijenili redoslijed redaka.',
      row: 'Redak {index}',
    },
    sheet: {
      dismiss: 'Odbaci',
    },
    sidebar: {
      close: 'Zatvori bočnu traku',
      toggle: 'Prebaci',
    },
    spinner: {
      label: 'učitavanje',
    },
    toast: {
      close: 'Zatvori',
    },
    toc: {
      title: 'Na ovoj stranici',
    },
  },
})
