document.addEventListener("DOMContentLoaded", () => {
  /* ================= SLIDER ================= */
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".dot");
  const nextBtn = document.querySelector(".next");
  const prevBtn = document.querySelector(".prev");

  if (slides.length > 0 && nextBtn && prevBtn) {
    let currentSlide = 0;
    let slideInterval = setInterval(nextSlide, 5000);

    function showSlide(index) {
      slides.forEach((slide) => slide.classList.remove("active"));
      dots.forEach((dot) => dot.classList.remove("active"));

      slides[index].classList.add("active");
      dots[index].classList.add("active");
    }

    function nextSlide() {
      currentSlide = (currentSlide + 1) % slides.length;
      showSlide(currentSlide);
    }

    function prevSlide() {
      currentSlide = (currentSlide - 1 + slides.length) % slides.length;
      showSlide(currentSlide);
    }

    nextBtn.addEventListener("click", () => {
      nextSlide();
      resetInterval();
    });

    prevBtn.addEventListener("click", () => {
      prevSlide();
      resetInterval();
    });

    dots.forEach((dot) => {
      dot.addEventListener("click", (e) => {
        currentSlide = parseInt(e.target.dataset.slide);
        showSlide(currentSlide);
        resetInterval();
      });
    });

    function resetInterval() {
      clearInterval(slideInterval);
      slideInterval = setInterval(nextSlide, 5000);
    }
  }

  /* ================= DROPDOWN DESKTOP ONLY ================= */
  const dropdowns = document.querySelectorAll(".dropdown");

  if (window.innerWidth > 768) {
    dropdowns.forEach((dropdown) => {
      const menu = dropdown.querySelector(".mega-menu");
      if (!menu) return;

      dropdown.addEventListener("mouseenter", () => {
        menu.classList.add("active");
      });

      dropdown.addEventListener("mouseleave", () => {
        menu.classList.remove("active");
      });
    });
  }

  /* ================= PRODUCT HOVER ================= */
  document.querySelectorAll(".product-card img").forEach((img) => {
    const originalSrc = img.src;
    const hoverSrc = img.dataset.hover;

    img.addEventListener("mouseenter", () => {
      if (hoverSrc) img.src = hoverSrc;
    });

    img.addEventListener("mouseleave", () => {
      img.src = originalSrc;
    });
  });

  /* ================= SIZE SELECTION ================= */
  const sizeButtons = document.querySelectorAll(".size-options button");
  const sizeText = document.querySelector(".size-text");

  if (sizeButtons.length && sizeText) {
    sizeButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        sizeButtons.forEach((b) => b.classList.remove("active"));
        btn.classList.add("active");
        sizeText.textContent = btn.dataset.size;
      });
    });
  }

  /* ================= QUANTITY ================= */
  const minusBtn = document.querySelector(".qty-minus");
  const plusBtn = document.querySelector(".qty-plus");
  const qtyValue = document.querySelector(".qty-value");

  if (minusBtn && plusBtn && qtyValue) {
    let qty = 1;

    minusBtn.addEventListener("click", () => {
      if (qty > 1) {
        qty--;
        qtyValue.textContent = qty;
      }
    });

    plusBtn.addEventListener("click", () => {
      qty++;
      qtyValue.textContent = qty;
    });
  }

  /* ================= ACCORDION ================= */
  document.querySelectorAll(".accordion-header").forEach((header) => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const content = item.querySelector(".accordion-content");
      const icon = header.querySelector(".icon");

      item.classList.toggle("active");

      if (item.classList.contains("active")) {
        content.style.maxHeight = content.scrollHeight + "px";
        icon.textContent = "-";
      } else {
        content.style.maxHeight = null;
        icon.textContent = "+";
      }
    });
  });

  /* ================= MOBILE MENU ================= */
  const mobileBtn = document.querySelector(".mobile-menu-btn");
  const mobileMenu = document.querySelector(".mobile-menu");

  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => {
      mobileMenu.classList.toggle("active");
    });
  }

  /* ================= MOBILE DROPDOWN ================= */
  document.querySelectorAll(".mobile-dropdown-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      btn.parentElement.classList.toggle("active");

      const icon = btn.querySelector("span");
      icon.textContent = btn.parentElement.classList.contains("active")
        ? "−"
        : "+";
    });
  });
});

/* ================= LOGIN REDIRECT ================= */
const loginForm = document.getElementById("loginForm");
if (loginForm) {
  loginForm.addEventListener("submit", (e) => {
    e.preventDefault(); // cegah reload halaman

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email !== "" && password !== "") {
      // redirect ke index.html
      window.location.href = "index.html";
    } else {
      alert("Silakan isi email dan password terlebih dahulu.");
    }
  });
}
