import { defineLocale } from './defineLocale'

/** Melayu (`ms`). Keys left out fall back to English. */
export const ms = defineLocale({
  name: 'Melayu',
  code: 'ms',
  messages: {
    alert: {
      close: 'Tutup',
    },
    alertDialog: {
      close: 'Tutup',
    },
    autocomplete: {
      searchPlaceholder: 'Cari…',
    },
    breadcrumbs: {
      label: 'jejak navigasi',
    },
    carousel: {
      dots: 'Pilih slaid untuk dipaparkan',
      goto: 'Pergi ke slaid {slide}',
      next: 'Seterusnya',
      prev: 'Sebelum',
      roledescription: 'karusel',
      slide: 'slaid',
    },
    chainOfThought: {
      active: 'Sedang berjalan:',
      done: 'Selesai:',
      pending: 'Menunggu:',
      thinking: 'Sedang berfikir…',
      thought: 'Pemikiran',
      thoughtFor: 'Berfikir selama {duration}',
    },
    chatAttachment: {
      error: 'Muat naik gagal',
      failed: 'Muat naik {filename} gagal',
      image: 'Lampiran imej',
      remove: 'Alih keluar {filename}',
      uploaded: '{filename} dimuat naik',
      uploading: 'Memuat naik {filename}',
    },
    chatConversation: {
      label: 'Perbualan',
      responseComplete: 'Jawapan selesai',
      scrollToBottom: 'Tatal ke bawah',
    },
    chatLoader: {
      label: 'Memuatkan jawapan',
    },
    chatMessage: {
      user: 'Anda berkata',
      assistant: 'Pembantu berkata',
      system: 'Sistem berkata',
    },
    chatMessageActions: {
      label: 'Tindakan mesej',
      copy: 'Salin',
      copied: 'Disalin',
      like: 'Jawapan baik',
      dislike: 'Jawapan tidak baik',
      regenerate: 'Jana semula',
      more: 'Lagi tindakan',
      edit: 'Edit',
      share: 'Kongsi',
    },
    chatSource: {
      source: '{count} sumber',
      sources: '{count} sumber',
    },
    chatTool: {
      approval: 'Kelulusan diperlukan:',
      approve: 'Lulus',
      call: '{count} panggilan alatan',
      calls: '{count} panggilan alatan',
      denied: 'Ditolak:',
      deny: 'Tolak',
      failed: 'Gagal:',
      running: 'Sedang menjalankan alatan:',
      used: 'Alatan digunakan:',
    },
    closeButton: {
      close: 'Tutup',
    },
    codeBlock: {
      copy: 'Salin kod ke papan klip',
    },
    comboBox: {
      trigger: 'Tunjukkan pilihan',
    },
    commandPalette: {
      back: 'Kembali',
      close: 'Tutup',
      noData: 'Tiada data',
      placeholder: 'Taip arahan atau carian…',
      results: 'Keputusan',
    },
    dashboardSidebar: {
      close: 'Tutup bar sisi',
    },
    dashboardSidebarCollapse: {
      collapse: 'Runtuhkan bar sisi',
      expand: 'Kembangkan bar sisi',
    },
    dashboardSidebarToggle: {
      close: 'Tutup bar sisi',
      open: 'Buka bar sisi',
    },
    dragAndDrop: {
      after: 'Lepaskan selepas {item}',
      before: 'Lepaskan sebelum {item}',
      boundary: 'Tiada lagi tempat untuk dilepaskan ke arah ini.',
      cancelled: 'Lepasan dibatalkan.',
      expanded: '{item} dikembangkan.',
      handle: 'Seret {item}',
      inside: 'Lepaskan di dalam {item}',
      instructions: 'Tekan Enter untuk mula menyeret.',
      items: {
        other: '{count} item',
      },
      movedAfter: 'Dipindahkan {item} selepas {target}.',
      movedBefore: 'Dipindahkan {item} sebelum {target}.',
      movedInside: 'Dipindahkan {item} ke dalam {target}.',
      noTarget: 'Tiada tempat untuk melepaskannya.',
      started:
        'Diambil {item}. Tekan kekunci anak panah untuk memilih tempat ia pergi, Enter untuk melepaskannya, Escape untuk membatalkan.',
      startedMany: {
        other:
          'Diambil {count} item. Tekan kekunci anak panah untuk memilih tempat ia pergi, Enter untuk melepaskannya, Escape untuk membatalkan.',
      },
    },
    drawer: {
      close: 'Tutup',
    },
    dropZone: {
      removeFile: 'Buang {filename}',
    },
    editor: {
      cantMove: 'Tidak dapat mengalihkan blok',
      moved: 'Blok dialihkan',
      movedDown: 'Blok dialihkan ke bawah',
      movedUp: 'Blok dialihkan ke atas',
    },
    editorDragHandle: {
      label: 'Seret untuk alih, klik untuk pilih',
    },
    editorMenu: {
      commands: 'Arahan',
      loading: 'Memuatkan',
      mentions: 'Sebutan',
      noResults: 'Tiada hasil',
      results: {
        other: '{count} hasil',
      },
    },
    error: {
      clear: 'Kembali ke laman utama',
    },
    header: {
      close: 'Tutup menu',
      open: 'Buka menu',
    },
    map: {
      closePopup: 'Tutup tetingkap timbul',
      cooperativeGesturesMac: 'Guna ⌘ + tatal untuk zum peta',
      cooperativeGesturesMobile: 'Guna dua jari untuk menggerakkan peta',
      cooperativeGesturesWindows: 'Guna Ctrl + tatal untuk zum peta',
      dragInstructions:
        'Tekan kekunci anak panah untuk menggerakkan penanda. Tahan Shift untuk menggerakkannya lebih jauh.',
      draggableMarker: 'penanda boleh diseret',
      exitFullscreen: 'Keluar skrin penuh',
      fullscreen: 'Masuk skrin penuh',
      label: 'Peta',
      locate: 'Cari lokasi saya',
      marker: 'Penanda peta',
      popup: 'Tetingkap timbul peta',
      resetBearing: 'Set semula bearing ke utara',
      toggleAttribution: 'Togol atribusi',
      zoomIn: 'Zum masuk',
      zoomOut: 'Zum keluar',
    },
    metric: {
      progress: 'kemajuan',
    },
    modal: {
      close: 'Tutup',
    },
    numberField: {
      decrement: 'Kurangkan',
      increment: 'Naikkan',
      roledescription: 'medan nombor',
    },
    numberStepper: {
      decrement: 'Kurangkan',
      increment: 'Naikkan',
      roledescription: 'medan nombor',
    },
    pagination: {
      next: 'Halaman seterusnya',
      nextLabel: 'Seterusnya',
      prev: 'Halaman sebelumnya',
      prevLabel: 'Sebelum',
    },
    pressableFeedback: {
      confirmed: 'Disahkan',
      holdInstructions: 'Tekan dan tahan untuk mengesahkan',
    },
    promptInput: {
      attach: 'Lampirkan fail',
      edit: 'Edit',
      failed: 'Jawapan gagal',
      label: 'Input mesej',
      placeholder: 'Apa yang anda ingin tahu?',
      queue: 'Mesej dalam baris gilir',
      queued: 'Mesej dimasukkan ke dalam baris gilir',
      remove: 'Alih keluar daripada baris gilir',
      retry: 'Cuba lagi',
      send: 'Hantar mesej',
      sendNow: 'Hantar sekarang',
      stop: 'Berhenti menjana',
      stopped: 'Jawapan dihentikan',
    },
    richTable: {
      dragColumn: 'Susun semula',
      noData: 'Tiada data',
      reorderLocked: 'Kosongkan pengisihan dan pengumpulan untuk menyusun semula baris.',
      row: 'Baris {index}',
    },
    sheet: {
      dismiss: 'Tutup',
    },
    sidebar: {
      close: 'Tutup bar sisi',
      toggle: 'Togol',
    },
    spinner: {
      label: 'memuatkan',
    },
    toast: {
      close: 'Tutup',
    },
    toc: {
      title: 'Di halaman ini',
    },
  },
})
