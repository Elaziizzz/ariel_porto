const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".desktop-nav");
const navLinks = document.querySelectorAll(".nav-link");

// Mobile navigation
menuButton.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    navLinks.forEach((item) => item.classList.remove("active"));
    link.classList.add("active");
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (event) => {
  if (
    nav.classList.contains("open") &&
    !nav.contains(event.target) &&
    !menuButton.contains(event.target)
  ) {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  }
});

// Dynamic copyright year
document.getElementById("year").textContent = new Date().getFullYear();

// Scroll-spy active nav indicator
const sections = document.querySelectorAll("main section[id]");
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        navLinks.forEach((link) => {
          link.classList.toggle(
            "active",
            link.getAttribute("href") === `#${entry.target.id}`
          );
        });
      }
    });
  },
  { rootMargin: "-35% 0px -55% 0px" }
);
sections.forEach((section) => observer.observe(section));

// Copy email button
const copyEmailBtn = document.getElementById("copy-email");
if (copyEmailBtn) {
  copyEmailBtn.addEventListener("click", async () => {
    const email = copyEmailBtn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      copyEmailBtn.textContent = "Copied!";
    } catch {
      copyEmailBtn.textContent = email;
    }
    setTimeout(() => {
      copyEmailBtn.textContent = "Copy email";
    }, 2200);
  });
}

// Certificate category filter
const filterPills = document.querySelectorAll(".filter-pill");
const certCards = document.querySelectorAll(".certificate-card");

filterPills.forEach((pill) => {
  pill.addEventListener("click", () => {
    const filter = pill.dataset.filter;
    filterPills.forEach((btn) => {
      const isActive = btn === pill;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });
    certCards.forEach((card) => {
      const matches = filter === "all" || card.dataset.category === filter;
      card.hidden = !matches;
    });
  });
});

// Verified project gallery data (strictly from CV & actual screenshots)
const PROJECTS = {
  pos: {
    kicker: "PRODUCTION SYSTEM · AUG–OCT 2026 · 2 STORE BRANCHES",
    title: "POS Multi Investor — Karya Bahan Jaya Plavon",
    summary:
      "Independently designed, developed, and deployed a web-based point-of-sale (POS), multi-investor inventory management, and business reporting system used in actual retail operations across two building-materials store branches.",
    bullets: [
      "Gathered requirements directly from the client, explained features, collected feedback, and implemented revisions.",
      "Built sales transactions (retail & wholesale, paid / DP / settlement), receipt history, and product, stock, and pricing management.",
      "Designed a multi-investor inventory system to manage products with different ownership structures separately.",
      "Developed financial dashboards covering revenue, expenses, profit, cash balance, receivables, and stock asset value.",
      "Implemented daily, monthly, and custom-date financial reports with PDF and Excel export.",
      "Added soft-delete trash & restore for cancelled transactions with automatic stock return.",
    ],
    stack: [
      "JavaScript",
      "Node.js",
      "Supabase",
      "Vercel",
      "Google AI Studio API",
      "Google Sheets",
    ],
    slides: [
      {
        src: "assets/projects/pos-multi-investor/report2(karyabahan).png",
        title: "Financial Summary & Transaction Log",
        desc: "Real-time overview of receivables, revenue, expenses, cash balance, net profit, stock value, and transaction history.",
      },
      {
        src: "assets/projects/pos-multi-investor/kasir(karyabahan).png",
        title: "Point of Sale (Kasir) & 7-Day Sales Chart",
        desc: "Product search, retail/wholesale quantity toggle, cart, and paid / DP / settlement payment status selection.",
      },
      {
        src: "assets/projects/pos-multi-investor/inventory(karyabahan).png",
        title: "Multi-Investor Materials & Inventory",
        desc: "Per-investor ownership tags alongside stock quantities, base cost, selling price, and total asset value.",
      },
      {
        src: "assets/projects/pos-multi-investor/report(karyabahan).png",
        title: "Financial Report & Export (PDF / Excel)",
        desc: "Period and investor filters for profit & loss statements with one-click PDF and Excel export.",
      },
      {
        src: "assets/projects/pos-multi-investor/trash(karyabahan).png",
        title: "Trash & Restore (Cancelled Transactions)",
        desc: "Soft-delete history grouped by date and receipt with automatic stock return and restore support.",
      },
    ],
  },
  quran: {
    kicker: "COLLABORATIVE PROJECT · ROLE: BACKEND & MICROSERVICES TEAM MEMBER",
    title: "Mindfull Qur'an",
    summary:
      "A collaborative Quran learning web application offering Tasmi' recitation evaluation, Sambung Ayat, Audio Practice per Juz, Detect Ayat, semantic Cari Ayat, and Leaderboard features.",
    bullets: [
      "Contributed as a Backend and Microservices Team Member.",
      "Worked on frontend–backend integration and connecting backend services with an AI model.",
      "Supported integration of the AI model (based on the Mushaf Madani dataset) for Quran verse detection and tasmi' (recitation) features.",
    ],
    stack: [
      "Overall stack:",
      "Go",
      "Python",
      "TypeScript",
      "Astro",
      "JavaScript",
      "HTML",
      "CSS",
    ],
    slides: [
      {
        src: "assets/projects/mindfull-quran/Screenshot%202026-12-28%20204232.png",
        title: "Landing Page",
        desc: "Mindful Quran hero introducing the platform's focus on building Quran memorization habits.",
      },
      {
        src: "assets/projects/mindfull-quran/Screenshot%202026-12-28%20204240.png",
        title: "Programs — Tasmi', Sambung Ayat & Pilih Juz",
        desc: "Core memorization programs with word-by-word evaluation, quiz continuation, and juz/surah practice.",
      },
      {
        src: "assets/projects/mindfull-quran/Screenshot%202026-12-28%20204251.png",
        title: "Programs — Detect Ayat, Cari Ayat & Leaderboard",
        desc: "Real-time verse recognition from voice, meaning/context search, and daily streak leaderboard.",
      },
      {
        src: "assets/projects/mindfull-quran/Screenshot%202026-12-28%20204313.png",
        title: "Live Tasmi' Recitation Session",
        desc: "Listening view (Al-Anbya 1 – Al-Hajj 78) with status tags for accuracy, self-correction, and next-word hints.",
      },
      {
        src: "assets/projects/mindfull-quran/Screenshot%202026-12-28%20204324.png",
        title: "Audio Practice — Juz Selection",
        desc: "Grid selector allowing learners to focus audio recitation exercises on specific Juz.",
      },
      {
        src: "assets/projects/mindfull-quran/Screenshot%202026-12-28%20204336.png",
        title: "Audio Practice — Mode & Question Count",
        desc: "Choice between Tebak Surat and Lanjutkan Ayat modes with configurable question count slider.",
      },
      {
        src: "assets/projects/mindfull-quran/Screenshot%202026-12-28%20204348.png",
        title: "Sign-In Page",
        desc: "Authentication view supporting email/username sign-in and Google login.",
      },
    ],
  },
};

