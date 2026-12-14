'use strict';

document.addEventListener("DOMContentLoaded", function () {
  // element toggle function
  const elementToggleFunc = function (elem) {
    elem.classList.toggle("active");
  };

  // sidebar variables
  const sidebar = document.querySelector("[data-sidebar]");
  const sidebarBtn = document.querySelector("[data-sidebar-btn]");

  if (sidebarBtn) {
    sidebarBtn.addEventListener("click", function () {
      elementToggleFunc(sidebar);
    });
  }

  // testimonials modal logic
  const testimonialsItem = document.querySelectorAll("[data-testimonials-item]");
  const modalContainer = document.querySelector("[data-modal-container]");
  const modalCloseBtn = document.querySelector("[data-modal-close-btn]");
  const overlay = document.querySelector("[data-overlay]");
  const modalImg = document.querySelector("[data-modal-img]");
  const modalTitle = document.querySelector("[data-modal-title]");
  const modalText = document.querySelector("[data-modal-text]");

  const testimonialsModalFunc = function () {
    if (modalContainer && overlay) {
      modalContainer.classList.toggle("active");
      overlay.classList.toggle("active");
    }
  };

  for (let i = 0; i < testimonialsItem.length; i++) {
    testimonialsItem[i].addEventListener("click", function () {
      if (modalImg && modalTitle && modalText) {
        modalImg.src = this.querySelector("[data-testimonials-avatar]").src;
        modalImg.alt = this.querySelector("[data-testimonials-avatar]").alt;
        modalTitle.innerHTML = this.querySelector("[data-testimonials-title]").innerHTML;
        modalText.innerHTML = this.querySelector("[data-testimonials-text]").innerHTML;
        testimonialsModalFunc();
      }
    });
  }

  if (modalCloseBtn) {
    modalCloseBtn.addEventListener("click", testimonialsModalFunc);
  }

  if (overlay) {
    overlay.addEventListener("click", testimonialsModalFunc);
  }

  // custom select variables
  const select = document.querySelector("[data-select]");
  const selectItems = document.querySelectorAll("[data-select-item]");
  const selectValue = document.querySelector("[data-select-value]");
  const filterBtn = document.querySelectorAll("[data-filter-btn]");

  if (select) {
    select.addEventListener("click", function () {
      elementToggleFunc(this);
    });
  }

  for (let i = 0; i < selectItems.length; i++) {
    selectItems[i].addEventListener("click", function () {
      let selectedValue = this.innerText.toLowerCase();
      if (selectValue) selectValue.innerText = this.innerText;
      elementToggleFunc(select);
      filterFunc(selectedValue);
      filterBtn.forEach(btn => {
        if (btn.innerText.trim().toLowerCase() === selectedValue.trim()) {
          btn.classList.add("active");
          lastClickedBtn = btn;
        } else {
          btn.classList.remove("active");
        }
      });
    });
  }

 const filterItems = document.querySelectorAll("[data-filter-item]");

function filterFunc(selectedValue) {
  const normalizedValue = selectedValue.trim().toLowerCase();

  filterItems.forEach(item => {
    const itemCategory = item.dataset.category.trim().toLowerCase();

    if (normalizedValue === "all" || normalizedValue === itemCategory) {
      item.classList.add("active");
    } else {
      item.classList.remove("active");
    }
  });
}

  let lastClickedBtn = filterBtn[0];

  for (let i = 0; i < filterBtn.length; i++) {
    filterBtn[i].addEventListener("click", function () {
      let selectedValue = this.innerText.toLowerCase();
      if (selectValue) selectValue.innerText = this.innerText;
      filterFunc(selectedValue);
      if (lastClickedBtn) lastClickedBtn.classList.remove("active");
      this.classList.add("active");
      lastClickedBtn = this;
    });
  }

  const form = document.querySelector("[data-form]");
  const formInputs = document.querySelectorAll("[data-form-input]");
  const formBtn = document.querySelector("[data-form-btn]");
  const formStatus = document.querySelector("[data-form-status]");

  for (let i = 0; i < formInputs.length; i++) {
    formInputs[i].addEventListener("input", function () {
      if (formStatus) {
        formStatus.textContent = "";
        formStatus.className = "form-status";
      }
      if (form && formBtn && form.checkValidity()) {
        formBtn.removeAttribute("disabled");
      } else if (formBtn) {
        formBtn.setAttribute("disabled", "");
      }
    });
  }

  if (form) {
    form.addEventListener("submit", async function (e) {
      e.preventDefault();
      if (!form.checkValidity()) return;

      const btnLabel = formBtn ? formBtn.querySelector("span") : null;
      if (formBtn) formBtn.setAttribute("disabled", "");
      if (btnLabel) btnLabel.textContent = "Sending...";

      try {
        const res = await fetch(form.action, {
          method: form.method || "POST",
          body: new FormData(form),
          headers: { Accept: "application/json" }
        });

        if (res.ok) {
          form.reset();
          if (formStatus) {
            formStatus.textContent = "Message sent. Thank you for reaching out.";
            formStatus.className = "form-status success";
          }
        } else {
          throw new Error("Request failed");
        }
      } catch (err) {
        if (formBtn) formBtn.removeAttribute("disabled");
        if (formStatus) {
          formStatus.textContent = "Could not send right now. Please email agam.baruah@students.iiserpune.ac.in directly.";
          formStatus.className = "form-status error";
        }
      } finally {
        if (btnLabel) btnLabel.textContent = "Send Message";
      }
    });
  }

  

  // project detail modal logic
  const projectItems = document.querySelectorAll(".project-item");
  const projModalContainer = document.querySelector("[data-project-modal-container]");
  const projModalCloseBtn = document.querySelector("[data-project-modal-close-btn]");
  const projOverlay = document.querySelector("[data-project-overlay]");
  const projModalImg = document.querySelector("[data-project-modal-img]");
  const projModalTitle = document.querySelector("[data-project-modal-title]");
  const projModalCategory = document.querySelector("[data-project-modal-category]");
  const projModalText = document.querySelector("[data-project-modal-text]");
  const projModalLink = document.querySelector("[data-project-modal-link]");

  const toggleProjModal = function () {
    if (projModalContainer && projOverlay) {
      projModalContainer.classList.toggle("active");
      projOverlay.classList.toggle("active");
    }
  };

  projectItems.forEach(item => {
    item.addEventListener("click", function (e) {
      const link = this.querySelector("a");
      const href = link ? link.getAttribute("href") : null;
      
      // If project has an external PDF or Instagram link, allow modal preview with link
      e.preventDefault();

      const img = this.querySelector(".project-img img");
      const title = this.querySelector(".project-title");
      const categories = this.querySelectorAll(".project-category");

      if (img && projModalImg) {
        projModalImg.src = img.src;
        projModalImg.alt = img.alt || "Project preview";
      }

      if (title && projModalTitle) {
        projModalTitle.innerText = title.innerText;
      }

      let categoryText = "Project";
      let descText = "";

      if (categories.length > 1) {
        descText = categories[0].innerText;
        categoryText = categories[1].innerText;
      } else if (categories.length === 1) {
        categoryText = categories[0].innerText;
        descText = title ? title.innerText : "";
      }

      if (projModalCategory) projModalCategory.innerText = categoryText;
      if (projModalText) projModalText.innerText = descText;

      if (projModalLink) {
        if (href && href !== "#" && href !== "") {
          projModalLink.href = href;
          projModalLink.style.display = "inline-flex";
        } else {
          projModalLink.style.display = "none";
        }
      }

      toggleProjModal();
    });
  });

  if (projModalCloseBtn) projModalCloseBtn.addEventListener("click", toggleProjModal);
  if (projOverlay) projOverlay.addEventListener("click", toggleProjModal);

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      if (projModalContainer && projModalContainer.classList.contains("active")) {
        toggleProjModal();
      }
      if (modalContainer && modalContainer.classList.contains("active")) {
        testimonialsModalFunc();
      }
    }
  });

  const navigationLinks = document.querySelectorAll("[data-nav-link]");
  const pages = document.querySelectorAll("[data-page]");

  const activatePage = (targetPage) => {
    let matched = false;
    pages.forEach((page) => {
      if (page.dataset.page === targetPage) {
        page.classList.add("active");
        matched = true;
      } else {
        page.classList.remove("active");
      }
    });
    if (!matched) return;
    navigationLinks.forEach((link) => {
      const linkPage = link.innerText.trim().toLowerCase();
      link.classList.toggle("active", linkPage === targetPage);
    });
  };

  navigationLinks.forEach((navLink) => {
    navLink.addEventListener("click", function () {
      const targetPage = navLink.innerText.trim().toLowerCase();
      activatePage(targetPage);
      if (history.replaceState) {
        history.replaceState(null, "", targetPage === "about" ? window.location.pathname : `#${targetPage}`);
      }
      window.scrollTo(0, 0);
    });
  });

  if (window.location.hash) {
    const initialPage = window.location.hash.replace("#", "").trim().toLowerCase();
    activatePage(initialPage);
  }

  // Interactive Mouse Cursor Radial Glow & Cosmic Starlight Particle Trail
  const prefersReducedMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const canvas = document.getElementById("bg-glow-canvas");
  if (canvas && !prefersReducedMotion) {
    const ctx = canvas.getContext("2d");
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    let mouseX = width / 2;
    let mouseY = height / 2;
    let targetMouseX = width / 2;
    let targetMouseY = height / 2;
    let particles = [];

    window.addEventListener("resize", () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    });

    const handlePointerMove = (clientX, clientY, spawnRate = 0.6) => {
      targetMouseX = clientX;
      targetMouseY = clientY;

      if (Math.random() < spawnRate) {
        particles.push({
          x: clientX + (Math.random() - 0.5) * 8,
          y: clientY + (Math.random() - 0.5) * 8,
          radius: Math.random() * 2 + 1,
          alpha: 0.6,
          vx: (Math.random() - 0.5) * 0.8,
          vy: (Math.random() - 0.5) * 0.8,
          color: Math.random() > 0.4 ? "255, 217, 102" : "56, 189, 248" // Warm gold or cyan
        });
      }
    };

    window.addEventListener("mousemove", (e) => {
      handlePointerMove(e.clientX, e.clientY, 0.6);
    });

    window.addEventListener("touchmove", (e) => {
      if (e.touches && e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY, 0.35);
      }
    }, { passive: true });

    window.addEventListener("touchstart", (e) => {
      if (e.touches && e.touches.length > 0) {
        handlePointerMove(e.touches[0].clientX, e.touches[0].clientY, 0.5);
      }
    }, { passive: true });

    function animateGlow() {
      ctx.clearRect(0, 0, width, height);

      // Smooth inertia lerp for cursor spotlight
      mouseX += (targetMouseX - mouseX) * 0.08;
      mouseY += (targetMouseY - mouseY) * 0.08;

      // Draw subtle ambient radial spotlight centered at mouse position
      const gradientRadius = 380;
      const gradient = ctx.createRadialGradient(
        mouseX,
        mouseY,
        0,
        mouseX,
        mouseY,
        gradientRadius
      );
      gradient.addColorStop(0, "rgba(255, 217, 102, 0.12)"); // Starlight gold center
      gradient.addColorStop(0.35, "rgba(56, 189, 248, 0.05)"); // Cosmic cyan aura
      gradient.addColorStop(1, "rgba(0, 0, 0, 0)");

      ctx.fillStyle = gradient;
      ctx.beginPath();
      ctx.arc(mouseX, mouseY, gradientRadius, 0, Math.PI * 2);
      ctx.fill();

      // Render and update cosmic particles
      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= 0.015;
        p.radius *= 0.97;

        if (p.alpha <= 0 || p.radius <= 0.2) {
          particles.splice(i, 1);
          continue;
        }

        ctx.fillStyle = `rgba(${p.color}, ${p.alpha})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      requestAnimationFrame(animateGlow);
    }

    animateGlow();
  }
});