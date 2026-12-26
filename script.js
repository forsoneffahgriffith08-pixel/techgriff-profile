document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-links a");
  const currentYear = document.getElementById("currentYear");

  // Dynamic copyright year
  if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
  }

  // Mobile navigation
  function closeMenu() {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  }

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

  // Close menu after clicking a navigation link
  navItems.forEach(link => {

    link.addEventListener("click", () => {
      closeMenu();
    });

  });

  // Close menu when tapping outside navigation
  document.addEventListener("click", event => {

    const clickedInside =
      navLinks.contains(event.target) ||
      menuToggle.contains(event.target);

    if (!clickedInside) {
      closeMenu();
    }

  });

  // Highlight active navigation section
  const sections = document.querySelectorAll("main section[id]");

  const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

      if (entry.isIntersecting) {

        const activeId = entry.target.id;

        navItems.forEach(link => {

          const isActive =
            link.getAttribute("href") === `#${activeId}`;

          link.classList.toggle("active", isActive);

        });

      }

    });

  }, {
    rootMargin: "-35% 0px -55% 0px"
  });

  sections.forEach(section => {
    observer.observe(section);
  });

});

