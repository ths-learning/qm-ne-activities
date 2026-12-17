/**
 * 港澳信義會慕德中學 — 國民教育全方位學習活動網頁互動腳本 (app.js)
 * 支援：導覽列按學年度篩選、時間先後排序（由新至舊／由舊至新）、活動分類篩選、關鍵字搜尋、全螢幕相冊燈箱
 */
(function () {
  const data = window.NE_ACTIVITIES_DATA;
  if (!data) return;

  // --- Populate Hero & Static Overall Totals ---
  document.getElementById("hero-school-name").textContent = data.schoolName;
  document.getElementById("hero-school-en").textContent = data.schoolNameEn;
  document.getElementById("hero-title").textContent = data.pageTitle;
  document.getElementById("hero-eyebrow").textContent = data.heroSubtitle;
  document.getElementById("hero-desc").textContent = data.heroIntro;

  const totalAll = data.tours.length + data.activities.length;
  document.getElementById("stat-total").textContent = totalAll;
  document.getElementById("stat-tours").textContent = data.tours.length;
  document.getElementById("stat-activities").textContent = data.activities.length;

  // --- Global Filter & Sort State ---
  const allItems = [...data.tours, ...data.activities];
  const yearsDesc = Array.from(new Set(allItems.map((item) => item.academicYear)))
    .filter(Boolean)
    .sort((a, b) => b.localeCompare(a));

  let activeYear = "全部年度";
  let sortOrder = "desc"; // "desc" = 由新至舊, "asc" = 由舊至新
  let activeCategory = "全部";
  let searchQuery = "";

  // --- Lightbox State ---
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxCounter = document.getElementById("lightbox-counter");
  let lbPhotos = [];
  let lbTitle = "";
  let lbIndex = 0;

  function openLightbox(photos, index, title) {
    lbPhotos = photos;
    lbTitle = title;
    lbIndex = index;
    updateLightbox();
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeLightbox() {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function updateLightbox() {
    lightboxImg.src = lbPhotos[lbIndex];
    lightboxImg.alt = `${lbTitle} - 照片 ${lbIndex + 1}`;
    lightboxTitle.textContent = lbTitle;
    lightboxCounter.textContent = `（${lbIndex + 1} / ${lbPhotos.length}）`;
  }

  function stepLightbox(delta) {
    if (!lbPhotos.length) return;
    lbIndex = (lbIndex + delta + lbPhotos.length) % lbPhotos.length;
    updateLightbox();
  }

  document.getElementById("lightbox-close").addEventListener("click", closeLightbox);
  document.getElementById("lightbox-prev").addEventListener("click", () => stepLightbox(-1));
  document.getElementById("lightbox-next").addEventListener("click", () => stepLightbox(1));
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (!lightbox.classList.contains("open")) return;
    if (e.key === "Escape") closeLightbox();
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  // --- Helper: Sort by sortDate ---
  function sortByDate(list) {
    return [...list].sort((a, b) => {
      const da = a.sortDate || "0000-00-00";
      const db = b.sortDate || "0000-00-00";
      return sortOrder === "desc" ? db.localeCompare(da) : da.localeCompare(db);
    });
  }

  // --- Render Year Navigation Bar ---
  const yearPillsEl = document.getElementById("year-pills");
  const sortToggleBtn = document.getElementById("sort-toggle-btn");
  const sortToggleLabel = document.getElementById("sort-toggle-label");

  function renderYearBar() {
    const orderedYears = sortOrder === "desc" ? yearsDesc : [...yearsDesc].reverse();
    const yearOptions = ["全部年度", ...orderedYears];
    yearPillsEl.innerHTML = "";

    yearOptions.forEach((yr) => {
      const count =
        yr === "全部年度"
          ? allItems.length
          : allItems.filter((item) => item.academicYear === yr).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `year-pill ${yr === activeYear ? "active" : ""}`;
      btn.innerHTML = `<span>${yr}</span><span class="year-pill-count">${count}</span>`;
      btn.addEventListener("click", () => {
        activeYear = yr;
        renderAll();
      });
      yearPillsEl.appendChild(btn);
    });

    sortToggleLabel.textContent =
      sortOrder === "desc" ? "由新至舊 ↓" : "由舊至新 ↑";
  }

  sortToggleBtn.addEventListener("click", () => {
    sortOrder = sortOrder === "desc" ? "asc" : "desc";
    renderAll();
  });

  // --- Render Part 1: Exchange & Study Tours ---
  const toursContainer = document.getElementById("tours-list");

  function renderTours() {
    const filteredTours = sortByDate(
      data.tours.filter((t) => activeYear === "全部年度" || t.academicYear === activeYear)
    );

    document.getElementById("nav-tours-count").textContent = `(${filteredTours.length})`;
    toursContainer.innerHTML = "";

    if (!filteredTours.length) {
      toursContainer.innerHTML = `<div class="empty-state">「${activeYear}」暫無內地交流及考察團記錄。</div>`;
      return;
    }

    filteredTours.forEach((tour) => {
      const card = document.createElement("article");
      card.className = "tour-card";
      card.id = tour.id;

      let currentIdx = 0;

      const thumbsHtml = tour.photos
        .map(
          (src, idx) => `
            <button type="button" class="thumb-btn ${idx === 0 ? "active" : ""}" data-idx="${idx}" aria-label="檢視第 ${idx + 1} 張照片">
              <img src="${src}" alt="${tour.title} 縮圖 ${idx + 1}" loading="lazy" />
            </button>
          `
        )
        .join("");

      const reflectionsHtml = (tour.reflections || [])
        .map(
          (r) => `
            <div class="reflection-card">
              <div>
                <h4 class="reflection-topic">「${r.topic}」</h4>
                <p class="reflection-text">${r.excerpt}</p>
              </div>
              <div class="reflection-author">—— ${r.student}</div>
            </div>
          `
        )
        .join("");

      card.innerHTML = `
        <div class="tour-top">
          <div class="tour-gallery">
            <div class="tour-main-photo-wrap" title="點擊放大瀏覽相冊">
              <img class="tour-main-photo" src="${tour.photos[0]}" alt="${tour.title} 活動照片" loading="lazy" />
              <span class="photo-zoom-hint">點擊放大 · 共 ${tour.photos.length} 張</span>
            </div>
            <div class="tour-thumbs">${thumbsHtml}</div>
          </div>
          <div class="tour-body">
            <div class="meta-row">
              <span class="badge badge-crimson">${tour.tag}</span>
              <span class="badge badge-gold">${tour.academicYear}</span>
              <span class="badge badge-date">${tour.date}</span>
            </div>
            <h3 class="tour-title">${tour.title}</h3>
            <div class="tour-location">${tour.location}</div>
            <h4 class="block-heading">活動介紹</h4>
            <p class="tour-intro">${tour.intro}</p>
          </div>
        </div>
        <div class="tour-reflections">
          <div class="reflections-header">
            <h4 class="block-heading" style="margin:0;">學生反思與感想</h4>
            <span class="reflections-sub">節錄自參與同學真實考察報告及感言</span>
          </div>
          <div class="reflections-grid">${reflectionsHtml}</div>
        </div>
      `;

      const mainWrap = card.querySelector(".tour-main-photo-wrap");
      const mainImg = card.querySelector(".tour-main-photo");
      const thumbBtns = card.querySelectorAll(".thumb-btn");

      thumbBtns.forEach((btn) => {
        btn.addEventListener("click", () => {
          currentIdx = Number(btn.dataset.idx);
          mainImg.src = tour.photos[currentIdx];
          thumbBtns.forEach((b) => b.classList.remove("active"));
          btn.classList.add("active");
        });
      });

      mainWrap.addEventListener("click", () => {
        openLightbox(tour.photos, currentIdx, `${tour.title}（${tour.date}）`);
      });

      toursContainer.appendChild(card);
    });
  }

  // --- Render Part 2: School Activities, Workshops, Visits & Talks ---
  const filterContainer = document.getElementById("filter-pills");
  const searchInput = document.getElementById("activity-search");
  const activitiesGrid = document.getElementById("activities-grid");

  const categories = ["全部", ...Array.from(new Set(data.activities.map((a) => a.category)))];

  function renderFilterPills() {
    const yearScoped = data.activities.filter(
      (a) => activeYear === "全部年度" || a.academicYear === activeYear
    );
    document.getElementById("nav-activities-count").textContent = `(${yearScoped.length})`;

    filterContainer.innerHTML = "";
    categories.forEach((cat) => {
      const count =
        cat === "全部"
          ? yearScoped.length
          : yearScoped.filter((a) => a.category === cat).length;
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `filter-pill ${cat === activeCategory ? "active" : ""}`;
      btn.textContent = `${cat} (${count})`;
      btn.addEventListener("click", () => {
        activeCategory = cat;
        renderFilterPills();
        renderActivities();
      });
      filterContainer.appendChild(btn);
    });
  }

  function renderActivities() {
    const q = searchQuery.trim().toLowerCase();
    const filtered = sortByDate(
      data.activities.filter((act) => {
        const matchYear = activeYear === "全部年度" || act.academicYear === activeYear;
        const matchCat = activeCategory === "全部" || act.category === activeCategory;
        const matchQuery =
          !q ||
          act.title.toLowerCase().includes(q) ||
          act.intro.toLowerCase().includes(q) ||
          act.date.toLowerCase().includes(q) ||
          act.academicYear.toLowerCase().includes(q) ||
          act.category.toLowerCase().includes(q);
        return matchYear && matchCat && matchQuery;
      })
    );

    activitiesGrid.innerHTML = "";

    if (!filtered.length) {
      activitiesGrid.innerHTML = `<div class="empty-state">暫無符合條件的活動記錄，請嘗試切換學年度、分類或關鍵字。</div>`;
      return;
    }

    filtered.forEach((act) => {
      const card = document.createElement("article");
      card.className = "activity-card";
      card.id = act.id;

      const photoCount = act.photos.length;
      const mosaicHtml = act.photos
        .map(
          (src, idx) => `
            <div class="mosaic-item" data-idx="${idx}" title="點擊放大瀏覽">
              <img src="${src}" alt="${act.title} 照片 ${idx + 1}" loading="lazy" />
            </div>
          `
        )
        .join("");

      card.innerHTML = `
        <div class="activity-gallery">
          <div class="photo-mosaic count-${photoCount}">
            ${mosaicHtml}
          </div>
        </div>
        <div class="activity-body">
          <div class="meta-row">
            <span class="badge badge-crimson">${act.category}</span>
            <span class="badge badge-gold">${act.academicYear}</span>
            <span class="badge badge-date">${act.date}</span>
          </div>
          <h3 class="activity-title">${act.title}</h3>
          <p class="activity-intro">${act.intro}</p>
          <div class="activity-footer">
            <span>共 ${photoCount} 張活動照片</span>
            <button type="button" class="view-photos-btn">放大瀏覽相冊 →</button>
          </div>
        </div>
      `;

      card.querySelectorAll(".mosaic-item").forEach((item) => {
        item.addEventListener("click", () => {
          openLightbox(act.photos, Number(item.dataset.idx), `${act.title}（${act.date}）`);
        });
      });

      card.querySelector(".view-photos-btn").addEventListener("click", () => {
        openLightbox(act.photos, 0, `${act.title}（${act.date}）`);
      });

      activitiesGrid.appendChild(card);
    });
  }

  function renderAll() {
    renderYearBar();
    renderTours();
    renderFilterPills();
    renderActivities();
  }

  searchInput.addEventListener("input", (e) => {
    searchQuery = e.target.value;
    renderActivities();
  });

  renderAll();
})();
