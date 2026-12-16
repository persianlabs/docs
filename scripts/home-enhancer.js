/* Browser enhancer for the prerendered production home. No framework runtime. */
(() => {
  "use strict";

  const data = window.__PL_SEARCH__;
  if (!data) return;

  const services = data.services;
  const categories = data.categories;
  const artifactLabels = data.artifactLabels;
  const logos = data.logos || {};
  const categoryBySlug = new Map(categories.map((category) => [category.slug, category]));
  const FA_DIGITS = "۰۱۲۳۴۵۶۷۸۹";

  function toFa(value) {
    return String(value).replace(/[0-9]/g, (digit) => FA_DIGITS[Number(digit)]);
  }

  function escapeHtml(value) {
    return String(value).replace(
      /[&<>"']/g,
      (char) =>
        ({
          "&": "&amp;",
          "<": "&lt;",
          ">": "&gt;",
          '"': "&quot;",
          "'": "&#39;",
        })[char],
    );
  }

  // Theme toggle
  const themeButton = document.querySelector('button[aria-label="تغییر تم روشن و تاریک"]');
  if (themeButton) {
    themeButton.addEventListener("click", () => {
      const root = document.documentElement;
      const nextDark = !root.classList.contains("dark");
      const style = document.createElement("style");
      style.textContent =
        "*, *::before, *::after { transition-duration: 0s !important; transition-delay: 0s !important }";
      document.head.appendChild(style);
      requestAnimationFrame(() => {
        requestAnimationFrame(() => style.remove());
      });
      root.classList.toggle("dark", nextDark);
      root.style.colorScheme = nextDark ? "dark" : "light";
      try {
        localStorage.setItem("theme", nextDark ? "dark" : "light");
      } catch {
        // Storage can be unavailable; the theme still flips.
      }
    });
  }

  // Search
  const form = document.querySelector("form[data-hero-search]");
  if (!form) return;
  const input = form.querySelector('input[role="combobox"]');
  if (!(input instanceof HTMLInputElement)) return;

  const status = document.querySelector('[role="status"]');
  const actionButton = form.querySelector("[data-search-action]");

  const panel = document.createElement("div");
  panel.id = "hero-search-results";
  panel.className = "hs-panel";
  panel.hidden = true;
  form.append(panel);

  function normalizeQuery(value) {
    return value
      .normalize("NFKC")
      .replace(/[\u06F0-\u06F9]/g, (digit) => String(digit.charCodeAt(0) - 0x06f0))
      .replace(/[\u0660-\u0669]/g, (digit) => String(digit.charCodeAt(0) - 0x0660))
      .replace(/[\u064A\u0649]/g, "\u06CC")
      .replace(/\u0643/g, "\u06A9")
      .replace(/[\u0623\u0625\u0622]/g, "\u0627")
      .replace(/\u0629/g, "\u0647")
      .replace(/\u0624/g, "\u0648")
      .replace(/\u0626/g, "\u06CC")
      .replace(/[\u064B-\u065F\u0670]/g, "")
      .replace(/\u0640/g, "")
      .replace(/\u200C/g, " ")
      .toLowerCase()
      .replace(/[^\p{L}\p{N} ]+/gu, " ")
      .replace(/\s+/g, " ")
      .trim();
  }

  function compact(value) {
    return value.replace(/ /g, "");
  }

  function matchScore(haystack, needle) {
    const hay = compact(haystack);
    const need = compact(needle);
    if (!hay || !need) return 0;
    if (hay === need) return 1;
    if (hay.startsWith(need)) return 0.9 - Math.min(0.2, (hay.length - need.length) * 0.004);
    if (haystack.split(" ").some((word) => word.startsWith(need))) return 0.78;
    if (hay.includes(need)) return 0.55;
    return 0;
  }

  const ARTIFACT_KEYS = Object.keys(artifactLabels);

  function bestServiceScore(service, needle) {
    const fields = [
      { score: matchScore(normalizeQuery(service.nameFa), needle), field: "nameFa" },
      { score: matchScore(normalizeQuery(service.name), needle), field: "name" },
      { score: matchScore(normalizeQuery(service.id), needle), field: "id" },
      ...service.aliases.map((alias) => ({
        score: matchScore(normalizeQuery(alias), needle) * 0.96,
        field: "alias",
      })),
    ];
    const category = categoryBySlug.get(service.category);
    if (category) {
      fields.push(
        { score: matchScore(normalizeQuery(category.name), needle) * 0.55, field: "category" },
        { score: matchScore(normalizeQuery(category.latin), needle) * 0.5, field: "category" },
      );
    }
    for (const artifact of ARTIFACT_KEYS) {
      if (!service.artifacts.includes(artifact)) continue;
      fields.push({
        score: matchScore(normalizeQuery(artifactLabels[artifact]), needle) * 0.4,
        field: "artifact",
      });
    }
    let best = { score: 0, field: "" };
    for (const candidate of fields) {
      if (candidate.score > best.score) best = candidate;
    }
    return best;
  }

  function bestCategoryScore(category, needle) {
    return Math.max(
      matchScore(normalizeQuery(category.name), needle),
      matchScore(normalizeQuery(category.latin), needle) * 0.85,
      matchScore(normalizeQuery(category.description), needle) * 0.6,
      ...category.examples.map((example) => matchScore(normalizeQuery(example), needle) * 0.7),
    );
  }

  function searchLibrary(query, options) {
    const serviceLimit = options?.serviceLimit ?? 8;
    const categoryLimit = options?.categoryLimit ?? 4;
    const needle = compact(normalizeQuery(query));
    if (!needle) return { services: [], categories: [], serviceTotal: 0 };

    const serviceHits = [];
    for (const service of services) {
      const { score, field } = bestServiceScore(service, needle);
      if (score <= 0) continue;
      const category = categoryBySlug.get(service.category);
      if (!category) continue;
      serviceHits.push({ service, category, score, field });
    }
    serviceHits.sort(
      (a, b) =>
        b.score - a.score ||
        Number(b.service.official) - Number(a.service.official) ||
        b.service.artifacts.length - a.service.artifacts.length ||
        a.service.nameFa.localeCompare(b.service.nameFa, "fa"),
    );

    const categoryHits = [];
    for (const category of categories) {
      const score = bestCategoryScore(category, needle);
      if (score < 0.5) continue;
      categoryHits.push({ category, score });
    }
    categoryHits.sort((a, b) => b.score - a.score || b.category.count - a.category.count);

    return {
      services: serviceHits.slice(0, serviceLimit),
      categories: categoryHits.slice(0, categoryLimit),
      serviceTotal: serviceHits.length,
    };
  }

  let rows = [];
  let optionCount = 0;
  let activeIndex = -1;

  function setActive(next) {
    activeIndex = next;
    const links = panel.querySelectorAll('a[role="option"]');
    links.forEach((link, index) => {
      const active = index === activeIndex;
      link.classList.toggle("is-active", active);
      link.setAttribute("aria-selected", active ? "true" : "false");
    });
    if (activeIndex >= 0 && links[activeIndex]) {
      input.setAttribute("aria-activedescendant", links[activeIndex].id);
      links[activeIndex].scrollIntoView({ block: "nearest" });
    } else {
      input.removeAttribute("aria-activedescendant");
    }
  }

  let scrollCleanup = null;
  let scrollHideTimer = 0;

  function clearScrollArea() {
    window.clearTimeout(scrollHideTimer);
    if (scrollCleanup) {
      scrollCleanup();
      scrollCleanup = null;
    }
  }

  function initScrollArea() {
    clearScrollArea();
    const root = panel.querySelector(".hs-scroll");
    if (!(root instanceof HTMLElement)) return;
    const viewport = root.querySelector(".hs-scroll-viewport");
    const thumb = root.querySelector(".hs-scroll-thumb");
    if (!(viewport instanceof HTMLElement) || !(thumb instanceof HTMLElement)) return;

    let dragging = false;
    let startY = 0;
    let startScrollTop = 0;

    function sync() {
      const overflowY = viewport.scrollHeight > viewport.clientHeight + 1;
      if (overflowY) root.setAttribute("data-overflow-y", "");
      else root.removeAttribute("data-overflow-y");
      if (viewport.scrollTop <= 1) root.setAttribute("data-at-y-start", "");
      else root.removeAttribute("data-at-y-start");
      if (viewport.scrollTop + viewport.clientHeight >= viewport.scrollHeight - 1) {
        root.setAttribute("data-at-y-end", "");
      } else {
        root.removeAttribute("data-at-y-end");
      }
      if (!overflowY) {
        thumb.style.height = "0px";
        return;
      }
      const trackHeight = viewport.clientHeight;
      const thumbHeight = Math.max(
        24,
        Math.round((viewport.clientHeight / viewport.scrollHeight) * trackHeight),
      );
      const maxScroll = viewport.scrollHeight - viewport.clientHeight;
      const maxTop = Math.max(0, trackHeight - thumbHeight);
      const top = maxScroll > 0 ? (viewport.scrollTop / maxScroll) * maxTop : 0;
      thumb.style.height = thumbHeight + "px";
      thumb.style.transform = "translate3d(0, " + top + "px, 0)";
    }

    function onScroll() {
      root.setAttribute("data-scrolling", "");
      window.clearTimeout(scrollHideTimer);
      scrollHideTimer = window.setTimeout(() => root.removeAttribute("data-scrolling"), 600);
      sync();
    }

    function onPointerDown(event) {
      if (!(event instanceof PointerEvent) || event.button !== 0) return;
      dragging = true;
      startY = event.clientY;
      startScrollTop = viewport.scrollTop;
      thumb.setAttribute("data-dragging", "");
      thumb.setPointerCapture(event.pointerId);
      event.preventDefault();
    }

    function onPointerMove(event) {
      if (!dragging) return;
      const trackHeight = viewport.clientHeight;
      const thumbHeight = thumb.getBoundingClientRect().height;
      const maxScroll = viewport.scrollHeight - viewport.clientHeight;
      const maxTop = Math.max(1, trackHeight - thumbHeight);
      viewport.scrollTop = startScrollTop + ((event.clientY - startY) / maxTop) * maxScroll;
    }

    function onPointerUp(event) {
      if (!dragging) return;
      dragging = false;
      thumb.removeAttribute("data-dragging");
      if (thumb.hasPointerCapture(event.pointerId)) thumb.releasePointerCapture(event.pointerId);
    }

    viewport.addEventListener("scroll", onScroll, { passive: true });
    thumb.addEventListener("pointerdown", onPointerDown);
    thumb.addEventListener("pointermove", onPointerMove);
    thumb.addEventListener("pointerup", onPointerUp);
    thumb.addEventListener("pointercancel", onPointerUp);
    scrollCleanup = () => {
      viewport.removeEventListener("scroll", onScroll);
      thumb.removeEventListener("pointerdown", onPointerDown);
      thumb.removeEventListener("pointermove", onPointerMove);
      thumb.removeEventListener("pointerup", onPointerUp);
      thumb.removeEventListener("pointercancel", onPointerUp);
    };
    sync();
    requestAnimationFrame(sync);
  }

  function close() {
    clearScrollArea();
    form.removeAttribute("data-open");
    input.setAttribute("aria-expanded", "false");
    input.removeAttribute("aria-controls");
    input.removeAttribute("aria-activedescendant");
    panel.hidden = true;
    panel.innerHTML = "";
    rows = [];
    optionCount = 0;
    activeIndex = -1;
    if (status) status.textContent = "";
  }

  function goToRow(row) {
    if (!row) return;
    const href =
      row.kind === "service"
        ? `/services/${encodeURIComponent(row.service.id)}.md`
        : `/categories/${encodeURIComponent(row.category.slug)}.md`;
    window.location.assign(href);
  }

  function update() {
    const query = input.value;
    if (actionButton) {
      const filled = query.length > 0;
      actionButton.setAttribute("data-filled", filled ? "true" : "false");
      actionButton.setAttribute("aria-label", filled ? "پاک کردن جستجو" : "تایپ برای جستجو");
    }
    if (!query.trim()) {
      close();
      return;
    }

    activeIndex = -1;
    form.setAttribute("data-open", "true");
    input.setAttribute("aria-expanded", "true");
    input.setAttribute("aria-controls", panel.id);

    const result = searchLibrary(query, { serviceLimit: 8, categoryLimit: 4 });
    rows = [
      ...result.services.map((hit) => ({ kind: "service", ...hit })),
      ...result.categories.map((hit) => ({ kind: "category", ...hit })),
    ];
    optionCount = result.services.length;

    let content = "";
    if (result.services.length > 0) {
      content += '<ul class="hs-list" role="listbox" aria-label="سرویس‌ها">';
      result.services.forEach((hit, index) => {
        const service = hit.service;
        const category = categoryBySlug.get(service.category);
        const tags = service.artifacts
          .map(
            (artifact) =>
              `<span class="hs-tag">${escapeHtml(artifactLabels[artifact] ?? artifact)}</span>`,
          )
          .join("");
        const letter = Array.from(service.nameFa.trim())[0] ?? service.name[0] ?? "؟";
        const logoUrl = logos[service.id];
        const logoMarkup = logoUrl
          ? `<img src="${escapeHtml(logoUrl)}" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">`
          : escapeHtml(letter);
        content += `<li class="hs-item" role="presentation"><a id="hero-search-option-${index}" role="option" aria-selected="false" href="/services/${encodeURIComponent(service.id)}.md" class="hs-link"><span class="hs-main"><span class="hs-names"><span class="hs-name">${escapeHtml(service.nameFa)}</span><span class="hs-latin">${escapeHtml(service.name)}</span></span><span class="hs-meta"><span class="hs-tag hs-tag-brand">${escapeHtml(category?.name ?? service.category)}</span>${tags}</span></span><span class="hs-logo" aria-hidden="true" data-letter="${escapeHtml(letter)}">${logoMarkup}</span></a></li>`;
      });
      content += "</ul>";
    }
    if (result.categories.length > 0) {
      content += '<div class="hs-cats"><span class="hs-cats-label">دسته‌بندی:</span>';
      for (const hit of result.categories) {
        const category = hit.category;
        content += `<a class="hs-cat" href="/categories/${encodeURIComponent(category.slug)}.md">${escapeHtml(category.name)}<span class="hs-cat-count">${toFa(category.count)} سرویس</span></a>`;
      }
      content += "</div>";
    }
    if (rows.length === 0) {
      content += `<div class="hs-empty"><span>برای «${escapeHtml(query.trim())}» سرویسی پیدا نشد.</span><a href="/llms.txt">دیدن فهرست کامل</a></div>`;
    }
    panel.innerHTML = `<div class="hs-scroll" data-slot="scroll-area"><div class="hs-scroll-viewport uix-scroll-fade-y" data-slot="scroll-area-viewport"><div class="hs-scroll-content" data-slot="scroll-area-content">${content}</div></div><div class="hs-scrollbar" data-slot="scroll-area-scrollbar" aria-hidden="true"><div class="hs-scroll-thumb" data-slot="scroll-area-thumb"></div></div></div>`;
    panel.hidden = false;
    initScrollArea();
    panel.querySelectorAll(".hs-logo img").forEach((image) => {
      image.addEventListener("error", () => {
        const holder = image.parentElement;
        if (!holder) return;
        holder.textContent = holder.getAttribute("data-letter") || "؟";
      });
    });
    panel.querySelectorAll('a[role="option"]').forEach((link, index) => {
      link.addEventListener("mouseenter", () => setActive(index));
    });
    if (status) {
      status.textContent =
        result.serviceTotal > 0 ? `${toFa(result.serviceTotal)} سرویس پیدا شد` : "سرویسی پیدا نشد";
    }
  }

  input.addEventListener("input", () => {
    update();
  });

  input.addEventListener("keydown", (event) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      if (optionCount > 0) setActive(Math.min(activeIndex + 1, optionCount - 1));
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      setActive(Math.max(activeIndex - 1, -1));
    } else if (event.key === "Escape") {
      event.preventDefault();
      if (input.value.length > 0) {
        input.value = "";
        update();
      } else {
        input.blur();
      }
    }
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (rows.length > 0) goToRow(rows[activeIndex >= 0 ? activeIndex : 0]);
  });

  actionButton?.addEventListener("click", () => {
    if (input.value.length > 0) {
      input.value = "";
      update();
    }
    input.focus();
  });

  document.addEventListener("keydown", (event) => {
    if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
    const target = event.target;
    if (
      target instanceof HTMLElement &&
      (/^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName) || target.isContentEditable)
    ) {
      return;
    }
    event.preventDefault();
    input.focus();
  });
})();
