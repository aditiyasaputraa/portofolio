(function () {
  "use strict";

  document.documentElement.classList.add("js-enhanced");

  const PROJECTS = [
    {
      id: "jakspv",
      title: "JaksPV (Jakarta Solar PV Monitoring System)",
      category: "magang",
      categoryLabel: "Magang Instansi",
      year: "2026",
      featured: true,
      image: "assets/project-jakspv.jpg",
      imageAlt: "Tampilan dashboard JaksPV Monitoring PLTS dengan grafik daya dan peta satelit",
      role: "Merancang desain antarmuka (UI) dari awal dan mengembangkan aplikasi secara mandiri saat magang di Divisi Energi Sudinakertransgi Kota Adm. Jakarta Utara.",
      summary:
        "Dashboard web terpadu (Single Pane of Glass) untuk memantau kinerja seluruh PLTS pada gedung sekolah, kantor pemerintahan, fasilitas kesehatan, dan fasilitas publik di Provinsi DKI Jakarta.",
      cardHighlights: [
        "Peta GIS interaktif (MapLibre GL JS), grafik SVG kustom, dan ekspor Excel/CSV.",
        "Scraper multi-vendor paralel Python FastAPI dengan penarikan otomatis tiap 15 menit.",
        "Database Supabase PostgreSQL (RLS) dengan autentikasi JWT berbasis peran (RBAC)."
      ],
      features: [
        "Dashboard SPA interaktif dengan peta GIS MapLibre GL JS (mode jalan OpenFreeMap dan citra satelit Esri ArcGIS), grafik SVG kustom (daya harian, energi bulanan, perbandingan lintas tahun, revenue, dan emisi karbon), serta ekspor Excel/CSV via SheetJS.",
        "Backend Python 3.12 dan FastAPI dengan scraper multi-vendor paralel (ThreadPoolExecutor), enkripsi autentikasi vendor (AES-128-ECB, MD5 Signature, SHA-256 PKCE OAuth2, HMAC-SHA1), dan unit testing otomatis (unittest & node --test).",
        "Database Supabase Cloud (PostgreSQL) dengan PostgREST, Row-Level Security (RLS), dan autentikasi JWT berbasis peran (RBAC: Super Admin Provinsi, 6 Admin Suku Dinas Wilayah, dan Viewer).",
        "Otomasi penarikan data serverless setiap 15 menit (05:30 - 18:30 WIB) melalui GitHub Actions Cron Job serta auto-deployment frontend di Vercel."
      ],
      architecture: [
        {
          layer: "Frontend (Antarmuka Website)",
          items: [
            "React 19 (v19.2.7), Vite 8 (v8.1.0), dan Node.js 22.",
            "Tailwind CSS 4 (v4.3.1) dan CSS kustom responsif Desktop & Mobile.",
            "MapLibre GL JS (v5.24.0) dengan OpenFreeMap Vector Tiles dan Esri ArcGIS World Imagery.",
            "SheetJS (xlsx) untuk ekspor Excel/CSV serta SVG Charts kustom."
          ]
        },
        {
          layer: "Backend & Multi-Vendor Scraper",
          items: [
            "Python 3.12, FastAPI (v0.128.2), dan Uvicorn (v0.48.0).",
            "Requests (v2.32.5) + ThreadPoolExecutor untuk penarikan data paralel.",
            "PyCryptodome (v3.23.0) & hashlib (AES-128-ECB, MD5, SHA-256 PKCE OAuth2, HMAC-SHA1).",
            "OpenPyXL (v3.1.5), python-dotenv, unittest, dan node --test."
          ]
        },
        {
          layer: "Database & Autentikasi",
          items: [
            "Supabase Cloud (PostgreSQL) + SDK supabase v2.31.0 (snapshot JSONB, rekap harian/per jam, tarif).",
            "Supabase PostgREST API dan Row-Level Security (RLS).",
            "Supabase Auth (JWT) dengan RBAC (Super Admin Provinsi, 6 Admin Suku Dinas, Viewer)."
          ]
        },
        {
          layer: "Cloud Hosting & Otomasi",
          items: [
            "GitHub Actions (scraper.yml) Cron Job tiap 15 menit (05:30 - 18:30 WIB).",
            "Vercel (vercel.json) untuk hosting & auto-deployment frontend.",
            "Git, GitHub, dan penyimpanan kredensial aman di GitHub Secrets."
          ]
        }
      ],
      tags: [
        "React 19",
        "Vite",
        "Tailwind CSS",
        "MapLibre GL JS",
        "Python",
        "FastAPI",
        "Supabase (PostgreSQL)",
        "GitHub Actions",
        "Vercel",
        "UI Design"
      ],
      repoUrl: "",
      repoNote: "Aplikasi internal instansi (kode sumber tidak publik)"
    },
    {
      id: "efisiensi-energi",
      title: "Sistem Monitoring Efisiensi Energi Provinsi",
      category: "magang",
      categoryLabel: "Magang Instansi",
      year: "2026",
      featured: false,
      image: "assets/project-efisiensi-energi.jpg",
      imageAlt: "Tampilan dashboard Sistem Monitoring Audit Energi Bangunan Gedung Pemprov DKI Jakarta",
      role: "Mengembangkan fitur aplikasi secara mandiri di Divisi Energi Sudinakertransgi Kota Adm. Jakarta Utara.",
      summary:
        "Aplikasi web terpusat dan real-time untuk memantau, mencatat, memverifikasi, dan mengaudit penggunaan energi pada bangunan gedung milik Pemerintah Provinsi DKI Jakarta.",
      features: [
        "SPA murni berbasis HTML5, CSS3, dan Vanilla JavaScript (ES6+) dengan grafik Native SVG dan HTML5 Canvas (IKE, konsumsi energi, serta 8 grafik Kualitas Daya yang dapat diekspor menjadi PNG 2x scale).",
        "Impor dan ekspor data Excel/CSV (Power Quality Analyzer) lewat SheetJS, generator Laporan Walkthrough Energy Audit (.doc dan Print-to-PDF), serta sinkronisasi antar-tab melalui BroadcastChannel API.",
        "Backend REST API Python 3 dan FastAPI dengan validasi Pydantic, optimasi gambar Pillow (foto gedung dan bukti tagihan PLN), serta keamanan PBKDF2-HMAC-SHA256 (310.000 iterasi), HMAC-SHA256 Bearer Token, dan RBAC 3 peran (super, editor, viewer).",
        "Basis data TiDB Cloud (MySQL-compatible, 16 tabel relasional termasuk penyimpanan berkas MEDIUMBLOB) dengan deployment serverless di Vercel."
      ],
      architecture: [
        {
          layer: "Backend (Server & REST API)",
          items: [
            "Python 3, FastAPI (0.115.8) dengan Swagger/OpenAPI, dan Uvicorn (0.34.0).",
            "Pydantic + email-validator (2.2.0) untuk validasi skema request/response.",
            "PyMySQL (1.1.1) dengan connection pooling dan SSL/TLS.",
            "Pillow (>=10.0.0) untuk optimasi gambar, python-multipart (0.0.20), dan python-dotenv (1.0.1)."
          ]
        },
        {
          layer: "Keamanan & Autentikasi",
          items: [
            "PBKDF2-HMAC-SHA256 (hashlib & secrets, 310.000 iterasi + salt acak).",
            "HMAC-SHA256 Bearer Token untuk otorisasi sesi API.",
            "RBAC 3 peran (super, editor, viewer), parameterized SQL queries (anti-SQL Injection), dan sanitasi HTML esc() (anti-XSS)."
          ]
        },
        {
          layer: "Frontend (Antarmuka Web)",
          items: [
            "SPA murni HTML5, CSS3, dan Vanilla JavaScript (ES6+).",
            "Native SVG & HTML5 Canvas API (IKE, konsumsi energi, 8 grafik Kualitas Daya, ekspor PNG 2x scale).",
            "SheetJS / xlsx (0.18.5) untuk baca/ekspor .xlsx, .xls, .csv dan Power Quality Analyzer.",
            "Generator Laporan Walkthrough Energy Audit (.doc & Print-to-PDF), localStorage, dan BroadcastChannel API."
          ]
        },
        {
          layer: "Basis Data & Penyimpanan",
          items: [
            "TiDB Cloud (MySQL-compatible RDBMS) dengan 16 tabel relasional (gedung, konsumsi listrik/air/EBT, inventaris AC/lampu, approval, Kualitas Daya).",
            "Penyimpanan berkas biner MEDIUMBLOB pada tabel stored_files.",
            "MySQL Lokal (Laragon) untuk lingkungan pengembangan lokal."
          ]
        },
        {
          layer: "Deployment & Version Control",
          items: [
            "Vercel untuk hosting serverless backend FastAPI dan distribusi file statis frontend dengan auto-deploy.",
            "Git dan GitHub untuk manajemen kode sumber dan sinkronisasi repositori."
          ]
        }
      ],
      tags: [
        "Python",
        "FastAPI",
        "TiDB Cloud",
        "JavaScript",
        "HTML/CSS",
        "MySQL",
        "SheetJS",
        "Vercel"
      ],
      repoUrl: "",
      repoNote: "Aplikasi internal instansi (kode sumber tidak publik)"
    },
    {
      id: "absensi-pjlp",
      title: "Aplikasi Absensi dan Pelaporan Kinerja PJLP",
      category: "magang",
      categoryLabel: "Magang Instansi",
      year: "2026",
      featured: false,
      image: "assets/project-absensi-pjlp.jpg",
      imageAlt: "Tampilan Beranda Admin Aplikasi Absensi dan Pelaporan Kinerja PJLP Energi DTKTE Apps",
      role: "Dikembangkan bersama rekan tim magang untuk kebutuhan operasional Sudinakertransgi Kota Administrasi Jakarta Utara.",
      summary:
        "Aplikasi web berbasis Progressive Web App (PWA) dengan monorepo TypeScript, React 18, Hono, dan Cloudflare untuk pencatatan kehadiran serta pelaporan kegiatan lapangan pegawai PJLP.",
      features: [
        "Arsitektur Monorepo (npm Workspaces: apps/web, apps/api, packages/shared) berbasis TypeScript 5.6 secara menyeluruh.",
        "PWA (manifest dan custom Service Worker) dengan Geolocation API + deteksi mock location, kamera browser (getUserMedia), stempel watermark geotag via HTML5 Canvas (alamat, koordinat, waktu WIB, nama petugas), Vibration API, reverse geocoding OpenStreetMap Nominatim, serta ekspor Excel/CSV dan cetak PDF.",
        "Backend edge API menggunakan Hono v4 dengan autentikasi JWT (jose), hashing bcryptjs, custom rate limiter, audit log, dan pengiriman Email OTP lupa password melalui Brevo API / SMTP (cloudflare:sockets).",
        "Infrastruktur serverless Cloudflare: Cloudflare Pages (+ Pages Functions proxy /api/*), Cloudflare Workers, dan database Cloudflare D1 (SQLite) dengan penyimpanan BLOB media_files serta opsi fallback Cloudflare R2."
      ],
      architecture: [
        {
          layer: "Arsitektur & Bahasa Pemrograman",
          items: [
            "Monorepo (npm Workspaces) terbagi menjadi apps/web, apps/api, dan packages/shared.",
            "TypeScript 5.6 menyeluruh untuk keamanan tipe data frontend, backend, dan shared package."
          ]
        },
        {
          layer: "Frontend (apps/web)",
          items: [
            "React 18, Vite 6, React Router DOM v7, Tailwind CSS 3 (clsx, tailwind-merge), dan Lucide React.",
            "PWA dengan manifest.webmanifest dan custom Service Worker (sw.js).",
            "Web APIs: Geolocation (+ deteksi mock location), MediaDevices (getUserMedia), HTML5 Canvas (watermark geotag foto), dan Vibration API.",
            "OpenStreetMap Nominatim API (reverse geocoding) serta ekspor Excel/CSV dan cetak PDF (excel.ts, print.ts)."
          ]
        },
        {
          layer: "Backend (apps/api)",
          items: [
            "Hono v4 sebagai edge/serverless web framework yang ringan dan cepat.",
            "Autentikasi & keamanan: jose (JWT), bcryptjs, custom rate limiter, dan audit log API.",
            "Email OTP lupa password melalui Brevo API / SMTP langsung via cloudflare:sockets (mailer.ts)."
          ]
        },
        {
          layer: "Database, Storage & Cloud (Cloudflare)",
          items: [
            "Cloudflare Pages dan Pages Functions (proxy /api/*) untuk hosting frontend SPA.",
            "Cloudflare Workers (absensi-pjlp-api) untuk runtime serverless backend.",
            "Cloudflare D1 (SQLite serverless, absensi-pjlp-db) termasuk tabel media_files (BLOB) + fallback Cloudflare R2 (r2.ts) dan Wrangler CLI."
          ]
        }
      ],
      tags: [
        "TypeScript",
        "React 18",
        "Hono",
        "Cloudflare Workers",
        "Cloudflare D1",
        "PWA",
        "Tailwind CSS",
        "Vite",
        "Cloudflare Pages"
      ],
      repoUrl: "",
      repoNote: "Aplikasi internal instansi (kode sumber tidak publik)"
    },
    {
      id: "e-absensi-sekolah",
      title: "E-Absensi Sekolah",
      category: "pribadi",
      categoryLabel: "Proyek Pribadi",
      year: "2026",
      featured: false,
      role: "Proyek pribadi, dikerjakan secara mandiri dari perancangan basis data hingga antarmuka web.",
      summary:
        "Sistem informasi absensi siswa berbasis web untuk mengelola kehadiran harian, rekapitulasi bulanan, dashboard statistik, grafik kehadiran, dan ekspor laporan PDF.",
      features: [
        "Pengelolaan data absensi harian siswa dan rekapitulasi bulanan secara otomatis.",
        "Dashboard statistik dengan grafik visualisasi tingkat kehadiran.",
        "Ekspor laporan kehadiran ke format PDF yang siap dicetak atau diarsipkan."
      ],
      tags: ["Laravel", "PHP", "MySQL", "Bootstrap", "HTML/CSS", "PDF Export"],
      repoUrl: "https://github.com/aditiyasaputraa/e-absensi-sekolah-laravel",
      repoNote: ""
    },
    {
      id: "inventory-management",
      title: "Inventory Management System",
      category: "pribadi",
      categoryLabel: "Proyek Pribadi",
      year: "2026",
      featured: false,
      role: "Proyek pribadi, dikerjakan secara mandiri mencakup fitur manajemen stok, QR Code, dan pelaporan.",
      summary:
        "Sistem inventaris barang berbasis web untuk mengelola data barang, supplier, transaksi inventaris, monitoring stok, QR Code, serta pelaporan dalam format PDF dan Excel.",
      features: [
        "Manajemen data barang, daftar supplier, pencatatan transaksi masuk/keluar, dan pemantauan stok.",
        "Integrasi QR Code untuk identifikasi dan pelacakan barang lebih cepat.",
        "Ekspor laporan inventaris otomatis ke format PDF dan Microsoft Excel."
      ],
      tags: ["Laravel", "PHP", "MySQL", "Tailwind CSS", "HTML/CSS", "QR Code", "PDF/Excel"],
      repoUrl: "https://github.com/aditiyasaputraa/inventory-management-system-laravel",
      repoNote: ""
    }
  ];

  const prefersReducedMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const hasFinePointer =
    window.matchMedia && window.matchMedia("(pointer: fine)").matches;

  // State
  let activeFilter = "semua";
  let searchQuery = "";
  let lastFocusedTrigger = null;

  // DOM Elements
  const htmlEl = document.documentElement;
  const themeToggleBtn = document.getElementById("themeToggle");
  const themeToggleLabel = document.getElementById("themeToggleLabel");
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mobileNav = document.getElementById("mobileNav");
  const scrollProgress = document.getElementById("scrollProgress");
  const heroCanvas = document.getElementById("heroCanvas");
  const filterButtons = document.querySelectorAll(".filter-btn");
  const searchInput = document.getElementById("projectSearch");
  const projectsContainer = document.getElementById("projectsContainer");
  const projectsEmpty = document.getElementById("projectsEmpty");
  const projectStatus = document.getElementById("projectStatus");
  const resetFilterBtn = document.getElementById("resetFilterBtn");
  const skillFilterButtons = document.querySelectorAll("[data-skill-filter]");
  const desktopNavLinks = document.querySelectorAll("[data-nav-section]");

  // Modal Elements
  const modalBackdrop = document.getElementById("projectModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalMeta = document.getElementById("modalMeta");
  const modalMedia = document.getElementById("modalMedia");
  const modalPreviewImg = document.getElementById("modalPreviewImg");
  const modalSummary = document.getElementById("modalSummary");
  const modalRole = document.getElementById("modalRole");
  const modalFeatures = document.getElementById("modalFeatures");
  const modalArchSection = document.getElementById("modalArchSection");
  const modalArchGrid = document.getElementById("modalArchGrid");
  const modalTags = document.getElementById("modalTags");
  const modalFooter = document.getElementById("modalFooter");
  const modalCloseBtn = document.getElementById("modalCloseBtn");

  // Contact & Profile Media Elements
  const profilePhoto = document.getElementById("profilePhoto");
  const profilePhotoPlaceholder = document.getElementById("profilePhotoPlaceholder");
  const contactLinksList = document.getElementById("contactLinksList");
  const contactConfigNote = document.getElementById("contactConfigNote");
  const contactLocationText = document.getElementById("contactLocationText");
  const contactForm = document.getElementById("contactForm");
  const submitMessageBtn = document.getElementById("submitMessageBtn");
  const formStatus = document.getElementById("formStatus");

  /* ========================================================================
     1. Theme Toggle (Dark / Light)
     ======================================================================== */
  function syncThemeUI() {
    const isLight = htmlEl.getAttribute("data-theme") === "light";
    themeToggleBtn.setAttribute("aria-pressed", String(isLight));
    themeToggleLabel.textContent = isLight ? "Mode Gelap" : "Mode Terang";
  }

  themeToggleBtn.addEventListener("click", function () {
    const current = htmlEl.getAttribute("data-theme") === "light" ? "light" : "dark";
    const next = current === "light" ? "dark" : "light";
    htmlEl.setAttribute("data-theme", next);
    try {
      localStorage.setItem("portfolio-theme", next);
    } catch (e) {}
    syncThemeUI();
  });

  syncThemeUI();

  /* ========================================================================
     2. Interactive Hero Telemetry Node Canvas
     ======================================================================== */
  function initHeroCanvas() {
    if (!heroCanvas || !heroCanvas.getContext) return;
    const ctx = heroCanvas.getContext("2d");
    const heroSection = heroCanvas.parentElement;
    let width = 0;
    let height = 0;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    let nodes = [];
    const pointer = { x: -9999, y: -9999, active: false };

    function resize() {
      const rect = heroSection.getBoundingClientRect();
      width = Math.max(320, Math.floor(rect.width));
      height = Math.max(360, Math.floor(rect.height));
      heroCanvas.width = Math.floor(width * dpr);
      heroCanvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const targetCount = Math.min(48, Math.max(18, Math.floor((width * height) / 18000)));
      nodes = [];
      for (let i = 0; i < targetCount; i++) {
        nodes.push({
          x: Math.random() * width,
          y: Math.random() * height,
          vx: (Math.random() - 0.5) * 0.35,
          vy: (Math.random() - 0.5) * 0.35,
          r: Math.random() * 1.4 + 1.2
        });
      }
    }

    function drawFrame() {
      const isLight = htmlEl.getAttribute("data-theme") === "light";
      const nodeRgb = isLight ? "0, 102, 99" : "45, 212, 191";
      const lineRgb = isLight ? "62, 80, 99" : "164, 180, 198";

      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        if (!prefersReducedMotion) {
          n.x += n.vx;
          n.y += n.vy;

          if (n.x < 0 || n.x > width) n.vx *= -1;
          if (n.y < 0 || n.y > height) n.vy *= -1;

          if (pointer.active) {
            const dx = pointer.x - n.x;
            const dy = pointer.y - n.y;
            const dist = Math.hypot(dx, dy);
            if (dist > 10 && dist < 170) {
              n.x += (dx / dist) * 0.42;
              n.y += (dy / dist) * 0.42;
            }
          }
        }

        // Connect neighboring telemetry nodes
        for (let j = i + 1; j < nodes.length; j++) {
          const other = nodes[j];
          const d = Math.hypot(n.x - other.x, n.y - other.y);
          if (d < 135) {
            const alpha = (1 - d / 135) * (isLight ? 0.2 : 0.24);
            ctx.strokeStyle = "rgba(" + lineRgb + ", " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(other.x, other.y);
            ctx.stroke();
          }
        }

        // Connect cursor beam to nearby nodes
        if (pointer.active) {
          const dp = Math.hypot(n.x - pointer.x, n.y - pointer.y);
          if (dp < 170) {
            const alpha = (1 - dp / 170) * (isLight ? 0.42 : 0.55);
            ctx.strokeStyle = "rgba(" + nodeRgb + ", " + alpha.toFixed(3) + ")";
            ctx.lineWidth = 1.2;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.stroke();
          }
        }

        ctx.fillStyle = "rgba(" + nodeRgb + ", " + (isLight ? "0.5" : "0.68") + ")";
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }

      if (!prefersReducedMotion) {
        window.requestAnimationFrame(drawFrame);
      }
    }

    heroSection.addEventListener("pointermove", function (e) {
      const rect = heroSection.getBoundingClientRect();
      pointer.x = e.clientX - rect.left;
      pointer.y = e.clientY - rect.top;
      pointer.active = true;
    });

    heroSection.addEventListener("pointerleave", function () {
      pointer.active = false;
    });

    window.addEventListener("resize", resize);
    resize();
    drawFrame();
  }

  /* ========================================================================
     3. Interactive 3D Tilt & Cursor Sheen + Magnetic Primary CTA
     ======================================================================== */
  function attachInteractiveSurface(el) {
    if (!el || prefersReducedMotion || !hasFinePointer) return;

    el.addEventListener("pointermove", function (e) {
      const rect = el.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const px = (x / rect.width) * 100;
      const py = (y / rect.height) * 100;
      const rotY = ((x / rect.width) - 0.5) * 6.5;
      const rotX = ((y / rect.height) - 0.5) * -6.5;

      el.style.setProperty("--mx", px.toFixed(1) + "%");
      el.style.setProperty("--my", py.toFixed(1) + "%");
      el.style.setProperty("--rx", rotX.toFixed(2) + "deg");
      el.style.setProperty("--ry", rotY.toFixed(2) + "deg");
      el.classList.add("is-hovered");
    });

    el.addEventListener("pointerleave", function () {
      el.style.setProperty("--rx", "0deg");
      el.style.setProperty("--ry", "0deg");
      el.classList.remove("is-hovered");
    });
  }

  function initMagneticButtons() {
    if (prefersReducedMotion || !hasFinePointer) return;
    document.querySelectorAll("[data-magnetic]").forEach(function (btn) {
      btn.addEventListener("pointermove", function (e) {
        const rect = btn.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.16;
        const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.16;
        const clampedX = Math.max(-5, Math.min(5, dx));
        const clampedY = Math.max(-5, Math.min(5, dy));
        btn.style.transform = "translate(" + clampedX.toFixed(1) + "px, " + clampedY.toFixed(1) + "px)";
      });
      btn.addEventListener("pointerleave", function () {
        btn.style.transform = "";
      });
    });
  }

  /* ========================================================================
     4. Scroll Progress Bar & Active Section Highlight
     ======================================================================== */
  function updateScrollTelemetry() {
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
    if (scrollProgress) {
      scrollProgress.style.transform = "scaleX(" + progress.toFixed(4) + ")";
    }

    const sectionIds = ["tentang", "karya", "pengalaman", "keahlian", "kontak"];
    let currentId = "";
    const offset = window.scrollY + 180;
    sectionIds.forEach(function (id) {
      const el = document.getElementById(id);
      if (el && el.offsetTop <= offset) {
        currentId = id;
      }
    });

    desktopNavLinks.forEach(function (link) {
      const match = link.getAttribute("data-nav-section") === currentId;
      link.classList.toggle("is-current", match);
      if (match) {
        link.setAttribute("aria-current", "true");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  window.addEventListener("scroll", updateScrollTelemetry, { passive: true });
  window.addEventListener("resize", updateScrollTelemetry, { passive: true });

  /* ========================================================================
     5. Mobile Navigation Drawer
     ======================================================================== */
  function setMobileMenuOpen(open) {
    mobileMenuBtn.setAttribute("aria-expanded", String(open));
    mobileMenuBtn.textContent = open ? "Tutup" : "Menu";
    mobileNav.hidden = !open;
  }

  mobileMenuBtn.addEventListener("click", function () {
    const isOpen = mobileMenuBtn.getAttribute("aria-expanded") === "true";
    setMobileMenuOpen(!isOpen);
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      setMobileMenuOpen(false);
    });
  });

  /* ========================================================================
     6. Projects Rendering, Filter, Search & Skill Jump
     ======================================================================== */
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getFilteredProjects() {
    const q = searchQuery.trim().toLowerCase();
    return PROJECTS.filter(function (project) {
      const matchesCat = activeFilter === "semua" || project.category === activeFilter;
      if (!matchesCat) return false;
      if (!q) return true;
      const haystack = [
        project.title,
        project.summary,
        project.role,
        project.categoryLabel,
        project.tags.join(" ")
      ]
        .join(" ")
        .toLowerCase();
      return haystack.indexOf(q) !== -1;
    });
  }

  function renderProjects() {
    const list = getFilteredProjects();
    projectsContainer.innerHTML = "";

    if (list.length === 0) {
      projectsEmpty.hidden = false;
      projectStatus.textContent = "STATUS // Menampilkan 0 dari " + PROJECTS.length + " proyek.";
      return;
    }

    projectsEmpty.hidden = true;
    projectStatus.textContent = "STATUS // Menampilkan " + list.length + " dari " + PROJECTS.length + " proyek.";

    list.forEach(function (project, idx) {
      const card = document.createElement("article");
      card.className =
        "project-card interactive-surface card-enter" +
        (project.featured ? " is-featured hud-frame" : "");
      card.style.setProperty("--stagger-index", String(idx));

      const maxCardTags = 4;
      const cardTags = project.tags.length > maxCardTags ? project.tags.slice(0, maxCardTags) : project.tags;
      const tagsHtml = cardTags
        .map(function (t) {
          return "<li>" + escapeHtml(t) + "</li>";
        })
        .join("") +
        (project.tags.length > maxCardTags
          ? "<li>+" + (project.tags.length - maxCardTags) + " lainnya</li>"
          : "");

      const repoHtml = project.repoUrl
        ? '<a class="project-link-btn" href="' +
          escapeHtml(project.repoUrl) +
          '" target="_blank" rel="noopener noreferrer">Kode GitHub</a>'
        : '<span class="repo-note">Internal instansi</span>';

      const hudCorners = project.featured
        ? '<span class="hud-corner hud-tl" aria-hidden="true"></span>' +
          '<span class="hud-corner hud-br" aria-hidden="true"></span>'
        : "";

      const categoryDisplay = project.featured
        ? "UTAMA / " + project.categoryLabel
        : project.categoryLabel;

      const thumbHtml = project.image
        ? '<button type="button" class="project-thumb-btn" data-open-modal="' +
          escapeHtml(project.id) +
          '" aria-label="Lihat detail ' +
          escapeHtml(project.title) +
          '">' +
          '<img class="project-thumb-img" src="' +
          escapeHtml(project.image) +
          '" alt="' +
          escapeHtml(project.imageAlt || project.title) +
          '" loading="lazy">' +
          "</button>"
        : "";

      card.innerHTML =
        hudCorners +
        '<div class="project-top">' +
        thumbHtml +
        '<div class="project-meta-row">' +
        '<span class="project-category">' + escapeHtml(categoryDisplay) + "</span>" +
        '<span class="project-year">' + escapeHtml(project.year) + "</span>" +
        "</div>" +
        '<h3 class="project-title">' + escapeHtml(project.title) + "</h3>" +
        '<p class="project-desc">' + escapeHtml(project.summary) + "</p>" +
        "</div>" +
        '<div class="project-bottom">' +
        '<ul class="tag-list" aria-label="Teknologi proyek">' + tagsHtml + "</ul>" +
        '<div class="project-actions">' +
        '<button type="button" class="project-link-btn" data-open-modal="' + escapeHtml(project.id) + '">Lihat Detail</button>' +
        repoHtml +
        "</div>" +
        "</div>";

      attachInteractiveSurface(card);
      projectsContainer.appendChild(card);
    });
  }

  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      activeFilter = btn.getAttribute("data-filter") || "semua";
      filterButtons.forEach(function (b) {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderProjects();
    });
  });

  searchInput.addEventListener("input", function () {
    searchQuery = searchInput.value;
    renderProjects();
  });

  resetFilterBtn.addEventListener("click", function () {
    activeFilter = "semua";
    searchQuery = "";
    searchInput.value = "";
    filterButtons.forEach(function (b) {
      const active = b.getAttribute("data-filter") === "semua";
      b.classList.toggle("is-active", active);
      b.setAttribute("aria-pressed", String(active));
    });
    renderProjects();
    searchInput.focus();
  });

  // Interactive Skill Chips -> filter projects & scroll smoothly to #karya
  skillFilterButtons.forEach(function (chipBtn) {
    chipBtn.addEventListener("click", function () {
      const tech = chipBtn.getAttribute("data-skill-filter") || "";
      activeFilter = "semua";
      searchQuery = tech;
      searchInput.value = tech;
      filterButtons.forEach(function (b) {
        const active = b.getAttribute("data-filter") === "semua";
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      renderProjects();
      const karyaSection = document.getElementById("karya");
      if (karyaSection) {
        karyaSection.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
    });
  });

  /* ========================================================================
     7. Accessible Project Detail Modal
     ======================================================================== */
  function openProjectModal(projectId, triggerEl) {
    const project = PROJECTS.find(function (p) {
      return p.id === projectId;
    });
    if (!project) return;

    lastFocusedTrigger = triggerEl || document.activeElement;
    modalMeta.textContent = project.categoryLabel + " // " + project.year;
    modalTitle.textContent = project.title;

    if (modalMedia && modalPreviewImg) {
      if (project.image) {
        modalPreviewImg.src = project.image;
        modalPreviewImg.alt = project.imageAlt || project.title;
        modalMedia.hidden = false;
      } else {
        modalPreviewImg.src = "";
        modalPreviewImg.alt = "";
        modalMedia.hidden = true;
      }
    }

    modalSummary.textContent = project.summary;
    modalRole.textContent = project.role;

    modalFeatures.innerHTML = project.features
      .map(function (f) {
        return "<li>" + escapeHtml(f) + "</li>";
      })
      .join("");

    if (modalArchSection && modalArchGrid) {
      if (Array.isArray(project.architecture) && project.architecture.length > 0) {
        modalArchGrid.innerHTML = project.architecture
          .map(function (group) {
            const itemsHtml = group.items
              .map(function (item) {
                return "<li>" + escapeHtml(item) + "</li>";
              })
              .join("");
            return (
              '<div class="modal-arch-card">' +
              "<h4>" + escapeHtml(group.layer) + "</h4>" +
              "<ul>" + itemsHtml + "</ul>" +
              "</div>"
            );
          })
          .join("");
        modalArchSection.hidden = false;
      } else {
        modalArchGrid.innerHTML = "";
        modalArchSection.hidden = true;
      }
    }

    modalTags.innerHTML = project.tags
      .map(function (t) {
        return "<li>" + escapeHtml(t) + "</li>";
      })
      .join("");

    if (project.repoUrl) {
      modalFooter.innerHTML =
        '<a class="btn btn-primary" href="' +
        escapeHtml(project.repoUrl) +
        '" target="_blank" rel="noopener noreferrer">Buka Repositori GitHub</a>';
    } else {
      modalFooter.innerHTML =
        '<span class="repo-note">' + escapeHtml(project.repoNote) + "</span>";
    }

    modalBackdrop.hidden = false;
    document.body.style.overflow = "hidden";
    modalCloseBtn.focus();
  }

  function closeProjectModal() {
    if (modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    document.body.style.overflow = "";
    if (lastFocusedTrigger && typeof lastFocusedTrigger.focus === "function") {
      lastFocusedTrigger.focus();
    }
  }

  projectsContainer.addEventListener("click", function (event) {
    const btn = event.target.closest("[data-open-modal]");
    if (!btn) return;
    openProjectModal(btn.getAttribute("data-open-modal"), btn);
  });

  modalCloseBtn.addEventListener("click", closeProjectModal);

  modalBackdrop.addEventListener("click", function (event) {
    if (event.target === modalBackdrop) {
      closeProjectModal();
    }
  });

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      if (!modalBackdrop.hidden) {
        closeProjectModal();
      } else if (mobileMenuBtn.getAttribute("aria-expanded") === "true") {
        setMobileMenuOpen(false);
        mobileMenuBtn.focus();
      }
    }
  });

  /* ========================================================================
     8. Contact Config & Interactive Message Composer Form
     ======================================================================== */
  const cfg = window.PORTFOLIO_CONFIG || {};

  function renderContactConfig() {
    if (profilePhoto && profilePhotoPlaceholder) {
      const photoPath = (cfg.photo || "assets/profile.jpg").trim();
      const showImage = function () {
        profilePhoto.hidden = false;
        profilePhotoPlaceholder.hidden = true;
      };
      const showPlaceholder = function () {
        profilePhoto.hidden = true;
        profilePhotoPlaceholder.hidden = false;
      };

      profilePhoto.addEventListener("load", showImage);
      profilePhoto.addEventListener("error", showPlaceholder);

      if (photoPath) {
        profilePhoto.src = photoPath;
        if (profilePhoto.complete && profilePhoto.naturalWidth > 0) {
          showImage();
        }
      } else {
        showPlaceholder();
      }
    }

    if (cfg.location && contactLocationText) {
      contactLocationText.textContent = cfg.location;
    }

    let addedCustomContact = false;

    if (cfg.email && cfg.email.trim()) {
      const li = document.createElement("li");
      li.innerHTML =
        '<span class="contact-label">Email</span>' +
        '<a href="mailto:' + escapeHtml(cfg.email.trim()) + '">' + escapeHtml(cfg.email.trim()) + "</a>";
      contactLinksList.appendChild(li);
      addedCustomContact = true;
    }

    if (cfg.linkedin && cfg.linkedin.trim()) {
      const li = document.createElement("li");
      const cleanLabel = cfg.linkedin.trim().replace(/^https?:\/\//, "");
      li.innerHTML =
        '<span class="contact-label">LinkedIn</span>' +
        '<a href="' + escapeHtml(cfg.linkedin.trim()) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(cleanLabel) + "</a>";
      contactLinksList.appendChild(li);
      addedCustomContact = true;
    }

    if (cfg.whatsapp && cfg.whatsapp.trim()) {
      const digits = cfg.whatsapp.replace(/[^\d]/g, "");
      const li = document.createElement("li");
      li.innerHTML =
        '<span class="contact-label">WhatsApp</span>' +
        '<a href="https://wa.me/' + escapeHtml(digits) + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(cfg.whatsapp.trim()) + "</a>";
      contactLinksList.appendChild(li);
      addedCustomContact = true;
      submitMessageBtn.textContent = "Kirim via WhatsApp";
    }

    if (addedCustomContact && contactConfigNote) {
      contactConfigNote.hidden = true;
    }
  }

  function setFieldError(inputId, errorId, message) {
    const input = document.getElementById(inputId);
    const errorEl = document.getElementById(errorId);
    if (!input || !errorEl) return;
    if (message) {
      input.setAttribute("aria-invalid", "true");
      input.setAttribute("aria-describedby", errorId);
      errorEl.textContent = message;
      errorEl.hidden = false;
    } else {
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      errorEl.textContent = "";
      errorEl.hidden = true;
    }
  }

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const nameVal = document.getElementById("senderName").value.trim();
    const contactVal = document.getElementById("senderContact").value.trim();
    const messageVal = document.getElementById("senderMessage").value.trim();

    let firstInvalid = null;

    if (nameVal.length < 2) {
      setFieldError("senderName", "senderNameError", "Masukkan nama Anda minimal 2 karakter.");
      firstInvalid = firstInvalid || document.getElementById("senderName");
    } else {
      setFieldError("senderName", "senderNameError", "");
    }

    if (contactVal.length < 4) {
      setFieldError("senderContact", "senderContactError", "Masukkan alamat email atau kontak balasan yang dapat dihubungi.");
      firstInvalid = firstInvalid || document.getElementById("senderContact");
    } else {
      setFieldError("senderContact", "senderContactError", "");
    }

    if (messageVal.length < 10) {
      setFieldError("senderMessage", "senderMessageError", "Tuliskan pesan minimal 10 karakter agar konteksnya jelas.");
      firstInvalid = firstInvalid || document.getElementById("senderMessage");
    } else {
      setFieldError("senderMessage", "senderMessageError", "");
    }

    if (firstInvalid) {
      formStatus.className = "form-status is-error";
      formStatus.textContent = "Periksa kembali kolom yang masih kosong atau belum lengkap di atas.";
      formStatus.hidden = false;
      firstInvalid.focus();
      return;
    }

    const formattedMessage =
      "Halo Aditiya,\n\n" +
      "Nama: " + nameVal + "\n" +
      "Kontak: " + contactVal + "\n\n" +
      messageVal;

    const waDigits = (cfg.whatsapp || "").replace(/[^\d]/g, "");

    if (waDigits) {
      const waUrl = "https://wa.me/" + waDigits + "?text=" + encodeURIComponent(formattedMessage);
      // Open synchronously inside submit event so browser does not block popup
      const openedWin = window.open(waUrl, "_blank", "noopener,noreferrer");

      // Also copy to clipboard silently as a convenient backup when supported
      if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
        navigator.clipboard.writeText(formattedMessage).catch(function () {});
      }

      formStatus.className = "form-status is-success";
      formStatus.innerHTML =
        (openedWin
          ? "Chat WhatsApp sedang dibuka dengan draf pesan Anda. "
          : "Pesan siap dikirim ke WhatsApp. ") +
        '<a href="' +
        escapeHtml(waUrl) +
        '" target="_blank" rel="noopener noreferrer">Klik di sini jika WhatsApp belum terbuka otomatis</a>.';
      formStatus.hidden = false;
      return;
    }

    // Fallback if WhatsApp is not configured
    submitMessageBtn.disabled = true;
    const originalBtnText = submitMessageBtn.textContent;
    submitMessageBtn.textContent = "Menyiapkan pesan...";
    formStatus.className = "form-status";
    formStatus.textContent = "Sedang menyiapkan draf pesan Anda...";
    formStatus.hidden = false;

    const finishFallback = function (copied) {
      submitMessageBtn.disabled = false;
      submitMessageBtn.textContent = originalBtnText;
      if (copied) {
        formStatus.className = "form-status is-success";
        formStatus.textContent =
          "Draf pesan berhasil disalin ke clipboard. Anda dapat menempelkannya saat menghubungi Aditiya.";
      } else {
        formStatus.className = "form-status is-error";
        formStatus.textContent =
          "Browser membatasi akses clipboard otomatis. Salin manual isi pesan dari kolom di atas untuk dikirim.";
      }
    };

    if (navigator.clipboard && typeof navigator.clipboard.writeText === "function") {
      navigator.clipboard
        .writeText(formattedMessage)
        .then(function () {
          finishFallback(true);
        })
        .catch(function () {
          finishFallback(false);
        });
    } else {
      finishFallback(false);
    }
  });

  contactForm.addEventListener("reset", function () {
    setFieldError("senderName", "senderNameError", "");
    setFieldError("senderContact", "senderContactError", "");
    setFieldError("senderMessage", "senderMessageError", "");
    formStatus.hidden = true;
    formStatus.textContent = "";
  });

  /* ========================================================================
     9. Staggered Section Reveal (MOTION 3)
     ======================================================================== */
  const revealSections = document.querySelectorAll(".reveal");

  if (prefersReducedMotion || !("IntersectionObserver" in window)) {
    revealSections.forEach(function (sec) {
      sec.classList.add("is-visible");
    });
  } else {
    const observer = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 }
    );
    revealSections.forEach(function (sec) {
      observer.observe(sec);
    });
  }

  // Initialize everything
  document.querySelectorAll(".interactive-surface").forEach(attachInteractiveSurface);
  initHeroCanvas();
  initMagneticButtons();
  updateScrollTelemetry();
  renderContactConfig();
  renderProjects();
})();
