
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");
  const panels = document.querySelectorAll(".tab-panel");
  const currentYear = document.getElementById("currentYear");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const themeColor = document.querySelector('meta[name="theme-color"]');

  const THEME_KEY = "techgriff_theme";

  const assistantPanel = document.getElementById("assistantPanel");
  const assistantLauncher = document.getElementById("assistantLauncher");
  const assistantClose = document.getElementById("assistantClose");
  const assistantForm = document.getElementById("assistantForm");
  const assistantInput = document.getElementById("assistantInput");
  const assistantMessages = document.getElementById("assistantMessages");
  const assistantSuggestions = document.getElementById("assistantSuggestions");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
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
        console.warn("Theme preference could not be saved.");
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

    document.addEventListener("keydown", event => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  document.addEventListener("click", event => {
    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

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

  window.addEventListener("popstate", openTabFromURL);
  window.addEventListener("hashchange", openTabFromURL);

  openTabFromURL();

  if (
    assistantPanel &&
    assistantLauncher &&
    assistantClose &&
    assistantForm &&
    assistantInput &&
    assistantMessages
  ) {
    function openAssistant() {
      assistantPanel.hidden = false;
      assistantPanel.setAttribute("aria-hidden", "false");
      assistantLauncher.setAttribute("aria-expanded", "true");

      window.setTimeout(() => {
        assistantInput.focus();
      }, 50);
    }

    function closeAssistant() {
      assistantPanel.hidden = true;
      assistantPanel.setAttribute("aria-hidden", "true");
      assistantLauncher.setAttribute("aria-expanded", "false");
      assistantLauncher.focus();
    }

    function scrollMessagesToBottom() {
      assistantMessages.scrollTop = assistantMessages.scrollHeight;
    }

    function addMessage(text, sender) {
      const message = document.createElement("div");
      message.className = `assistant-message ${sender}-message`;

      const paragraph = document.createElement("p");
      paragraph.textContent = text;

      message.appendChild(paragraph);
      assistantMessages.appendChild(message);

      scrollMessagesToBottom();
    }

    function resetInputHeight() {
      assistantInput.style.height = "auto";
      assistantInput.style.height =
        `${Math.min(assistantInput.scrollHeight, 100)}px`;
    }

    function sendMessage(messageText) {
      const message = messageText.trim();

      if (!message) return;

      addMessage(message, "user");

      assistantInput.value = "";
      resetInputHeight();

      if (assistantSuggestions) {
        assistantSuggestions.hidden = true;
      }

      addMessage(
        "The AI connection is not active yet. The chat interface is ready, and the AI backend will be connected in the next development stage.",
        "bot"
      );

      assistantInput.focus();
    }

    assistantLauncher.addEventListener("click", () => {
      if (assistantPanel.hidden) {
        openAssistant();
      } else {
        closeAssistant();
      }
    });

    assistantClose.addEventListener("click", closeAssistant);

    assistantForm.addEventListener("submit", event => {
      event.preventDefault();
      sendMessage(assistantInput.value);
    });

    assistantInput.addEventListener("input", resetInputHeight);

    assistantInput.addEventListener("keydown", event => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        assistantForm.requestSubmit();
      }
    });

    if (assistantSuggestions) {
      assistantSuggestions.querySelectorAll("[data-question]").forEach(
        button => {
          button.addEventListener("click", () => {
            const question = button.getAttribute("data-question");

            if (question) {
              sendMessage(question);
            }
          });
        }
      );
    }

    document.addEventListener("keydown", event => {
      if (event.key === "Escape" && !assistantPanel.hidden) {
        closeAssistant();
      }
    });
  }
});
