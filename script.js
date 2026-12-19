// Animasi Reveal saat Scroll
const reveals = document.querySelectorAll(".reveal");

function checkReveal() {
  reveals.forEach((el) => {
    const top = el.getBoundingClientRect().top;
    if (top < window.innerHeight - 80) {
      el.classList.add("active");
    }
  });
}

window.addEventListener("scroll", checkReveal);
window.addEventListener("load", checkReveal);

// Menu Hamburger Mobile
const hamburger = document.getElementById("hamburger");
const navLinks = document.getElementById("nav-links");

if (hamburger && navLinks) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
  });
}

// Efek Partikel Canvas
  const canvas = document.getElementById("particleCanvas");
  if (canvas) {
    const ctx = canvas.getContext("2d");
    let particlesArray = [];

    function setCanvasSize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    }

  setCanvasSize();
  window.addEventListener("resize", () => {
    setCanvasSize();
    init();
  });

  class Particle {
    constructor() {
      this.x = Math.random() * canvas.width;
      this.y = Math.random() * canvas.height;
      this.size = Math.random() * 2 + 1;
      this.speedX = Math.random() * 1 - 0.5;
      this.speedY = Math.random() * 1 - 0.5;
    }
    update() {
      this.x += this.speedX;
      this.y += this.speedY;
      if (this.x > canvas.width) this.x = 0;
      else if (this.x < 0) this.x = canvas.width;
      if (this.y > canvas.height) this.y = 0;
      else if (this.y < 0) this.y = canvas.height;
    }
    draw() {
      ctx.fillStyle = "#00FFFF";
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  function init() {
    particlesArray = [];
    const numberOfParticles = Math.min(200, Math.floor((canvas.width * canvas.height) / 12000));
    for (let i = 0; i < numberOfParticles; i++) {
      particlesArray.push(new Particle());
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = 0; i < particlesArray.length; i++) {
      particlesArray[i].update();
      particlesArray[i].draw();

      for (let j = i; j < particlesArray.length; j++) {
        const dx = particlesArray[i].x - particlesArray[j].x;
        const dy = particlesArray[i].y - particlesArray[j].y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        if (distance < 110) {
          ctx.strokeStyle = "rgba(0, 255, 255, 0.18)";
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(particlesArray[i].x, particlesArray[i].y);
          ctx.lineTo(particlesArray[j].x, particlesArray[j].y);
          ctx.stroke();
        }
      }
    }

    const scrollTopBtn = document.getElementById("scrollTopBtn");

function handleScrollTopVisibility() {
  if (!scrollTopBtn) return;
  scrollTopBtn.classList.toggle("show", window.scrollY > 560);
}

if (scrollTopBtn) {
  scrollTopBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

window.addEventListener("scroll", () => {
  handleReveal();
  handleActiveNav();
  handleScrollTopVisibility();
});

window.addEventListener("load", () => {
  handleReveal();
  handleActiveNav();
  handleScrollTopVisibility();
});
    requestAnimationFrame(animate);
  }

  init();
  animate();
}

// Preloader (hilang saat load, maksimal 2.5 detik agar aman)
const preloader = document.getElementById("preloader");

function hidePreloader() {
  if (!preloader) return;
  preloader.classList.add("hide");
}

window.addEventListener("load", () => {
  setTimeout(hidePreloader, 700);
});
setTimeout(hidePreloader, 2500);



// Scroll progress bar
const scrollProgress = document.getElementById("scrollProgress");

function handleScrollProgress() {
  if (!scrollProgress) return;
  const docHeight =
    document.documentElement.scrollHeight - window.innerHeight;
  const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;
  scrollProgress.style.width = `${Math.min(100, Math.max(0, progress))}%`;
}

window.addEventListener("scroll", handleScrollProgress);
window.addEventListener("load", handleScrollProgress);

// Filter foto gallery + modal preview
const galleryFilterBtns = document.querySelectorAll("[data-gallery-filter]");
const galleryCards = document.querySelectorAll(".gallery-card");

galleryFilterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    const selected = btn.getAttribute("data-gallery-filter") || "all";
    galleryFilterBtns.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    galleryCards.forEach((card) => {
      const cat = card.getAttribute("data-category");
      card.style.display =
        selected === "all" || cat === selected ? "" : "none";
    });
  });
});

const galleryModal = document.getElementById("galleryModal");
const closeGalleryModal = document.getElementById("closeGalleryModal");
const modalPhotoImg = document.getElementById("modalPhotoImg");
const modalPhotoTag = document.getElementById("modalPhotoTag");
const modalPhotoTitle = document.getElementById("modalPhotoTitle");
const modalPhotoDesc = document.getElementById("modalPhotoDesc");

function openModalFromCard(card) {
  if (!galleryModal) return;
  const img = card.querySelector("img");
  const tagText = card.querySelector(".gallery-tag")?.textContent || "";
  const titleText = card.getAttribute("data-title") || "";
  const descText = card.getAttribute("data-desc") || "";

  if (modalPhotoImg && img) {
    modalPhotoImg.src = img.src;
    modalPhotoImg.alt = img.alt;
  }
  if (modalPhotoTag) modalPhotoTag.textContent = tagText;
  if (modalPhotoTitle) modalPhotoTitle.textContent = titleText;
  if (modalPhotoDesc) modalPhotoDesc.textContent = descText;

  galleryModal.classList.add("open");
}

function closeModal() {
  if (!galleryModal) return;
  galleryModal.classList.remove("open");
}

galleryCards.forEach((card) => {
  card.addEventListener("click", () => openModalFromCard(card));
});

if (closeGalleryModal) {
  closeGalleryModal.addEventListener("click", closeModal);
}

if (galleryModal) {
  galleryModal.addEventListener("click", (e) => {
    if (e.target === galleryModal) closeModal();
  });
}

document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeModal();
});