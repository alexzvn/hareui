import { defineLocale } from './defineLocale'

/** Lietuvių (`lt`). Keys left out fall back to English. */
export const lt = defineLocale({
  name: 'Lietuvių',
  code: 'lt',
  messages: {
    alert: {
      close: 'Uždaryti',
    },
    alertDialog: {
      close: 'Uždaryti',
    },
    autocomplete: {
      searchPlaceholder: 'Ieškoti…',
    },
    breadcrumbs: {
      label: 'naršymo kelias',
    },
    carousel: {
      dots: 'Pasirinkite skaidrę rodymui',
      goto: 'Eiti į skaidrę {slide}',
      next: 'Pirmyn',
      prev: 'Atgal',
      roledescription: 'karuselė',
      slide: 'skaidrė',
    },
    chainOfThought: {
      active: 'Vykdoma:',
      done: 'Atlikta:',
      pending: 'Laukiama:',
      thinking: 'Galvojama…',
      thought: 'Pagalvota',
      thoughtFor: 'Pagalvota {duration}',
    },
    chatAttachment: {
      error: 'Įkėlimas nepavyko',
      failed: '{filename} įkėlimas nepavyko',
      image: 'Vaizdo priedas',
      remove: 'Pašalinti {filename}',
      uploaded: '{filename} įkeltas',
      uploading: 'Įkeliamas {filename}',
    },
    chatConversation: {
      label: 'Pokalbis',
      responseComplete: 'Atsakymas baigtas',
      scrollToBottom: 'Slinkti į apačią',
    },
    chatLoader: {
      label: 'Kraunamas atsakymas',
    },
    chatMessage: {
      user: 'Jūs pasakėte',
      assistant: 'Asistentas pasakė',
      system: 'Sistema pasakė',
    },
    chatMessageActions: {
      label: 'Žinutės veiksmai',
      copy: 'Kopijuoti',
      copied: 'Nukopijuota',
      like: 'Geras atsakymas',
      dislike: 'Blogas atsakymas',
      regenerate: 'Generuoti iš naujo',
      more: 'Daugiau veiksmų',
      edit: 'Redaguoti',
      share: 'Bendrinti',
    },
    chatSource: {
      source: '{count} šaltinis',
      sources: '{count} šaltiniai',
    },
    chatTool: {
      approval: 'Reikalingas patvirtinimas:',
      approve: 'Patvirtinti',
      call: '{count} įrankio iškvietimas',
      calls: '{count} įrankio iškvietimai',
      denied: 'Atmesta:',
      deny: 'Atmesti',
      failed: 'Nepavyko:',
      running: 'Vykdomas įrankis:',
      used: 'Naudotas įrankis:',
    },
    closeButton: {
      close: 'Uždaryti',
    },
    codeBlock: {
      copy: 'Kopijuoti kodą į iškarpinę',
    },
    comboBox: {
      trigger: 'Rodyti parinktis',
    },
    commandPalette: {
      back: 'Atgal',
      close: 'Uždaryti',
      noData: 'Nėra duomenų',
      placeholder: 'Įveskite komandą arba ieškokite…',
      results: 'Rezultatai',
    },
    dashboardSidebar: {
      close: 'Uždaryti šoninę juostą',
    },
    dashboardSidebarCollapse: {
      collapse: 'Suskleisti šoninę juostą',
      expand: 'Išplėsti šoninę juostą',
    },
    dashboardSidebarToggle: {
      close: 'Uždaryti šoninę juostą',
      open: 'Atidaryti šoninę juostą',
    },
    dragAndDrop: {
      after: 'Įmesti po {item}',
      before: 'Įmesti prieš {item}',
      boundary: 'Daugiau vietų įmesti šia kryptimi nėra.',
      cancelled: 'Įmetimas atšauktas.',
      expanded: '{item} išskleistas.',
      handle: 'Vilkti {item}',
      inside: 'Įmesti į {item}',
      instructions: 'Paspauskite Enter, kad pradėtumėte vilkti.',
      items: {
        one: '{count} elementas',
        few: '{count} elementai',
        many: '{count} elemento',
        other: '{count} elementų',
      },
      movedAfter: '{item} perkeltas po {target}.',
      movedBefore: '{item} perkeltas prieš {target}.',
      movedInside: '{item} perkeltas į {target}.',
      noTarget: 'Nėra vietos, kur tai įmesti.',
      started:
        'Paimtas {item}. Rodyklių klavišais pasirinkite vietą, Enter įmeskite, Escape atšaukite.',
      startedMany: {
        one: 'Paimtas elementas: {count}. Rodyklių klavišais pasirinkite vietą, Enter įmeskite, Escape atšaukite.',
        few: 'Paimti elementai: {count}. Rodyklių klavišais pasirinkite vietas, Enter įmeskite, Escape atšaukite.',
        many: 'Paimta elemento: {count}. Rodyklių klavišais pasirinkite vietas, Enter įmeskite, Escape atšaukite.',
        other:
          'Paimta elementų: {count}. Rodyklių klavišais pasirinkite vietas, Enter įmeskite, Escape atšaukite.',
      },
    },
    drawer: {
      close: 'Uždaryti',
    },
    dropZone: {
      removeFile: 'Pašalinti {filename}',
    },
    editor: {
      cantMove: 'Bloko perkelti negalima',
      moved: 'Blokas perkeltas',
      movedDown: 'Blokas perkeltas žemyn',
      movedUp: 'Blokas perkeltas aukštyn',
    },
    editorDragHandle: {
      label: 'Vilkite, kad perkeltumėte, spustelėkite, kad pasirinktumėte',
    },
    editorMenu: {
      commands: 'Komandos',
      loading: 'Kraunama',
      mentions: 'Paminėjimai',
      noResults: 'Rezultatų nėra',
      results: {
        one: '{count} rezultatas',
        few: '{count} rezultatai',
        many: '{count} rezultato',
        other: '{count} rezultatų',
      },
    },
    error: {
      clear: 'Grįžti į pradžią',
    },
    header: {
      close: 'Uždaryti meniu',
      open: 'Atidaryti meniu',
    },
    map: {
      closePopup: 'Uždaryti iškylantįjį langą',
      cooperativeGesturesMac: 'Naudokite ⌘ + slinkimą žemėlapiui priartinti',
      cooperativeGesturesMobile: 'Naudokite du pirštus žemėlapiui perkelti',
      cooperativeGesturesWindows: 'Naudokite Ctrl + slinkimą žemėlapiui priartinti',
      dragInstructions:
        'Rodyklių klavišais perkelkite žymeklį. Laikykite Shift, kad perkeltumėte toliau.',
      draggableMarker: 'vilkiamas žymeklis',
      exitFullscreen: 'Išeiti iš viso ekrano',
      fullscreen: 'Įjungti visą ekraną',
      label: 'Žemėlapis',
      locate: 'Rasti mano vietą',
      marker: 'Žemėlapio žymeklis',
      popup: 'Žemėlapio iškylantysis langas',
      resetBearing: 'Atstatyti kryptį į šiaurę',
      toggleAttribution: 'Perjungti šaltinio nuorodą',
      zoomIn: 'Priartinti',
      zoomOut: 'Nutolinti',
    },
    metric: {
      progress: 'eiga',
    },
    modal: {
      close: 'Uždaryti',
    },
    numberField: {
      decrement: 'Sumažinti',
      increment: 'Padidinti',
      roledescription: 'skaičių laukas',
    },
    numberStepper: {
      decrement: 'Sumažinti',
      increment: 'Padidinti',
      roledescription: 'skaičių laukas',
    },
    pagination: {
      next: 'Kitas puslapis',
      nextLabel: 'Pirmyn',
      prev: 'Ankstesnis puslapis',
      prevLabel: 'Atgal',
    },
    pressableFeedback: {
      confirmed: 'Patvirtinta',
      holdInstructions: 'Laikykite nuspaudę, kad patvirtintumėte',
    },
    promptInput: {
      attach: 'Pridėti failą',
      edit: 'Redaguoti',
      failed: 'Atsakymas nepavyko',
      label: 'Žinutės įvestis',
      placeholder: 'Ką norite sužinoti?',
      queue: 'Eilėje esančios žinutės',
      queued: 'Žinutė įtraukta į eilę',
      remove: 'Pašalinti iš eilės',
      retry: 'Bandyti dar kartą',
      send: 'Siųsti žinutę',
      sendNow: 'Siųsti dabar',
      stop: 'Stabdyti generavimą',
      stopped: 'Atsakymas sustabdytas',
    },
    richTable: {
      dragColumn: 'Pertvarkyti',
      noData: 'Nėra duomenų',
      reorderLocked: 'Norėdami pertvarkyti eilutes, išvalykite rūšiavimą ir grupavimą.',
      row: '{index} eilutė',
    },
    sheet: {
      dismiss: 'Uždaryti',
    },
    sidebar: {
      close: 'Uždaryti šoninę juostą',
      toggle: 'Perjungti',
    },
    spinner: {
      label: 'įkeliama',
    },
    toast: {
      close: 'Uždaryti',
    },
    toc: {
      title: 'Šiame puslapyje',
    },
  },
})
