import { defineLocale } from './defineLocale'

/** Ελληνικά (`el`). Keys left out fall back to English. */
export const el = defineLocale({
  name: 'Ελληνικά',
  code: 'el',
  messages: {
    alert: {
      close: 'Κλείσιμο',
    },
    alertDialog: {
      close: 'Κλείσιμο',
    },
    autocomplete: {
      searchPlaceholder: 'Αναζήτηση…',
    },
    breadcrumbs: {
      label: 'διαδρομή πλοήγησης',
    },
    carousel: {
      dots: 'Επιλέξτε διαφάνεια για εμφάνιση',
      goto: 'Μετάβαση στη διαφάνεια {slide}',
      next: 'Επόμενο',
      prev: 'Προηγούμενο',
      roledescription: 'καρουζέλ',
      slide: 'διαφάνεια',
    },
    chainOfThought: {
      active: 'Σε εξέλιξη:',
      done: 'Ολοκληρώθηκε:',
      pending: 'Σε αναμονή:',
      thinking: 'Σκέφτεται…',
      thought: 'Σκέψη',
      thoughtFor: 'Σκέφτηκε για {duration}',
    },
    chatAttachment: {
      error: 'Αποτυχία μεταφόρτωσης',
      failed: 'Αποτυχία μεταφόρτωσης του {filename}',
      image: 'Συνημμένο εικόνας',
      remove: 'Αφαίρεση {filename}',
      uploaded: 'Το {filename} μεταφορτώθηκε',
      uploading: 'Μεταφόρτωση {filename}',
    },
    chatConversation: {
      label: 'Συνομιλία',
      responseComplete: 'Η απάντηση ολοκληρώθηκε',
      scrollToBottom: 'Κύλιση στο τέλος',
    },
    chatLoader: {
      label: 'Φόρτωση απάντησης',
    },
    chatMessage: {
      user: 'Είπατε',
      assistant: 'Ο βοηθός είπε',
      system: 'Το σύστημα είπε',
    },
    chatMessageActions: {
      label: 'Ενέργειες μηνύματος',
      copy: 'Αντιγραφή',
      copied: 'Αντιγράφηκε',
      like: 'Καλή απάντηση',
      dislike: 'Κακή απάντηση',
      regenerate: 'Δημιουργία ξανά',
      more: 'Περισσότερες ενέργειες',
      edit: 'Επεξεργασία',
      share: 'Κοινοποίηση',
    },
    chatSource: {
      source: '{count} πηγή',
      sources: '{count} πηγές',
    },
    chatTool: {
      approval: 'Απαιτείται έγκριση:',
      approve: 'Έγκριση',
      call: '{count} κλήση εργαλείου',
      calls: '{count} κλήσεις εργαλείων',
      denied: 'Απορρίφθηκε:',
      deny: 'Απόρριψη',
      failed: 'Απέτυχε:',
      running: 'Εκτέλεση εργαλείου:',
      used: 'Χρησιμοποιήθηκε εργαλείο:',
    },
    closeButton: {
      close: 'Κλείσιμο',
    },
    codeBlock: {
      copy: 'Αντιγραφή κώδικα στο πρόχειρο',
    },
    comboBox: {
      trigger: 'Εμφάνιση επιλογών',
    },
    commandPalette: {
      back: 'Πίσω',
      close: 'Κλείσιμο',
      noData: 'Δεν υπάρχουν δεδομένα',
      placeholder: 'Πληκτρολογήστε μια εντολή ή αναζητήστε…',
      results: 'Αποτελέσματα',
    },
    dashboardSidebar: {
      close: 'Κλείσιμο πλευρικής μπάρας',
    },
    dashboardSidebarCollapse: {
      collapse: 'Σύμπτυξη πλευρικής μπάρας',
      expand: 'Επέκταση πλευρικής μπάρας',
    },
    dashboardSidebarToggle: {
      close: 'Κλείσιμο πλευρικής μπάρας',
      open: 'Άνοιγμα πλευρικής μπάρας',
    },
    dragAndDrop: {
      after: 'Απόθεση μετά το {item}',
      before: 'Απόθεση πριν από το {item}',
      boundary: 'Δεν υπάρχουν άλλες θέσεις απόθεσης προς αυτή την κατεύθυνση.',
      cancelled: 'Η απόθεση ακυρώθηκε.',
      expanded: 'Το {item} αναπτύχθηκε.',
      handle: 'Σύρετε το {item}',
      inside: 'Απόθεση μέσα στο {item}',
      instructions: 'Πατήστε Enter για να αρχίσετε να σύρετε.',
      items: {
        one: '{count} στοιχείο',
        other: '{count} στοιχεία',
      },
      movedAfter: 'Το {item} μετακινήθηκε μετά το {target}.',
      movedBefore: 'Το {item} μετακινήθηκε πριν από το {target}.',
      movedInside: 'Το {item} μετακινήθηκε μέσα στο {target}.',
      noTarget: 'Δεν υπάρχει θέση για απόθεση.',
      started:
        'Επιλέχθηκε το {item}. Πατήστε τα βέλη για να επιλέξετε θέση, Enter για απόθεση, Escape για ακύρωση.',
      startedMany: {
        one: 'Επιλέχθηκε {count} στοιχείο. Πατήστε τα βέλη για να επιλέξετε θέση, Enter για απόθεση, Escape για ακύρωση.',
        other:
          'Επιλέχθηκαν {count} στοιχεία. Πατήστε τα βέλη για να επιλέξετε θέσεις, Enter για απόθεση, Escape για ακύρωση.',
      },
    },
    drawer: {
      close: 'Κλείσιμο',
    },
    dropZone: {
      removeFile: 'Αφαίρεση {filename}',
    },
    editor: {
      cantMove: 'Δεν είναι δυνατή η μετακίνηση του μπλοκ',
      moved: 'Το μπλοκ μετακινήθηκε',
      movedDown: 'Το μπλοκ μετακινήθηκε προς τα κάτω',
      movedUp: 'Το μπλοκ μετακινήθηκε προς τα επάνω',
    },
    editorDragHandle: {
      label: 'Σύρετε για μετακίνηση, κάντε κλικ για επιλογή',
    },
    editorMenu: {
      commands: 'Εντολές',
      loading: 'Φόρτωση',
      mentions: 'Αναφορές',
      noResults: 'Κανένα αποτέλεσμα',
      results: {
        one: '{count} αποτέλεσμα',
        other: '{count} αποτελέσματα',
      },
    },
    error: {
      clear: 'Επιστροφή στην αρχική',
    },
    header: {
      close: 'Κλείσιμο μενού',
      open: 'Άνοιγμα μενού',
    },
    map: {
      closePopup: 'Κλείσιμο αναδυόμενου παραθύρου',
      cooperativeGesturesMac: 'Χρησιμοποιήστε ⌘ + κύλιση για ζουμ στον χάρτη',
      cooperativeGesturesMobile: 'Χρησιμοποιήστε δύο δάχτυλα για να μετακινήσετε τον χάρτη',
      cooperativeGesturesWindows: 'Χρησιμοποιήστε Ctrl + κύλιση για ζουμ στον χάρτη',
      dragInstructions:
        'Πατήστε τα βέλη για να μετακινήσετε τον δείκτη. Κρατήστε πατημένο το Shift για μεγαλύτερη μετακίνηση.',
      draggableMarker: 'δείκτης που σύρεται',
      exitFullscreen: 'Έξοδος από πλήρη οθόνη',
      fullscreen: 'Είσοδος σε πλήρη οθόνη',
      label: 'Χάρτης',
      locate: 'Εντοπισμός της τοποθεσίας μου',
      marker: 'Δείκτης χάρτη',
      popup: 'Αναδυόμενο παράθυρο χάρτη',
      resetBearing: 'Επαναφορά προσανατολισμού στο βορρά',
      toggleAttribution: 'Εναλλαγή αναφοράς πηγής',
      zoomIn: 'Μεγέθυνση',
      zoomOut: 'Σμίκρυνση',
    },
    metric: {
      progress: 'πρόοδος',
    },
    modal: {
      close: 'Κλείσιμο',
    },
    numberField: {
      decrement: 'Μείωση',
      increment: 'Αύξηση',
      roledescription: 'αριθμητικό πεδίο',
    },
    numberStepper: {
      decrement: 'Μείωση',
      increment: 'Αύξηση',
      roledescription: 'αριθμητικό πεδίο',
    },
    pagination: {
      next: 'Επόμενη σελίδα',
      nextLabel: 'Επόμενο',
      prev: 'Προηγούμενη σελίδα',
      prevLabel: 'Προηγούμενο',
    },
    pressableFeedback: {
      confirmed: 'Επιβεβαιώθηκε',
      holdInstructions: 'Πατήστε παρατεταμένα για επιβεβαίωση',
    },
    promptInput: {
      attach: 'Επισύναψη αρχείου',
      edit: 'Επεξεργασία',
      failed: 'Η απάντηση απέτυχε',
      label: 'Εισαγωγή μηνύματος',
      placeholder: 'Τι θέλετε να μάθετε;',
      queue: 'Μηνύματα σε αναμονή',
      queued: 'Το μήνυμα τέθηκε σε αναμονή',
      remove: 'Αφαίρεση από την ουρά',
      retry: 'Δοκιμάστε ξανά',
      send: 'Αποστολή μηνύματος',
      sendNow: 'Αποστολή τώρα',
      stop: 'Διακοπή δημιουργίας',
      stopped: 'Η απάντηση διακόπηκε',
    },
    richTable: {
      dragColumn: 'Αναδιάταξη',
      noData: 'Δεν υπάρχουν δεδομένα',
      reorderLocked: 'Καταργήστε την ταξινόμηση και την ομαδοποίηση για αναδιάταξη γραμμών.',
      row: 'Γραμμή {index}',
    },
    sheet: {
      dismiss: 'Απόρριψη',
    },
    sidebar: {
      close: 'Κλείσιμο πλευρικής μπάρας',
      toggle: 'Εναλλαγή',
    },
    spinner: {
      label: 'φόρτωση',
    },
    toast: {
      close: 'Κλείσιμο',
    },
    toc: {
      title: 'Σε αυτή τη σελίδα',
    },
  },
})
