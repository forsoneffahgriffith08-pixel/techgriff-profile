
document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");
  const currentYear = document.getElementById("currentYear");
  const panels = document.querySelectorAll(".tab-panel");

  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  function closeMenu() {

    if (!menuToggle || !navLinks) return;

    navLinks.classList.remove("open");

    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");

  }

  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen = navLinks.classList.toggle("open");

      menuToggle.setAttribute(
        "aria-expanded",
        String(isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Close navigation" : "Open navigation"
      );

    });

    document.addEventListener("click", event => {

      const clickedInside =
        navLinks.contains(event.target) ||
        menuToggle.contains(event.target);

      if (!clickedInside) {
        closeMenu();
      }

    });

    document.addEventListener("keydown", event => {

      if (event.key === "Escape") {
        closeMenu();
      }

    });

  }

  function openTab(tabId, updateURL = false) {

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

      panel.setAttribute(
        "aria-hidden",
        String(!isSelected)
      );

    });

    navItems.forEach(link => {

      const isActive =
        link.getAttribute("href") === `#${tabId}`;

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

  document.addEventListener("click", event => {

    const link = event.target.closest('a[href^="#"]');

    if (!link) return;

    const tabId = link.getAttribute("href").substring(1);
    const targetPanel = document.getElementById(tabId);

    if (
      targetPanel &&
      targetPanel.classList.contains("tab-panel")
    ) {

      event.preventDefault();
      openTab(tabId, true);

    }

  });

  function openTabFromURL() {

    const tabId = window.location.hash.substring(1);

    if (tabId) {

      const panel = document.getElementById(tabId);

      if (
        panel &&
        panel.classList.contains("tab-panel")
      ) {

        openTab(tabId, false);
        return;

      }

    }

    openTab("home", false);

  }

  window.addEventListener("popstate", openTabFromURL);
  window.addEventListener("hashchange", openTabFromURL);

  openTabFromURL();

});
