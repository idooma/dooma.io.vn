(() => {
  const STORAGE_KEY = 'dooma_lang';
  const root = document.documentElement;

  const normalizeLang = (value) => (value === 'vi' || value === 'en' ? value : null);

  const getInitialLang = () => {
    const params = new URLSearchParams(window.location.search);
    const fromQuery = normalizeLang(params.get('lang'));
    if (fromQuery) return fromQuery;

    try {
      const fromStorage = normalizeLang(localStorage.getItem(STORAGE_KEY));
      if (fromStorage) return fromStorage;
    } catch {
      // Ignore storage access errors in restricted browsing contexts
    }

    return navigator.language && navigator.language.toLowerCase().startsWith('vi')
      ? 'vi'
      : 'en';
  };

  const applyLanguage = (lang, persist = true) => {
    const active = normalizeLang(lang) || 'en';
    root.dataset.activeLang = active;
    root.setAttribute('lang', active);

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, active);
      } catch {
        // Ignore storage write errors
      }
    }

    document.querySelectorAll('[data-lang-btn]').forEach((button) => {
      const isSelected = button.dataset.langBtn === active;
      button.setAttribute('aria-pressed', String(isSelected));
    });
  };

  document.addEventListener('DOMContentLoaded', () => {
    applyLanguage(getInitialLang(), false);

    document.querySelectorAll('[data-lang-btn]').forEach((button) => {
      button.addEventListener('click', () => {
        applyLanguage(button.dataset.langBtn, true);
      });
    });

    const menuToggle = document.querySelector('[data-menu-toggle]');
    const nav = document.getElementById('primary-nav');

    if (menuToggle && nav) {
      menuToggle.addEventListener('click', () => {
        const expanded = menuToggle.getAttribute('aria-expanded') === 'true';
        menuToggle.setAttribute('aria-expanded', String(!expanded));
        nav.classList.toggle('is-open', !expanded);
      });
    }
  });
})();
