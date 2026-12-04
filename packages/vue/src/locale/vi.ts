import { defineLocale } from './defineLocale'

/** Tiếng Việt (`vi`). Keys left out fall back to English. */
export const vi = defineLocale({
  name: 'Tiếng Việt',
  code: 'vi',
  messages: {
    alert: {
      close: 'Đóng',
    },
    alertDialog: {
      close: 'Đóng',
    },
    autocomplete: {
      searchPlaceholder: 'Tìm kiếm…',
    },
    breadcrumbs: {
      label: 'đường dẫn điều hướng',
    },
    carousel: {
      dots: 'Chọn slide để hiển thị',
      goto: 'Đi tới ô {slide}',
      next: 'Sau',
      prev: 'Trước',
      roledescription: 'băng chuyền',
      slide: 'slide',
    },
    chainOfThought: {
      active: 'Đang thực hiện:',
      done: 'Đã xong:',
      pending: 'Đang chờ:',
      thinking: 'Đang suy nghĩ…',
      thought: 'Suy nghĩ',
      thoughtFor: 'Đã suy nghĩ trong {duration}',
    },
    chatAttachment: {
      error: 'Tải lên thất bại',
      failed: 'Tải lên {filename} thất bại',
      image: 'Tệp đính kèm hình ảnh',
      remove: 'Xóa {filename}',
      uploaded: 'Đã tải lên {filename}',
      uploading: 'Đang tải lên {filename}',
    },
    chatConversation: {
      label: 'Cuộc trò chuyện',
      responseComplete: 'Đã trả lời xong',
      scrollToBottom: 'Cuộn xuống cuối',
    },
    chatLoader: {
      label: 'Đang tải phản hồi',
    },
    chatMessage: {
      user: 'Bạn đã nói',
      assistant: 'Trợ lý đã nói',
      system: 'Hệ thống đã nói',
    },
    chatMessageActions: {
      label: 'Thao tác với tin nhắn',
      copy: 'Sao chép',
      copied: 'Đã sao chép',
      like: 'Phản hồi tốt',
      dislike: 'Phản hồi kém',
      regenerate: 'Tạo lại',
      more: 'Thêm thao tác',
      edit: 'Chỉnh sửa',
      share: 'Chia sẻ',
    },
    chatSource: {
      source: '{count} nguồn',
      sources: '{count} nguồn',
    },
    chatTool: {
      approval: 'Cần phê duyệt:',
      approve: 'Phê duyệt',
      call: '{count} lệnh gọi công cụ',
      calls: '{count} lệnh gọi công cụ',
      denied: 'Đã từ chối:',
      deny: 'Từ chối',
      failed: 'Thất bại:',
      running: 'Đang chạy công cụ:',
      used: 'Đã dùng công cụ:',
    },
    closeButton: {
      close: 'Đóng',
    },
    codeBlock: {
      copy: 'Sao chép mã vào bộ nhớ tạm',
    },
    comboBox: {
      trigger: 'Hiển thị tùy chọn',
    },
    commandPalette: {
      back: 'Quay lại',
      close: 'Đóng',
      noData: 'Không có dữ liệu',
      placeholder: 'Nhập lệnh hoặc tìm kiếm…',
      results: 'Kết quả',
    },
    dashboardSidebar: {
      close: 'Đóng thanh bên',
    },
    dashboardSidebarCollapse: {
      collapse: 'Thu gọn thanh bên',
      expand: 'Mở rộng thanh bên',
    },
    dashboardSidebarToggle: {
      close: 'Đóng thanh bên',
      open: 'Mở thanh bên',
    },
    dragAndDrop: {
      after: 'Thả sau {item}',
      before: 'Thả trước {item}',
      boundary: 'Không còn vị trí thả nào theo hướng này.',
      cancelled: 'Đã hủy thả.',
      expanded: 'Đã mở rộng {item}.',
      handle: 'Kéo {item}',
      inside: 'Thả vào trong {item}',
      instructions: 'Nhấn Enter để bắt đầu kéo.',
      items: { other: '{count} mục' },
      movedAfter: 'Đã chuyển {item} sau {target}.',
      movedBefore: 'Đã chuyển {item} trước {target}.',
      movedInside: 'Đã chuyển {item} vào trong {target}.',
      noTarget: 'Không có vị trí nào để thả.',
      started: 'Đã nhấc {item}. Nhấn phím mũi tên để chọn vị trí, Enter để thả, Escape để hủy.',
      startedMany: {
        other:
          'Đã nhấc {count} mục. Nhấn phím mũi tên để chọn vị trí, Enter để thả, Escape để hủy.',
      },
    },
    drawer: {
      close: 'Đóng',
    },
    dropZone: {
      removeFile: 'Xóa {filename}',
    },
    editor: {
      cantMove: 'Không thể di chuyển khối',
      moved: 'Đã di chuyển khối',
      movedDown: 'Đã di chuyển khối xuống',
      movedUp: 'Đã di chuyển khối lên',
    },
    editorDragHandle: {
      label: 'Kéo để di chuyển, nhấp để chọn',
    },
    editorMenu: {
      commands: 'Lệnh',
      loading: 'Đang tải',
      mentions: 'Nhắc đến',
      noResults: 'Không có kết quả',
      results: {
        other: '{count} kết quả',
      },
    },
    error: {
      clear: 'Quay lại trang chủ',
    },
    header: {
      close: 'Đóng menu',
      open: 'Mở menu',
    },
    map: {
      closePopup: 'Đóng cửa sổ bật lên',
      cooperativeGesturesMac: 'Dùng ⌘ + cuộn để thu phóng bản đồ',
      cooperativeGesturesMobile: 'Dùng hai ngón tay để di chuyển bản đồ',
      cooperativeGesturesWindows: 'Dùng Ctrl + cuộn để thu phóng bản đồ',
      dragInstructions:
        'Nhấn phím mũi tên để di chuyển điểm đánh dấu. Giữ Shift để di chuyển xa hơn.',
      draggableMarker: 'điểm đánh dấu có thể kéo',
      exitFullscreen: 'Thoát toàn màn hình',
      fullscreen: 'Vào toàn màn hình',
      label: 'Bản đồ',
      locate: 'Tìm vị trí của tôi',
      marker: 'Điểm đánh dấu trên bản đồ',
      popup: 'Cửa sổ bật lên của bản đồ',
      resetBearing: 'Đặt lại hướng về phía bắc',
      toggleAttribution: 'Bật/tắt ghi nguồn',
      zoomIn: 'Phóng to',
      zoomOut: 'Thu nhỏ',
    },
    metric: {
      progress: 'tiến trình',
    },
    modal: {
      close: 'Đóng',
    },
    numberField: {
      decrement: 'Giảm',
      increment: 'Tăng',
      roledescription: 'trường số',
    },
    numberStepper: {
      decrement: 'Giảm',
      increment: 'Tăng',
      roledescription: 'trường số',
    },
    pagination: {
      next: 'Trang tiếp theo',
      nextLabel: 'Sau',
      prev: 'Trang trước',
      prevLabel: 'Trước',
    },
    pressableFeedback: {
      confirmed: 'Đã xác nhận',
      holdInstructions: 'Nhấn và giữ để xác nhận',
    },
    promptInput: {
      attach: 'Đính kèm tệp',
      edit: 'Chỉnh sửa',
      failed: 'Phản hồi thất bại',
      label: 'Ô nhập tin nhắn',
      placeholder: 'Bạn muốn biết điều gì?',
      queue: 'Tin nhắn đang chờ gửi',
      queued: 'Đã xếp tin nhắn vào hàng đợi',
      remove: 'Xóa khỏi hàng đợi',
      retry: 'Thử lại',
      send: 'Gửi tin nhắn',
      sendNow: 'Gửi ngay',
      stop: 'Dừng tạo nội dung',
      stopped: 'Đã dừng phản hồi',
    },
    richTable: {
      dragColumn: 'Sắp xếp lại',
      noData: 'Không có dữ liệu',
      reorderLocked: 'Xóa sắp xếp và nhóm để sắp xếp lại hàng.',
      row: 'Hàng {index}',
    },
    sheet: {
      dismiss: 'Bỏ qua',
    },
    sidebar: {
      close: 'Đóng thanh bên',
      toggle: 'Chuyển đổi',
    },
    spinner: {
      label: 'đang tải',
    },
    toast: {
      close: 'Đóng',
    },
    toc: {
      title: 'Trong trang này',
    },
  },
})
