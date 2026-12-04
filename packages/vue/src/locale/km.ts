import { defineLocale } from './defineLocale'

/** ភាសាខ្មែរ (`km`). Keys left out fall back to English. */
export const km = defineLocale({
  name: 'ភាសាខ្មែរ',
  code: 'km',
  messages: {
    alert: {
      close: 'បិទ',
    },
    alertDialog: {
      close: 'បិទ',
    },
    autocomplete: {
      searchPlaceholder: 'ស្វែងរក…',
    },
    breadcrumbs: {
      label: 'ផ្លូវរុករក',
    },
    carousel: {
      dots: 'ជ្រើសរើស​ស្លាយ​ដើម្បី​បង្ហាញ',
      goto: 'ឡើងទៅស្លាយ {slide}',
      next: 'បន្ទាប់',
      prev: 'មុន',
      roledescription: 'ការ៉ូសែល',
      slide: 'ស្លាយ',
    },
    chainOfThought: {
      active: 'កំពុងដំណើរការ៖',
      done: 'រួចរាល់៖',
      pending: 'កំពុងរង់ចាំ៖',
      thinking: 'កំពុងគិត…',
      thought: 'បានគិត',
      thoughtFor: 'បានគិតអស់ {duration}',
    },
    chatAttachment: {
      error: 'ការផ្ទុកឡើងបានបរាជ័យ',
      failed: 'ការផ្ទុកឡើង {filename} បានបរាជ័យ',
      image: 'ឯកសារភ្ជាប់រូបភាព',
      remove: 'លុប {filename}',
      uploaded: 'បានផ្ទុកឡើង {filename}',
      uploading: 'កំពុងផ្ទុកឡើង {filename}',
    },
    chatConversation: {
      label: 'ការសន្ទនា',
      responseComplete: 'ការឆ្លើយតបបានបញ្ចប់',
      scrollToBottom: 'រំកិលទៅចុងបញ្ចប់',
    },
    chatLoader: {
      label: 'កំពុងផ្ទុកការឆ្លើយតប',
    },
    chatMessage: {
      user: 'អ្នកបាននិយាយ',
      assistant: 'ជំនួយការបាននិយាយ',
      system: 'ប្រព័ន្ធបាននិយាយ',
    },
    chatMessageActions: {
      label: 'សកម្មភាពលើសារ',
      copy: 'ចម្លង',
      copied: 'បានចម្លង',
      like: 'ការឆ្លើយតបល្អ',
      dislike: 'ការឆ្លើយតបមិនល្អ',
      regenerate: 'បង្កើតឡើងវិញ',
      more: 'សកម្មភាពបន្ថែម',
      edit: 'កែសម្រួល',
      share: 'ចែករំលែក',
    },
    chatSource: {
      source: '{count} ប្រភព',
      sources: '{count} ប្រភព',
    },
    chatTool: {
      approval: 'ត្រូវការការអនុម័ត៖',
      approve: 'អនុម័ត',
      call: '{count} ការហៅឧបករណ៍',
      calls: '{count} ការហៅឧបករណ៍',
      denied: 'បានបដិសេធ៖',
      deny: 'បដិសេធ',
      failed: 'បរាជ័យ៖',
      running: 'កំពុងដំណើរការឧបករណ៍៖',
      used: 'បានប្រើឧបករណ៍៖',
    },
    closeButton: {
      close: 'បិទ',
    },
    codeBlock: {
      copy: 'ចម្លងកូដទៅក្ដារតម្បៀតខ្ទាស់',
    },
    comboBox: {
      trigger: 'បង្ហាញជម្រើស',
    },
    commandPalette: {
      back: 'ត្រឡប់',
      close: 'បិទ',
      noData: 'មិនមានទិន្នន័យ',
      placeholder: 'វាយពាក្យបញ្ជា ឬស្វែងរក…',
      results: 'លទ្ធផល',
    },
    dashboardSidebar: {
      close: 'បិទបារចំហៀង',
    },
    dashboardSidebarCollapse: {
      collapse: 'បង្រួមបារចំហៀង',
      expand: 'ពង្រីកបារចំហៀង',
    },
    dashboardSidebarToggle: {
      close: 'បិទបារចំហៀង',
      open: 'បើកបារចំហៀង',
    },
    dragAndDrop: {
      after: 'ទម្លាក់បន្ទាប់ពី {item}',
      before: 'ទម្លាក់មុន {item}',
      boundary: 'គ្មានកន្លែងទម្លាក់បន្ថែមទៀតក្នុងទិសដៅនេះទេ។',
      cancelled: 'បានបោះបង់ការទម្លាក់។',
      expanded: 'បានពង្រីក {item}។',
      handle: 'អូស {item}',
      inside: 'ទម្លាក់ចូលក្នុង {item}',
      instructions: 'ចុច Enter ដើម្បីចាប់ផ្តើមអូស។',
      items: { other: '{count} ធាតុ' },
      movedAfter: 'បានផ្លាស់ទី {item} ទៅបន្ទាប់ពី {target}។',
      movedBefore: 'បានផ្លាស់ទី {item} ទៅមុន {target}។',
      movedInside: 'បានផ្លាស់ទី {item} ចូលទៅក្នុង {target}។',
      noTarget: 'គ្មានកន្លែងទម្លាក់វាទេ។',
      started: 'បានលើក {item} ឡើង។ ចុចប៊ូតុងព្រួញដើម្បីជ្រើសកន្លែង, ចុច Enter ដើម្បីទម្លាក់, ចុច Escape ដើម្បីបោះបង់។',
      startedMany: {
        other:
          'បានលើកធាតុ {count} ឡើង។ ចុចប៊ូតុងព្រួញដើម្បីជ្រើសកន្លែង, ចុច Enter ដើម្បីទម្លាក់, ចុច Escape ដើម្បីបោះបង់។',
      },
    },
    drawer: {
      close: 'បិទ',
    },
    dropZone: {
      removeFile: 'លុប {filename}',
    },
    editor: {
      cantMove: 'មិនអាចផ្លាស់ទីប្លុកបានទេ',
      moved: 'បានផ្លាស់ទីប្លុក',
      movedDown: 'បានផ្លាស់ទីប្លុកចុះក្រោម',
      movedUp: 'បានផ្លាស់ទីប្លុកឡើងលើ',
    },
    editorDragHandle: {
      label: 'អូសដើម្បីផ្លាស់ទី ចុចដើម្បីជ្រើស',
    },
    editorMenu: {
      commands: 'ពាក្យបញ្ជា',
      loading: 'កំពុងផ្ទុក',
      mentions: 'ការលើកឡើង',
      noResults: 'គ្មានលទ្ធផល',
      results: {
        other: '{count} លទ្ធផល',
      },
    },
    error: {
      clear: 'ត្រឡប់ទៅទំព័រដើម',
    },
    header: {
      close: 'បិទម៉ឺនុយ',
      open: 'បើកម៉ឺនុយ',
    },
    map: {
      closePopup: 'បិទប៉ុបអាប់',
      cooperativeGesturesMac: 'ប្រើ ⌘ + រំកិល ដើម្បីពង្រីកផែនទី',
      cooperativeGesturesMobile: 'ប្រើម្រាមដៃពីរដើម្បីផ្លាស់ទីផែនទី',
      cooperativeGesturesWindows: 'ប្រើ Ctrl + រំកិល ដើម្បីពង្រីកផែនទី',
      dragInstructions: 'ចុចប៊ូតុងព្រួញដើម្បីផ្លាស់ទីសញ្ញាម៉ាក។ សង្កត់ Shift ដើម្បីផ្លាស់ទីឱ្យឆ្ងាយជាងនេះ។',
      draggableMarker: 'សញ្ញាម៉ាកអាចអូសបាន',
      exitFullscreen: 'ចាកចេញពីអេក្រង់ពេញ',
      fullscreen: 'ចូលអេក្រង់ពេញ',
      label: 'ផែនទី',
      locate: 'ស្វែងរកទីតាំងរបស់ខ្ញុំ',
      marker: 'សញ្ញាម៉ាកផែនទី',
      popup: 'ប៉ុបអាប់ផែនទី',
      resetBearing: 'កំណត់ទិសដៅទៅខាងជើងវិញ',
      toggleAttribution: 'បិទ/បើកការផ្តល់ឥណទាន',
      zoomIn: 'ពង្រីក',
      zoomOut: 'បង្រួម',
    },
    metric: {
      progress: 'វឌ្ឍនភាព',
    },
    modal: {
      close: 'បិទ',
    },
    numberField: {
      decrement: 'បន្ថយ',
      increment: 'បង្កើន',
      roledescription: 'វាលលេខ',
    },
    numberStepper: {
      decrement: 'បន្ថយ',
      increment: 'បង្កើន',
      roledescription: 'វាលលេខ',
    },
    pagination: {
      next: 'ទំព័របន្ទាប់',
      nextLabel: 'បន្ទាប់',
      prev: 'ទំព័រមុន',
      prevLabel: 'មុន',
    },
    pressableFeedback: {
      confirmed: 'បានបញ្ជាក់',
      holdInstructions: 'ចុច និងសង្កត់ដើម្បីបញ្ជាក់',
    },
    promptInput: {
      attach: 'ភ្ជាប់ឯកសារ',
      edit: 'កែសម្រួល',
      failed: 'ការឆ្លើយតបបានបរាជ័យ',
      label: 'ប្រអប់បញ្ចូលសារ',
      placeholder: 'តើអ្នកចង់ដឹងអ្វី?',
      queue: 'សារក្នុងជួររង់ចាំ',
      queued: 'បានដាក់សារក្នុងជួរ',
      remove: 'លុបចេញពីជួរ',
      retry: 'ព្យាយាមម្ដងទៀត',
      send: 'ផ្ញើសារ',
      sendNow: 'ផ្ញើឥឡូវនេះ',
      stop: 'បញ្ឈប់ការបង្កើត',
      stopped: 'បានបញ្ឈប់ការឆ្លើយតប',
    },
    richTable: {
      dragColumn: 'តម្រៀបឡើងវិញ',
      noData: 'មិនមានទិន្នន័យ',
      reorderLocked: 'លុបការតម្រៀប និងការដាក់ជាក្រុមជាមុនសិន ដើម្បីតម្រៀបជួរឡើងវិញ។',
      row: 'ជួរទី {index}',
    },
    sheet: {
      dismiss: 'បិទ',
    },
    sidebar: {
      close: 'បិទបារចំហៀង',
      toggle: 'បិទ/បើក',
    },
    spinner: {
      label: 'កំពុងផ្ទុក',
    },
    toast: {
      close: 'បិទ',
    },
    toc: {
      title: 'នៅលើទំព័រនេះ',
    },
  },
})
