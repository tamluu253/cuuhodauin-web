'use client';

import { useEffect } from 'react';

export default function GoogleTranslate() {
  useEffect(() => {
    // Only load Google Translate widget when user actively selected a non-Vietnamese language
    // Prevents ~250KB third-party JS overhead for Googlebot & Vietnamese visitors (boosts Core Web Vitals)
    const match = document.cookie.match(/googtrans=\/vi\/([^;]+)/);
    const activeLang = match?.[1];
    if (!activeLang || activeLang === 'vi') {
      return;
    }

    if (document.getElementById('google-translate-script')) {
      return;
    }

    (window as any).googleTranslateElementInit = () => {
      if ((window as any).google?.translate?.TranslateElement) {
        new (window as any).google.translate.TranslateElement(
          {
            pageLanguage: 'vi',
            includedLanguages: 'vi,en,zh-CN,ja,km,ko,lo,th',
            autoDisplay: false,
          },
          'google_translate_element'
        );
      }
    };

    const addScript = document.createElement('script');
    addScript.id = 'google-translate-script';
    addScript.async = true;
    addScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(addScript);
  }, []);

  return <div id="google_translate_element" className="hidden" />;
}
