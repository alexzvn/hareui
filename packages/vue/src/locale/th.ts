import { defineLocale } from './defineLocale'

/** ไทย (`th`). Keys left out fall back to English. */
export const th = defineLocale({
  name: 'ไทย',
  code: 'th',
  messages: {
    alert: {
      close: 'ปิด',
    },
    alertDialog: {
      close: 'ปิด',
    },
    autocomplete: {
      searchPlaceholder: 'ค้นหา…',
    },
    breadcrumbs: {
      label: 'เส้นทางนำทาง',
    },
    carousel: {
      dots: 'เลือกสไลด์ที่จะแสดง',
      goto: 'ไปที่ {slide}',
      next: 'ถัดไป',
      prev: 'ย้อนกลับ',
      roledescription: 'ภาพหมุนเวียน',
      slide: 'สไลด์',
    },
    chainOfThought: {
      active: 'กำลังดำเนินการ:',
      done: 'เสร็จแล้ว:',
      pending: 'รอดำเนินการ:',
      thinking: 'กำลังคิด…',
      thought: 'ความคิด',
      thoughtFor: 'คิดเป็นเวลา {duration}',
    },
    chatAttachment: {
      error: 'อัปโหลดไม่สำเร็จ',
      failed: 'อัปโหลด {filename} ไม่สำเร็จ',
      image: 'ไฟล์แนบรูปภาพ',
      remove: 'ลบ {filename}',
      uploaded: 'อัปโหลด {filename} แล้ว',
      uploading: 'กำลังอัปโหลด {filename}',
    },
    chatConversation: {
      label: 'การสนทนา',
      responseComplete: 'การตอบกลับเสร็จสมบูรณ์',
      scrollToBottom: 'เลื่อนลงไปด้านล่างสุด',
    },
    chatLoader: {
      label: 'กำลังโหลดการตอบกลับ',
    },
    chatMessage: {
      user: 'คุณพูดว่า',
      assistant: 'ผู้ช่วยพูดว่า',
      system: 'ระบบพูดว่า',
    },
    chatMessageActions: {
      label: 'การดำเนินการกับข้อความ',
      copy: 'คัดลอก',
      copied: 'คัดลอกแล้ว',
      like: 'การตอบกลับที่ดี',
      dislike: 'การตอบกลับที่ไม่ดี',
      regenerate: 'สร้างใหม่',
      more: 'การดำเนินการเพิ่มเติม',
      edit: 'แก้ไข',
      share: 'แชร์',
    },
    chatSource: {
      source: '{count} แหล่งที่มา',
      sources: '{count} แหล่งที่มา',
    },
    chatTool: {
      approval: 'ต้องการการอนุมัติ:',
      approve: 'อนุมัติ',
      call: 'การเรียกใช้เครื่องมือ {count} รายการ',
      calls: 'การเรียกใช้เครื่องมือ {count} รายการ',
      denied: 'ปฏิเสธแล้ว:',
      deny: 'ปฏิเสธ',
      failed: 'ล้มเหลว:',
      running: 'กำลังเรียกใช้เครื่องมือ:',
      used: 'ใช้เครื่องมือแล้ว:',
    },
    closeButton: {
      close: 'ปิด',
    },
    codeBlock: {
      copy: 'คัดลอกโค้ดไปยังคลิปบอร์ด',
    },
    comboBox: {
      trigger: 'แสดงตัวเลือก',
    },
    commandPalette: {
      back: 'ย้อนกลับ',
      close: 'ปิด',
      noData: 'ไม่มีข้อมูล',
      placeholder: 'พิมพ์คำสั่งหรือค้นหา…',
      results: 'ผลลัพธ์',
    },
    dashboardSidebar: {
      close: 'ปิดแถบด้านข้าง',
    },
    dashboardSidebarCollapse: {
      collapse: 'ย่อแถบด้านข้าง',
      expand: 'ขยายแถบด้านข้าง',
    },
    dashboardSidebarToggle: {
      close: 'ปิดแถบด้านข้าง',
      open: 'เปิดแถบด้านข้าง',
    },
    dragAndDrop: {
      after: 'วางหลัง {item}',
      before: 'วางก่อน {item}',
      boundary: 'ไม่มีตำแหน่งให้วางเพิ่มเติมในทิศทางนี้',
      cancelled: 'ยกเลิกการวางแล้ว',
      expanded: 'ขยาย {item} แล้ว',
      handle: 'ลาก {item}',
      inside: 'วางภายใน {item}',
      instructions: 'กด Enter เพื่อเริ่มลาก',
      items: {
        other: '{count} รายการ',
      },
      movedAfter: 'ย้าย {item} ไปไว้หลัง {target} แล้ว',
      movedBefore: 'ย้าย {item} ไปไว้ก่อน {target} แล้ว',
      movedInside: 'ย้าย {item} เข้าไปใน {target} แล้ว',
      noTarget: 'ไม่มีตำแหน่งให้วางรายการนี้',
      started: 'หยิบ {item} แล้ว กดปุ่มลูกศรเพื่อเลือกตำแหน่ง กด Enter เพื่อวาง กด Escape เพื่อยกเลิก',
      startedMany: {
        other: 'หยิบ {count} รายการแล้ว กดปุ่มลูกศรเพื่อเลือกตำแหน่ง กด Enter เพื่อวาง กด Escape เพื่อยกเลิก',
      },
    },
    drawer: {
      close: 'ปิด',
    },
    dropZone: {
      removeFile: 'ลบ {filename}',
    },
    editor: {
      cantMove: 'ไม่สามารถย้ายบล็อกได้',
      moved: 'ย้ายบล็อกแล้ว',
      movedDown: 'ย้ายบล็อกลงแล้ว',
      movedUp: 'ย้ายบล็อกขึ้นแล้ว',
    },
    editorDragHandle: {
      label: 'ลากเพื่อย้าย คลิกเพื่อเลือก',
    },
    editorMenu: {
      commands: 'คำสั่ง',
      loading: 'กำลังโหลด',
      mentions: 'การกล่าวถึง',
      noResults: 'ไม่มีผลลัพธ์',
      results: {
        other: '{count} ผลลัพธ์',
      },
    },
    error: {
      clear: 'กลับไปยังหน้าหลัก',
    },
    header: {
      close: 'ปิดเมนู',
      open: 'เปิดเมนู',
    },
    map: {
      closePopup: 'ปิดป๊อปอัป',
      cooperativeGesturesMac: 'ใช้ ⌘ + เลื่อนล้อเพื่อซูมแผนที่',
      cooperativeGesturesMobile: 'ใช้สองนิ้วเพื่อเลื่อนแผนที่',
      cooperativeGesturesWindows: 'ใช้ Ctrl + เลื่อนล้อเพื่อซูมแผนที่',
      dragInstructions: 'กดปุ่มลูกศรเพื่อย้ายหมุด กด Shift ค้างไว้เพื่อย้ายได้ไกลขึ้น',
      draggableMarker: 'หมุดที่ลากได้',
      exitFullscreen: 'ออกจากโหมดเต็มหน้าจอ',
      fullscreen: 'เข้าสู่โหมดเต็มหน้าจอ',
      label: 'แผนที่',
      locate: 'หาตำแหน่งของฉัน',
      marker: 'หมุดบนแผนที่',
      popup: 'ป๊อปอัปแผนที่',
      resetBearing: 'รีเซ็ตทิศทางไปทางเหนือ',
      toggleAttribution: 'สลับการแสดงที่มา',
      zoomIn: 'ซูมเข้า',
      zoomOut: 'ซูมออก',
    },
    metric: {
      progress: 'ความคืบหน้า',
    },
    modal: {
      close: 'ปิด',
    },
    numberField: {
      decrement: 'ลด',
      increment: 'เพิ่ม',
      roledescription: 'ช่องตัวเลข',
    },
    numberStepper: {
      decrement: 'ลด',
      increment: 'เพิ่ม',
      roledescription: 'ช่องตัวเลข',
    },
    pagination: {
      next: 'หน้าต่อไป',
      nextLabel: 'ถัดไป',
      prev: 'หน้าที่แล้ว',
      prevLabel: 'ย้อนกลับ',
    },
    pressableFeedback: {
      confirmed: 'ยืนยันแล้ว',
      holdInstructions: 'กดค้างเพื่อยืนยัน',
    },
    promptInput: {
      attach: 'แนบไฟล์',
      edit: 'แก้ไข',
      failed: 'การตอบกลับล้มเหลว',
      label: 'ช่องป้อนข้อความ',
      placeholder: 'คุณอยากรู้อะไร',
      queue: 'ข้อความที่รออยู่ในคิว',
      queued: 'เพิ่มข้อความลงคิวแล้ว',
      remove: 'ลบออกจากคิว',
      retry: 'ลองอีกครั้ง',
      send: 'ส่งข้อความ',
      sendNow: 'ส่งทันที',
      stop: 'หยุดการสร้าง',
      stopped: 'หยุดการตอบกลับแล้ว',
    },
    richTable: {
      dragColumn: 'จัดลำดับใหม่',
      noData: 'ไม่มีข้อมูล',
      reorderLocked: 'ล้างการเรียงลำดับและการจัดกลุ่มเพื่อจัดลำดับแถวใหม่',
      row: 'แถวที่ {index}',
    },
    sheet: {
      dismiss: 'ปิด',
    },
    sidebar: {
      close: 'ปิดแถบด้านข้าง',
      toggle: 'สลับ',
    },
    spinner: {
      label: 'กำลังโหลด',
    },
    toast: {
      close: 'ปิด',
    },
    toc: {
      title: 'ในหน้านี้',
    },
  },
})