// Project Gallery Modal logic
const projectModal = document.getElementById("project-modal");
const stageImg = document.getElementById("modal-stage-img");
const stageCounter = document.getElementById("stage-counter");
const slideTitle = document.getElementById("modal-slide-title");
const slideDesc = document.getElementById("modal-slide-desc");
const thumbsWrap = document.getElementById("modal-thumbs");
const projectKicker = document.getElementById("modal-project-kicker");
const projectTitle = document.getElementById("modal-project-title");
const projectSummary = document.getElementById("modal-project-summary");
const projectBullets = document.getElementById("modal-project-bullets");
const projectStack = document.getElementById("modal-project-stack");
const prevBtn = document.getElementById("stage-prev");
const nextBtn = document.getElementById("stage-next");

let activeProject = null;
let activeIndex = 0;

function renderSlide() {
  if (!activeProject) return;
  const slides = activeProject.slides;
  const slide = slides[activeIndex];
  stageImg.src = slide.src;
  stageImg.alt = `${activeProject.title} — ${slide.title}`;
  stageCounter.textContent = `${activeIndex + 1} / ${slides.length}`;
  slideTitle.textContent = slide.title;
  slideDesc.textContent = slide.desc;

  thumbsWrap.querySelectorAll(".modal-thumb").forEach((thumb, i) => {
    thumb.classList.toggle("active", i === activeIndex);
  });
}

function openProjectModal(projectKey, initialIndex = 0) {
  const data = PROJECTS[projectKey];
  if (!data) return;

  activeProject = data;
  activeIndex = Math.max(0, Math.min(initialIndex, data.slides.length - 1));

  projectKicker.textContent = data.kicker;
  projectTitle.textContent = data.title;
  projectSummary.textContent = data.summary;

  projectBullets.innerHTML = "";
  data.bullets.forEach((text) => {
    const li = document.createElement("li");
    li.textContent = text;
    projectBullets.appendChild(li);
  });

  projectStack.innerHTML = "";
  data.stack.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = item;
    projectStack.appendChild(span);
  });

  thumbsWrap.innerHTML = "";
  data.slides.forEach((slide, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "modal-thumb";
    btn.title = slide.title;
    btn.innerHTML = `<img src="${slide.src}" alt="${slide.title}" />`;
    btn.addEventListener("click", () => {
      activeIndex = index;
      renderSlide();
    });
    thumbsWrap.appendChild(btn);
  });

  renderSlide();
  projectModal.hidden = false;
  document.body.classList.add("modal-open");
}

function stepSlide(delta) {
  if (!activeProject) return;
  const total = activeProject.slides.length;
  activeIndex = (activeIndex + delta + total) % total;
  renderSlide();
}

document.querySelectorAll("[data-project]").forEach((trigger) => {
  trigger.addEventListener("click", () => {
    const key = trigger.dataset.project;
    const index = Number(trigger.dataset.index || 0);
    openProjectModal(key, index);
  });
});

prevBtn.addEventListener("click", () => stepSlide(-1));
nextBtn.addEventListener("click", () => stepSlide(1));

// Certificate Lightbox Modal logic
const certModal = document.getElementById("cert-modal");
const certModalImg = document.getElementById("cert-modal-img");
const certModalTitle = document.getElementById("cert-modal-title");
const certModalMeta = document.getElementById("cert-modal-meta");
const certModalLink = document.getElementById("cert-modal-link");

document.querySelectorAll(".certificate-thumb").forEach((thumb) => {
  thumb.addEventListener("click", () => {
    certModalImg.src = thumb.dataset.certImg;
    certModalImg.alt = `Certificate: ${thumb.dataset.certTitle}`;
    certModalTitle.textContent = thumb.dataset.certTitle;
    certModalMeta.textContent = thumb.dataset.certMeta;
    certModalLink.href = thumb.dataset.certUrl;
    certModal.hidden = false;
    document.body.classList.add("modal-open");
  });
});

function closeAllModals() {
  projectModal.hidden = true;
  certModal.hidden = true;
  activeProject = null;
  document.body.classList.remove("modal-open");
}

document.querySelectorAll("[data-close-modal]").forEach((btn) => {
  btn.addEventListener("click", closeAllModals);
});

[projectModal, certModal].forEach((backdrop) => {
  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) closeAllModals();
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeAllModals();
  if (!projectModal.hidden) {
    if (event.key === "ArrowLeft") stepSlide(-1);
    if (event.key === "ArrowRight") stepSlide(1);
  }
});
