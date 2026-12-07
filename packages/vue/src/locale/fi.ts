import { defineLocale } from './defineLocale'

/** Suomi (`fi`). Keys left out fall back to English. */
export const fi = defineLocale({
  name: 'Suomi',
  code: 'fi',
  messages: {
    alert: {
      close: 'Sulje',
    },
    alertDialog: {
      close: 'Sulje',
    },
    autocomplete: {
      searchPlaceholder: 'Hae…',
    },
    breadcrumbs: {
      label: 'murupolku',
    },
    carousel: {
      dots: 'Valitse näytettävä dia',
      goto: 'Siirry sivulle {slide}',
      next: 'Seuraava',
      prev: 'Edellinen',
      roledescription: 'karuselli',
      slide: 'dia',
    },
    chainOfThought: {
      active: 'Käynnissä:',
      done: 'Valmis:',
      pending: 'Odottaa:',
      thinking: 'Mietitään…',
      thought: 'Ajatus',
      thoughtFor: 'Mietitty {duration}',
    },
    chatAttachment: {
      error: 'Lataus epäonnistui',
      failed: 'Tiedoston {filename} lataus epäonnistui',
      image: 'Kuvaliite',
      remove: 'Poista {filename}',
      uploaded: '{filename} ladattu',
      uploading: 'Ladataan {filename}',
    },
    chatConversation: {
      label: 'Keskustelu',
      responseComplete: 'Vastaus valmis',
      scrollToBottom: 'Vieritä alas',
    },
    chatLoader: {
      label: 'Ladataan vastausta',
    },
    chatMessage: {
      user: 'Sinä sanoit',
      assistant: 'Avustaja sanoi',
      system: 'Järjestelmä sanoi',
    },
    chatMessageActions: {
      label: 'Viestin toiminnot',
      copy: 'Kopioi',
      copied: 'Kopioitu',
      like: 'Hyvä vastaus',
      dislike: 'Huono vastaus',
      regenerate: 'Luo uudelleen',
      more: 'Lisää toimintoja',
      edit: 'Muokkaa',
      share: 'Jaa',
    },
    chatSource: {
      source: '{count} lähde',
      sources: '{count} lähdettä',
    },
    chatTool: {
      approval: 'Hyväksyntä tarvitaan:',
      approve: 'Hyväksy',
      call: '{count} työkalukutsu',
      calls: '{count} työkalukutsua',
      denied: 'Evätty:',
      deny: 'Hylkää',
      failed: 'Epäonnistui:',
      running: 'Työkalu käynnissä:',
      used: 'Käytetty työkalu:',
    },
    closeButton: {
      close: 'Sulje',
    },
    codeBlock: {
      copy: 'Kopioi koodi leikepöydälle',
    },
    comboBox: {
      trigger: 'Näytä vaihtoehdot',
    },
    commandPalette: {
      back: 'Takaisin',
      close: 'Sulje',
      noData: 'Ei tietoja',
      placeholder: 'Kirjoita komento tai hae…',
      results: 'Tulokset',
    },
    dashboardSidebar: {
      close: 'Sulje sivupalkki',
    },
    dashboardSidebarCollapse: {
      collapse: 'Supista sivupalkki',
      expand: 'Laajenna sivupalkki',
    },
    dashboardSidebarToggle: {
      close: 'Sulje sivupalkki',
      open: 'Avaa sivupalkki',
    },
    dragAndDrop: {
      after: 'Pudota kohteen {item} jälkeen',
      before: 'Pudota kohteen {item} eteen',
      boundary: 'Tähän suuntaan ei ole enempää pudotuspaikkoja.',
      cancelled: 'Pudotus peruttu.',
      expanded: '{item} laajennettu.',
      handle: 'Vedä {item}',
      inside: 'Pudota kohteen {item} sisään',
      instructions: 'Aloita vetäminen painamalla Enter.',
      items: {
        one: '{count} kohde',
        other: '{count} kohdetta',
      },
      movedAfter: '{item} siirretty kohteen {target} jälkeen.',
      movedBefore: '{item} siirretty kohteen {target} eteen.',
      movedInside: '{item} siirretty kohteen {target} sisään.',
      noTarget: 'Kohteelle ei ole pudotuspaikkaa.',
      started:
        'Otettiin {item}. Valitse sijainti nuolinäppäimillä, pudota Enter-näppäimellä tai peru Escape-näppäimellä.',
      startedMany: {
        one: 'Otettiin {count} kohde. Valitse sijainti nuolinäppäimillä, pudota Enter-näppäimellä tai peru Escape-näppäimellä.',
        other:
          'Otettiin {count} kohdetta. Valitse sijainti nuolinäppäimillä, pudota Enter-näppäimellä tai peru Escape-näppäimellä.',
      },
    },
    drawer: {
      close: 'Sulje',
    },
    dropZone: {
      removeFile: 'Poista {filename}',
    },
    editor: {
      cantMove: 'Lohkoa ei voi siirtää',
      moved: 'Lohko siirretty',
      movedDown: 'Lohko siirretty alas',
      movedUp: 'Lohko siirretty ylös',
    },
    editorDragHandle: {
      label: 'Vedä siirtääksesi, napsauta valitaksesi',
    },
    editorMenu: {
      commands: 'Komennot',
      loading: 'Ladataan',
      mentions: 'Maininnat',
      noResults: 'Ei tuloksia',
      results: {
        one: '{count} tulos',
        other: '{count} tulosta',
      },
    },
    error: {
      clear: 'Takaisin etusivulle',
    },
    header: {
      close: 'Sulje valikko',
      open: 'Avaa valikko',
    },
    map: {
      closePopup: 'Sulje ponnahdusikkuna',
      cooperativeGesturesMac: 'Zoomaa karttaa ⌘ + vierityksellä',
      cooperativeGesturesMobile: 'Siirrä karttaa kahdella sormella',
      cooperativeGesturesWindows: 'Zoomaa karttaa Ctrl + vierityksellä',
      dragInstructions:
        'Siirrä merkkiä nuolinäppäimillä. Pidä Shift painettuna siirtääksesi sitä pidemmälle.',
      draggableMarker: 'siirrettävä merkki',
      exitFullscreen: 'Poistu koko näytöstä',
      fullscreen: 'Siirry koko näytölle',
      label: 'Kartta',
      locate: 'Paikanna minut',
      marker: 'Karttamerkki',
      popup: 'Kartan ponnahdusikkuna',
      resetBearing: 'Palauta suunta pohjoiseen',
      toggleAttribution: 'Näytä tai piilota lähdemerkinnät',
      zoomIn: 'Lähennä',
      zoomOut: 'Loitonna',
    },
    metric: {
      progress: 'edistyminen',
    },
    modal: {
      close: 'Sulje',
    },
    numberField: {
      decrement: 'Vähennä',
      increment: 'Kasvata',
      roledescription: 'numerokenttä',
    },
    numberStepper: {
      decrement: 'Vähennä',
      increment: 'Kasvata',
      roledescription: 'numerokenttä',
    },
    pagination: {
      next: 'Seuraava sivu',
      nextLabel: 'Seuraava',
      prev: 'Edellinen sivu',
      prevLabel: 'Edellinen',
    },
    pressableFeedback: {
      confirmed: 'Vahvistettu',
      holdInstructions: 'Vahvista painamalla pitkään',
    },
    promptInput: {
      attach: 'Liitä tiedosto',
      edit: 'Muokkaa',
      failed: 'Vastaus epäonnistui',
      label: 'Viestikenttä',
      placeholder: 'Mitä haluaisit tietää?',
      queue: 'Jonossa olevat viestit',
      queued: 'Viesti jonossa',
      remove: 'Poista jonosta',
      retry: 'Yritä uudelleen',
      send: 'Lähetä viesti',
      sendNow: 'Lähetä heti',
      stop: 'Lopeta luominen',
      stopped: 'Vastaus keskeytetty',
    },
    richTable: {
      dragColumn: 'Järjestä uudelleen',
      noData: 'Ei tietoja',
      reorderLocked: 'Tyhjennä lajittelu ja ryhmittely järjestääksesi rivit uudelleen.',
      row: 'Rivi {index}',
    },
    sheet: {
      dismiss: 'Hylkää',
    },
    sidebar: {
      close: 'Sulje sivupalkki',
      toggle: 'Vaihda',
    },
    spinner: {
      label: 'ladataan',
    },
    toast: {
      close: 'Sulje',
    },
    toc: {
      title: 'Tällä sivulla',
    },
  },
})
