import { defineLocale } from './defineLocale'

/** עברית (`he`). Keys left out fall back to English. */
export const he = defineLocale({
  name: 'עברית',
  code: 'he',
  dir: 'rtl',
  messages: {
    alert: {
      close: 'סגור',
    },
    alertDialog: {
      close: 'סגור',
    },
    autocomplete: {
      searchPlaceholder: 'חפש…',
    },
    breadcrumbs: {
      label: 'פירורי לחם',
    },
    carousel: {
      dots: 'בחר שקופית להצגה',
      goto: 'מעבר ל {slide}',
      next: 'הבא',
      prev: 'הקודם',
      roledescription: 'קרוסלה',
      slide: 'שקופית',
    },
    chainOfThought: {
      active: 'בתהליך:',
      done: 'הושלם:',
      pending: 'ממתין:',
      thinking: 'חושב…',
      thought: 'מחשבה',
      thoughtFor: 'חשב במשך {duration}',
    },
    chatAttachment: {
      error: 'ההעלאה נכשלה',
      failed: 'העלאת {filename} נכשלה',
      image: 'קובץ מצורף של תמונה',
      remove: 'הסר את {filename}',
      uploaded: '{filename} הועלה',
      uploading: 'מעלה את {filename}',
    },
    chatConversation: {
      label: 'שיחה',
      responseComplete: 'התשובה הושלמה',
      scrollToBottom: 'גלול לתחתית',
    },
    chatLoader: {
      label: 'טוען תשובה',
    },
    chatMessage: {
      user: 'אמרת',
      assistant: 'העוזר אמר',
      system: 'המערכת אמרה',
    },
    chatMessageActions: {
      label: 'פעולות הודעה',
      copy: 'העתק',
      copied: 'הועתק',
      like: 'תשובה טובה',
      dislike: 'תשובה לא טובה',
      regenerate: 'צור מחדש',
      more: 'פעולות נוספות',
      edit: 'ערוך',
      share: 'שתף',
    },
    chatSource: {
      source: '{count} מקור',
      sources: '{count} מקורות',
    },
    chatTool: {
      approval: 'נדרש אישור:',
      approve: 'אשר',
      call: '{count} קריאה לכלי',
      calls: '{count} קריאות לכלי',
      denied: 'נדחה:',
      deny: 'דחה',
      failed: 'נכשל:',
      running: 'מפעיל כלי:',
      used: 'כלי שנעשה בו שימוש:',
    },
    closeButton: {
      close: 'סגור',
    },
    codeBlock: {
      copy: 'העתק קוד ללוח',
    },
    comboBox: {
      trigger: 'הצגת אפשרויות',
    },
    commandPalette: {
      back: 'חזור',
      close: 'סגור',
      noData: 'אין נתונים זמינים',
      placeholder: 'הקלד פקודה…',
      results: 'תוצאות',
    },
    dashboardSidebar: {
      close: 'סגור סרגל צד',
    },
    dashboardSidebarCollapse: {
      collapse: 'כווץ סרגל צד',
      expand: 'הרחב סרגל צד',
    },
    dashboardSidebarToggle: {
      close: 'סגור סרגל צד',
      open: 'פתח סרגל צד',
    },
    dragAndDrop: {
      after: 'שחרר אחרי {item}',
      before: 'שחרר לפני {item}',
      boundary: 'אין עוד מקומות לשחרור בכיוון הזה.',
      cancelled: 'השחרור בוטל.',
      expanded: '{item} נפתח.',
      handle: 'גרור את {item}',
      inside: 'שחרר בתוך {item}',
      instructions: 'לחץ Enter כדי להתחיל לגרור.',
      items: {
        one: '{count} פריט',
        two: '{count} פריטים',
        other: '{count} פריטים',
      },
      movedAfter: '{item} הועבר אחרי {target}.',
      movedBefore: '{item} הועבר לפני {target}.',
      movedInside: '{item} הועבר לתוך {target}.',
      noTarget: 'אין מקום לשחרר בו את הפריט.',
      started:
        'נלקח {item}. לחץ על מקשי החצים כדי לבחור היכן למקם אותו, Enter כדי לשחרר, Escape לביטול.',
      startedMany: {
        one: 'נלקח {count} פריט. לחץ על מקשי החצים כדי לבחור היכן למקם אותו, Enter כדי לשחרר, Escape לביטול.',
        two: 'נלקחו {count} פריטים. לחץ על מקשי החצים כדי לבחור היכן למקם אותם, Enter כדי לשחרר, Escape לביטול.',
        other:
          'נלקחו {count} פריטים. לחץ על מקשי החצים כדי לבחור היכן למקם אותם, Enter כדי לשחרר, Escape לביטול.',
      },
    },
    drawer: {
      close: 'סגור',
    },
    dropZone: {
      removeFile: 'הסר {filename}',
    },
    editor: {
      cantMove: 'לא ניתן להזיז את הבלוק',
      moved: 'הבלוק הוזז',
      movedDown: 'הבלוק הוזז למטה',
      movedUp: 'הבלוק הוזז למעלה',
    },
    editorDragHandle: {
      label: 'גרור כדי להזיז, לחץ כדי לבחור',
    },
    editorMenu: {
      commands: 'פקודות',
      loading: 'טוען',
      mentions: 'אזכורים',
      noResults: 'אין תוצאות',
      results: {
        one: '{count} תוצאה',
        two: '{count} תוצאות',
        other: '{count} תוצאות',
      },
    },
    error: {
      clear: 'חזרה לדף הבית',
    },
    header: {
      close: 'סגור תפריט',
      open: 'פתח תפריט',
    },
    map: {
      closePopup: 'סגור חלון קופץ',
      cooperativeGesturesMac: 'השתמש ב-⌘ + גלילה כדי להתקרב במפה',
      cooperativeGesturesMobile: 'השתמש בשתי אצבעות כדי להזיז את המפה',
      cooperativeGesturesWindows: 'השתמש ב-Ctrl + גלילה כדי להתקרב במפה',
      dragInstructions: 'לחץ על מקשי החצים כדי להזיז את הסמן. החזק Shift כדי להזיז אותו רחוק יותר.',
      draggableMarker: 'סמן ניתן לגרירה',
      exitFullscreen: 'צא ממסך מלא',
      fullscreen: 'היכנס למסך מלא',
      label: 'מפה',
      locate: 'מצא את המיקום שלי',
      marker: 'סמן במפה',
      popup: 'חלון קופץ של מפה',
      resetBearing: 'אפס כיוון לצפון',
      toggleAttribution: 'הצג או הסתר ייחוס',
      zoomIn: 'הגדל',
      zoomOut: 'הקטן',
    },
    metric: {
      progress: 'התקדמות',
    },
    modal: {
      close: 'סגור',
    },
    numberField: {
      decrement: 'הפחת',
      increment: 'הוסף',
      roledescription: 'שדה מספרי',
    },
    numberStepper: {
      decrement: 'הפחת',
      increment: 'הוסף',
      roledescription: 'שדה מספרי',
    },
    pagination: {
      next: 'עמוד הבא',
      nextLabel: 'הבא',
      prev: 'עמוד הקודם',
      prevLabel: 'הקודם',
    },
    pressableFeedback: {
      confirmed: 'אושר',
      holdInstructions: 'לחץ והחזק כדי לאשר',
    },
    promptInput: {
      attach: 'צרף קובץ',
      edit: 'ערוך',
      failed: 'התשובה נכשלה',
      label: 'קלט הודעה',
      placeholder: 'מה תרצה לדעת?',
      queue: 'הודעות בתור',
      queued: 'ההודעה נוספה לתור',
      remove: 'הסר מהתור',
      retry: 'נסה שוב',
      send: 'שלח הודעה',
      sendNow: 'שלח עכשיו',
      stop: 'עצור יצירה',
      stopped: 'התשובה נעצרה',
    },
    richTable: {
      dragColumn: 'סדר מחדש',
      noData: 'אין נתונים להצגה',
      reorderLocked: 'נקה מיון וקיבוץ כדי לסדר מחדש את השורות.',
      row: 'שורה {index}',
    },
    sheet: {
      dismiss: 'סגור',
    },
    sidebar: {
      close: 'סגור סרגל צד',
      toggle: 'החלף',
    },
    spinner: {
      label: 'טוען',
    },
    toast: {
      close: 'סגור',
    },
    toc: {
      title: 'בדף זה',
    },
  },
})
