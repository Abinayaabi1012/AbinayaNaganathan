document.addEventListener("DOMContentLoaded", () => {
  // ===== Certifications Scroll =====
  const certScrollContainer = document.querySelector(".certifications-scroll");
  if (certScrollContainer) {
    let isDragging = false;
    let startX;
    let scrollStart;

    const startDrag = (x) => {
      isDragging = true;
      startX = x - certScrollContainer.offsetLeft;
      scrollStart = certScrollContainer.scrollLeft;
      certScrollContainer.style.cursor = "grabbing";
    };

    const doDrag = (x) => {
      if (!isDragging) return;
      const xMove = x - certScrollContainer.offsetLeft;
      certScrollContainer.scrollLeft = scrollStart - (xMove - startX);
    };

    const stopDrag = () => {
      isDragging = false;
      certScrollContainer.style.cursor = "grab";
    };

    // Mouse events
    certScrollContainer.addEventListener("mousedown", (e) => startDrag(e.pageX));
    certScrollContainer.addEventListener("mousemove", (e) => doDrag(e.pageX));
    certScrollContainer.addEventListener("mouseup", stopDrag);
    certScrollContainer.addEventListener("mouseleave", stopDrag);

    // Touch events
    certScrollContainer.addEventListener("touchstart", (e) => startDrag(e.touches[0].pageX));
    certScrollContainer.addEventListener("touchmove", (e) => doDrag(e.touches[0].pageX));
    certScrollContainer.addEventListener("touchend", stopDrag);
  }

  // ===== Smooth Scroll & Active Link Highlight =====
  const navLinksAll = document.querySelectorAll(".nav-links a");
  navLinksAll.forEach(link => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        window.scrollTo({ top: target.offsetTop, behavior: "smooth" });
      }
    });
  });

  // ===== Mobile Menu =====
  const menuToggle = document.getElementById("menu-toggle");
  const navLinksContainer = document.querySelector(".nav-links");
  const overlay = document.getElementById("overlay");

  if (menuToggle && navLinksContainer && overlay) {
    menuToggle.addEventListener("click", () => {
      const isActive = menuToggle.classList.toggle("active");
      navLinksContainer.classList.toggle("show");
      overlay.classList.toggle("show");
      menuToggle.setAttribute("aria-expanded", isActive);
    });

    overlay.addEventListener("click", () => {
      menuToggle.classList.remove("active");
      navLinksContainer.classList.remove("show");
      overlay.classList.remove("show");
      menuToggle.setAttribute("aria-expanded", "false");
    });

    // Close menu when clicking a link
    navLinksAll.forEach(link => {
      link.addEventListener("click", () => {
        menuToggle.classList.remove("active");
        navLinksContainer.classList.remove("show");
        overlay.classList.remove("show");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // ===== Scroll Events (Optimized in One Listener) =====
  const sections = document.querySelectorAll("section");
  const header = document.querySelector(".header");

  window.addEventListener("scroll", () => {
    const scrollY = window.scrollY;

    // Highlight active nav link
    sections.forEach(section => {
      if (
        scrollY >= section.offsetTop - 50 &&
        scrollY < section.offsetTop + section.offsetHeight
      ) {
        navLinksAll.forEach(link => link.classList.remove("active"));
        const activeLink = document.querySelector(`.nav-links a[href="#${section.id}"]`);
        if (activeLink) activeLink.classList.add("active");
      }
    });

    // Navbar shrink
    if (header) {
      header.classList.toggle("scrolled", scrollY > 50);
    }
  });
});
