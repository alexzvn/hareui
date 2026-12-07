import { defineLocale } from './defineLocale'

/** 日本語 (`ja`). Keys left out fall back to English. */
export const ja = defineLocale({
  name: '日本語',
  code: 'ja',
  messages: {
    alert: {
      close: '閉じる',
    },
    alertDialog: {
      close: '閉じる',
    },
    autocomplete: {
      searchPlaceholder: '検索…',
    },
    breadcrumbs: {
      label: 'パンくずリスト',
    },
    carousel: {
      dots: '表示するスライドを選択',
      goto: 'スライド {slide} に移動',
      next: '次へ',
      prev: '前へ',
      roledescription: 'カルーセル',
      slide: 'スライド',
    },
    chainOfThought: {
      active: '進行中:',
      done: '完了:',
      pending: '保留中:',
      thinking: '思考中…',
      thought: '思考',
      thoughtFor: '{duration}の思考',
    },
    chatAttachment: {
      error: 'アップロードに失敗しました',
      failed: '{filename}のアップロードに失敗しました',
      image: '画像の添付ファイル',
      remove: '{filename}を削除',
      uploaded: '{filename}をアップロードしました',
      uploading: '{filename}をアップロード中',
    },
    chatConversation: {
      label: '会話',
      responseComplete: '応答が完了しました',
      scrollToBottom: '一番下にスクロール',
    },
    chatLoader: {
      label: '応答を読み込み中',
    },
    chatMessage: {
      user: 'あなたの発言:',
      assistant: 'アシスタントの発言:',
      system: 'システムの発言:',
    },
    chatMessageActions: {
      label: 'メッセージの操作',
      copy: 'コピー',
      copied: 'コピーしました',
      like: '良い応答',
      dislike: '悪い応答',
      regenerate: '再生成',
      more: 'その他の操作',
      edit: '編集',
      share: '共有',
    },
    chatSource: {
      source: '{count}件の情報源',
      sources: '{count}件の情報源',
    },
    chatTool: {
      approval: '承認が必要です:',
      approve: '承認',
      call: '{count}件のツール呼び出し',
      calls: '{count}件のツール呼び出し',
      denied: '拒否されました:',
      deny: '拒否',
      failed: '失敗しました:',
      running: 'ツールを実行中:',
      used: '使用したツール:',
    },
    closeButton: {
      close: '閉じる',
    },
    codeBlock: {
      copy: 'コードをクリップボードにコピー',
    },
    comboBox: {
      trigger: 'オプションを表示',
    },
    commandPalette: {
      back: '戻る',
      close: '閉じる',
      noData: 'データがありません',
      placeholder: 'コマンドを入力するか検索…',
      results: '検索結果',
    },
    dashboardSidebar: {
      close: 'サイドバーを閉じる',
    },
    dashboardSidebarCollapse: {
      collapse: 'サイドバーを折りたたむ',
      expand: 'サイドバーを展開',
    },
    dashboardSidebarToggle: {
      close: 'サイドバーを閉じる',
      open: 'サイドバーを開く',
    },
    dragAndDrop: {
      after: '{item}の後にドロップ',
      before: '{item}の前にドロップ',
      boundary: 'この方向にはこれ以上ドロップできる場所がありません。',
      cancelled: 'ドロップをキャンセルしました。',
      expanded: '{item}を展開しました。',
      handle: '{item}をドラッグ',
      inside: '{item}の中にドロップ',
      instructions: 'Enterキーを押すとドラッグを開始します。',
      items: {
        other: '{count}件の項目',
      },
      movedAfter: '{item}を{target}の後に移動しました。',
      movedBefore: '{item}を{target}の前に移動しました。',
      movedInside: '{item}を{target}の中に移動しました。',
      noTarget: 'ドロップできる場所がありません。',
      started:
        '{item}を取り上げました。矢印キーで移動先を選び、Enterでドロップ、Escapeでキャンセルします。',
      startedMany: {
        other:
          '{count}件の項目を取り上げました。矢印キーで移動先を選び、Enterでドロップ、Escapeでキャンセルします。',
      },
    },
    drawer: {
      close: '閉じる',
    },
    dropZone: {
      removeFile: '{filename}を削除',
    },
    editor: {
      cantMove: 'ブロックを移動できません',
      moved: 'ブロックを移動しました',
      movedDown: 'ブロックを下に移動しました',
      movedUp: 'ブロックを上に移動しました',
    },
    editorDragHandle: {
      label: 'ドラッグで移動、クリックで選択',
    },
    editorMenu: {
      commands: 'コマンド',
      loading: '読み込み中',
      mentions: 'メンション',
      noResults: '結果がありません',
      results: {
        other: '{count}件の結果',
      },
    },
    error: {
      clear: 'ホームに戻る',
    },
    header: {
      close: 'メニューを閉じる',
      open: 'メニューを開く',
    },
    map: {
      closePopup: 'ポップアップを閉じる',
      cooperativeGesturesMac: '⌘ + スクロールで地図を拡大・縮小します',
      cooperativeGesturesMobile: '2本の指で地図を動かします',
      cooperativeGesturesWindows: 'Ctrl + スクロールで地図を拡大・縮小します',
      dragInstructions:
        '矢印キーでマーカーを動かします。Shiftキーを押しながら操作すると、より大きく動かせます。',
      draggableMarker: 'ドラッグ可能なマーカー',
      exitFullscreen: '全画面表示を終了',
      fullscreen: '全画面表示',
      label: '地図',
      locate: '現在地を表示',
      marker: '地図のマーカー',
      popup: '地図のポップアップ',
      resetBearing: '方位を北にリセット',
      toggleAttribution: '出典表示を切り替え',
      zoomIn: '拡大',
      zoomOut: '縮小',
    },
    metric: {
      progress: '進捗',
    },
    modal: {
      close: '閉じる',
    },
    numberField: {
      decrement: '減らす',
      increment: '増やす',
      roledescription: '数値フィールド',
    },
    numberStepper: {
      decrement: '減らす',
      increment: '増やす',
      roledescription: '数値フィールド',
    },
    pagination: {
      next: '次のページ',
      nextLabel: '次へ',
      prev: '前のページ',
      prevLabel: '前へ',
    },
    pressableFeedback: {
      confirmed: '確認しました',
      holdInstructions: '長押しして確定',
    },
    promptInput: {
      attach: 'ファイルを添付',
      edit: '編集',
      failed: '応答に失敗しました',
      label: 'メッセージ入力',
      placeholder: '何を知りたいですか?',
      queue: '待機中のメッセージ',
      queued: 'メッセージを待機列に追加しました',
      remove: '待機列から削除',
      retry: '再試行',
      send: 'メッセージを送信',
      sendNow: '今すぐ送信',
      stop: '生成を停止',
      stopped: '応答を停止しました',
    },
    richTable: {
      dragColumn: '並べ替え',
      noData: 'データがありません',
      reorderLocked: '行を並べ替えるには、並べ替えとグループ化を解除してください。',
      row: '{index}行目',
    },
    sheet: {
      dismiss: '閉じる',
    },
    sidebar: {
      close: 'サイドバーを閉じる',
      toggle: '切り替え',
    },
    spinner: {
      label: '読み込み中',
    },
    toast: {
      close: '閉じる',
    },
    toc: {
      title: 'このページ内',
    },
  },
})
