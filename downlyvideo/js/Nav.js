const languages = [
  { code: 'en', name: 'English', flag: 'us' },
  { code: 'ar', name: 'العربية', flag: 'sy' },
  { code: 'tr', name: 'Türkçe', flag: 'tr' },
  { code: 'ja', name: '日本語', flag: 'jp' },
  { code: 'zh', name: '中文', flag: 'cn' },
  { code: 'ru', name: 'Русский', flag: 'ru' },
  { code: 'fr', name: 'Français', flag: 'fr' },
  { code: 'es', name: 'Español', flag: 'es' },
  { code: 'it', name: 'Italiano', flag: 'it' },
  { code: 'de', name: 'Deutsch', flag: 'de' },
  { code: 'pt', name: 'Português', flag: 'pt' },
  { code: 'ko', name: '한국어', flag: 'kr' },
  { code: 'ur', name: 'اردو', flag: 'pk' },
  { code: 'hi', name: 'हिन्दी', flag: 'in' },
  { code: 'ku', name: 'Kurdî', flag: 'iq' }
];

function renderLanguageLists() {
  document.querySelectorAll('.lang-list').forEach(list => {
    list.innerHTML = languages.map(lang => `
      <li class="border-bottom lung d-flex align-items-center justify-content-between p-2"
          data-lang="${lang.code}">
        <span>${lang.name}</span>
        <img src="https://flagcdn.com/w20/${lang.flag}.png" width="20">
      </li>
    `).join('');
  });

  document.querySelectorAll('[data-lang]').forEach(item => {
    item.addEventListener('click', () => {
      changeLanguage(item.dataset.lang);
    });
  });
}

function changeLanguage(langCode) {
  localStorage.setItem("lang", langCode);
  updateLangUI(langCode);
}
function updateLangUI(langCode) {
  // 1. تحديث اسم اللغة في القائمة (EN, AR...)
  document.querySelectorAll('.current-lang-label')
    .forEach(el => el.textContent = langCode.toUpperCase());

  // 2. تغيير اتجاه الصفحة (RTL للعربي والكردي والاردو)
  const isRTL = ['ar', 'ur', 'ku'].includes(langCode);
  document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
  document.documentElement.lang = langCode;
  if (typeof translations !== 'undefined') {
    document.querySelectorAll('[data-i18n]').forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (translations[langCode] && translations[langCode][key]) {
        el.innerText = translations[langCode][key];
      }
    });
  }
}
function setupActiveLinks() {
  const navLinks = document.querySelectorAll('.nav-link');
  const activeKey = sessionStorage.getItem("activekey") || "Home";

  navLinks.forEach(link => {
    link.classList.toggle('active', link.dataset.i18n === activeKey);

    link.addEventListener('click', () => {
      sessionStorage.setItem("activekey", link.dataset.i18n);
    });
  });
}

function initNavbar() {
  renderLanguageLists();
  setupActiveLinks();
  updateLangUI(localStorage.getItem("lang") || "en");
}
