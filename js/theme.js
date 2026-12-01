/* ==========================================================================
   THEME CONTROLLER (Dark & Light Mode with localStorage & OS Preference)
   ========================================================================== */

(function () {
  const STORAGE_KEY = 'rb-theme';
  const root = document.documentElement;
  const toggleBtn = document.getElementById('theme-toggle');
  const metaThemeColor = document.getElementById('meta-theme-color');

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);

    if (metaThemeColor) {
      metaThemeColor.setAttribute('content', theme === 'dark' ? '#0A1526' : '#F4F7FB');
    }

    if (toggleBtn) {
      const isDark = theme === 'dark';
      toggleBtn.setAttribute('aria-pressed', String(isDark));
      toggleBtn.setAttribute(
        'aria-label',
        isDark ? 'Switch to light theme' : 'Switch to dark theme'
      );
    }

    if (persist) {
      try {
        localStorage.setItem(STORAGE_KEY, theme);
      } catch (e) {
        // Ignore storage errors in restricted browsing modes
      }
    }
  }

  function getPreferredTheme() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved === 'dark' || saved === 'light') return saved;
    } catch (e) {
      // Ignore storage errors
    }

    const prefersDark =
      window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
    return prefersDark ? 'dark' : 'light';
  }

  // Initialize state on load
  applyTheme(getPreferredTheme(), false);

  if (toggleBtn) {
    toggleBtn.addEventListener('click', function () {
      const current = root.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      const next = current === 'dark' ? 'light' : 'dark';
      applyTheme(next, true);
    });
  }

  // Listen to OS theme changes if user hasn't manually chosen a theme
  if (window.matchMedia) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleOsChange = function (event) {
      try {
        if (!localStorage.getItem(STORAGE_KEY)) {
          applyTheme(event.matches ? 'dark' : 'light', false);
        }
      } catch (e) {
        applyTheme(event.matches ? 'dark' : 'light', false);
      }
    };

    if (typeof mediaQuery.addEventListener === 'function') {
      mediaQuery.addEventListener('change', handleOsChange);
    }
  }
})();
