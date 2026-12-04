import { defineLocale } from './defineLocale'

/** 한국어 (`ko`). Keys left out fall back to English. */
export const ko = defineLocale({
  name: '한국어',
  code: 'ko',
  messages: {
    alert: {
      close: '닫기',
    },
    alertDialog: {
      close: '닫기',
    },
    autocomplete: {
      searchPlaceholder: '검색…',
    },
    breadcrumbs: {
      label: '탐색 경로',
    },
    carousel: {
      dots: '표시할 슬라이드 선택',
      goto: '{slide} 페이지로 이동',
      next: '다음',
      prev: '이전',
      roledescription: '캐러셀',
      slide: '슬라이드',
    },
    chainOfThought: {
      active: '진행 중:',
      done: '완료:',
      pending: '대기 중:',
      thinking: '생각하는 중…',
      thought: '생각함',
      thoughtFor: '{duration} 동안 생각함',
    },
    chatAttachment: {
      error: '업로드 실패',
      failed: '{filename} 업로드 실패',
      image: '이미지 첨부',
      remove: '{filename} 제거',
      uploaded: '{filename} 업로드됨',
      uploading: '{filename} 업로드 중',
    },
    chatConversation: {
      label: '대화',
      responseComplete: '응답 완료',
      scrollToBottom: '맨 아래로 스크롤',
    },
    chatLoader: {
      label: '응답 불러오는 중',
    },
    chatMessage: {
      user: '사용자가 말함',
      assistant: '어시스턴트가 말함',
      system: '시스템이 말함',
    },
    chatMessageActions: {
      label: '메시지 작업',
      copy: '복사',
      copied: '복사됨',
      like: '좋은 응답',
      dislike: '나쁜 응답',
      regenerate: '다시 생성',
      more: '추가 작업',
      edit: '편집',
      share: '공유',
    },
    chatSource: {
      source: '출처 {count}개',
      sources: '출처 {count}개',
    },
    chatTool: {
      approval: '승인 필요:',
      approve: '승인',
      call: '도구 호출 {count}회',
      calls: '도구 호출 {count}회',
      denied: '거부됨:',
      deny: '거부',
      failed: '실패:',
      running: '도구 실행 중:',
      used: '사용한 도구:',
    },
    closeButton: {
      close: '닫기',
    },
    codeBlock: {
      copy: '코드를 클립보드에 복사',
    },
    comboBox: {
      trigger: '옵션 표시',
    },
    commandPalette: {
      back: '뒤로',
      close: '닫기',
      noData: '데이터가 없습니다.',
      placeholder: '명령을 입력하거나 검색…',
      results: '결과',
    },
    dashboardSidebar: {
      close: '사이드바 닫기',
    },
    dashboardSidebarCollapse: {
      collapse: '사이드바 축소',
      expand: '사이드바 확장',
    },
    dashboardSidebarToggle: {
      close: '사이드바 닫기',
      open: '사이드바 열기',
    },
    dragAndDrop: {
      after: '{item} 뒤에 놓기',
      before: '{item} 앞에 놓기',
      boundary: '이 방향에는 더 이상 놓을 위치가 없습니다.',
      cancelled: '놓기가 취소되었습니다.',
      expanded: '{item} 펼쳐짐.',
      handle: '{item} 끌기',
      inside: '{item} 안에 놓기',
      instructions: 'Enter를 눌러 끌기를 시작하세요.',
      items: { other: '항목 {count}개' },
      movedAfter: '{item}을(를) {target} 뒤로 이동했습니다.',
      movedBefore: '{item}을(를) {target} 앞으로 이동했습니다.',
      movedInside: '{item}을(를) {target} 안으로 이동했습니다.',
      noTarget: '여기에는 놓을 수 없습니다.',
      started:
        '{item}을(를) 집었습니다. 화살표 키로 놓을 위치를 고르고, Enter로 놓고, Escape로 취소하세요.',
      startedMany: {
        other:
          '항목 {count}개를 집었습니다. 화살표 키로 놓을 위치를 고르고, Enter로 놓고, Escape로 취소하세요.',
      },
    },
    drawer: {
      close: '닫기',
    },
    dropZone: {
      removeFile: '{filename} 제거',
    },
    editor: {
      cantMove: '블록을 이동할 수 없음',
      moved: '블록 이동됨',
      movedDown: '블록을 아래로 이동함',
      movedUp: '블록을 위로 이동함',
    },
    editorDragHandle: {
      label: '끌어서 이동, 클릭해서 선택',
    },
    editorMenu: {
      commands: '명령',
      loading: '불러오는 중',
      mentions: '멘션',
      noResults: '결과 없음',
      results: {
        other: '결과 {count}개',
      },
    },
    error: {
      clear: '홈으로 돌아가기',
    },
    header: {
      close: '메뉴 닫기',
      open: '메뉴 열기',
    },
    map: {
      closePopup: '팝업 닫기',
      cooperativeGesturesMac: '⌘ + 스크롤로 지도 확대/축소',
      cooperativeGesturesMobile: '두 손가락으로 지도 이동',
      cooperativeGesturesWindows: 'Ctrl + 스크롤로 지도 확대/축소',
      dragInstructions: '화살표 키로 마커를 이동하세요. Shift를 누르고 있으면 더 멀리 이동합니다.',
      draggableMarker: '드래그 가능한 마커',
      exitFullscreen: '전체 화면 종료',
      fullscreen: '전체 화면',
      label: '지도',
      locate: '내 위치 찾기',
      marker: '지도 마커',
      popup: '지도 팝업',
      resetBearing: '방위를 북쪽으로 초기화',
      toggleAttribution: '출처 표시 전환',
      zoomIn: '확대',
      zoomOut: '축소',
    },
    metric: {
      progress: '진행 상황',
    },
    modal: {
      close: '닫기',
    },
    numberField: {
      decrement: '감소',
      increment: '증가',
      roledescription: '숫자 필드',
    },
    numberStepper: {
      decrement: '감소',
      increment: '증가',
      roledescription: '숫자 필드',
    },
    pagination: {
      next: '다음 페이지',
      nextLabel: '다음',
      prev: '이전 페이지',
      prevLabel: '이전',
    },
    pressableFeedback: {
      confirmed: '확인됨',
      holdInstructions: '누른 상태로 유지해 확인하세요',
    },
    promptInput: {
      attach: '파일 첨부',
      edit: '편집',
      failed: '응답 실패',
      label: '메시지 입력',
      placeholder: '무엇을 알고 싶으신가요?',
      queue: '대기 중인 메시지',
      queued: '메시지가 대기열에 추가됨',
      remove: '대기열에서 제거',
      retry: '다시 시도',
      send: '메시지 보내기',
      sendNow: '지금 보내기',
      stop: '생성 중지',
      stopped: '응답이 중지됨',
    },
    richTable: {
      dragColumn: '순서 변경',
      noData: '데이터가 없습니다.',
      reorderLocked: '정렬과 그룹화를 해제해야 행 순서를 바꿀 수 있습니다.',
      row: '{index}행',
    },
    sheet: {
      dismiss: '닫기',
    },
    sidebar: {
      close: '사이드바 닫기',
      toggle: '토글',
    },
    spinner: {
      label: '로딩 중',
    },
    toast: {
      close: '닫기',
    },
    toc: {
      title: '이 페이지에서',
    },
  },
})
