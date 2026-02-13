// ===== MENU DE NAVEGAÇÃO MOBILE =====
(function () {
  "use strict";

  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");

  if (navToggle && navMenu) {
    // Abrir/fechar menu mobile
    navToggle.addEventListener("click", function () {
      navMenu.classList.toggle("active");

      // Alternar ícone
      const icon = navToggle.querySelector("i");
      if (navMenu.classList.contains("active")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });

    // Fechar menu ao clicar em um link
    navLinks.forEach((link) => {
      link.addEventListener("click", function () {
        navMenu.classList.remove("active");
        const icon = navToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      });
    });

    // Fechar menu ao redimensionar para desktop
    window.addEventListener("resize", function () {
      if (window.innerWidth > 768) {
        navMenu.classList.remove("active");
        const icon = navToggle.querySelector("i");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  }
})();

// ===== DESTACAR LINK ATIVO NO MENU =====
(function () {
  "use strict";

  const sections = document.querySelectorAll("section[id]");
  const navLinks = document.querySelectorAll(".nav-link");

  function highlightActiveLink() {
    let scrollPosition = window.scrollY + 100;

    sections.forEach((section) => {
      const sectionTop = section.offsetTop;
      const sectionHeight = section.offsetHeight;
      const sectionId = section.getAttribute("id");

      if (
        scrollPosition >= sectionTop &&
        scrollPosition < sectionTop + sectionHeight
      ) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${sectionId}`) {
            link.classList.add("active");
          }
        });
      }
    });
  }

  window.addEventListener("scroll", highlightActiveLink);
  window.addEventListener("load", highlightActiveLink);
})();

// ===== CARROSSEL DE TRANSFORMAÇÕES - VERSÃO CORRIGIDA =====
(function () {
  "use strict";

  const track = document.querySelector(".transformacoes .carousel-track");
  const items = document.querySelectorAll(".transformacoes .carousel-item");
  const prevBtn = document.querySelector(".transformacoes .carousel-btn.prev");
  const nextBtn = document.querySelector(".transformacoes .carousel-btn.next");

  if (!track || items.length === 0) return;

  let currentIndex = 0;
  let autoPlayInterval;

  // FUNÇÃO DECLARADA PRIMEIRO (correto!)
  function getVisibleCount() {
    if (window.innerWidth <= 600) return 1;
    if (window.innerWidth <= 900) return 2;
    return 3;
  }

  function updateCarousel() {
    const visibleCount = getVisibleCount();
    const maxIndex = Math.max(0, items.length - visibleCount);
    if (currentIndex > maxIndex) currentIndex = 0;

    const itemWidth = items[0].getBoundingClientRect().width;
    const moveAmount = (itemWidth + 20) * currentIndex;
    track.style.transform = `translateX(-${moveAmount}px)`;
  }

  function nextSlide() {
    const visibleCount = getVisibleCount();
    if (currentIndex < items.length - visibleCount) {
      currentIndex++;
    } else {
      currentIndex = 0;
    }
    updateCarousel();
  }

  function prevSlide() {
    const visibleCount = getVisibleCount(); // Agora funciona!
    if (currentIndex > 0) {
      currentIndex--;
    } else {
      currentIndex = items.length - visibleCount;
    }
    updateCarousel();
  }

  function startAutoPlay() {
    if (autoPlayInterval) clearInterval(autoPlayInterval);
    autoPlayInterval = setInterval(nextSlide, 3000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  // Event listeners
  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      stopAutoPlay();
      prevSlide();
      startAutoPlay();
    });
  }

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      stopAutoPlay();
      nextSlide();
      startAutoPlay();
    });
  }

  if (track) {
    track.addEventListener("mouseenter", stopAutoPlay);
    track.addEventListener("mouseleave", startAutoPlay);
  }

  // Resize com debounce
  let resizeTimeout;
  window.addEventListener("resize", () => {
    clearTimeout(resizeTimeout);
    resizeTimeout = setTimeout(updateCarousel, 200);
  });

  // Inicializar
  setTimeout(() => {
    updateCarousel();
    startAutoPlay();
  }, 100);
})();

// ===== ANIMAÇÃO DE ENTRADA PARA CARDS (VERSÃO ÚNICA) =====
(function () {
  "use strict";

  // CORRIGIDO: .transform-img em vez de .transform-card
  const animatedElements = document.querySelectorAll(
    ".transform-img, .plan-card, .mentorship-box, .faq-item",
  );

  const observerOptions = {
    threshold: 0.2,
    rootMargin: "0px 0px -50px 0px",
  };

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  }, observerOptions);

  animatedElements.forEach((element) => {
    element.style.opacity = "0";
    element.style.transform = "translateY(30px)";
    element.style.transition = "opacity 0.6s ease, transform 0.6s ease";
    observer.observe(element);
  });
})();

// ===== GARANTIR QUE TODOS OS LINKS EXTERNOS ABRAM EM NOVA GUIA =====
(function () {
  "use strict";

  const externalLinks = document.querySelectorAll(
    ".btn-cta, .social-links a, .nav-social a, .whatsapp-float",
  );

  externalLinks.forEach((link) => {
    if (
      link.href &&
      (link.href.startsWith("http") || link.href.startsWith("https"))
    ) {
      link.setAttribute("target", "_blank");
      link.setAttribute("rel", "noopener noreferrer");
    }
  });
})();
