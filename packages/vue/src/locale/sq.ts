import { defineLocale } from './defineLocale'

/** Shqip (`sq`). Keys left out fall back to English. */
export const sq = defineLocale({
  name: 'Shqip',
  code: 'sq',
  messages: {
    alert: {
      close: 'Mbyll',
    },
    alertDialog: {
      close: 'Mbyll',
    },
    autocomplete: {
      searchPlaceholder: 'Kërko…',
    },
    breadcrumbs: {
      label: 'shtegu i navigimit',
    },
    carousel: {
      dots: 'Zgjidh slajdin për të shfaqur',
      goto: 'Shko te slajdi {slide}',
      next: 'Tjetri',
      prev: 'Para',
      roledescription: 'karusel',
      slide: 'slajd',
    },
    chainOfThought: {
      active: 'Në progres:',
      done: 'U krye:',
      pending: 'Në pritje:',
      thinking: 'Duke menduar…',
      thought: 'Mendim',
      thoughtFor: 'Mendoi për {duration}',
    },
    chatAttachment: {
      error: 'Ngarkimi dështoi',
      failed: 'Ngarkimi i {filename} dështoi',
      image: 'Bashkëngjitje imazhi',
      remove: 'Hiq {filename}',
      uploaded: '{filename} u ngarkua',
      uploading: 'Duke ngarkuar {filename}',
    },
    chatConversation: {
      label: 'Biseda',
      responseComplete: 'Përgjigja u përfundua',
      scrollToBottom: 'Lëviz në fund',
    },
    chatLoader: {
      label: 'Duke ngarkuar përgjigjen',
    },
    chatMessage: {
      user: 'Ti the',
      assistant: 'Asistenti tha',
      system: 'Sistemi tha',
    },
    chatMessageActions: {
      label: 'Veprimet e mesazhit',
      copy: 'Kopjo',
      copied: 'U kopjua',
      like: 'Përgjigje e mirë',
      dislike: 'Përgjigje e keqe',
      regenerate: 'Rigjenero',
      more: 'Veprime të tjera',
      edit: 'Ndrysho',
      share: 'Ndaj',
    },
    chatSource: {
      source: '{count} burim',
      sources: '{count} burime',
    },
    chatTool: {
      approval: 'Nevojitet miratim:',
      approve: 'Mirato',
      call: '{count} thirrje veglash',
      calls: '{count} thirrje veglash',
      denied: 'Refuzuar:',
      deny: 'Refuzo',
      failed: 'Dështoi:',
      running: 'Duke ekzekutuar veglën:',
      used: 'Vegla e përdorur:',
    },
    closeButton: {
      close: 'Mbyll',
    },
    codeBlock: {
      copy: 'Kopjo kodin në kujtesë',
    },
    comboBox: {
      trigger: 'Shfaq opsionet',
    },
    commandPalette: {
      back: 'Pas',
      close: 'Mbyll',
      noData: 'Nuk ka të dhëna',
      placeholder: 'Shkruaj një komandë ose kërko…',
      results: 'Rezultatet',
    },
    dashboardSidebar: {
      close: 'Mbyll panelin anësor',
    },
    dashboardSidebarCollapse: {
      collapse: 'Palos panelin anësor',
      expand: 'Zgjero panelin anësor',
    },
    dashboardSidebarToggle: {
      close: 'Mbyll panelin anësor',
      open: 'Hap panelin anësor',
    },
    dragAndDrop: {
      after: 'Lësho pas {item}',
      before: 'Lësho para {item}',
      boundary: 'Nuk ka më vende për lëshim në këtë drejtim.',
      cancelled: 'Lëshimi u anulua.',
      expanded: '{item} u zgjerua.',
      handle: 'Zhvendos {item}',
      inside: 'Lësho brenda {item}',
      instructions: 'Shtyp Enter për të filluar zhvendosjen.',
      items: {
        one: '{count} artikull',
        other: '{count} artikuj',
      },
      movedAfter: '{item} u zhvendos pas {target}.',
      movedBefore: '{item} u zhvendos para {target}.',
      movedInside: '{item} u zhvendos brenda {target}.',
      noTarget: 'Nuk ka vend ku ta lëshosh.',
      started:
        'U mor {item}. Përdor shigjetat për të zgjedhur vendin, Enter për ta lëshuar, Escape për anulim.',
      startedMany: {
        one: 'U mor {count} artikull. Përdor shigjetat për të zgjedhur vendin, Enter për ta lëshuar, Escape për anulim.',
        other:
          "U morën {count} artikuj. Përdor shigjetat për të zgjedhur vendin, Enter për t'i lëshuar, Escape për anulim.",
      },
    },
    drawer: {
      close: 'Mbyll',
    },
    dropZone: {
      removeFile: 'Hiq {filename}',
    },
    editor: {
      cantMove: 'Blloku nuk mund të zhvendoset',
      moved: 'Blloku u zhvendos',
      movedDown: 'Blloku u zhvendos poshtë',
      movedUp: 'Blloku u zhvendos lart',
    },
    editorDragHandle: {
      label: 'Tërhiq për të lëvizur, kliko për të zgjedhur',
    },
    editorMenu: {
      commands: 'Komandat',
      loading: 'Duke ngarkuar',
      mentions: 'Përmendjet',
      noResults: 'Asnjë rezultat',
      results: {
        one: '{count} rezultat',
        other: '{count} rezultate',
      },
    },
    error: {
      clear: 'Kthehu në kryefaqe',
    },
    header: {
      close: 'Mbyll menunë',
      open: 'Hap menunë',
    },
    map: {
      closePopup: 'Mbyll dritaren',
      cooperativeGesturesMac: 'Përdor ⌘ + lëvizjen e rrotës për zmadhim',
      cooperativeGesturesMobile: 'Përdor dy gishta për të lëvizur hartën',
      cooperativeGesturesWindows: 'Përdor Ctrl + lëvizjen e rrotës për zmadhim',
      dragInstructions:
        'Shtyp shigjetat për të lëvizur shenjuesin. Mbaj Shift për lëvizje më të gjatë.',
      draggableMarker: 'shenjues i zhvendosshëm',
      exitFullscreen: 'Dil nga ekrani i plotë',
      fullscreen: 'Hyr në ekran të plotë',
      label: 'Harta',
      locate: 'Gjej vendndodhjen time',
      marker: 'Shenjues në hartë',
      popup: 'Dritare e hartës',
      resetBearing: 'Rivendos drejtimin në veri',
      toggleAttribution: 'Shfaq ose fshih atribuimin',
      zoomIn: 'Zmadho',
      zoomOut: 'Zvogëlo',
    },
    metric: {
      progress: 'përparimi',
    },
    modal: {
      close: 'Mbyll',
    },
    numberField: {
      decrement: 'Zvogëlo',
      increment: 'Rrit',
      roledescription: 'fushë numerike',
    },
    numberStepper: {
      decrement: 'Zvogëlo',
      increment: 'Rrit',
      roledescription: 'fushë numerike',
    },
    pagination: {
      next: 'Faqja tjetër',
      nextLabel: 'Tjetri',
      prev: 'Faqja e mëparshme',
      prevLabel: 'Para',
    },
    pressableFeedback: {
      confirmed: 'Konfirmuar',
      holdInstructions: 'Mbaj shtypur për të konfirmuar',
    },
    promptInput: {
      attach: 'Bashkëngjit skedar',
      edit: 'Ndrysho',
      failed: 'Përgjigja dështoi',
      label: 'Fusha e mesazhit',
      placeholder: 'Çfarë dëshiron të dish?',
      queue: 'Mesazhet në radhë',
      queued: 'Mesazhi u vu në radhë',
      remove: 'Hiq nga radha',
      retry: 'Provo përsëri',
      send: 'Dërgo mesazhin',
      sendNow: 'Dërgo tani',
      stop: 'Ndalo gjenerimin',
      stopped: 'Përgjigja u ndal',
    },
    richTable: {
      dragColumn: 'Rirendit',
      noData: 'Nuk ka të dhëna',
      reorderLocked: 'Hiq renditjen dhe grupimin për të rirenditur rreshtat.',
      row: 'Rreshti {index}',
    },
    sheet: {
      dismiss: 'Mbyll',
    },
    sidebar: {
      close: 'Mbyll panelin anësor',
      toggle: 'Ndërro',
    },
    spinner: {
      label: 'po ngarkohet',
    },
    toast: {
      close: 'Mbyll',
    },
    toc: {
      title: 'Në këtë faqe',
    },
  },
})
