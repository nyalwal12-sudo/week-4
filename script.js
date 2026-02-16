/**
 * script.js
 * Handles language detection and RTL (Right-to-Left) mode switching.
 * When users select a language, the page dynamically applies the correct text direction
 * and updates the HTML lang attribute for proper accessibility and styling.
 */

// Initialize language on page load
document.addEventListener('DOMContentLoaded', function() {
  const langSelector = document.getElementById('lang-selector');
  
  // Load saved language preference from browser storage
  const savedLanguage = localStorage.getItem('pageLanguage') || 'en';
  langSelector.value = savedLanguage;
  applyLanguageAndRTL(savedLanguage);
  
  // Listen for language changes
  langSelector.addEventListener('change', function(event) {
    const selectedLanguage = event.target.value;
    
    // Save preference to browser storage
    localStorage.setItem('pageLanguage', selectedLanguage);
    
    // Apply language and RTL mode
    applyLanguageAndRTL(selectedLanguage);
  });
});

/**
 * Apply language setting and update page direction (LTR/RTL)
 * @param {string} language - Language code ('en' for English, 'ar' for Arabic)
 */
function applyLanguageAndRTL(language) {
  const htmlElement = document.querySelector('html');
  
  // Define language settings: language code, page direction, and lang attribute
  const languageSettings = {
    en: {
      dir: 'ltr',      // Left-to-Right for English
      lang: 'en',      // HTML lang attribute
      name: 'English'
    },
    ar: {
      dir: 'rtl',      // Right-to-Left for Arabic
      lang: 'ar',      // HTML lang attribute
      name: 'العربية'  // Arabic name for Arabic
    }
  };
  
  // Get settings for selected language, default to English if not found
  const settings = languageSettings[language] || languageSettings['en'];
  
  // Update HTML element with language and direction
  htmlElement.setAttribute('lang', settings.lang);
  htmlElement.setAttribute('dir', settings.dir);
  
  // Log change for debugging (optional)
  console.log(`Language changed to: ${settings.name} (${settings.dir.toUpperCase()})`);
  
  // Dispatch custom event so other scripts can react to language changes
  const event = new CustomEvent('languageChanged', {
    detail: { language: language, direction: settings.dir }
  });
  document.dispatchEvent(event);
}
