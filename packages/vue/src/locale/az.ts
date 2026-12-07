import { defineLocale } from './defineLocale'

/** Azərbaycanca (`az`). Keys left out fall back to English. */
export const az = defineLocale({
  name: 'Azərbaycanca',
  code: 'az',
  messages: {
    alert: {
      close: 'Bağla',
    },
    alertDialog: {
      close: 'Bağla',
    },
    autocomplete: {
      searchPlaceholder: 'Axtar…',
    },
    breadcrumbs: {
      label: 'naviqasiya yolu',
    },
    carousel: {
      dots: 'Göstərmək üçün slayd seçin',
      goto: 'Slayd {slide} keç',
      next: 'Növbəti',
      prev: 'Əvvəlki',
      roledescription: 'karusel',
      slide: 'slayd',
    },
    chainOfThought: {
      active: 'Davam edir:',
      done: 'Tamamlandı:',
      pending: 'Gözləyir:',
      thinking: 'Düşünür…',
      thought: 'Düşüncə',
      thoughtFor: '{duration} düşünüldü',
    },
    chatAttachment: {
      error: 'Yükləmə uğursuz oldu',
      failed: '{filename} yüklənmədi',
      image: 'Şəkil əlavəsi',
      remove: '{filename} sil',
      uploaded: '{filename} yükləndi',
      uploading: '{filename} yüklənir',
    },
    chatConversation: {
      label: 'Söhbət',
      responseComplete: 'Cavab tamamlandı',
      scrollToBottom: 'Aşağı sürüşdür',
    },
    chatLoader: {
      label: 'Cavab yüklənir',
    },
    chatMessage: {
      user: 'Siz dediniz',
      assistant: 'Köməkçi dedi',
      system: 'Sistem dedi',
    },
    chatMessageActions: {
      label: 'Mesaj əməliyyatları',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      like: 'Yaxşı cavab',
      dislike: 'Pis cavab',
      regenerate: 'Yenidən yarat',
      more: 'Digər əməliyyatlar',
      edit: 'Redaktə et',
      share: 'Paylaş',
    },
    chatSource: {
      source: '{count} mənbə',
      sources: '{count} mənbə',
    },
    chatTool: {
      approval: 'Təsdiq tələb olunur:',
      approve: 'Təsdiqlə',
      call: '{count} alət çağırışı',
      calls: '{count} alət çağırışı',
      denied: 'Rədd edildi:',
      deny: 'Rədd et',
      failed: 'Uğursuz oldu:',
      running: 'Alət işləyir:',
      used: 'İstifadə olunan alət:',
    },
    closeButton: {
      close: 'Bağla',
    },
    codeBlock: {
      copy: 'Kodu buferə kopyala',
    },
    comboBox: {
      trigger: 'Seçimləri göstər',
    },
    commandPalette: {
      back: 'Geri',
      close: 'Bağla',
      noData: 'Məlumat yoxdur',
      placeholder: 'Əmr daxil edin və ya axtarın…',
      results: 'Nəticələr',
    },
    dashboardSidebar: {
      close: 'Yan paneli bağla',
    },
    dashboardSidebarCollapse: {
      collapse: 'Yan paneli daralt',
      expand: 'Yan paneli genişlət',
    },
    dashboardSidebarToggle: {
      close: 'Yan paneli bağla',
      open: 'Yan paneli aç',
    },
    dragAndDrop: {
      after: '{item} elementinin arxasına buraxın',
      before: '{item} elementinin qarşısına buraxın',
      boundary: 'Bu istiqamətdə buraxmaq üçün başqa yer yoxdur.',
      cancelled: 'Buraxma ləğv edildi.',
      expanded: '{item} genişləndi.',
      handle: '{item} elementini sürüşdür',
      inside: '{item} daxilinə buraxın',
      instructions: 'Sürükləməyə başlamaq üçün Enter basın.',
      items: {
        one: '{count} element',
        other: '{count} element',
      },
      movedAfter: '{item} elementi {target} elementinin arxasına köçürüldü.',
      movedBefore: '{item} elementi {target} elementinin qarşısına köçürüldü.',
      movedInside: '{item} elementi {target} daxilinə köçürüldü.',
      noTarget: 'Buraxmaq üçün yer yoxdur.',
      started:
        '{item} götürüldü. Hara getməli olduğunu seçmək üçün ox düymələrinə basın, buraxmaq üçün Enter, ləğv etmək üçün Escape basın.',
      startedMany: {
        one: '{count} element götürüldü. Hara getməli olduğunu seçmək üçün ox düymələrinə basın, buraxmaq üçün Enter, ləğv etmək üçün Escape basın.',
        other:
          '{count} element götürüldü. Hara getməli olduqlarını seçmək üçün ox düymələrinə basın, buraxmaq üçün Enter, ləğv etmək üçün Escape basın.',
      },
    },
    drawer: {
      close: 'Bağla',
    },
    dropZone: {
      removeFile: '{filename} sil',
    },
    editor: {
      cantMove: 'Blok köçürülə bilmir',
      moved: 'Blok köçürüldü',
      movedDown: 'Blok aşağı köçürüldü',
      movedUp: 'Blok yuxarı köçürüldü',
    },
    editorDragHandle: {
      label: 'Köçürmək üçün sürüşdürün, seçmək üçün klikləyin',
    },
    editorMenu: {
      commands: 'Əmrlər',
      loading: 'Yüklənir',
      mentions: 'Qeydlər',
      noResults: 'Nəticə yoxdur',
      results: {
        one: '{count} nəticə',
        other: '{count} nəticə',
      },
    },
    error: {
      clear: 'Ana səhifəyə qayıt',
    },
    header: {
      close: 'Menyunu bağla',
      open: 'Menyunu aç',
    },
    map: {
      closePopup: 'Pəncərəni bağla',
      cooperativeGesturesMac: 'Xəritəni böyütmək üçün ⌘ + sürüşdürmə istifadə edin',
      cooperativeGesturesMobile: 'Xəritəni hərəkət etdirmək üçün iki barmaq istifadə edin',
      cooperativeGesturesWindows: 'Xəritəni böyütmək üçün Ctrl + sürüşdürmə istifadə edin',
      dragInstructions:
        'Markeri hərəkət etdirmək üçün ox düymələrinə basın. Daha uzağa aparmaq üçün Shift düyməsini basılı saxlayın.',
      draggableMarker: 'sürüklənə bilən marker',
      exitFullscreen: 'Tam ekrandan çıx',
      fullscreen: 'Tam ekrana keç',
      label: 'Xəritə',
      locate: 'Yerimi tap',
      marker: 'Xəritə markeri',
      popup: 'Xəritə pəncərəsi',
      resetBearing: 'İstiqaməti şimala sıfırla',
      toggleAttribution: 'Mənbə qeydini göstər və ya gizlət',
      zoomIn: 'Böyüt',
      zoomOut: 'Kiçilt',
    },
    metric: {
      progress: 'irəliləyiş',
    },
    modal: {
      close: 'Bağla',
    },
    numberField: {
      decrement: 'Azalt',
      increment: 'Artır',
      roledescription: 'rəqəm sahəsi',
    },
    numberStepper: {
      decrement: 'Azalt',
      increment: 'Artır',
      roledescription: 'rəqəm sahəsi',
    },
    pagination: {
      next: 'Növbəti səhifə',
      nextLabel: 'Növbəti',
      prev: 'Əvvəlki səhifə',
      prevLabel: 'Əvvəlki',
    },
    pressableFeedback: {
      confirmed: 'Təsdiqləndi',
      holdInstructions: 'Təsdiqləmək üçün basıb saxlayın',
    },
    promptInput: {
      attach: 'Fayl əlavə et',
      edit: 'Redaktə et',
      failed: 'Cavab uğursuz oldu',
      label: 'Mesaj daxiletmə',
      placeholder: 'Nəyi bilmək istəyirsiniz?',
      queue: 'Növbədəki mesajlar',
      queued: 'Mesaj növbəyə alındı',
      remove: 'Növbədən sil',
      retry: 'Yenidən cəhd edin',
      send: 'Mesajı göndər',
      sendNow: 'İndi göndər',
      stop: 'Generasiyanı dayandır',
      stopped: 'Cavab dayandırıldı',
    },
    richTable: {
      dragColumn: 'Yenidən sırala',
      noData: 'Məlumat yoxdur',
      reorderLocked: 'Sətirləri yenidən sıralamaq üçün çeşidləməni və qruplaşdırmanı təmizləyin.',
      row: 'Sətir {index}',
    },
    sheet: {
      dismiss: 'Bağla',
    },
    sidebar: {
      close: 'Yan paneli bağla',
      toggle: 'Dəyişdir',
    },
    spinner: {
      label: 'yüklənir',
    },
    toast: {
      close: 'Bağla',
    },
    toc: {
      title: 'Bu səhifədə',
    },
  },
})
