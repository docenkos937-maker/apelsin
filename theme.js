(() => {
  'use strict';
  const system = matchMedia('(prefers-color-scheme: dark)');
  const choices = ['auto', 'light', 'dark'];
  const key = 'apelsin-theme';
  let choice = 'auto';
  try {
    const saved = localStorage.getItem(key);
    if (choices.includes(saved)) choice = saved;
  } catch {}
  const apply = () => {
    const theme = choice === 'auto' ? (system.matches ? 'dark' : 'light') : choice;
    document.documentElement.dataset.theme = theme;
    document.querySelector('meta[name="theme-color"]').content = theme === 'dark' ? '#1C1C1E' : '#FAF8F6';
  };
  system.addEventListener('change', apply);
  apply();
  window.apelsinTheme = {
    get choice() { return choice; },
    set(value) {
      if (!choices.includes(value)) return;
      choice = value;
      try { localStorage.setItem(key, choice); } catch {}
      apply();
    },
  };
})();
