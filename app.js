// Safe DOM helpers
function qId(id) {
  return document.getElementById(id);
}
function qSel(sel) {
  return document.querySelector(sel);
}

// Menu toggle (safe guards)
const menuBtn = qId("menu-btn");
const navLinks = qId("nav-links");
if (menuBtn && navLinks) {
  const menuBtnIcon = menuBtn.querySelector("i");
  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    const isOpen = navLinks.classList.contains("open");
    if (menuBtnIcon)
      menuBtnIcon.setAttribute(
        "class",
        isOpen ? "ri-close-line" : "ri-menu-line"
      );
  });

  navLinks.addEventListener("click", () => {
    navLinks.classList.remove("open");
    if (menuBtnIcon) menuBtnIcon.setAttribute("class", "ri-menu-line");
  });
} else {
  console.warn("Menu or nav-links not found — skipping menu toggle");
}

// Search interaction: expand, focus, clear, submit
const navSearch = qId("nav-search") || qSel(".nav_search");
if (navSearch) {
  const searchInput = navSearch.querySelector("input");
  const searchIcon = navSearch.querySelector("span");

  // create a clear button (×) and append it; hidden by default
  const clearBtn = document.createElement("button");
  clearBtn.type = "button";
  clearBtn.textContent = "✕";
  clearBtn.className = "search-clear";
  clearBtn.style.display = "none";
  clearBtn.style.border = "none";
  clearBtn.style.background = "transparent";
  clearBtn.style.cursor = "pointer";
  clearBtn.style.marginLeft = "6px";
  if (searchInput) searchInput.insertAdjacentElement("afterend", clearBtn);

  function openSearch(focus = true) {
    navSearch.classList.add("open");
    if (focus && searchInput) searchInput.focus();
  }
  function closeSearch() {
    navSearch.classList.remove("open");
    if (searchInput) {
      searchInput.value = "";
      searchInput.blur();
    }
    clearBtn.style.display = "none";
  }

  // toggle when clicking the icon container
  if (searchIcon) {
    searchIcon.addEventListener("click", (e) => {
      e.stopPropagation();
      if (navSearch.classList.contains("open")) {
        // if input has value, keep it open, otherwise close
        if (searchInput && searchInput.value.trim() !== "") return;
        closeSearch();
      } else {
        openSearch(true);
      }
    });
  }

  // show/hide clear button based on input
  if (searchInput) {
    searchInput.addEventListener("input", () => {
      if (searchInput.value.trim() !== "") {
        clearBtn.style.display = "inline";
      } else {
        clearBtn.style.display = "none";
      }
    });

    // keyboard handling: Enter to submit, Escape to close
    searchInput.addEventListener("keydown", (e) => {
      if (e.key === "Enter") {
        const q = searchInput.value.trim();
        if (q)
          window.location.href = `products.html?q=${encodeURIComponent(q)}`;
      } else if (e.key === "Escape") {
        closeSearch();
      }
    });
  }

  // clear button behavior
  clearBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    if (searchInput) {
      searchInput.value = "";
      searchInput.focus();
    }
    clearBtn.style.display = "none";
  });

  // clicking outside closes the search if empty
  document.addEventListener("click", (e) => {
    if (!navSearch.contains(e.target) && navSearch.classList.contains("open")) {
      if (!searchInput || searchInput.value.trim() === "") closeSearch();
    }
  });
} else {
  console.warn("Search element not found — skipping search toggle");
}

// ScrollReveal setup with fallback loader and debug
const scrollRevealOption = {
  distance: "50px",
  origin: "bottom",
  duration: 1000,
  reset: true,
};

function initScrollReveal() {
  if (typeof ScrollReveal === "undefined") {
    console.warn("ScrollReveal still undefined after load attempt");
    return;
  }
  const sr = ScrollReveal(scrollRevealOption);
  sr.reveal(".header_image img", { origin: "right" });
  // Reveal the outer header_content first, then h1, then p
  sr.reveal(".header_content", {
    origin: "bottom",
    distance: "20px",
    duration: 700,
    delay: 80,
  });
  sr.reveal(".header_content h1", {
    origin: "bottom",
    distance: "20px",
    duration: 700,
    delay: 300,
  });
  sr.reveal(".header_content p", {
    origin: "bottom",
    distance: "20px",
    duration: 700,
    delay: 900,
  });
  sr.reveal(".deals_card ", {
    interval: 300,
  });
  sr.reveal(".about_image img", {
    origin: "right",
  });
  sr.reveal(".about_card ", {
    duration: 700,
    interval: 300,
    delay: 300,
  });

  console.info("ScrollReveal initialized");
}

if (typeof ScrollReveal !== "undefined") {
  initScrollReveal();
} else {
  // Try to load ScrollReveal from CDN then initialize
  const script = document.createElement("script");
  script.src = "https://unpkg.com/scrollreveal@4.0.9/dist/scrollreveal.min.js";
  script.onload = () => {
    console.info("ScrollReveal loaded from CDN");
    initScrollReveal();
  };
  script.onerror = () => console.warn("Failed to load ScrollReveal from CDN");
  document.head.appendChild(script);
}

const swiper = new Swiper(".swiper", {
  loop: false, // ❗ important
  speed: 1000,

  navigation: {
    nextEl: ".swiper-button-next",
    prevEl: ".swiper-button-prev",
  },
});
