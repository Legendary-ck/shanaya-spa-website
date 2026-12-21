/* ============================================================================
   SHAYANA BEAUTY SPA AND BARBER SHOP — ELEVATED INTERACTIVE APP
   Editorial Menu Ledger · Contact-Sheet Lookbook · Scroll Progress · Zero Deps
   ============================================================================ */

(function () {
  "use strict";

  const DATA = window.SHAYANA_DATA;
  if (!DATA) return;

  const STORAGE_KEY = "shayana_booking_list_v1";

  const state = {
    activeServiceCat: "all",
    activeGalleryCat: "all",
    selectedIds: loadSelected(),
    lightboxIndex: -1,
    filteredGallery: [...DATA.gallery]
  };

  const MONO_IMAGES = new Set(["service-hair.jpg", "gallery-tools.jpg"]);

  const WA_ICON =
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="7" y1="17" x2="17" y2="7"/><polyline points="7 7 17 7 17 17"/></svg>';

  function loadSelected() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? parsed.filter((id) => DATA.services.some((s) => s.id === id))
        : [];
    } catch {
      return [];
    }
  }

  function saveSelected() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state.selectedIds));
    } catch {
      /* ignore storage errors */
    }
  }

  function buildWhatsAppUrl(message) {
    return `https://wa.me/${DATA.business.phoneRaw}?text=${encodeURIComponent(message)}`;
  }

  function toast(msg) {
    const el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.classList.add("is-visible");
    window.clearTimeout(toast._t);
    toast._t = window.setTimeout(() => el.classList.remove("is-visible"), 2600);
  }

  /* 1. Live Status in Zambia Time (Africa/Lusaka) */
  function getLusakaStatus() {
    try {
      const now = new Date();
      const parts = new Intl.DateTimeFormat("en-GB", {
        timeZone: DATA.business.timezone,
        weekday: "short",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }).formatToParts(now);

      const map = Object.fromEntries(parts.map((p) => [p.type, p.value]));
      const dayMap = { Sun: 0, Mon: 1, Tue: 2, Wed: 3, Thu: 4, Fri: 5, Sat: 6 };
      const dayIndex = dayMap[map.weekday] ?? now.getDay();
      const curMinutes = parseInt(map.hour, 10) * 60 + parseInt(map.minute, 10);

      const today = DATA.business.hours.find((h) => h.dayIndex === dayIndex);
      if (!today) return { isOpen: false, dayIndex };

      const [oh, om] = today.open.split(":").map(Number);
      const [ch, cm] = today.close.split(":").map(Number);
      const isOpen = curMinutes >= oh * 60 + om && curMinutes < ch * 60 + cm;

      return { isOpen, dayIndex, today };
    } catch {
      return { isOpen: false, dayIndex: new Date().getDay() };
    }
  }

  function formatTime(hhmm) {
    const [h, m] = hhmm.split(":").map(Number);
    const suffix = h >= 12 ? "pm" : "am";
    const h12 = h % 12 || 12;
    return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
  }

  function renderHoursAndStatus() {
    const status = getLusakaStatus();

    const heroPill = document.getElementById("hero-open-status");
    if (heroPill) {
      const label = status.isOpen && status.today
        ? `Open until ${formatTime(status.today.close)}`
        : "Closed now · See hours";
      heroPill.innerHTML = `<span class="status-dot ${status.isOpen ? "" : "status-dot--closed"}"></span>${label}`;
    }

    const panelBadge = document.getElementById("hours-live-badge");
    if (panelBadge) {
      panelBadge.textContent = status.isOpen ? "Open Now" : "Closed Now";
      panelBadge.classList.toggle("live-badge--closed", !status.isOpen);
    }

    const list = document.getElementById("hours-list");
    if (list) {
      list.innerHTML = DATA.business.hours
        .map(
          (h) => `
          <li class="hours-row ${h.dayIndex === status.dayIndex ? "is-today" : ""}">
            <span class="hours-row__day">${h.day}</span>
            <span>${h.label}</span>
          </li>`
        )
        .join("");
    }
  }

  /* 2. Editorial Treatment Menu Tabs & Grouped Ledger */
  function renderServiceTabs() {
    const container = document.getElementById("service-tabs");
    if (!container) return;

    container.innerHTML = DATA.categories
      .map((cat) => {
        const count =
          cat.id === "all"
            ? DATA.services.length
            : DATA.services.filter((s) => s.category === cat.id).length;
        const active = cat.id === state.activeServiceCat;
        return `
          <button
            type="button"
            class="filter-tab ${active ? "is-active" : ""}"
            role="tab"
            aria-selected="${active}"
            data-service-cat="${cat.id}"
          >
            <span>${cat.label}</span>
            <span class="filter-tab__count">${count}</span>
          </button>`;
      })
      .join("");
  }

  function renderServices() {
    const container = document.getElementById("services-grid");
    if (!container) return;

    const groupsToRender =
      state.activeServiceCat === "all"
        ? DATA.categories.filter((c) => c.id !== "all")
        : DATA.categories.filter((c) => c.id === state.activeServiceCat);

    let globalIdx = 0;

    container.innerHTML = groupsToRender
      .map((cat, gIdx) => {
        const items = DATA.services.filter((s) => s.category === cat.id);
        const roman = ["01", "02", "03", "04"][gIdx] || String(gIdx + 1).padStart(2, "0");

        const rowsHtml = items
          .map((s) => {
            globalIdx += 1;
            const num = String(globalIdx).padStart(2, "0");
            const isSel = state.selectedIds.includes(s.id);
            const waMsg = `Hello Shayana Beauty Spa and Barber Shop, I would like to enquire about ${s.name} (availability and pricing).`;
            return `
              <article class="ledger-row ${isSel ? "is-selected" : ""}">
                <span class="ledger-row__num">${num}</span>
                <h4 class="ledger-row__name">${s.name}</h4>
                <p class="ledger-row__desc">${s.description}</p>
                <div class="ledger-row__actions">
                  <button
                    type="button"
                    class="svc-toggle ${isSel ? "is-selected" : ""}"
                    data-toggle-service="${s.id}"
                    aria-pressed="${isSel}"
                  >
                    ${isSel ? "✓ Added" : "+ Select"}
                  </button>
                  <a
                    class="svc-ask"
                    href="${buildWhatsAppUrl(waMsg)}"
                    target="_blank"
                    rel="noopener noreferrer"
                    title="Enquire about ${s.name} on WhatsApp"
                    aria-label="Enquire about ${s.name} on WhatsApp"
                  >
                    ${WA_ICON}
                  </a>
                </div>
              </article>`;
          })
          .join("");

        return `
          <section class="ledger-group" aria-label="${cat.label}">
            <div class="ledger-group__head">
              <h3 class="ledger-group__title">
                <span class="ledger-group__idx">${roman}</span>${cat.label}
              </h3>
              <span class="ledger-group__meta">${items.length} ${items.length === 1 ? "service" : "services"}</span>
            </div>
            <div class="ledger-list">${rowsHtml}</div>
          </section>`;
      })
      .join("");
  }

  /* 3. Booking Bag Sync */
  function toggleServiceSelection(id) {
    const idx = state.selectedIds.indexOf(id);
    const svc = DATA.services.find((s) => s.id === id);
    if (!svc) return;

    if (idx === -1) {
      state.selectedIds.push(id);
      toast(`Added ${svc.name} to your list`);
    } else {
      state.selectedIds.splice(idx, 1);
      toast(`Removed ${svc.name}`);
    }

    saveSelected();
    renderServices();
    syncBookingUI();
  }

  function syncBookingUI() {
    const count = state.selectedIds.length;
    const selectedServices = state.selectedIds
      .map((id) => DATA.services.find((s) => s.id === id))
      .filter(Boolean);

    const badge = document.getElementById("header-bag-count");
    if (badge) {
      badge.textContent = count;
      badge.classList.toggle("is-empty", count === 0);
    }

    const bar = document.getElementById("booking-bar");
    const barCount = document.getElementById("booking-bar-count");
    if (bar && barCount) {
      barCount.textContent = `${count} ${count === 1 ? "treatment" : "treatments"}`;
      bar.classList.toggle("is-visible", count > 0);
      document.body.classList.toggle("has-booking-bar", count > 0);
    }

    const drawerBody = document.getElementById("drawer-body");
    const drawerWaBtn = document.getElementById("drawer-wa-btn");
    const drawerToForm = document.getElementById("drawer-to-form");
    const drawerClear = document.getElementById("drawer-clear-btn");

    if (drawerBody) {
      if (count === 0) {
        drawerBody.innerHTML = `
          <div class="drawer__empty">
            <p style="font-family:var(--font-display);font-size:1.55rem;margin:0 0 0.5rem;color:var(--text-dark);">Your booking list is empty</p>
            <p style="font-size:0.88rem;margin:0 0 1.4rem;">Tap <strong>+ Select</strong> on any treatment in our menu to enquire about multiple services in one WhatsApp message.</p>
            <a href="#services" class="btn btn--dark btn--sm" data-close-drawer>Browse Menu</a>
          </div>`;
      } else {
        drawerBody.innerHTML = selectedServices
          .map(
            (s) => `
            <div class="drawer__item">
              <div>
                <div class="drawer__item-name">${s.name}</div>
                <div class="drawer__item-cat">${s.categoryLabel} · Price confirmed on consultation</div>
              </div>
              <button type="button" class="drawer__remove" data-toggle-service="${s.id}">Remove</button>
            </div>`
          )
          .join("");
      }
    }

    if (drawerWaBtn) {
      const names = selectedServices.map((s) => `• ${s.name}`).join("\n");
      const msg =
        count > 0
          ? `Hello Shayana Beauty Spa and Barber Shop, I would like to book / enquire about:\n${names}\n\nCould you share availability and pricing? Thank you.`
          : "Hello Shayana Beauty Spa and Barber Shop, I visited your website and would like to make a booking enquiry.";
      drawerWaBtn.href = buildWhatsAppUrl(msg);
    }

    if (drawerToForm) drawerToForm.style.display = count > 0 ? "inline-flex" : "none";
    if (drawerClear) drawerClear.style.display = count > 0 ? "inline-flex" : "none";

    const chips = document.getElementById("form-selected-chips");
    if (chips) {
      chips.innerHTML = selectedServices
        .map(
          (s) => `
          <span class="chip">
            ${s.name}
            <button type="button" data-toggle-service="${s.id}" aria-label="Remove ${s.name}">×</button>
          </span>`
        )
        .join("");
    }
  }

  /* 4. Contact-Sheet Editorial Lookbook (clean unobstructed photography!) */
  function renderGallery() {
    const grid = document.getElementById("gallery-grid");
    if (!grid) return;

    state.filteredGallery =
      state.activeGalleryCat === "all"
        ? DATA.gallery
        : DATA.gallery.filter((item) => item.category === state.activeGalleryCat);

    grid.innerHTML = state.filteredGallery
      .map((item, idx) => {
        const cls =
          state.activeGalleryCat === "all"
            ? item.aspect === "wide"
              ? "gallery-card gallery-card--wide"
              : item.aspect === "tall"
              ? "gallery-card gallery-card--tall"
              : "gallery-card"
            : "gallery-card";
        const fileName = item.src.split("/").pop();
        const monoCls = MONO_IMAGES.has(fileName) ? "is-mono" : "";
        return `
          <button
            type="button"
            class="${cls}"
            data-lightbox-index="${idx}"
            aria-label="Preview ${item.title}"
          >
            <div class="gallery-card__frame">
              <img class="${monoCls}" src="${item.src}" alt="${item.alt}" loading="lazy" />
            </div>
            <div class="gallery-card__meta">
              <span class="gallery-card__title">${item.title}</span>
              <span class="gallery-card__cat">${item.categoryLabel}</span>
            </div>
          </button>`;
      })
      .join("");
  }

  function openLightbox(index) {
    state.lightboxIndex = index;
    updateLightbox();
    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.classList.add("is-open");
      lb.setAttribute("aria-hidden", "false");
      document.body.classList.add("lightbox-open");
    }
  }

  function closeLightbox() {
    const lb = document.getElementById("lightbox");
    if (lb) {
      lb.classList.remove("is-open");
      lb.setAttribute("aria-hidden", "true");
      document.body.classList.remove("lightbox-open");
    }
  }

  function updateLightbox() {
    const items = state.filteredGallery;
    if (!items.length) return;
    state.lightboxIndex = (state.lightboxIndex + items.length) % items.length;
    const item = items[state.lightboxIndex];

    const img = document.getElementById("lightbox-img");
    const title = document.getElementById("lightbox-title");
    const sub = document.getElementById("lightbox-sub");
    const book = document.getElementById("lightbox-book");

    if (img) {
      img.src = item.src;
      img.alt = item.alt;
    }
    if (title) title.textContent = item.title;
    if (sub) sub.textContent = `${item.categoryLabel} · Illustrative preview visual`;
    if (book) {
      book.href = buildWhatsAppUrl(
        `Hello Shayana Beauty Spa and Barber Shop, I would like to enquire about ${item.serviceRef}.`
      );
    }
  }

  /* 5. FAQ Accordion */
  function renderFaqs() {
    const list = document.getElementById("faq-list");
    if (!list) return;

    list.innerHTML = DATA.faqs
      .map(
        (faq, idx) => `
        <div class="faq-item ${idx === 0 ? "is-open" : ""}">
          <button type="button" class="faq-trigger" aria-expanded="${idx === 0}" data-faq-toggle>
            <span>${faq.q}</span>
            <span class="faq-icon" aria-hidden="true"></span>
          </button>
          <div class="faq-panel">
            <div class="faq-panel__inner">
              <p>${faq.a}</p>
            </div>
          </div>
        </div>`
      )
      .join("");
  }

  /* 6. Smart Validated WhatsApp Booking Form */
  function setupEnquiryForm() {
    const form = document.getElementById("enquiry-form");
    if (!form) return;

    const serviceSelect = document.getElementById("enq-service");
    if (serviceSelect) {
      serviceSelect.innerHTML =
        `<option value="">Use selected list (or add another)</option>` +
        DATA.services.map((s) => `<option value="${s.name}">${s.name}</option>`).join("");
    }

    const previewBox = document.getElementById("form-preview-box");
    const previewText = document.getElementById("form-preview-text");
    const previewWaBtn = document.getElementById("form-preview-wa");
    const copyBtn = document.getElementById("form-copy-btn");
    let lastMessage = "";

    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const hp = form.querySelector('input[name="website"]');
      if (hp && hp.value.trim() !== "") return;

      const nameEl = document.getElementById("enq-name");
      const phoneEl = document.getElementById("enq-phone");
      const dateEl = document.getElementById("enq-date");
      const timeEl = document.getElementById("enq-time");
      const noteEl = document.getElementById("enq-note");

      let valid = true;

      const setError = (input, msg) => {
        const field = input.closest(".field");
        const err = field ? field.querySelector(".field__error") : null;
        if (field) field.classList.toggle("has-error", Boolean(msg));
        if (err) err.textContent = msg || "";
        if (msg) valid = false;
      };

      setError(nameEl, nameEl.value.trim().length < 2 ? "Please enter your full name." : "");
      setError(
        phoneEl,
        phoneEl.value.replace(/\D/g, "").length < 9
          ? "Please enter a valid phone or WhatsApp number."
          : ""
      );

      if (!valid) {
        toast("Please check the highlighted fields.");
        return;
      }

      const selectedNames = state.selectedIds
        .map((id) => DATA.services.find((s) => s.id === id)?.name)
        .filter(Boolean);
      const dropdownChoice = serviceSelect.value.trim();
      const serviceList = [...selectedNames];
      if (dropdownChoice && !serviceList.includes(dropdownChoice)) {
        serviceList.push(dropdownChoice);
      }

      const lines = [
        `Hello Shayana Beauty Spa and Barber Shop,`,
        ``,
        `Appointment Enquiry:`,
        `• Name: ${nameEl.value.trim()}`,
        `• Phone: ${phoneEl.value.trim()}`,
        `• Treatment(s): ${serviceList.length ? serviceList.join(", ") : "General enquiry"}`
      ];

      if (dateEl.value) lines.push(`• Preferred Date: ${dateEl.value}`);
      if (timeEl.value) lines.push(`• Preferred Time: ${timeEl.value}`);
      if (noteEl.value.trim()) lines.push(`• Notes: ${noteEl.value.trim()}`);
      lines.push(``, `Please confirm availability and pricing. Thank you!`);

      lastMessage = lines.join("\n");

      if (previewText) previewText.textContent = lastMessage;
      if (previewWaBtn) previewWaBtn.href = buildWhatsAppUrl(lastMessage);
      if (previewBox) {
        previewBox.classList.add("is-visible");
        previewBox.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }

      toast("Enquiry ready — tap Open in WhatsApp.");
    });

    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        if (!lastMessage) return;
        try {
          await navigator.clipboard.writeText(lastMessage);
          toast("Message copied to clipboard.");
        } catch {
          toast("Select and copy the message above.");
        }
      });
    }
  }

  /* 7. Drawers, Header Scroll State & Progress Hairline */
  function openDrawer(id) {
    const el = document.getElementById(id);
    if (!el) return;
    el.classList.add("is-open");
    el.setAttribute("aria-hidden", "false");
    document.body.classList.add("drawer-open");
  }

  function closeAllDrawers() {
    document.querySelectorAll(".drawer.is-open, .mobile-nav.is-open").forEach((el) => {
      el.classList.remove("is-open");
      el.setAttribute("aria-hidden", "true");
    });
    document.body.classList.remove("drawer-open");
  }

  function setupScrollEffects() {
    const header = document.getElementById("site-header");
    const progress = document.getElementById("scroll-progress");

    const onScroll = () => {
      const y = window.scrollY;
      if (header) header.classList.toggle("is-scrolled", y > 48);
      if (progress) {
        const docH = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docH > 0 ? Math.min(100, Math.max(0, (y / docH) * 100)) : 0;
        progress.style.width = `${pct.toFixed(1)}%`;
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const reveals = document.querySelectorAll(".reveal");
    if ("IntersectionObserver" in window && reveals.length) {
      const io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("is-visible");
              io.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: "0px 0px -36px 0px" }
      );
      reveals.forEach((el) => io.observe(el));
    } else {
      reveals.forEach((el) => el.classList.add("is-visible"));
    }

    const sections = document.querySelectorAll("main section[id]");
    const navLinks = document.querySelectorAll(".nav__link");
    if ("IntersectionObserver" in window && sections.length && navLinks.length) {
      const spy = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.id;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`);
            });
          });
        },
        { rootMargin: "-40% 0px -50% 0px" }
      );
      sections.forEach((sec) => spy.observe(sec));
    }
  }

  /* 8. Event Delegation */
  document.addEventListener("click", (e) => {
    const target = e.target;

    const svcTab = target.closest("[data-service-cat]");
    if (svcTab) {
      state.activeServiceCat = svcTab.dataset.serviceCat;
      renderServiceTabs();
      renderServices();
      return;
    }

    const filterJump = target.closest("[data-jump-cat]");
    if (filterJump) {
      state.activeServiceCat = filterJump.dataset.jumpCat;
      renderServiceTabs();
      renderServices();
      return;
    }

    const galTab = target.closest("[data-gallery-cat]");
    if (galTab) {
      state.activeGalleryCat = galTab.dataset.galleryCat;
      document.querySelectorAll("[data-gallery-cat]").forEach((b) => {
        const active = b.dataset.galleryCat === state.activeGalleryCat;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-selected", active);
      });
      renderGallery();
      return;
    }

    const toggleSvc = target.closest("[data-toggle-service]");
    if (toggleSvc) {
      toggleServiceSelection(toggleSvc.dataset.toggleService);
      return;
    }

    const lbTrigger = target.closest("[data-lightbox-index]");
    if (lbTrigger) {
      openLightbox(parseInt(lbTrigger.dataset.lightboxIndex, 10));
      return;
    }

    if (target.closest("[data-open-drawer]")) {
      openDrawer(target.closest("[data-open-drawer]").dataset.openDrawer);
      return;
    }

    if (target.closest("[data-close-drawer]")) {
      closeAllDrawers();
      return;
    }

    if (target.closest("[data-clear-booking]")) {
      state.selectedIds = [];
      saveSelected();
      renderServices();
      syncBookingUI();
      toast("Booking list cleared");
      return;
    }

    const faqBtn = target.closest("[data-faq-toggle]");
    if (faqBtn) {
      const item = faqBtn.closest(".faq-item");
      const open = item.classList.toggle("is-open");
      faqBtn.setAttribute("aria-expanded", String(open));
      return;
    }

    if (target.closest("[data-lb-close]") || target.id === "lightbox") {
      closeLightbox();
      return;
    }
    if (target.closest("[data-lb-prev]")) {
      state.lightboxIndex -= 1;
      updateLightbox();
      return;
    }
    if (target.closest("[data-lb-next]")) {
      state.lightboxIndex += 1;
      updateLightbox();
      return;
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      closeLightbox();
      closeAllDrawers();
    }
    const lb = document.getElementById("lightbox");
    if (lb && lb.classList.contains("is-open")) {
      if (e.key === "ArrowLeft") {
        state.lightboxIndex -= 1;
        updateLightbox();
      } else if (e.key === "ArrowRight") {
        state.lightboxIndex += 1;
        updateLightbox();
      }
    }
  });

  /* 9. Init */
  const yearEl = document.getElementById("copyright-year");
  if (yearEl) yearEl.textContent = String(new Date().getFullYear());

  renderHoursAndStatus();
  renderServiceTabs();
  renderServices();
  renderGallery();
  renderFaqs();
  syncBookingUI();
  setupEnquiryForm();
  setupScrollEffects();
})();
