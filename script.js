document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");
  const panels = document.querySelectorAll(".tab-panel");

  const startYear = document.getElementById("startYear");
  const yearRange = document.getElementById("yearRange");

  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const assistantLauncher = document.getElementById("assistantLauncher");
  const assistantView = document.getElementById("assistantView");
  const assistantBack = document.getElementById("assistantBack");
  const assistantFrame = document.getElementById("assistantFrame");

  const THEME_KEY = "techgriff_theme";
  const ASSISTANT_STATE = "techGriffAssistantOpen";
  const DEVELOPED_YEAR = 2026;

  let assistantOpen = false;

  const currentYear = new Date().getFullYear();

  if (startYear && yearRange) {
    startYear.textContent = DEVELOPED_YEAR;
    yearRange.textContent =
      currentYear > DEVELOPED_YEAR ? `–${currentYear}` : "";
  }

  function applyTheme(theme, savePreference = true) {
    const selectedTheme = theme === "light" ? "light" : "dark";

    document.documentElement.setAttribute("data-theme", selectedTheme);

    if (themeIcon) {
      themeIcon.textContent = selectedTheme === "dark" ? "☀" : "☾";
    }

    if (themeToggle) {
      const nextTheme = selectedTheme === "dark" ? "light" : "dark";
      const label = `Switch to ${nextTheme} theme`;

      themeToggle.setAttribute("aria-label", label);
      themeToggle.setAttribute("title", label);
    }

    if (themeColor) {
      themeColor.setAttribute(
        "content",
        selectedTheme === "dark" ? "#0b0d12" : "#f5f6f8"
      );
    }

    if (savePreference) {
      try {
        localStorage.setItem(THEME_KEY, selectedTheme);
      } catch (error) {
        return;
      }
    }
  }

  let savedTheme = "dark";

  try {
    const storedTheme = localStorage.getItem(THEME_KEY);

    if (storedTheme === "light" || storedTheme === "dark") {
      savedTheme = storedTheme;
    }
  } catch (error) {
    savedTheme = "dark";
  }

  applyTheme(savedTheme, false);

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme =
        document.documentElement.getAttribute("data-theme") || "dark";

      applyTheme(currentTheme === "dark" ? "light" : "dark");
    });
  }

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

  function openTab(tabId, updateURL = true) {
    const selectedPanel = document.getElementById(tabId);

    if (
      !selectedPanel ||
      !selectedPanel.classList.contains("tab-panel")
    ) {
      return;
    }

    panels.forEach(panel => {
      const isSelected = panel.id === tabId;

      panel.hidden = !isSelected;
      panel.setAttribute("aria-hidden", String(!isSelected));
    });

    navItems.forEach(link => {
      const isActive = link.getAttribute("href") === `#${tabId}`;

      link.classList.toggle("active", isActive);

      if (isActive) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });

    if (updateURL) {
      const newHash = `#${tabId}`;

      if (window.location.hash !== newHash) {
        window.history.pushState(null, "", newHash);
      }
    }

    closeMenu();

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });
  }

  function showAssistant() {
    if (!assistantView || assistantOpen) return;

    assistantOpen = true;

    assistantView.hidden = false;
    assistantView.setAttribute("aria-hidden", "false");

    document.body.classList.add("assistant-open");

    closeMenu();

    if (assistantLauncher) {
      assistantLauncher.setAttribute("aria-expanded", "true");
    }
  }

  function hideAssistant(restoreFocus = true) {
    if (!assistantView || !assistantOpen) return;

    assistantOpen = false;

    assistantView.hidden = true;
    assistantView.setAttribute("aria-hidden", "true");

    document.body.classList.remove("assistant-open");

    if (assistantLauncher) {
      assistantLauncher.setAttribute("aria-expanded", "false");

      if (restoreFocus) {
        assistantLauncher.focus({ preventScroll: true });
      }
    }

    if (assistantFrame) {
      assistantFrame.src = assistantFrame.src;
    }
  }

  function openAssistant() {
    if (!assistantView || assistantOpen) return;

    window.history.pushState(
      {
        ...(window.history.state || {}),
        [ASSISTANT_STATE]: true
      },
      "",
      window.location.href
    );

    showAssistant();
  }

  function closeAssistant() {
    if (!assistantOpen) return;

    if (window.history.state?.[ASSISTANT_STATE]) {
      window.history.back();
    } else {
      hideAssistant();
    }
  }

  if (assistantLauncher) {
    assistantLauncher.addEventListener("click", openAssistant);
  }

  if (assistantBack) {
    assistantBack.addEventListener("click", closeAssistant);
  }

  document.addEventListener("keydown", event => {
    if (event.key === "Escape") {
      closeMenu();

      if (assistantOpen) {
        closeAssistant();
      }
    }
  });

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", event => {
      event.stopPropagation();

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));
      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );
    });

    document.addEventListener("click", event => {
      const clickedInsideMenu =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInsideMenu) {
        closeMenu();
      }
    });
  }

  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');

    if (!link || assistantOpen) return;

    const tabId = link.getAttribute("href").slice(1);
    const targetPanel = document.getElementById(tabId);

    if (
      targetPanel &&
      targetPanel.classList.contains("tab-panel")
    ) {
      event.preventDefault();
      openTab(tabId);
    }
  });

  function openTabFromURL() {
    const tabId = window.location.hash.slice(1);

    if (
      tabId &&
      document.getElementById(tabId)?.classList.contains("tab-panel")
    ) {
      openTab(tabId, false);
    } else {
      openTab("home", false);
    }
  }

  window.addEventListener("popstate", event => {
    if (event.state?.[ASSISTANT_STATE]) {
      showAssistant();
      return;
    }

    hideAssistant();

    openTabFromURL();
  });

  window.addEventListener("hashchange", () => {
    if (!assistantOpen) {
      openTabFromURL();
    }
  });

  openTabFromURL();

  if (window.history.state?.[ASSISTANT_STATE]) {
    showAssistant();
  }
});
