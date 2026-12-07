import { defineLocale } from './defineLocale'

/** Polski (`pl`). Keys left out fall back to English. */
export const pl = defineLocale({
  name: 'Polski',
  code: 'pl',
  messages: {
    alert: {
      close: 'Zamknij',
    },
    alertDialog: {
      close: 'Zamknij',
    },
    autocomplete: {
      searchPlaceholder: 'Szukaj…',
    },
    breadcrumbs: {
      label: 'ścieżka nawigacji',
    },
    carousel: {
      dots: 'Wybierz slajd do wyświetlenia',
      goto: 'Idź do {slide}',
      next: 'Następny',
      prev: 'Poprzedni',
      roledescription: 'karuzela',
      slide: 'slajd',
    },
    chainOfThought: {
      active: 'W toku:',
      done: 'Gotowe:',
      pending: 'Oczekujące:',
      thinking: 'Myślę…',
      thought: 'Myśl',
      thoughtFor: 'Myślano przez {duration}',
    },
    chatAttachment: {
      error: 'Przesyłanie nie powiodło się',
      failed: 'Przesyłanie {filename} nie powiodło się',
      image: 'Załącznik obrazu',
      remove: 'Usuń {filename}',
      uploaded: 'Przesłano {filename}',
      uploading: 'Przesyłanie {filename}',
    },
    chatConversation: {
      label: 'Rozmowa',
      responseComplete: 'Odpowiedź zakończona',
      scrollToBottom: 'Przewiń na dół',
    },
    chatLoader: {
      label: 'Ładowanie odpowiedzi',
    },
    chatMessage: {
      user: 'Ty powiedziałeś',
      assistant: 'Asystent powiedział',
      system: 'System powiedział',
    },
    chatMessageActions: {
      label: 'Działania wiadomości',
      copy: 'Kopiuj',
      copied: 'Skopiowano',
      like: 'Dobra odpowiedź',
      dislike: 'Zła odpowiedź',
      regenerate: 'Wygeneruj ponownie',
      more: 'Więcej działań',
      edit: 'Edytuj',
      share: 'Udostępnij',
    },
    chatSource: {
      source: '{count} źródło',
      sources: '{count} źródeł',
    },
    chatTool: {
      approval: 'Wymagana zgoda:',
      approve: 'Zatwierdź',
      call: '{count} wywołanie narzędzia',
      calls: '{count} wywołań narzędzi',
      denied: 'Odrzucono:',
      deny: 'Odrzuć',
      failed: 'Niepowodzenie:',
      running: 'Uruchamianie narzędzia:',
      used: 'Użyto narzędzia:',
    },
    closeButton: {
      close: 'Zamknij',
    },
    codeBlock: {
      copy: 'Kopiuj kod do schowka',
    },
    comboBox: {
      trigger: 'Pokaż opcje',
    },
    commandPalette: {
      back: 'Wstecz',
      close: 'Zamknij',
      noData: 'Brak danych',
      placeholder: 'Wpisz polecenie lub wyszukaj…',
      results: 'Wyniki',
    },
    dashboardSidebar: {
      close: 'Zamknij pasek boczny',
    },
    dashboardSidebarCollapse: {
      collapse: 'Zwiń pasek boczny',
      expand: 'Rozwiń pasek boczny',
    },
    dashboardSidebarToggle: {
      close: 'Zamknij pasek boczny',
      open: 'Otwórz pasek boczny',
    },
    dragAndDrop: {
      after: 'Upuść za {item}',
      before: 'Upuść przed {item}',
      boundary: 'Brak dalszych miejsc do upuszczenia w tym kierunku.',
      cancelled: 'Anulowano upuszczanie.',
      expanded: '{item} rozwinięto.',
      handle: 'Przeciągnij {item}',
      inside: 'Upuść wewnątrz {item}',
      instructions: 'Naciśnij Enter, aby zacząć przeciąganie.',
      items: {
        one: '{count} element',
        few: '{count} elementy',
        many: '{count} elementów',
        other: '{count} elementu',
      },
      movedAfter: 'Przeniesiono {item} za {target}.',
      movedBefore: 'Przeniesiono {item} przed {target}.',
      movedInside: 'Przeniesiono {item} do {target}.',
      noTarget: 'Nie ma miejsca, w którym można to upuścić.',
      started: 'Podniesiono {item}. Strzałkami wybierz miejsce, Enter upuszcza, Escape anuluje.',
      startedMany: {
        one: 'Podniesiono {count} element. Strzałkami wybierz miejsce, Enter upuszcza, Escape anuluje.',
        few: 'Podniesiono {count} elementy. Strzałkami wybierz miejsce, Enter upuszcza, Escape anuluje.',
        many: 'Podniesiono {count} elementów. Strzałkami wybierz miejsce, Enter upuszcza, Escape anuluje.',
        other:
          'Podniesiono {count} elementu. Strzałkami wybierz miejsce, Enter upuszcza, Escape anuluje.',
      },
    },
    drawer: {
      close: 'Zamknij',
    },
    dropZone: {
      removeFile: 'Usuń {filename}',
    },
    editor: {
      cantMove: 'Nie można przenieść bloku',
      moved: 'Przeniesiono blok',
      movedDown: 'Przeniesiono blok w dół',
      movedUp: 'Przeniesiono blok w górę',
    },
    editorDragHandle: {
      label: 'Przeciągnij, aby przenieść, kliknij, aby zaznaczyć',
    },
    editorMenu: {
      commands: 'Polecenia',
      loading: 'Ładowanie',
      mentions: 'Wzmianki',
      noResults: 'Brak wyników',
      results: {
        one: '{count} wynik',
        few: '{count} wyniki',
        many: '{count} wyników',
        other: '{count} wyniku',
      },
    },
    error: {
      clear: 'Powrót do strony głównej',
    },
    header: {
      close: 'Zamknij menu',
      open: 'Otwórz menu',
    },
    map: {
      closePopup: 'Zamknij dymek',
      cooperativeGesturesMac: 'Użyj ⌘ + przewijania, aby przybliżyć mapę',
      cooperativeGesturesMobile: 'Użyj dwóch palców, aby przesunąć mapę',
      cooperativeGesturesWindows: 'Użyj Ctrl + przewijania, aby przybliżyć mapę',
      dragInstructions:
        'Naciskaj strzałki, aby przesunąć znacznik. Przytrzymaj Shift, aby przesunąć dalej.',
      draggableMarker: 'znacznik do przeciągania',
      exitFullscreen: 'Wyjdź z pełnego ekranu',
      fullscreen: 'Przejdź na pełny ekran',
      label: 'Mapa',
      locate: 'Znajdź moją lokalizację',
      marker: 'Znacznik mapy',
      popup: 'Dymek mapy',
      resetBearing: 'Zresetuj kierunek na północ',
      toggleAttribution: 'Przełącz atrybucję',
      zoomIn: 'Przybliż',
      zoomOut: 'Oddal',
    },
    metric: {
      progress: 'postęp',
    },
    modal: {
      close: 'Zamknij',
    },
    numberField: {
      decrement: 'Zmniejsz',
      increment: 'Zwiększ',
      roledescription: 'pole liczbowe',
    },
    numberStepper: {
      decrement: 'Zmniejsz',
      increment: 'Zwiększ',
      roledescription: 'pole liczbowe',
    },
    pagination: {
      next: 'Następna strona',
      nextLabel: 'Następny',
      prev: 'Poprzednia strona',
      prevLabel: 'Poprzedni',
    },
    pressableFeedback: {
      confirmed: 'Potwierdzono',
      holdInstructions: 'Naciśnij i przytrzymaj, aby potwierdzić',
    },
    promptInput: {
      attach: 'Dołącz plik',
      edit: 'Edytuj',
      failed: 'Odpowiedź nie powiodła się',
      label: 'Pole wiadomości',
      placeholder: 'Co chcesz wiedzieć?',
      queue: 'Wiadomości w kolejce',
      queued: 'Wiadomość dodano do kolejki',
      remove: 'Usuń z kolejki',
      retry: 'Spróbuj ponownie',
      send: 'Wyślij wiadomość',
      sendNow: 'Wyślij teraz',
      stop: 'Zatrzymaj generowanie',
      stopped: 'Odpowiedź zatrzymana',
    },
    richTable: {
      dragColumn: 'Zmień kolejność',
      noData: 'Brak danych',
      reorderLocked: 'Wyczyść sortowanie i grupowanie, aby zmienić kolejność wierszy.',
      row: 'Wiersz {index}',
    },
    sheet: {
      dismiss: 'Zamknij',
    },
    sidebar: {
      close: 'Zamknij pasek boczny',
      toggle: 'Przełącz',
    },
    spinner: {
      label: 'ładowanie',
    },
    toast: {
      close: 'Zamknij',
    },
    toc: {
      title: 'Na tej stronie',
    },
  },
})
