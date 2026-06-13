// NAVBAR
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
});

// HEADER
// CONTENT 1 ( TIDAK ADA SCRIPT HANYA ADA CSS ) 

// SECTION
// ANIMASI CONTENT 2
// ANIMASI TITLE ( RESTAURANT PROGRAM )
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('.animate-on-scroll');

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.remove('opacity-0', '-translate-y-6');
        entry.target.classList.add('opacity-100', 'translate-y-0');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  elements.forEach(el => observer.observe(el));
});

// ANIMASI CARD
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".card");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.remove("opacity-0", "-translate-x-10");
          entry.target.classList.add("opacity-100", "translate-x-0");
        }, index * 200); // 200ms
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => observer.observe(card));
});

// CONTENT 3
// ANIMASI TITLE ( DARK PINO MENU )
document.addEventListener("DOMContentLoaded", () => {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll(".fade-down").forEach(el => observer.observe(el));
});

// ANIMASI CARD
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".menu-card");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("show");
          }, index * 300);
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(document.querySelector(".menu-grid"));
});

// CONTENT 4
// ANIMASI TITLE ( RESTAURANT BENEFITS )
document.addEventListener("DOMContentLoaded", () => {
  const el = document.querySelector(".fade-down-benefits");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        el.classList.add("show");
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(el);
});

// ANIMASI CARD
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".benefit-card");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("show");
          }, index * 300); // 0.3s
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(document.querySelector(".benefits-grid"));
});

// CONTENT 5
// ANIMASI TITLE ( FIND DARK PINO LOCATIONS )
document.addEventListener("DOMContentLoaded", () => {
  const el = document.querySelector(".fade-down-locations");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        el.classList.add("show");
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(el);
});

// LOCATION
// KOSONG

// CONTENT 6
// ANIMASI TITLE ( $DPINO )
document.addEventListener("DOMContentLoaded", () => {
  const el = document.querySelector(".fade-down-swap");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        el.classList.add("show");
        observer.unobserve(el);
      }
    });
  }, { threshold: 0.1 });

  observer.observe(el);
});

// ANIMASI CARD
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".pricing-card");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        cards.forEach((card, index) => {
          setTimeout(() => {
            card.classList.add("show");
          }, index * 300); // 0.3s
        });
        observer.disconnect();
      }
    });
  }, { threshold: 0.1 });

  observer.observe(document.querySelector(".pricing-grid"));
});




