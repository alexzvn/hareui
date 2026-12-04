import { defineLocale } from './defineLocale'

/** हिन्दी (`hi`). Keys left out fall back to English. */
export const hi = defineLocale({
  name: 'हिन्दी',
  code: 'hi',
  messages: {
    alert: {
      close: 'बंद करें',
    },
    alertDialog: {
      close: 'बंद करें',
    },
    autocomplete: {
      searchPlaceholder: 'खोजें…',
    },
    breadcrumbs: {
      label: 'ब्रेडक्रंब',
    },
    carousel: {
      dots: 'प्रदर्शित करने के लिए स्लाइड चुनें',
      goto: 'स्लाइड {slide} पर जाएं',
      next: 'अगला',
      prev: 'पिछला',
      roledescription: 'कैरोसेल',
      slide: 'स्लाइड',
    },
    chainOfThought: {
      active: 'प्रगति में:',
      done: 'पूर्ण:',
      pending: 'लंबित:',
      thinking: 'सोच रहा है…',
      thought: 'विचार',
      thoughtFor: '{duration} तक विचार किया',
    },
    chatAttachment: {
      error: 'अपलोड विफल रहा',
      failed: '{filename} का अपलोड विफल रहा',
      image: 'छवि अनुलग्नक',
      remove: '{filename} हटाएँ',
      uploaded: '{filename} अपलोड हो गया',
      uploading: '{filename} अपलोड हो रहा है',
    },
    chatConversation: {
      label: 'बातचीत',
      responseComplete: 'उत्तर पूरा हुआ',
      scrollToBottom: 'नीचे स्क्रॉल करें',
    },
    chatLoader: {
      label: 'उत्तर लोड हो रहा है',
    },
    chatMessage: {
      user: 'आपने कहा',
      assistant: 'सहायक ने कहा',
      system: 'सिस्टम ने कहा',
    },
    chatMessageActions: {
      label: 'संदेश क्रियाएँ',
      copy: 'कॉपी करें',
      copied: 'कॉपी हो गया',
      like: 'अच्छा उत्तर',
      dislike: 'खराब उत्तर',
      regenerate: 'फिर से बनाएँ',
      more: 'और क्रियाएँ',
      edit: 'संपादित करें',
      share: 'साझा करें',
    },
    chatSource: {
      source: '{count} स्रोत',
      sources: '{count} स्रोत',
    },
    chatTool: {
      approval: 'स्वीकृति आवश्यक है:',
      approve: 'स्वीकार करें',
      call: '{count} टूल कॉल',
      calls: '{count} टूल कॉल',
      denied: 'अस्वीकृत:',
      deny: 'अस्वीकार करें',
      failed: 'विफल:',
      running: 'टूल चल रहा है:',
      used: 'उपयोग किया गया टूल:',
    },
    closeButton: {
      close: 'बंद करें',
    },
    codeBlock: {
      copy: 'कोड को क्लिपबोर्ड पर कॉपी करें',
    },
    comboBox: {
      trigger: 'विकल्प दिखाएं',
    },
    commandPalette: {
      back: 'वापस',
      close: 'बंद करें',
      noData: 'कोई डेटा नहीं',
      placeholder: 'एक आदेश या खोज टाइप करें…',
      results: 'परिणाम',
    },
    dashboardSidebar: {
      close: 'साइडबार बंद करें',
    },
    dashboardSidebarCollapse: {
      collapse: 'साइडबार संकुचित करें',
      expand: 'साइडबार विस्तारित करें',
    },
    dashboardSidebarToggle: {
      close: 'साइडबार बंद करें',
      open: 'साइडबार खोलें',
    },
    dragAndDrop: {
      after: '{item} के बाद छोड़ें',
      before: '{item} से पहले छोड़ें',
      boundary: 'इस दिशा में छोड़ने के लिए और जगह नहीं है।',
      cancelled: 'छोड़ना रद्द किया गया।',
      expanded: '{item} विस्तारित हुआ।',
      handle: '{item} को खींचें',
      inside: '{item} के अंदर छोड़ें',
      instructions: 'खींचना शुरू करने के लिए Enter दबाएँ।',
      items: {
        one: '{count} आइटम',
        other: '{count} आइटम',
      },
      movedAfter: '{item} को {target} के बाद ले जाया गया।',
      movedBefore: '{item} को {target} से पहले ले जाया गया।',
      movedInside: '{item} को {target} के अंदर ले जाया गया।',
      noTarget: 'इसे छोड़ने के लिए कोई जगह नहीं है।',
      started:
        '{item} उठाया गया। जगह चुनने के लिए तीर कुंजियाँ दबाएँ, छोड़ने के लिए Enter, रद्द करने के लिए Escape।',
      startedMany: {
        one: '{count} आइटम उठाया गया। उसकी जगह चुनने के लिए तीर कुंजियाँ दबाएँ, छोड़ने के लिए Enter, रद्द करने के लिए Escape।',
        other:
          '{count} आइटम उठाए गए। उनकी जगह चुनने के लिए तीर कुंजियाँ दबाएँ, छोड़ने के लिए Enter, रद्द करने के लिए Escape।',
      },
    },
    drawer: {
      close: 'बंद करें',
    },
    dropZone: {
      removeFile: '{filename} हटाएं',
    },
    editor: {
      cantMove: 'ब्लॉक नहीं ले जाया जा सकता',
      moved: 'ब्लॉक ले जाया गया',
      movedDown: 'ब्लॉक नीचे ले जाया गया',
      movedUp: 'ब्लॉक ऊपर ले जाया गया',
    },
    editorDragHandle: {
      label: 'स्थानांतरित करने के लिए खींचें, चुनने के लिए क्लिक करें',
    },
    editorMenu: {
      commands: 'कमांड',
      loading: 'लोड हो रहा है',
      mentions: 'उल्लेख',
      noResults: 'कोई परिणाम नहीं',
      results: {
        one: '{count} परिणाम',
        other: '{count} परिणाम',
      },
    },
    error: {
      clear: 'होम पेज पर वापस जाएं',
    },
    header: {
      close: 'मेनू बंद करें',
      open: 'मेनू खोलें',
    },
    map: {
      closePopup: 'पॉपअप बंद करें',
      cooperativeGesturesMac: 'मानचित्र ज़ूम करने के लिए ⌘ + स्क्रॉल का उपयोग करें',
      cooperativeGesturesMobile: 'मानचित्र घुमाने के लिए दो उंगलियों का उपयोग करें',
      cooperativeGesturesWindows: 'मानचित्र ज़ूम करने के लिए Ctrl + स्क्रॉल का उपयोग करें',
      dragInstructions: 'मार्कर घुमाने के लिए तीर कुंजियाँ दबाएँ। इसे और दूर ले जाने के लिए Shift दबाए रखें।',
      draggableMarker: 'खींचने योग्य मार्कर',
      exitFullscreen: 'पूर्ण स्क्रीन से बाहर निकलें',
      fullscreen: 'पूर्ण स्क्रीन में जाएँ',
      label: 'मानचित्र',
      locate: 'मेरा स्थान खोजें',
      marker: 'मानचित्र मार्कर',
      popup: 'मानचित्र पॉपअप',
      resetBearing: 'दिशा को उत्तर पर रीसेट करें',
      toggleAttribution: 'श्रेय दिखाएँ या छिपाएँ',
      zoomIn: 'ज़ूम इन करें',
      zoomOut: 'ज़ूम आउट करें',
    },
    metric: {
      progress: 'प्रगति',
    },
    modal: {
      close: 'बंद करें',
    },
    numberField: {
      decrement: 'घटाना',
      increment: 'बढ़ाना',
      roledescription: 'संख्या फ़ील्ड',
    },
    numberStepper: {
      decrement: 'घटाना',
      increment: 'बढ़ाना',
      roledescription: 'संख्या फ़ील्ड',
    },
    pagination: {
      next: 'अगला पृष्ठ',
      nextLabel: 'अगला',
      prev: 'पिछला पृष्ठ',
      prevLabel: 'पिछला',
    },
    pressableFeedback: {
      confirmed: 'पुष्टि हो गई',
      holdInstructions: 'पुष्टि के लिए दबाकर रखें',
    },
    promptInput: {
      attach: 'फ़ाइल संलग्न करें',
      edit: 'संपादित करें',
      failed: 'उत्तर विफल रहा',
      label: 'संदेश इनपुट',
      placeholder: 'आप क्या जानना चाहते हैं?',
      queue: 'कतार में संदेश',
      queued: 'संदेश कतार में है',
      remove: 'कतार से हटाएँ',
      retry: 'फिर से कोशिश करें',
      send: 'संदेश भेजें',
      sendNow: 'अभी भेजें',
      stop: 'उत्पन्न करना रोकें',
      stopped: 'उत्तर रोका गया',
    },
    richTable: {
      dragColumn: 'क्रम बदलें',
      noData: 'कोई डेटा नहीं',
      reorderLocked: 'पंक्तियों का क्रम बदलने के लिए सॉर्टिंग और समूहीकरण हटाएँ।',
      row: 'पंक्ति {index}',
    },
    sheet: {
      dismiss: 'खारिज करें',
    },
    sidebar: {
      close: 'साइडबार बंद करें',
      toggle: 'टॉगल करें',
    },
    spinner: {
      label: 'लोड हो रहा है',
    },
    toast: {
      close: 'बंद करें',
    },
    toc: {
      title: 'इस पृष्ठ पर',
    },
  },
})
