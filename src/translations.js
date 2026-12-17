export const UI_TEXT = {
  en: {
    forExamApplication: "For your exam application",
    heroTitle: "Your exam photo.",
    heroAccent: "Perfectly sized.",
    heroDescription: "Make your photo and signature fit your exam form.",
    searchPlaceholder: "Type your exam name",
    showExam: "Show my exam",
    examsFound: "{count} exam(s) found",
    noExamFound: "No exam found",
    popularExams: "Popular exams",
    chooseExam: "Choose your exam",
    seeAll: "See all exams",
    photoTools: "Photo tools",
    makePhotoFit: "Make a photo fit your size",
    addPhotoChoose: "Add a photo and choose the size you need.",
    loading: "Loading your exam list...",
    loadError: "We couldn't load the exam list.",
    requestExam: "Can't find your exam?",
    requestExamAction: "Request it",
    requestTitle: "Request an exam",
    requestDescription: "Tell us the exam name. We will review it for the exam list.",
    examName: "Exam name",
    email: "Email (optional)",
    sendRequest: "Send request",
    requestSent: "Request sent. Thank you.",
    requestError: "We couldn't send the request. Please try again.",
    close: "Close",
    home: "Home",
    allExams: "All exams",
    language: "हिंदी",
    footer: "Easy photo help for exam forms.",
    footerNote: "Exam rules are shown for easy reference.",
  },
  hi: {
    forExamApplication: "आपकी परीक्षा आवेदन के लिए",
    heroTitle: "आपकी परीक्षा फोटो.",
    heroAccent: "सही आकार में.",
    heroDescription: "अपनी फोटो और हस्ताक्षर परीक्षा फॉर्म के अनुसार तैयार करें.",
    searchPlaceholder: "अपनी परीक्षा का नाम लिखें",
    showExam: "मेरी परीक्षा दिखाएँ",
    examsFound: "{count} परीक्षा मिली",
    noExamFound: "कोई परीक्षा नहीं मिली",
    popularExams: "लोकप्रिय परीक्षाएँ",
    chooseExam: "अपनी परीक्षा चुनें",
    seeAll: "सभी परीक्षाएँ देखें",
    photoTools: "फोटो टूल्स",
    makePhotoFit: "फोटो को अपने आकार में बनाएं",
    addPhotoChoose: "फोटो जोड़ें और ज़रूरी आकार चुनें.",
    loading: "परीक्षा सूची लोड हो रही है...",
    loadError: "परीक्षा सूची लोड नहीं हो सकी.",
    requestExam: "आपकी परीक्षा नहीं मिली?",
    requestExamAction: "परीक्षा माँगें",
    requestTitle: "परीक्षा का अनुरोध करें",
    requestDescription: "परीक्षा का नाम बताएं। हम इसे परीक्षा सूची में जोड़ने की जाँच करेंगे.",
    examName: "परीक्षा का नाम",
    email: "ईमेल (वैकल्पिक)",
    sendRequest: "अनुरोध भेजें",
    requestSent: "अनुरोध भेज दिया गया। धन्यवाद.",
    requestError: "अनुरोध भेजा नहीं जा सका. कृपया फिर कोशिश करें.",
    close: "बंद करें",
    home: "होम",
    allExams: "सभी परीक्षाएँ",
    language: "English",
    footer: "परीक्षा फॉर्म के लिए आसान फोटो मदद.",
    footerNote: "परीक्षा के नियम आसान समझ के लिए दिए गए हैं.",
  },
};

export function getText(language, key, vars = {}) {
  let text = UI_TEXT[language]?.[key] || UI_TEXT.en[key] || key;
  Object.entries(vars).forEach(([name, value]) => {
    text = text.replace(`{${name}}`, String(value));
  });
  return text;
}

export function getExamName(exam, language) {
  if (language === "hi") {
    return exam.hindiName || exam.name;
  }
  return exam.name;
}

export function getExamFullName(exam, language) {
  if (language === "hi") {
    return exam.hindiFullName || exam.fullName;
  }
  return exam.fullName;
}
