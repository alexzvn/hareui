import { defineLocale } from './defineLocale'

/** বাংলা (`bn`). Keys left out fall back to English. */
export const bn = defineLocale({
  name: 'বাংলা',
  code: 'bn',
  messages: {
    alert: {
      close: 'বন্ধ করুন',
    },
    alertDialog: {
      close: 'বন্ধ করুন',
    },
    autocomplete: {
      searchPlaceholder: 'অনুসন্ধান করুন…',
    },
    breadcrumbs: {
      label: 'ব্রেডক্রাম্ব',
    },
    carousel: {
      dots: 'প্রদর্শনের জন্য স্লাইড নির্বাচন করুন',
      goto: 'স্লাইড {slide} এ যান',
      next: 'পরবর্তী',
      prev: 'পূর্ববর্তী',
      roledescription: 'ক্যারোসেল',
      slide: 'স্লাইড',
    },
    chainOfThought: {
      active: 'চলমান:',
      done: 'সম্পন্ন:',
      pending: 'অপেক্ষমাণ:',
      thinking: 'ভাবছে…',
      thought: 'চিন্তা',
      thoughtFor: '{duration} ধরে ভাবা হয়েছে',
    },
    chatAttachment: {
      error: 'আপলোড ব্যর্থ হয়েছে',
      failed: '{filename} আপলোড ব্যর্থ হয়েছে',
      image: 'ছবির সংযুক্তি',
      remove: '{filename} সরান',
      uploaded: '{filename} আপলোড হয়েছে',
      uploading: '{filename} আপলোড হচ্ছে',
    },
    chatConversation: {
      label: 'কথোপকথন',
      responseComplete: 'উত্তর সম্পন্ন হয়েছে',
      scrollToBottom: 'নিচে স্ক্রল করুন',
    },
    chatLoader: {
      label: 'উত্তর লোড হচ্ছে',
    },
    chatMessage: {
      user: 'আপনি বলেছেন',
      assistant: 'সহকারী বলেছে',
      system: 'সিস্টেম বলেছে',
    },
    chatMessageActions: {
      label: 'বার্তার কার্যক্রম',
      copy: 'কপি করুন',
      copied: 'কপি হয়েছে',
      like: 'ভালো উত্তর',
      dislike: 'খারাপ উত্তর',
      regenerate: 'পুনরায় তৈরি করুন',
      more: 'আরও কার্যক্রম',
      edit: 'সম্পাদনা করুন',
      share: 'শেয়ার করুন',
    },
    chatSource: {
      source: '{count}টি সূত্র',
      sources: '{count}টি সূত্র',
    },
    chatTool: {
      approval: 'অনুমোদন প্রয়োজন:',
      approve: 'অনুমোদন দিন',
      call: '{count}টি টুল কল',
      calls: '{count}টি টুল কল',
      denied: 'প্রত্যাখ্যাত:',
      deny: 'প্রত্যাখ্যান করুন',
      failed: 'ব্যর্থ:',
      running: 'টুল চলছে:',
      used: 'ব্যবহৃত টুল:',
    },
    closeButton: {
      close: 'বন্ধ করুন',
    },
    codeBlock: {
      copy: 'কোড ক্লিপবোর্ডে কপি করুন',
    },
    comboBox: {
      trigger: 'বিকল্পগুলি দেখান',
    },
    commandPalette: {
      back: 'পেছনে',
      close: 'বন্ধ করুন',
      noData: 'কোন তথ্য নেই',
      placeholder: 'কমান্ড টাইপ করুন বা অনুসন্ধান করুন…',
      results: 'ফলাফল',
    },
    dashboardSidebar: {
      close: 'সাইডবার বন্ধ করুন',
    },
    dashboardSidebarCollapse: {
      collapse: 'সাইডবার সংকুচিত করুন',
      expand: 'সাইডবার প্রসারিত করুন',
    },
    dashboardSidebarToggle: {
      close: 'সাইডবার বন্ধ করুন',
      open: 'সাইডবার খুলুন',
    },
    dragAndDrop: {
      after: '{item}-এর পরে ছাড়ুন',
      before: '{item}-এর আগে ছাড়ুন',
      boundary: 'এই দিকে ছাড়ার আর কোনো জায়গা নেই।',
      cancelled: 'ছাড়া বাতিল হয়েছে।',
      expanded: '{item} প্রসারিত হয়েছে।',
      handle: '{item} টেনে আনুন',
      inside: '{item}-এর ভেতরে ছাড়ুন',
      instructions: 'টানা শুরু করতে Enter চাপুন।',
      items: {
        one: '{count}টি আইটেম',
        other: '{count}টি আইটেম',
      },
      movedAfter: '{item} কে {target}-এর পরে সরানো হয়েছে।',
      movedBefore: '{item} কে {target}-এর আগে সরানো হয়েছে।',
      movedInside: '{item} কে {target}-এর ভেতরে সরানো হয়েছে।',
      noTarget: 'এটি ছাড়ার কোনো জায়গা নেই।',
      started:
        '{item} তোলা হয়েছে। কোথায় যাবে তা বেছে নিতে তীর কী চাপুন, ছাড়তে Enter, বাতিল করতে Escape চাপুন।',
      startedMany: {
        one: '{count}টি আইটেম তোলা হয়েছে। কোথায় যাবে তা বেছে নিতে তীর কী চাপুন, ছাড়তে Enter, বাতিল করতে Escape চাপুন।',
        other:
          '{count}টি আইটেম তোলা হয়েছে। কোথায় যাবে তা বেছে নিতে তীর কী চাপুন, ছাড়তে Enter, বাতিল করতে Escape চাপুন।',
      },
    },
    drawer: {
      close: 'বন্ধ করুন',
    },
    dropZone: {
      removeFile: '{filename} সরান',
    },
    editor: {
      cantMove: 'ব্লক সরানো যাচ্ছে না',
      moved: 'ব্লক সরানো হয়েছে',
      movedDown: 'ব্লক নিচে সরানো হয়েছে',
      movedUp: 'ব্লক উপরে সরানো হয়েছে',
    },
    editorDragHandle: {
      label: 'সরাতে টেনে আনুন, নির্বাচন করতে ক্লিক করুন',
    },
    editorMenu: {
      commands: 'কমান্ড',
      loading: 'লোড হচ্ছে',
      mentions: 'উল্লেখসমূহ',
      noResults: 'কোনো ফলাফল নেই',
      results: {
        one: '{count}টি ফলাফল',
        other: '{count}টি ফলাফল',
      },
    },
    error: {
      clear: 'হোম পেজে ফিরে যান',
    },
    header: {
      close: 'মেনু বন্ধ করুন',
      open: 'মেনু খুলুন',
    },
    map: {
      closePopup: 'পপআপ বন্ধ করুন',
      cooperativeGesturesMac: 'মানচিত্র জুম করতে ⌘ + স্ক্রোল ব্যবহার করুন',
      cooperativeGesturesMobile: 'মানচিত্র সরাতে দুই আঙুল ব্যবহার করুন',
      cooperativeGesturesWindows: 'মানচিত্র জুম করতে Ctrl + স্ক্রোল ব্যবহার করুন',
      dragInstructions: 'মার্কার সরাতে তীর কী চাপুন। আরও দূরে সরাতে Shift ধরে রাখুন।',
      draggableMarker: 'টেনে সরানো যায় এমন মার্কার',
      exitFullscreen: 'পূর্ণ স্ক্রিন থেকে বের হন',
      fullscreen: 'পূর্ণ স্ক্রিনে যান',
      label: 'মানচিত্র',
      locate: 'আমার অবস্থান খুঁজুন',
      marker: 'মানচিত্র মার্কার',
      popup: 'মানচিত্র পপআপ',
      resetBearing: 'দিক উত্তরে রিসেট করুন',
      toggleAttribution: 'অ্যাট্রিবিউশন টগল করুন',
      zoomIn: 'জুম ইন করুন',
      zoomOut: 'জুম আউট করুন',
    },
    metric: {
      progress: 'অগ্রগতি',
    },
    modal: {
      close: 'বন্ধ করুন',
    },
    numberField: {
      decrement: 'হ্রাস করুন',
      increment: 'বৃদ্ধি করুন',
      roledescription: 'সংখ্যা ক্ষেত্র',
    },
    numberStepper: {
      decrement: 'হ্রাস করুন',
      increment: 'বৃদ্ধি করুন',
      roledescription: 'সংখ্যা ক্ষেত্র',
    },
    pagination: {
      next: 'পরবর্তী পৃষ্ঠা',
      nextLabel: 'পরবর্তী',
      prev: 'পূর্ববর্তী পৃষ্ঠা',
      prevLabel: 'পূর্ববর্তী',
    },
    pressableFeedback: {
      confirmed: 'নিশ্চিত হয়েছে',
      holdInstructions: 'নিশ্চিত করতে চেপে ধরুন',
    },
    promptInput: {
      attach: 'ফাইল সংযুক্ত করুন',
      edit: 'সম্পাদনা করুন',
      failed: 'উত্তর ব্যর্থ হয়েছে',
      label: 'বার্তা লেখার ঘর',
      placeholder: 'আপনি কী জানতে চান?',
      queue: 'সারিতে থাকা বার্তা',
      queued: 'বার্তা সারিতে রাখা হয়েছে',
      remove: 'সারি থেকে সরান',
      retry: 'আবার চেষ্টা করুন',
      send: 'বার্তা পাঠান',
      sendNow: 'এখনই পাঠান',
      stop: 'তৈরি বন্ধ করুন',
      stopped: 'উত্তর বন্ধ করা হয়েছে',
    },
    richTable: {
      dragColumn: 'পুনর্বিন্যাস করুন',
      noData: 'কোন তথ্য নেই',
      reorderLocked: 'সারি পুনর্বিন্যাস করতে সর্টিং ও গ্রুপিং মুছুন।',
      row: 'সারি {index}',
    },
    sheet: {
      dismiss: 'বন্ধ করুন',
    },
    sidebar: {
      close: 'সাইডবার বন্ধ করুন',
      toggle: 'টগল করুন',
    },
    spinner: {
      label: 'লোড হচ্ছে',
    },
    toast: {
      close: 'বন্ধ করুন',
    },
    toc: {
      title: 'এই পৃষ্ঠায়',
    },
  },
})
