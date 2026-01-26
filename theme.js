// Theme Switcher for Academic Art Deco Themes
(function() {
  const themes = [
    { id: 'gatsby', name: 'Gilded Gatsby' },
    { id: 'academia', name: 'Dark Academia' },
    { id: 'ivory', name: 'Ivory Institution' },
    { id: 'copper', name: 'Copper & Ink' }
  ];

  const STORAGE_KEY = 'donzheng-theme';

  // Get saved theme or default to gatsby
  function getSavedTheme() {
    return localStorage.getItem(STORAGE_KEY) || 'gatsby';
  }

  // Save theme to localStorage
  function saveTheme(themeId) {
    localStorage.setItem(STORAGE_KEY, themeId);
  }

  // Apply theme to document
  function applyTheme(themeId) {
    document.documentElement.setAttribute('data-theme', themeId);
    updateToggleButtons(themeId);
  }

  // Update toggle button states
  function updateToggleButtons(activeThemeId) {
    document.querySelectorAll('.theme-btn').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.theme === activeThemeId);
    });
  }

  // Create and inject the theme toggle UI
  function createToggleUI() {
    const container = document.createElement('div');
    container.className = 'theme-toggle-container';
    container.innerHTML = `
      <div class="toggle-header">
        <span class="toggle-label">Theme</span>
        <span class="toggle-icon">▼</span>
      </div>
      <div class="theme-options">
        ${themes.map(t => `
          <button class="theme-btn" data-theme="${t.id}">${t.name}</button>
        `).join('')}
      </div>
    `;

    document.body.appendChild(container);

    // Toggle collapse on header click
    container.querySelector('.toggle-header').addEventListener('click', () => {
      container.classList.toggle('collapsed');
    });

    // Theme button clicks
    container.querySelectorAll('.theme-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const themeId = btn.dataset.theme;
        applyTheme(themeId);
        saveTheme(themeId);
      });
    });
  }

  // Initialize on DOM ready
  function init() {
    // Apply saved theme immediately (before DOM ready to prevent flash)
    const savedTheme = getSavedTheme();
    document.documentElement.setAttribute('data-theme', savedTheme);

    // Create UI and update buttons when DOM is ready
    if (document.readyState === 'loading') {
      document.addEventListener('DOMContentLoaded', () => {
        createToggleUI();
        updateToggleButtons(savedTheme);
      });
    } else {
      createToggleUI();
      updateToggleButtons(savedTheme);
    }
  }

  init();
})();
