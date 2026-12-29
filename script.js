
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const currentYear = document.getElementById("currentYear");

  const assistantPanel = document.getElementById("assistantPanel");
  const assistantLauncher = document.getElementById("assistantLauncher");
  const assistantClose = document.getElementById("assistantClose");
  const assistantForm = document.getElementById("assistantForm");
  const assistantInput = document.getElementById("assistantInput");
  const assistantMessages = document.getElementById("assistantMessages");
  const assistantSuggestions = document.getElementById("assistantSuggestions");
  const assistantSend = document.getElementById("assistantSend");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  function closeMenu() {
    if (!menuToggle || !navLinks) return;

    menuToggle.classList.remove("active");
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  }

  if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", (event) => {
      event.stopPropagation();

      const isOpen = navLinks.classList.toggle("active");

      menuToggle.classList.toggle("active", isOpen);
      menuToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("click", (event) => {
      if (
        !navLinks.contains(event.target) &&
        !menuToggle.contains(event.target)
      ) {
        closeMenu();
      }
    });
  }

  window.openTab = function (tabName) {
    const tabContents = document.querySelectorAll(".tab-content");
    const navItems = document.querySelectorAll(".nav-link");

    tabContents.forEach((tab) => {
      tab.classList.remove("active");
    });

    navItems.forEach((item) => {
      item.classList.remove("active");
    });

    const selectedTab = document.getElementById(tabName);

    if (selectedTab) {
      selectedTab.classList.add("active");
    }

    const selectedNav = document.querySelector(
      `.nav-link[data-tab="${tabName}"]`
    );

    if (selectedNav) {
      selectedNav.classList.add("active");
    }

    if (history.replaceState) {
      history.replaceState(null, "", `#${tabName}`);
    }

    closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  function activateTabFromHash() {
    const tabName = window.location.hash.replace("#", "");

    if (tabName && document.getElementById(tabName)) {
      const tabContents = document.querySelectorAll(".tab-content");
      const navItems = document.querySelectorAll(".nav-link");

      tabContents.forEach((tab) => tab.classList.remove("active"));
      navItems.forEach((item) => item.classList.remove("active"));

      document.getElementById(tabName).classList.add("active");

      const selectedNav = document.querySelector(
        `.nav-link[data-tab="${tabName}"]`
      );

      if (selectedNav) {
        selectedNav.classList.add("active");
      }
    }
  }

  window.addEventListener("hashchange", activateTabFromHash);
  window.addEventListener("popstate", activateTabFromHash);

  const savedTheme = localStorage.getItem("techgriff_theme");

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);

    if (themeIcon) {
      themeIcon.textContent = theme === "light" ? "☀" : "☾";
    }

    if (themeToggle) {
      themeToggle.setAttribute(
        "aria-label",
        theme === "light" ? "Switch to dark mode" : "Switch to light mode"
      );
    }

    const themeMeta = document.querySelector(
      'meta[name="theme-color"]'
    );

    if (themeMeta) {
      themeMeta.setAttribute(
        "content",
        theme === "light" ? "#f5f6f8" : "#0b0d12"
      );
    }
  }

  applyTheme(savedTheme || "dark");

  if (themeToggle) {
    themeToggle.addEventListener("click", () => {
      const currentTheme =
        document.documentElement.getAttribute("data-theme") || "dark";

      const newTheme =
        currentTheme === "dark" ? "light" : "dark";

      applyTheme(newTheme);
      localStorage.setItem("techgriff_theme", newTheme);
    });
  }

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

    function showConnectionNotice() {
      addMessage(
        "The AI connection is not active yet. The chat interface is ready, and the AI backend will be connected in the next development stage.",
        "bot"
      );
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

      showConnectionNotice();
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

    assistantForm.addEventListener("submit", (event) => {
      event.preventDefault();
      sendMessage(assistantInput.value);
    });

    assistantInput.addEventListener("input", resetInputHeight);

    assistantInput.addEventListener("keydown", (event) => {
      if (event.key === "Enter" && !event.shiftKey) {
        event.preventDefault();
        assistantForm.requestSubmit();
      }
    });

    if (assistantSuggestions) {
      assistantSuggestions.querySelectorAll("[data-question]").forEach(
        (button) => {
          button.addEventListener("click", () => {
            const question = button.getAttribute("data-question");

            if (question) {
              sendMessage(question);
            }
          });
        }
      );
    }

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !assistantPanel.hidden) {
        closeAssistant();
      }
    });
  }
});
