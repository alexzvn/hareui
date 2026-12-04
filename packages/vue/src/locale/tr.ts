import { defineLocale } from './defineLocale'

/** Türkçe (`tr`). Keys left out fall back to English. */
export const tr = defineLocale({
  name: 'Türkçe',
  code: 'tr',
  messages: {
    alert: {
      close: 'Kapat',
    },
    alertDialog: {
      close: 'Kapat',
    },
    autocomplete: {
      searchPlaceholder: 'Ara…',
    },
    breadcrumbs: {
      label: 'içerik haritası',
    },
    carousel: {
      dots: 'Görüntülenecek slaydı seçin',
      goto: '{slide}. slayda git',
      next: 'Sonraki',
      prev: 'Önceki',
      roledescription: 'karusel',
      slide: 'slayt',
    },
    chainOfThought: {
      active: 'Devam ediyor:',
      done: 'Tamamlandı:',
      pending: 'Bekliyor:',
      thinking: 'Düşünüyor…',
      thought: 'Düşünce',
      thoughtFor: '{duration} boyunca düşünüldü',
    },
    chatAttachment: {
      error: 'Yükleme başarısız',
      failed: '{filename} yüklenemedi',
      image: 'Görsel ek',
      remove: '{filename} dosyasını kaldır',
      uploaded: '{filename} yüklendi',
      uploading: '{filename} yükleniyor',
    },
    chatConversation: {
      label: 'Sohbet',
      responseComplete: 'Yanıt tamamlandı',
      scrollToBottom: 'Sona kaydır',
    },
    chatLoader: {
      label: 'Yanıt yükleniyor',
    },
    chatMessage: {
      user: 'Siz dediniz',
      assistant: 'Asistan dedi',
      system: 'Sistem dedi',
    },
    chatMessageActions: {
      label: 'Mesaj işlemleri',
      copy: 'Kopyala',
      copied: 'Kopyalandı',
      like: 'İyi yanıt',
      dislike: 'Kötü yanıt',
      regenerate: 'Yeniden oluştur',
      more: 'Diğer işlemler',
      edit: 'Düzenle',
      share: 'Paylaş',
    },
    chatSource: {
      source: '{count} kaynak',
      sources: '{count} kaynak',
    },
    chatTool: {
      approval: 'Onay gerekli:',
      approve: 'Onayla',
      call: '{count} araç çağrısı',
      calls: '{count} araç çağrısı',
      denied: 'Reddedildi:',
      deny: 'Reddet',
      failed: 'Başarısız:',
      running: 'Araç çalışıyor:',
      used: 'Kullanılan araç:',
    },
    closeButton: {
      close: 'Kapat',
    },
    codeBlock: {
      copy: 'Kodu panoya kopyala',
    },
    comboBox: {
      trigger: 'Seçenekleri göster',
    },
    commandPalette: {
      back: 'Geri',
      close: 'Kapat',
      noData: 'Veri yok',
      placeholder: 'Bir komut yazın veya arama yapın…',
      results: 'Sonuçlar',
    },
    dashboardSidebar: {
      close: 'Kenar çubuğunu kapat',
    },
    dashboardSidebarCollapse: {
      collapse: 'Kenar çubuğunu daralt',
      expand: 'Kenar çubuğunu genişlet',
    },
    dashboardSidebarToggle: {
      close: 'Kenar çubuğunu kapat',
      open: 'Kenar çubuğunu aç',
    },
    dragAndDrop: {
      after: '{item} öğesinin sonrasına bırak',
      before: '{item} öğesinin önüne bırak',
      boundary: 'Bu yönde bırakılacak başka yer yok.',
      cancelled: 'Bırakma iptal edildi.',
      expanded: '{item} genişletildi.',
      handle: '{item} öğesini sürükle',
      inside: '{item} öğesinin içine bırak',
      instructions: "Sürüklemeye başlamak için Enter'a basın.",
      items: {
        one: '{count} öğe',
        other: '{count} öğe',
      },
      movedAfter: '{item} öğesi {target} öğesinin sonrasına taşındı.',
      movedBefore: '{item} öğesi {target} öğesinin önüne taşındı.',
      movedInside: '{item} öğesi {target} öğesinin içine taşındı.',
      noTarget: 'Bırakılacak bir yer yok.',
      started:
        "{item} alındı. Konumu seçmek için ok tuşlarına, bırakmak için Enter'a, iptal etmek için Escape'e basın.",
      startedMany: {
        one: "{count} öğe alındı. Konumu seçmek için ok tuşlarına, bırakmak için Enter'a, iptal etmek için Escape'e basın.",
        other:
          "{count} öğe alındı. Konumu seçmek için ok tuşlarına, bırakmak için Enter'a, iptal etmek için Escape'e basın.",
      },
    },
    drawer: {
      close: 'Kapat',
    },
    dropZone: {
      removeFile: '{filename} kaldır',
    },
    editor: {
      cantMove: 'Blok taşınamıyor',
      moved: 'Blok taşındı',
      movedDown: 'Blok aşağı taşındı',
      movedUp: 'Blok yukarı taşındı',
    },
    editorDragHandle: {
      label: 'Taşımak için sürükleyin, seçmek için tıklayın',
    },
    editorMenu: {
      commands: 'Komutlar',
      loading: 'Yükleniyor',
      mentions: 'Bahsetmeler',
      noResults: 'Sonuç yok',
      results: {
        one: '{count} sonuç',
        other: '{count} sonuç',
      },
    },
    error: {
      clear: 'Ana sayfaya dön',
    },
    header: {
      close: 'Menüyü kapat',
      open: 'Menüyü aç',
    },
    map: {
      closePopup: 'Açılır pencereyi kapat',
      cooperativeGesturesMac: 'Haritayı yakınlaştırmak için ⌘ + kaydırma kullanın',
      cooperativeGesturesMobile: 'Haritayı taşımak için iki parmak kullanın',
      cooperativeGesturesWindows: 'Haritayı yakınlaştırmak için Ctrl + kaydırma kullanın',
      dragInstructions:
        "İşaretçiyi taşımak için ok tuşlarına basın. Daha uzağa taşımak için Shift'i basılı tutun.",
      draggableMarker: 'sürüklenebilir işaretçi',
      exitFullscreen: 'Tam ekrandan çık',
      fullscreen: 'Tam ekrana geç',
      label: 'Harita',
      locate: 'Konumumu bul',
      marker: 'Harita işaretçisi',
      popup: 'Harita açılır penceresi',
      resetBearing: 'Yönü kuzeye sıfırla',
      toggleAttribution: 'Atıfı aç/kapat',
      zoomIn: 'Yakınlaştır',
      zoomOut: 'Uzaklaştır',
    },
    metric: {
      progress: 'ilerleme',
    },
    modal: {
      close: 'Kapat',
    },
    numberField: {
      decrement: 'Azalt',
      increment: 'Arttır',
      roledescription: 'sayı alanı',
    },
    numberStepper: {
      decrement: 'Azalt',
      increment: 'Arttır',
      roledescription: 'sayı alanı',
    },
    pagination: {
      next: 'Sonraki sayfa',
      nextLabel: 'Sonraki',
      prev: 'Önceki sayfa',
      prevLabel: 'Önceki',
    },
    pressableFeedback: {
      confirmed: 'Onaylandı',
      holdInstructions: 'Onaylamak için basılı tutun',
    },
    promptInput: {
      attach: 'Dosya ekle',
      edit: 'Düzenle',
      failed: 'Yanıt başarısız oldu',
      label: 'Mesaj girişi',
      placeholder: 'Neyi öğrenmek istiyorsunuz?',
      queue: 'Sıradaki mesajlar',
      queued: 'Mesaj sıraya alındı',
      remove: 'Sıradan kaldır',
      retry: 'Tekrar dene',
      send: 'Mesajı gönder',
      sendNow: 'Şimdi gönder',
      stop: 'Üretimi durdur',
      stopped: 'Yanıt durduruldu',
    },
    richTable: {
      dragColumn: 'Sırayı değiştir',
      noData: 'Veri yok',
      reorderLocked: 'Satırların sırasını değiştirmek için sıralamayı ve gruplamayı temizleyin.',
      row: 'Satır {index}',
    },
    sheet: {
      dismiss: 'Kapat',
    },
    sidebar: {
      close: 'Kenar çubuğunu kapat',
      toggle: 'Değiştir',
    },
    spinner: {
      label: 'yükleniyor',
    },
    toast: {
      close: 'Kapat',
    },
    toc: {
      title: 'Bu sayfada',
    },
  },
})
