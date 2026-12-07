import { defineLocale } from './defineLocale'

/** Bahasa Indonesia (`id`). Keys left out fall back to English. */
export const id = defineLocale({
  name: 'Bahasa Indonesia',
  code: 'id',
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
      dots: 'Pilih slide untuk ditampilkan',
      goto: 'Pergi ke slide {slide}',
      next: 'Berikutnya',
      prev: 'Sebelumnya',
      roledescription: 'korsel',
      slide: 'slide',
    },
    chainOfThought: {
      active: 'Sedang berlangsung:',
      done: 'Selesai:',
      pending: 'Menunggu:',
      thinking: 'Sedang berpikir…',
      thought: 'Pemikiran',
      thoughtFor: 'Berpikir selama {duration}',
    },
    chatAttachment: {
      error: 'Unggahan gagal',
      failed: 'Unggahan {filename} gagal',
      image: 'Lampiran gambar',
      remove: 'Hapus {filename}',
      uploaded: '{filename} berhasil diunggah',
      uploading: 'Mengunggah {filename}',
    },
    chatConversation: {
      label: 'Percakapan',
      responseComplete: 'Respons selesai',
      scrollToBottom: 'Gulir ke bawah',
    },
    chatLoader: {
      label: 'Memuat respons',
    },
    chatMessage: {
      user: 'Anda berkata:',
      assistant: 'Asisten berkata:',
      system: 'Sistem berkata:',
    },
    chatMessageActions: {
      label: 'Tindakan pesan',
      copy: 'Salin',
      copied: 'Disalin',
      like: 'Respons bagus',
      dislike: 'Respons buruk',
      regenerate: 'Buat ulang',
      more: 'Tindakan lainnya',
      edit: 'Edit',
      share: 'Bagikan',
    },
    chatSource: {
      source: '{count} sumber',
      sources: '{count} sumber',
    },
    chatTool: {
      approval: 'Perlu persetujuan:',
      approve: 'Setujui',
      call: '{count} pemanggilan alat',
      calls: '{count} pemanggilan alat',
      denied: 'Ditolak:',
      deny: 'Tolak',
      failed: 'Gagal:',
      running: 'Menjalankan alat:',
      used: 'Alat yang digunakan:',
    },
    closeButton: {
      close: 'Tutup',
    },
    codeBlock: {
      copy: 'Salin kode ke clipboard',
    },
    comboBox: {
      trigger: 'Tampilkan opsi',
    },
    commandPalette: {
      back: 'Kembali',
      close: 'Tutup',
      noData: 'Tidak ada data',
      placeholder: 'Ketik perintah atau cari…',
      results: 'Hasil',
    },
    dashboardSidebar: {
      close: 'Tutup sidebar',
    },
    dashboardSidebarCollapse: {
      collapse: 'Ciutkan sidebar',
      expand: 'Perluas sidebar',
    },
    dashboardSidebarToggle: {
      close: 'Tutup sidebar',
      open: 'Buka sidebar',
    },
    dragAndDrop: {
      after: 'Letakkan setelah {item}',
      before: 'Letakkan sebelum {item}',
      boundary: 'Tidak ada lagi tempat untuk meletakkan ke arah ini.',
      cancelled: 'Peletakan dibatalkan.',
      expanded: '{item} diperluas.',
      handle: 'Seret {item}',
      inside: 'Letakkan di dalam {item}',
      instructions: 'Tekan Enter untuk mulai menyeret.',
      items: {
        other: '{count} item',
      },
      movedAfter: '{item} dipindahkan setelah {target}.',
      movedBefore: '{item} dipindahkan sebelum {target}.',
      movedInside: '{item} dipindahkan ke dalam {target}.',
      noTarget: 'Tidak ada tempat untuk meletakkannya.',
      started:
        '{item} diambil. Tekan tombol panah untuk memilih tujuan, Enter untuk meletakkan, Escape untuk membatalkan.',
      startedMany: {
        other:
          '{count} item diambil. Tekan tombol panah untuk memilih tujuan, Enter untuk meletakkan, Escape untuk membatalkan.',
      },
    },
    drawer: {
      close: 'Tutup',
    },
    dropZone: {
      removeFile: 'Hapus {filename}',
    },
    editor: {
      cantMove: 'Blok tidak dapat dipindahkan',
      moved: 'Blok dipindahkan',
      movedDown: 'Blok dipindahkan ke bawah',
      movedUp: 'Blok dipindahkan ke atas',
    },
    editorDragHandle: {
      label: 'Seret untuk memindahkan, klik untuk memilih',
    },
    editorMenu: {
      commands: 'Perintah',
      loading: 'Memuat',
      mentions: 'Sebutan',
      noResults: 'Tidak ada hasil',
      results: {
        other: '{count} hasil',
      },
    },
    error: {
      clear: 'Kembali ke beranda',
    },
    header: {
      close: 'Tutup menu',
      open: 'Buka menu',
    },
    map: {
      closePopup: 'Tutup popup',
      cooperativeGesturesMac: 'Gunakan ⌘ + gulir untuk memperbesar peta',
      cooperativeGesturesMobile: 'Gunakan dua jari untuk menggeser peta',
      cooperativeGesturesWindows: 'Gunakan Ctrl + gulir untuk memperbesar peta',
      dragInstructions:
        'Tekan tombol panah untuk memindahkan penanda. Tahan Shift untuk memindahkannya lebih jauh.',
      draggableMarker: 'penanda yang dapat diseret',
      exitFullscreen: 'Keluar dari layar penuh',
      fullscreen: 'Masuk ke layar penuh',
      label: 'Peta',
      locate: 'Temukan lokasi saya',
      marker: 'Penanda peta',
      popup: 'Popup peta',
      resetBearing: 'Atur ulang arah ke utara',
      toggleAttribution: 'Tampilkan atau sembunyikan atribusi',
      zoomIn: 'Perbesar',
      zoomOut: 'Perkecil',
    },
    metric: {
      progress: 'kemajuan',
    },
    modal: {
      close: 'Tutup',
    },
    numberField: {
      decrement: 'Kurangi',
      increment: 'Tambah',
      roledescription: 'bidang angka',
    },
    numberStepper: {
      decrement: 'Kurangi',
      increment: 'Tambah',
      roledescription: 'bidang angka',
    },
    pagination: {
      next: 'Halaman selanjutnya',
      nextLabel: 'Berikutnya',
      prev: 'Halaman sebelumnya',
      prevLabel: 'Sebelumnya',
    },
    pressableFeedback: {
      confirmed: 'Dikonfirmasi',
      holdInstructions: 'Tekan dan tahan untuk mengonfirmasi',
    },
    promptInput: {
      attach: 'Lampirkan file',
      edit: 'Edit',
      failed: 'Respons gagal',
      label: 'Input pesan',
      placeholder: 'Apa yang ingin Anda ketahui?',
      queue: 'Pesan dalam antrean',
      queued: 'Pesan masuk antrean',
      remove: 'Hapus dari antrean',
      retry: 'Coba lagi',
      send: 'Kirim pesan',
      sendNow: 'Kirim sekarang',
      stop: 'Hentikan pembuatan',
      stopped: 'Respons dihentikan',
    },
    richTable: {
      dragColumn: 'Atur ulang',
      noData: 'Tidak ada data',
      reorderLocked: 'Hapus pengurutan dan pengelompokan untuk mengatur ulang baris.',
      row: 'Baris {index}',
    },
    sheet: {
      dismiss: 'Tutup',
    },
    sidebar: {
      close: 'Tutup sidebar',
      toggle: 'Alihkan',
    },
    spinner: {
      label: 'memuat',
    },
    toast: {
      close: 'Tutup',
    },
    toc: {
      title: 'Pada halaman ini',
    },
  },
})
