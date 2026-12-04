import { defineLocale } from './defineLocale'

/** Euskara (`eu`). Keys left out fall back to English. */
export const eu = defineLocale({
  name: 'Euskara',
  code: 'eu',
  messages: {
    alert: {
      close: 'Itxi',
    },
    alertDialog: {
      close: 'Itxi',
    },
    autocomplete: {
      searchPlaceholder: 'Bilatu…',
    },
    breadcrumbs: {
      label: 'nabigazio-bidea',
    },
    carousel: {
      dots: 'Erakutsi beharreko diapositiba aukeratu',
      goto: 'Joan diapositibara {slide}',
      next: 'Hurrengoa',
      prev: 'Aurretikoa',
      roledescription: 'karrusela',
      slide: 'diapositiba',
    },
    chainOfThought: {
      active: 'Abian:',
      done: 'Eginda:',
      pending: 'Zain:',
      thinking: 'Pentsatzen…',
      thought: 'Pentsamendua',
      thoughtFor: '{duration} pentsatuta',
    },
    chatAttachment: {
      error: 'Igoerak huts egin du',
      failed: '{filename} igotzeak huts egin du',
      image: 'Irudi-eranskina',
      remove: 'Ezabatu {filename}',
      uploaded: '{filename} igota',
      uploading: '{filename} igotzen',
    },
    chatConversation: {
      label: 'Elkarrizketa',
      responseComplete: 'Erantzuna osatu da',
      scrollToBottom: 'Joan behera',
    },
    chatLoader: {
      label: 'Erantzuna kargatzen',
    },
    chatMessage: {
      user: 'Esan duzu',
      assistant: 'Laguntzaileak esan du',
      system: 'Sistemak esan du',
    },
    chatMessageActions: {
      label: 'Mezu-ekintzak',
      copy: 'Kopiatu',
      copied: 'Kopiatuta',
      like: 'Erantzun ona',
      dislike: 'Erantzun txarra',
      regenerate: 'Berriz sortu',
      more: 'Ekintza gehiago',
      edit: 'Editatu',
      share: 'Partekatu',
    },
    chatSource: {
      source: '{count} iturri',
      sources: '{count} iturri',
    },
    chatTool: {
      approval: 'Onespena behar da:',
      approve: 'Onartu',
      call: '{count} tresna-dei',
      calls: '{count} tresna-dei',
      denied: 'Ukatua:',
      deny: 'Ukatu',
      failed: 'Huts egin du:',
      running: 'Tresna exekutatzen:',
      used: 'Erabilitako tresna:',
    },
    closeButton: {
      close: 'Itxi',
    },
    codeBlock: {
      copy: 'Kopiatu kodea clipboard-era',
    },
    comboBox: {
      trigger: 'Erakutsi aukerak',
    },
    commandPalette: {
      back: 'Atzera',
      close: 'Itxi',
      noData: 'Daturik gabe',
      placeholder: 'Idatzi komando bat edo bilatu…',
      results: 'Emaitzak',
    },
    dashboardSidebar: {
      close: 'Alboko barra itxi',
    },
    dashboardSidebarCollapse: {
      collapse: 'Alboko barra itxi',
      expand: 'Alboko barra zabaldu',
    },
    dashboardSidebarToggle: {
      close: 'Alboko barra itxi',
      open: 'Alboko barra zabaldu',
    },
    dragAndDrop: {
      after: 'Jaregin {item} ondoren',
      before: 'Jaregin {item} aurretik',
      boundary: 'Ez dago leku gehiago norabide horretan jaregiteko.',
      cancelled: 'Jaregiteko ekintza bertan behera utzi da.',
      expanded: '{item} zabaldu da.',
      handle: 'Arrastatu {item}',
      inside: 'Jaregin {item} barruan',
      instructions: 'Sakatu Sartu arrastatzen hasteko.',
      items: {
        one: '{count} elementu',
        other: '{count} elementu',
      },
      movedAfter: '{item} {target} ondoren mugitu da.',
      movedBefore: '{item} {target} aurretik mugitu da.',
      movedInside: '{item} {target} barruan mugitu da.',
      noTarget: 'Ez dago elementua jaregiteko lekurik.',
      started:
        '{item} hartu da. Erabili gezi-teklak non jarri nahi duzun aukeratzeko, Sartu jaregiteko eta Ihes bertan behera uzteko.',
      startedMany: {
        one: '{count} elementu hartu da. Erabili gezi-teklak non jarri nahi duzun aukeratzeko, Sartu jaregiteko eta Ihes bertan behera uzteko.',
        other:
          '{count} elementu hartu dira. Erabili gezi-teklak non jarri nahi dituzun aukeratzeko, Sartu jaregiteko eta Ihes bertan behera uzteko.',
      },
    },
    drawer: {
      close: 'Itxi',
    },
    dropZone: {
      removeFile: 'Ezabatu {filename}',
    },
    editor: {
      cantMove: 'Ezin da blokea mugitu',
      moved: 'Blokea mugitu da',
      movedDown: 'Blokea behera mugitu da',
      movedUp: 'Blokea gora mugitu da',
    },
    editorDragHandle: {
      label: 'Arrastatu mugitzeko, egin klik hautatzeko',
    },
    editorMenu: {
      commands: 'Aginduak',
      loading: 'Kargatzen',
      mentions: 'Aipamenak',
      noResults: 'Ez dago emaitzarik',
      results: {
        one: '{count} emaitza',
        other: '{count} emaitza',
      },
    },
    error: {
      clear: 'Hasierara itzuli',
    },
    header: {
      close: 'Menua itxi',
      open: 'Menua zabaldu',
    },
    map: {
      closePopup: 'Itxi leiho txikia',
      cooperativeGesturesMac: 'Erabili ⌘ + korritzea mapa zooma egiteko',
      cooperativeGesturesMobile: 'Erabili bi hatz mapa mugitzeko',
      cooperativeGesturesWindows: 'Erabili Ctrl + korritzea mapa zooma egiteko',
      dragInstructions:
        'Sakatu gezi-teklak markatzailea mugitzeko. Mantendu Shift sakatuta urrunago mugitzeko.',
      draggableMarker: 'arrastatu daitekeen markatzailea',
      exitFullscreen: 'Irten pantaila osotik',
      fullscreen: 'Sartu pantaila osoan',
      label: 'Mapa',
      locate: 'Aurkitu nire kokapena',
      marker: 'Mapako markatzailea',
      popup: 'Mapako leiho txikia',
      resetBearing: 'Berrezarri norabidea iparraldera',
      toggleAttribution: 'Txandakatu atribuzioa',
      zoomIn: 'Hurbildu',
      zoomOut: 'Urrundu',
    },
    metric: {
      progress: 'aurrerapena',
    },
    modal: {
      close: 'Itxi',
    },
    numberField: {
      decrement: 'Murriztu',
      increment: 'Handitu',
      roledescription: 'zenbaki-eremua',
    },
    numberStepper: {
      decrement: 'Murriztu',
      increment: 'Handitu',
      roledescription: 'zenbaki-eremua',
    },
    pagination: {
      next: 'Hurrengo orria',
      nextLabel: 'Hurrengoa',
      prev: 'Aurreko orria',
      prevLabel: 'Aurretikoa',
    },
    pressableFeedback: {
      confirmed: 'Berretsita',
      holdInstructions: 'Sakatu eta mantendu berresteko',
    },
    promptInput: {
      attach: 'Erantsi fitxategia',
      edit: 'Editatu',
      failed: 'Erantzunak huts egin du',
      label: 'Mezu-sarrera',
      placeholder: 'Zer jakin nahi duzu?',
      queue: 'Ilaran dauden mezuak',
      queued: 'Mezua ilaran jarri da',
      remove: 'Kendu ilaratik',
      retry: 'Saiatu berriro',
      send: 'Bidali mezua',
      sendNow: 'Bidali orain',
      stop: 'Utzi sortzeari',
      stopped: 'Erantzuna gelditu da',
    },
    richTable: {
      dragColumn: 'Berrordenatu',
      noData: 'Daturik gabe',
      reorderLocked: 'Garbitu ordenatzea eta taldekatzea errenkadak berrordenatzeko.',
      row: '{index}. errenkada',
    },
    sheet: {
      dismiss: 'Baztertu',
    },
    sidebar: {
      close: 'Alboko barra itxi',
      toggle: 'Txandakatu',
    },
    spinner: {
      label: 'kargatzen',
    },
    toast: {
      close: 'Itxi',
    },
    toc: {
      title: 'Orri honetan',
    },
  },
})
