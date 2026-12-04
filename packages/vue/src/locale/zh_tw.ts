import { defineLocale } from './defineLocale'

/** 繁體中文 (`zh-TW`). Keys left out fall back to English. */
export const zh_tw = defineLocale({
  name: '繁體中文',
  code: 'zh-TW',
  messages: {
    alert: {
      close: '關閉',
    },
    alertDialog: {
      close: '關閉',
    },
    autocomplete: {
      searchPlaceholder: '搜尋…',
    },
    breadcrumbs: {
      label: '導覽路徑',
    },
    carousel: {
      dots: '選擇要顯示的投影片',
      goto: '跳轉到第 {slide} 頁',
      next: '下一頁',
      prev: '上一頁',
      roledescription: '輪播',
      slide: '投影片',
    },
    chainOfThought: {
      active: '進行中：',
      done: '已完成：',
      pending: '待處理：',
      thinking: '思考中…',
      thought: '思考',
      thoughtFor: '思考了 {duration}',
    },
    chatAttachment: {
      error: '上傳失敗',
      failed: '{filename} 上傳失敗',
      image: '圖片附件',
      remove: '移除 {filename}',
      uploaded: '{filename} 已上傳',
      uploading: '正在上傳 {filename}',
    },
    chatConversation: {
      label: '對話',
      responseComplete: '回覆完成',
      scrollToBottom: '捲動到底部',
    },
    chatLoader: {
      label: '正在載入回覆',
    },
    chatMessage: {
      user: '你說：',
      assistant: '助理說：',
      system: '系統說：',
    },
    chatMessageActions: {
      label: '訊息操作',
      copy: '複製',
      copied: '已複製',
      like: '回覆良好',
      dislike: '回覆不佳',
      regenerate: '重新生成',
      more: '更多操作',
      edit: '編輯',
      share: '分享',
    },
    chatSource: {
      source: '{count} 個來源',
      sources: '{count} 個來源',
    },
    chatTool: {
      approval: '需要核准：',
      approve: '核准',
      call: '{count} 次工具呼叫',
      calls: '{count} 次工具呼叫',
      denied: '已拒絕：',
      deny: '拒絕',
      failed: '失敗：',
      running: '正在執行工具：',
      used: '已使用工具：',
    },
    closeButton: {
      close: '關閉',
    },
    codeBlock: {
      copy: '複製程式碼到剪貼簿',
    },
    comboBox: {
      trigger: '顯示選項',
    },
    commandPalette: {
      back: '返回',
      close: '關閉',
      noData: '沒有資料',
      placeholder: '輸入命令或搜尋…',
      results: '搜尋結果',
    },
    dashboardSidebar: {
      close: '關閉側邊欄',
    },
    dashboardSidebarCollapse: {
      collapse: '收起側邊欄',
      expand: '展開側邊欄',
    },
    dashboardSidebarToggle: {
      close: '關閉側邊欄',
      open: '開啟側邊欄',
    },
    dragAndDrop: {
      after: '放到 {item} 之後',
      before: '放到 {item} 之前',
      boundary: '此方向已沒有其他可放置的位置。',
      cancelled: '已取消放置。',
      expanded: '{item} 已展開。',
      handle: '拖曳 {item}',
      inside: '放入 {item} 內',
      instructions: '按 Enter 開始拖曳。',
      items: { other: '{count} 項' },
      movedAfter: '已將 {item} 移到 {target} 之後。',
      movedBefore: '已將 {item} 移到 {target} 之前。',
      movedInside: '已將 {item} 移到 {target} 內。',
      noTarget: '沒有可放置的位置。',
      started: '已拾取 {item}。按方向鍵選擇放置位置，按 Enter 放置，按 Escape 取消。',
      startedMany: {
        other: '已拾取 {count} 項。按方向鍵選擇放置位置，按 Enter 放置，按 Escape 取消。',
      },
    },
    drawer: {
      close: '關閉',
    },
    dropZone: {
      removeFile: '移除 {filename}',
    },
    editor: {
      cantMove: '無法移動區塊',
      moved: '已移動區塊',
      movedDown: '已向下移動區塊',
      movedUp: '已向上移動區塊',
    },
    editorDragHandle: {
      label: '拖曳以移動，點擊以選取',
    },
    editorMenu: {
      commands: '指令',
      loading: '載入中',
      mentions: '提及',
      noResults: '無結果',
      results: {
        other: '{count} 個結果',
      },
    },
    error: {
      clear: '返回首頁',
    },
    header: {
      close: '關閉選單',
      open: '開啟選單',
    },
    map: {
      closePopup: '關閉彈出視窗',
      cooperativeGesturesMac: '使用 ⌘ + 捲動縮放地圖',
      cooperativeGesturesMobile: '用兩指移動地圖',
      cooperativeGesturesWindows: '使用 Ctrl + 捲動縮放地圖',
      dragInstructions: '按方向鍵移動標記。按住 Shift 可移動更遠。',
      draggableMarker: '可拖曳的標記',
      exitFullscreen: '退出全螢幕',
      fullscreen: '進入全螢幕',
      label: '地圖',
      locate: '定位我的位置',
      marker: '地圖標記',
      popup: '地圖彈出視窗',
      resetBearing: '將方向重設為正北',
      toggleAttribution: '切換版權資訊',
      zoomIn: '放大',
      zoomOut: '縮小',
    },
    metric: {
      progress: '進度',
    },
    modal: {
      close: '關閉',
    },
    numberField: {
      decrement: '減少',
      increment: '增加',
      roledescription: '數字輸入欄位',
    },
    numberStepper: {
      decrement: '減少',
      increment: '增加',
      roledescription: '數字輸入欄位',
    },
    pagination: {
      next: '下一頁',
      nextLabel: '下一頁',
      prev: '上一頁',
      prevLabel: '上一頁',
    },
    pressableFeedback: {
      confirmed: '已確認',
      holdInstructions: '按住以確認',
    },
    promptInput: {
      attach: '附加檔案',
      edit: '編輯',
      failed: '回覆失敗',
      label: '訊息輸入',
      placeholder: '你想了解什麼？',
      queue: '排隊中的訊息',
      queued: '訊息已排入佇列',
      remove: '從佇列移除',
      retry: '重試',
      send: '傳送訊息',
      sendNow: '立即傳送',
      stop: '停止生成',
      stopped: '已停止回覆',
    },
    richTable: {
      dragColumn: '重新排序',
      noData: '沒有資料',
      reorderLocked: '清除排序與分組後才能重新排序列。',
      row: '第 {index} 列',
    },
    sheet: {
      dismiss: '關閉',
    },
    sidebar: {
      close: '關閉側邊欄',
      toggle: '切換',
    },
    spinner: {
      label: '載入中',
    },
    toast: {
      close: '關閉',
    },
    toc: {
      title: '本頁內容',
    },
  },
})
