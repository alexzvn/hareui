import { defineLocale } from './defineLocale'

/** 简体中文 (`zh-CN`). Keys left out fall back to English. */
export const zh_cn = defineLocale({
  name: '简体中文',
  code: 'zh-CN',
  messages: {
    alert: {
      close: '关闭',
    },
    alertDialog: {
      close: '关闭',
    },
    autocomplete: {
      searchPlaceholder: '搜索…',
    },
    breadcrumbs: {
      label: '面包屑导航',
    },
    carousel: {
      dots: '选择要显示的幻灯片',
      goto: '跳转到第 {slide} 页',
      next: '下一页',
      prev: '上一页',
      roledescription: '轮播',
      slide: '幻灯片',
    },
    chainOfThought: {
      active: '进行中：',
      done: '已完成：',
      pending: '待处理：',
      thinking: '思考中…',
      thought: '思考',
      thoughtFor: '思考了 {duration}',
    },
    chatAttachment: {
      error: '上传失败',
      failed: '{filename} 上传失败',
      image: '图片附件',
      remove: '删除 {filename}',
      uploaded: '{filename} 已上传',
      uploading: '正在上传 {filename}',
    },
    chatConversation: {
      label: '对话',
      responseComplete: '回复完成',
      scrollToBottom: '滚动到底部',
    },
    chatLoader: {
      label: '正在加载回复',
    },
    chatMessage: {
      user: '你说：',
      assistant: '助手说：',
      system: '系统说：',
    },
    chatMessageActions: {
      label: '消息操作',
      copy: '复制',
      copied: '已复制',
      like: '回复很好',
      dislike: '回复不佳',
      regenerate: '重新生成',
      more: '更多操作',
      edit: '编辑',
      share: '分享',
    },
    chatSource: {
      source: '{count} 个来源',
      sources: '{count} 个来源',
    },
    chatTool: {
      approval: '需要批准：',
      approve: '批准',
      call: '{count} 次工具调用',
      calls: '{count} 次工具调用',
      denied: '已拒绝：',
      deny: '拒绝',
      failed: '失败：',
      running: '正在运行工具：',
      used: '已使用工具：',
    },
    closeButton: {
      close: '关闭',
    },
    codeBlock: {
      copy: '复制代码到剪贴板',
    },
    comboBox: {
      trigger: '显示选项',
    },
    commandPalette: {
      back: '返回',
      close: '关闭',
      noData: '没有数据',
      placeholder: '输入命令或搜索…',
      results: '搜索结果',
    },
    dashboardSidebar: {
      close: '关闭侧边栏',
    },
    dashboardSidebarCollapse: {
      collapse: '收起侧边栏',
      expand: '展开侧边栏',
    },
    dashboardSidebarToggle: {
      close: '关闭侧边栏',
      open: '打开侧边栏',
    },
    dragAndDrop: {
      after: '放到 {item} 之后',
      before: '放到 {item} 之前',
      boundary: '该方向上没有更多可放置的位置。',
      cancelled: '已取消放置。',
      expanded: '{item} 已展开。',
      handle: '拖动 {item}',
      inside: '放入 {item} 内',
      instructions: '按 Enter 开始拖动。',
      items: { other: '{count} 项' },
      movedAfter: '已将 {item} 移到 {target} 之后。',
      movedBefore: '已将 {item} 移到 {target} 之前。',
      movedInside: '已将 {item} 移到 {target} 内。',
      noTarget: '没有可放置的位置。',
      started: '已拾取 {item}。按方向键选择放置位置，按 Enter 放置，按 Escape 取消。',
      startedMany: {
        other: '已拾取 {count} 项。按方向键选择放置位置，按 Enter 放置，按 Escape 取消。',
      },
    },
    drawer: {
      close: '关闭',
    },
    dropZone: {
      removeFile: '删除 {filename}',
    },
    editor: {
      cantMove: '无法移动块',
      moved: '已移动块',
      movedDown: '已向下移动块',
      movedUp: '已向上移动块',
    },
    editorDragHandle: {
      label: '拖动以移动，点击以选择',
    },
    editorMenu: {
      commands: '命令',
      loading: '加载中',
      mentions: '提及',
      noResults: '无结果',
      results: {
        other: '{count} 个结果',
      },
    },
    error: {
      clear: '返回首页',
    },
    header: {
      close: '关闭菜单',
      open: '打开菜单',
    },
    map: {
      closePopup: '关闭弹出窗口',
      cooperativeGesturesMac: '使用 ⌘ + 滚动缩放地图',
      cooperativeGesturesMobile: '用两指移动地图',
      cooperativeGesturesWindows: '使用 Ctrl + 滚动缩放地图',
      dragInstructions: '按方向键移动标记。按住 Shift 可移动更远。',
      draggableMarker: '可拖动的标记',
      exitFullscreen: '退出全屏',
      fullscreen: '进入全屏',
      label: '地图',
      locate: '定位我的位置',
      marker: '地图标记',
      popup: '地图弹出窗口',
      resetBearing: '将方向重置为正北',
      toggleAttribution: '切换版权信息',
      zoomIn: '放大',
      zoomOut: '缩小',
    },
    metric: {
      progress: '进度',
    },
    modal: {
      close: '关闭',
    },
    numberField: {
      decrement: '减少',
      increment: '增加',
      roledescription: '数字输入框',
    },
    numberStepper: {
      decrement: '减少',
      increment: '增加',
      roledescription: '数字输入框',
    },
    pagination: {
      next: '下一页',
      nextLabel: '下一页',
      prev: '上一页',
      prevLabel: '上一页',
    },
    pressableFeedback: {
      confirmed: '已确认',
      holdInstructions: '按住以确认',
    },
    promptInput: {
      attach: '附加文件',
      edit: '编辑',
      failed: '回复失败',
      label: '消息输入',
      placeholder: '你想了解什么？',
      queue: '排队中的消息',
      queued: '消息已排队',
      remove: '从队列中移除',
      retry: '重试',
      send: '发送消息',
      sendNow: '立即发送',
      stop: '停止生成',
      stopped: '已停止回复',
    },
    richTable: {
      dragColumn: '重新排序',
      noData: '没有数据',
      reorderLocked: '清除排序和分组后才能重新排序行。',
      row: '第 {index} 行',
    },
    sheet: {
      dismiss: '关闭',
    },
    sidebar: {
      close: '关闭侧边栏',
      toggle: '切换',
    },
    spinner: {
      label: '加载中',
    },
    toast: {
      close: '关闭',
    },
    toc: {
      title: '本页内容',
    },
  },
})
