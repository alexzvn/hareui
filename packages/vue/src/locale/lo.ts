import { defineLocale } from './defineLocale'

/** ລາວ (`lo`). Keys left out fall back to English. */
export const lo = defineLocale({
  name: 'ລາວ',
  code: 'lo',
  messages: {
    alert: {
      close: 'ປິດ',
    },
    alertDialog: {
      close: 'ປິດ',
    },
    autocomplete: {
      searchPlaceholder: 'ຄົ້ນຫາ…',
    },
    breadcrumbs: {
      label: 'ເສັ້ນທາງນຳທາງ',
    },
    carousel: {
      dots: 'ເລືອກສະໄລ້ທີ່ຈະສະແດງ',
      goto: 'ໄປທີ່ສະໄລ້ {slide}',
      next: 'ຕໍ່ໄປ',
      prev: 'ກ່ອນໜ້າ',
      roledescription: 'ຄາຣູເຊວ',
      slide: 'ສະໄລ້',
    },
    chainOfThought: {
      active: 'ກຳລັງດຳເນີນການ:',
      done: 'ສຳເລັດ:',
      pending: 'ລໍຖ້າ:',
      thinking: 'ກຳລັງຄິດ…',
      thought: 'ຄິດແລ້ວ',
      thoughtFor: 'ຄິດເປັນເວລາ {duration}',
    },
    chatAttachment: {
      error: 'ອັບໂຫລດບໍ່ສຳເລັດ',
      failed: 'ອັບໂຫລດ {filename} ບໍ່ສຳເລັດ',
      image: 'ໄຟລ໌ຮູບພາບ',
      remove: 'ລຶບ {filename}',
      uploaded: 'ອັບໂຫລດ {filename} ແລ້ວ',
      uploading: 'ກຳລັງອັບໂຫລດ {filename}',
    },
    chatConversation: {
      label: 'ການສົນທະນາ',
      responseComplete: 'ຕອບກັບສຳເລັດແລ້ວ',
      scrollToBottom: 'ເລື່ອນລົງລຸ່ມສຸດ',
    },
    chatLoader: {
      label: 'ກຳລັງໂຫລດຄຳຕອບ',
    },
    chatMessage: {
      user: 'ທ່ານໄດ້ເວົ້າ',
      assistant: 'ຜູ້ຊ່ວຍໄດ້ເວົ້າ',
      system: 'ລະບົບໄດ້ເວົ້າ',
    },
    chatMessageActions: {
      label: 'ການກະທຳຂໍ້ຄວາມ',
      copy: 'ສຳເນົາ',
      copied: 'ສຳເນົາແລ້ວ',
      like: 'ຄຳຕອບດີ',
      dislike: 'ຄຳຕອບບໍ່ດີ',
      regenerate: 'ສ້າງໃໝ່',
      more: 'ການກະທຳເພີ່ມເຕີມ',
      edit: 'ແກ້ໄຂ',
      share: 'ແບ່ງປັນ',
    },
    chatSource: {
      source: '{count} ແຫຼ່ງ',
      sources: '{count} ແຫຼ່ງ',
    },
    chatTool: {
      approval: 'ຕ້ອງການການອະນຸມັດ:',
      approve: 'ອະນຸມັດ',
      call: '{count} ການເອີ້ນໃຊ້ເຄື່ອງມື',
      calls: '{count} ການເອີ້ນໃຊ້ເຄື່ອງມື',
      denied: 'ປະຕິເສດແລ້ວ:',
      deny: 'ປະຕິເສດ',
      failed: 'ບໍ່ສຳເລັດ:',
      running: 'ກຳລັງໃຊ້ເຄື່ອງມື:',
      used: 'ໃຊ້ເຄື່ອງມືແລ້ວ:',
    },
    closeButton: {
      close: 'ປິດ',
    },
    codeBlock: {
      copy: 'ຄັດລອກໂຄ້ດ',
    },
    comboBox: {
      trigger: 'ສະແດງຕົວເລືອກ',
    },
    commandPalette: {
      back: 'ກັບຄືນ',
      close: 'ປິດ',
      noData: 'ບໍ່ມີຂໍ້ມູນ',
      placeholder: 'ພິມຄຳສັ່ງ ຫຼື ຄົ້ນຫາ…',
      results: 'ຜົນໄດ້ຮັບ',
    },
    dashboardSidebar: {
      close: 'ປິດແຖບດ້ານຂ້າງ',
    },
    dashboardSidebarCollapse: {
      collapse: 'ຫຍໍ້ແຖບດ້ານຂ້າງ',
      expand: 'ຂະຫຍາຍແຖບດ້ານຂ້າງ',
    },
    dashboardSidebarToggle: {
      close: 'ປິດແຖບດ້ານຂ້າງ',
      open: 'ເປີດແຖບດ້ານຂ້າງ',
    },
    dragAndDrop: {
      after: 'ວາງຫຼັງ {item}',
      before: 'ວາງກ່ອນ {item}',
      boundary: 'ບໍ່ມີບ່ອນວາງເພີ່ມເຕີມໃນທິດທາງນີ້.',
      cancelled: 'ຍົກເລີກການວາງແລ້ວ.',
      expanded: 'ຂະຫຍາຍ {item} ແລ້ວ.',
      handle: 'ລາກ {item}',
      inside: 'ວາງເຂົ້າໄປໃນ {item}',
      instructions: 'ກົດ Enter ເພື່ອເລີ່ມລາກ.',
      items: { other: '{count} ລາຍການ' },
      movedAfter: 'ຍ້າຍ {item} ໄປຫຼັງ {target} ແລ້ວ.',
      movedBefore: 'ຍ້າຍ {item} ໄປກ່ອນ {target} ແລ້ວ.',
      movedInside: 'ຍ້າຍ {item} ເຂົ້າໄປໃນ {target} ແລ້ວ.',
      noTarget: 'ບໍ່ມີບ່ອນວາງມັນ.',
      started: 'ຍົກ {item} ຂຶ້ນແລ້ວ. ກົດປຸ່ມລູກສອນເພື່ອເລືອກບ່ອນວາງ, ກົດ Enter ເພື່ອວາງ, ກົດ Escape ເພື່ອຍົກເລີກ.',
      startedMany: {
        other:
          'ຍົກ {count} ລາຍການຂຶ້ນແລ້ວ. ກົດປຸ່ມລູກສອນເພື່ອເລືອກບ່ອນວາງ, ກົດ Enter ເພື່ອວາງ, ກົດ Escape ເພື່ອຍົກເລີກ.',
      },
    },
    drawer: {
      close: 'ປິດ',
    },
    dropZone: {
      removeFile: 'ລົບ {filename}',
    },
    editor: {
      cantMove: 'ບໍ່ສາມາດຍ້າຍບລັອກໄດ້',
      moved: 'ຍ້າຍບລັອກແລ້ວ',
      movedDown: 'ຍ້າຍບລັອກລົງແລ້ວ',
      movedUp: 'ຍ້າຍບລັອກຂຶ້ນແລ້ວ',
    },
    editorDragHandle: {
      label: 'ລາກເພື່ອຍ້າຍ, ຄລິກເພື່ອເລືອກ',
    },
    editorMenu: {
      commands: 'ຄຳສັ່ງ',
      loading: 'ກຳລັງໂຫລດ',
      mentions: 'ການກ່າວເຖິງ',
      noResults: 'ບໍ່ມີຜົນລັບ',
      results: {
        other: '{count} ຜົນລັບ',
      },
    },
    error: {
      clear: 'ກັບໄປໜ້າຫຼັກ',
    },
    header: {
      close: 'ປິດເມນູ',
      open: 'ເປີດເມນູ',
    },
    map: {
      closePopup: 'ປິດປ໊ອບອັບ',
      cooperativeGesturesMac: 'ໃຊ້ ⌘ + ເລື່ອນ ເພື່ອຊູມແຜນທີ່',
      cooperativeGesturesMobile: 'ໃຊ້ສອງນິ້ວເພື່ອຍ້າຍແຜນທີ່',
      cooperativeGesturesWindows: 'ໃຊ້ Ctrl + ເລື່ອນ ເພື່ອຊູມແຜນທີ່',
      dragInstructions: 'ກົດປຸ່ມລູກສອນເພື່ອຍ້າຍໝາຍ. ກົດ Shift ຄ້າງໄວ້ເພື່ອຍ້າຍໄກຂຶ້ນ.',
      draggableMarker: 'ໝາຍທີ່ລາກໄດ້',
      exitFullscreen: 'ອອກຈາກໂໝດເຕັມຈໍ',
      fullscreen: 'ເຂົ້າໂໝດເຕັມຈໍ',
      label: 'ແຜນທີ່',
      locate: 'ຊອກຫາຕຳແໜ່ງຂອງຂ້ອຍ',
      marker: 'ໝາຍແຜນທີ່',
      popup: 'ປ໊ອບອັບແຜນທີ່',
      resetBearing: 'ຕັ້ງທິດທາງກັບໄປທິດເໜືອ',
      toggleAttribution: 'ສະຫຼັບການອ້າງອີງ',
      zoomIn: 'ຊູມເຂົ້າ',
      zoomOut: 'ຊູມອອກ',
    },
    metric: {
      progress: 'ຄວາມຄືບໜ້າ',
    },
    modal: {
      close: 'ປິດ',
    },
    numberField: {
      decrement: 'ຫຼຸດລົງ',
      increment: 'ເພີ່ມຂຶ້ນ',
      roledescription: 'ຊ່ອງຕົວເລກ',
    },
    numberStepper: {
      decrement: 'ຫຼຸດລົງ',
      increment: 'ເພີ່ມຂຶ້ນ',
      roledescription: 'ຊ່ອງຕົວເລກ',
    },
    pagination: {
      next: 'ໜ້າຕໍ່ໄປ',
      nextLabel: 'ຕໍ່ໄປ',
      prev: 'ໜ້າກ່ອນໜ້າ',
      prevLabel: 'ກ່ອນໜ້າ',
    },
    pressableFeedback: {
      confirmed: 'ຢືນຢັນແລ້ວ',
      holdInstructions: 'ກົດຄ້າງໄວ້ເພື່ອຢືນຢັນ',
    },
    promptInput: {
      attach: 'ແນບໄຟລ໌',
      edit: 'ແກ້ໄຂ',
      failed: 'ຕອບກັບບໍ່ສຳເລັດ',
      label: 'ຊ່ອງປ້ອນຂໍ້ຄວາມ',
      placeholder: 'ທ່ານຢາກຮູ້ຫຍັງ?',
      queue: 'ຂໍ້ຄວາມໃນຄິວ',
      queued: 'ເພີ່ມຂໍ້ຄວາມເຂົ້າຄິວແລ້ວ',
      remove: 'ລຶບອອກຈາກຄິວ',
      retry: 'ລອງໃໝ່',
      send: 'ສົ່ງຂໍ້ຄວາມ',
      sendNow: 'ສົ່ງດຽວນີ້',
      stop: 'ຢຸດການສ້າງ',
      stopped: 'ຢຸດການຕອບກັບແລ້ວ',
    },
    richTable: {
      dragColumn: 'ຈັດລຽງໃໝ່',
      noData: 'ບໍ່ມີຂໍ້ມູນ',
      reorderLocked: 'ລຶບການຈັດລຽງ ແລະ ການຈັດກຸ່ມອອກກ່ອນ ເພື່ອຈັດລຽງແຖວໃໝ່.',
      row: 'ແຖວ {index}',
    },
    sheet: {
      dismiss: 'ປິດ',
    },
    sidebar: {
      close: 'ປິດແຖບດ້ານຂ້າງ',
      toggle: 'ສະລັບ',
    },
    spinner: {
      label: 'ກຳລັງໂຫຼດ',
    },
    toast: {
      close: 'ປິດ',
    },
    toc: {
      title: 'ໃນໜ້ານີ້',
    },
  },
})
