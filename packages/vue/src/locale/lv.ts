import { defineLocale } from './defineLocale'

/** Latviešu (`lv`). Keys left out fall back to English. */
export const lv = defineLocale({
  name: 'Latviešu',
  code: 'lv',
  messages: {
    alert: {
      close: 'Aizvērt',
    },
    alertDialog: {
      close: 'Aizvērt',
    },
    autocomplete: {
      searchPlaceholder: 'Meklēt…',
    },
    breadcrumbs: {
      label: 'navigācijas ceļš',
    },
    carousel: {
      dots: 'Izvēlies slaidu, ko rādīt',
      goto: 'Pāriet uz slaidu {slide}',
      next: 'Nākamais',
      prev: 'Iepriekšējais',
      roledescription: 'karuselis',
      slide: 'slaids',
    },
    chainOfThought: {
      active: 'Notiek:',
      done: 'Pabeigts:',
      pending: 'Gaida:',
      thinking: 'Domā…',
      thought: 'Domāts',
      thoughtFor: 'Domāts {duration}',
    },
    chatAttachment: {
      error: 'Augšupielāde neizdevās',
      failed: '{filename} augšupielāde neizdevās',
      image: 'Attēla pielikums',
      remove: 'Noņemt {filename}',
      uploaded: '{filename} augšupielādēts',
      uploading: 'Notiek {filename} augšupielāde',
    },
    chatConversation: {
      label: 'Saruna',
      responseComplete: 'Atbilde pabeigta',
      scrollToBottom: 'Ritināt uz leju',
    },
    chatLoader: {
      label: 'Ielādē atbildi',
    },
    chatMessage: {
      user: 'Jūs teicāt',
      assistant: 'Asistents teica',
      system: 'Sistēma teica',
    },
    chatMessageActions: {
      label: 'Ziņojuma darbības',
      copy: 'Kopēt',
      copied: 'Nokopēts',
      like: 'Laba atbilde',
      dislike: 'Slikta atbilde',
      regenerate: 'Ģenerēt atkārtoti',
      more: 'Citas darbības',
      edit: 'Rediģēt',
      share: 'Kopīgot',
    },
    chatSource: {
      source: '{count} avots',
      sources: '{count} avoti',
    },
    chatTool: {
      approval: 'Nepieciešams apstiprinājums:',
      approve: 'Apstiprināt',
      call: '{count} rīka izsaukums',
      calls: '{count} rīku izsaukumi',
      denied: 'Noraidīts:',
      deny: 'Noraidīt',
      failed: 'Neizdevās:',
      running: 'Notiek rīka izpilde:',
      used: 'Izmantots rīks:',
    },
    closeButton: {
      close: 'Aizvērt',
    },
    codeBlock: {
      copy: 'Kopēt kodu',
    },
    comboBox: {
      trigger: 'Rādīt opcijas',
    },
    commandPalette: {
      back: 'Atpakaļ',
      close: 'Aizvērt',
      noData: 'Nav datu',
      placeholder: 'Ievadi komandu vai meklē…',
      results: 'Rezultāti',
    },
    dashboardSidebar: {
      close: 'Aizvērt sānjoslu',
    },
    dashboardSidebarCollapse: {
      collapse: 'Sakļaut sānjoslu',
      expand: 'Izvērst sānjoslu',
    },
    dashboardSidebarToggle: {
      close: 'Aizvērt sānjoslu',
      open: 'Atvērt sānjoslu',
    },
    dragAndDrop: {
      after: 'Novietot aiz {item}',
      before: 'Novietot pirms {item}',
      boundary: 'Šajā virzienā vairs nav vietu, kur novietot.',
      cancelled: 'Novietošana atcelta.',
      expanded: '{item} izvērsts.',
      handle: 'Vilkt {item}',
      inside: 'Novietot {item} iekšpusē',
      instructions: 'Nospiediet Enter, lai sāktu vilkšanu.',
      items: {
        zero: '{count} vienumu',
        one: '{count} vienums',
        other: '{count} vienumi',
      },
      movedAfter: '{item} pārvietots aiz {target}.',
      movedBefore: '{item} pārvietots pirms {target}.',
      movedInside: '{item} pārvietots uz {target}.',
      noTarget: 'Nav vietas, kur to novietot.',
      started:
        'Paņemts {item}. Ar bultiņu taustiņiem izvēlieties vietu, Enter novietot, Escape atcelt.',
      startedMany: {
        zero: 'Paņemti {count} vienumu. Ar bultiņu taustiņiem izvēlieties vietas, Enter novietot, Escape atcelt.',
        one: 'Paņemts {count} vienums. Ar bultiņu taustiņiem izvēlieties vietu, Enter novietot, Escape atcelt.',
        other:
          'Paņemti {count} vienumi. Ar bultiņu taustiņiem izvēlieties vietas, Enter novietot, Escape atcelt.',
      },
    },
    drawer: {
      close: 'Aizvērt',
    },
    dropZone: {
      removeFile: 'Noņemt {filename}',
    },
    editor: {
      cantMove: 'Bloku nevar pārvietot',
      moved: 'Bloks pārvietots',
      movedDown: 'Bloks pārvietots uz leju',
      movedUp: 'Bloks pārvietots uz augšu',
    },
    editorDragHandle: {
      label: 'Velciet, lai pārvietotu, noklikšķiniet, lai atlasītu',
    },
    editorMenu: {
      commands: 'Komandas',
      loading: 'Ielādē',
      mentions: 'Pieminēšanas',
      noResults: 'Nav rezultātu',
      results: {
        zero: '{count} rezultātu',
        one: '{count} rezultāts',
        other: '{count} rezultāti',
      },
    },
    error: {
      clear: 'Atpakaļ uz sākumlapu',
    },
    header: {
      close: 'Aizvērt izvēlni',
      open: 'Atvērt izvēlni',
    },
    map: {
      closePopup: 'Aizvērt uznirstošo logu',
      cooperativeGesturesMac: 'Izmantojiet ⌘ + ritināšanu, lai tuvinātu karti',
      cooperativeGesturesMobile: 'Izmantojiet divus pirkstus, lai pārvietotu karti',
      cooperativeGesturesWindows: 'Izmantojiet Ctrl + ritināšanu, lai tuvinātu karti',
      dragInstructions:
        'Ar bultiņu taustiņiem pārvietojiet marķieri. Turiet Shift, lai pārvietotu tālāk.',
      draggableMarker: 'velkams marķieris',
      exitFullscreen: 'Iziet no pilnekrāna',
      fullscreen: 'Pilnekrāns',
      label: 'Karte',
      locate: 'Atrast manu atrašanās vietu',
      marker: 'Kartes marķieris',
      popup: 'Kartes uznirstošais logs',
      resetBearing: 'Atiestatīt virzienu uz ziemeļiem',
      toggleAttribution: 'Pārslēgt autoru norādi',
      zoomIn: 'Tuvināt',
      zoomOut: 'Tālināt',
    },
    metric: {
      progress: 'norise',
    },
    modal: {
      close: 'Aizvērt',
    },
    numberField: {
      decrement: 'Samazināt',
      increment: 'Palielināt',
      roledescription: 'skaitļu lauks',
    },
    numberStepper: {
      decrement: 'Samazināt',
      increment: 'Palielināt',
      roledescription: 'skaitļu lauks',
    },
    pagination: {
      next: 'Nākamā lapa',
      nextLabel: 'Nākamais',
      prev: 'Iepriekšējā lapa',
      prevLabel: 'Iepriekšējais',
    },
    pressableFeedback: {
      confirmed: 'Apstiprināts',
      holdInstructions: 'Turiet nospiestu, lai apstiprinātu',
    },
    promptInput: {
      attach: 'Pievienot failu',
      edit: 'Rediģēt',
      failed: 'Atbilde neizdevās',
      label: 'Ziņojuma ievade',
      placeholder: 'Ko vēlaties uzzināt?',
      queue: 'Rindā esošie ziņojumi',
      queued: 'Ziņojums pievienots rindai',
      remove: 'Noņemt no rindas',
      retry: 'Mēģināt vēlreiz',
      send: 'Sūtīt ziņojumu',
      sendNow: 'Sūtīt tagad',
      stop: 'Pārtraukt ģenerēšanu',
      stopped: 'Atbilde pārtraukta',
    },
    richTable: {
      dragColumn: 'Pārkārtot',
      noData: 'Nav datu',
      reorderLocked: 'Lai pārkārtotu rindas, notīriet kārtošanu un grupēšanu.',
      row: '{index}. rinda',
    },
    sheet: {
      dismiss: 'Aizvērt',
    },
    sidebar: {
      close: 'Aizvērt sānjoslu',
      toggle: 'Pārslēgt',
    },
    spinner: {
      label: 'ielādē',
    },
    toast: {
      close: 'Aizvērt',
    },
    toc: {
      title: 'Šajā lapā',
    },
  },
})
