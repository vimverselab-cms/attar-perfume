/* ==========================================================================
   ATTAR NOOR · landing page behaviour
   Scent families, scent finder, shop filters, gift list, reviews, FAQ,
   header, mobile menu, hero parallax and the gift-box animation.
   ========================================================================== */

(() => {
  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  const state = {
    category: "All",
    family: "All",
    size: "All",
    maxPrice: 9000,
    query: "",
    sort: "featured"
  };

  const CATEGORIES = ["Attar", "Perfume", "Oud", "Bakhoor", "Gift Set"];

  /* ------------------------------------------------------------------------
     Scent family cards
     ------------------------------------------------------------------------ */
  const renderFamilies = () => {
    const grid = $("#familyGrid");
    if (!grid) return;
    grid.innerHTML = SCENT_FAMILIES.map(
      (f, i) => `
      <article class="family-card reveal" style="--delay:${i * 55}ms" data-flip>
        <div class="family-inner">
          <div class="family-face family-front">
            <img src="${f.image}" alt="${UI.esc(f.alt)}" width="700" height="880" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
            <div class="family-front__body">
              <span class="family-front__mood">${UI.esc(f.mood)}</span>
              <h3>${UI.esc(f.name)}</h3>
              <p>${UI.esc(f.line)}</p>
            </div>
            <button class="family-hit" type="button" data-flip-btn aria-expanded="false" aria-label="Show ${UI.esc(f.name)} family details"></button>
          </div>
          <div class="family-face family-back">
            <div>
              <p class="family-back__line">Scent family</p>
              <h3>${UI.esc(f.name)}</h3>
              <p>${UI.esc(f.copy)}</p>
            </div>
            <div class="family-back__foot">
              <a class="text-link" href="#shop" data-family-link="${UI.esc(f.name)}">Shop ${UI.esc(f.name)} ${UI.icon("arrow-right", "w-3 h-3")}</a>
            </div>
          </div>
        </div>
      </article>`
    ).join("");

    $$("[data-flip]").forEach((card) => {
      const btn = card.querySelector("[data-flip-btn]");
      const toggle = () => {
        const open = card.classList.toggle("is-flipped");
        if (btn) btn.setAttribute("aria-expanded", String(open));
      };
      if (btn) btn.addEventListener("click", toggle);
    });

    $$("[data-family-link]").forEach((link) =>
      link.addEventListener("click", (event) => {
        event.preventDefault();
        setFamily(link.dataset.familyLink);
        $("#shop")?.scrollIntoView({ behavior: UI.prefersReducedMotion() ? "auto" : "smooth" });
      })
    );

    UI.refreshIcons();
  };

  /* ------------------------------------------------------------------------
     Scent finder
     ------------------------------------------------------------------------ */
  const QUESTIONS = [
    {
      key: "mood",
      title: "How do you want to <span>feel?</span>",
      hint: "Choose the mood you reach for most days.",
      options: [
        { value: "romantic", label: "Romantic", icon: "heart" },
        { value: "bold", label: "Bold", icon: "flame" },
        { value: "calm", label: "Calm", icon: "moon" },
        { value: "fresh", label: "Fresh", icon: "leaf" }
      ]
    },
    {
      key: "occasion",
      title: "Where will you <span>wear it?</span>",
      hint: "Think about the room, not just the outfit.",
      options: [
        { value: "everyday", label: "Everyday", icon: "sun" },
        { value: "office", label: "Office", icon: "briefcase" },
        { value: "evening", label: "Evenings", icon: "wine" },
        { value: "wedding", label: "Wedding / Eid", icon: "gem" }
      ]
    },
    {
      key: "strength",
      title: "How loud should it <span>be?</span>",
      hint: "Attar sits closer to the skin than alcohol perfume.",
      options: [
        { value: "soft", label: "Close to skin", icon: "feather" },
        { value: "moderate", label: "Balanced", icon: "wind" },
        { value: "strong", label: "Room-filling", icon: "flame" }
      ]
    }
  ];

  const MOOD_FAMILIES = {
    romantic: ["Floral", "Musky"],
    bold: ["Oriental", "Woody"],
    calm: ["Musky", "Fresh"],
    fresh: ["Citrus", "Fresh"]
  };
  const STRENGTH_RANK = { soft: 1, moderate: 2, strong: 3 };
  const PROJECTION_RANK = { Soft: 1, Moderate: 2, Strong: 3 };
  const OCCASION_LABEL = {
    everyday: "everyday wear",
    office: "the office",
    evening: "evenings",
    wedding: "weddings & Eid"
  };

  let finder = { step: 0, answers: {} };

  const finderReady = () =>
    finder.step < QUESTIONS.length && Boolean(finder.answers[QUESTIONS[finder.step].key]);

  const updateFinderChrome = () => {
    const total = QUESTIONS.length;
    const onResults = finder.step >= total;
    const count = $("[data-finder-count]");
    const bar = $("[data-finder-bar]");
    const steps = $$("[data-finder-steps] li");
    const nav = $("[data-finder-nav]");

    if (count) count.textContent = onResults ? "Your matches" : `Question ${finder.step + 1} of ${total}`;
    if (bar) bar.style.setProperty("--p", onResults ? "100%" : `${((finder.step + 1) / total) * 100}%`);
    steps.forEach((li, i) => {
      li.classList.toggle("is-active", i === finder.step && !onResults);
      li.classList.toggle("is-done", i < finder.step || onResults);
    });
    if (nav) nav.style.display = onResults ? "none" : "flex";

    const back = $("[data-finder-back]");
    const next = $("[data-finder-next]");
    if (back) back.disabled = finder.step === 0;
    if (next) {
      next.disabled = !finderReady();
      next.innerHTML =
        finder.step === total - 1
          ? `See my matches ${UI.icon("sparkles", "w-4 h-4")}`
          : `Next ${UI.icon("arrow-right", "w-4 h-4")}`;
    }
    UI.refreshIcons();
  };

  const renderFinderStep = () => {
    const question = QUESTIONS[finder.step];
    if (!question) return;
    const holder = $(`[data-finder-step="${finder.step}"]`);
    if (!holder) return;
    holder.innerHTML = `
      <h3 class="finder-q">${question.title}</h3>
      <p class="finder-hint">${question.hint}</p>
      <div class="finder-options" role="group" aria-label="${UI.esc(question.title.replace(/<[^>]+>/g, ""))}">
        ${question.options
          .map((opt) => {
            const selected = finder.answers[question.key] === opt.value;
            return `<button class="finder-option${selected ? " is-selected" : ""}" type="button" data-answer="${opt.value}" aria-pressed="${selected}">
              ${UI.icon(opt.icon, "w-4 h-4")}<span>${UI.esc(opt.label)}</span>
            </button>`;
          })
          .join("")}
      </div>`;

    holder.querySelectorAll("[data-answer]").forEach((btn) => {
      btn.addEventListener("click", () => {
        finder.answers[question.key] = btn.dataset.answer;
        holder.querySelectorAll("[data-answer]").forEach((other) => {
          const on = other === btn;
          other.classList.toggle("is-selected", on);
          other.setAttribute("aria-pressed", String(on));
        });
        updateFinderChrome();
      });
    });
    updateFinderChrome();
  };

  const scoreProduct = (product) => {
    const { mood, occasion, strength } = finder.answers;
    let score = product.rating * 0.6;
    if (product.mood.includes(mood)) score += 4;
    if ((MOOD_FAMILIES[mood] || []).includes(product.family)) score += 2;
    if (product.occasion.includes(occasion)) score += 3;
    const target = STRENGTH_RANK[strength] || 2;
    const actual = PROJECTION_RANK[product.projection] || 2;
    score += target === actual ? 3 : Math.max(0, 2 - Math.abs(target - actual));
    if (product.featured) score += 0.4;
    return score;
  };

  const showFinderResults = () => {
    const matches = PRODUCTS.map((p) => ({ p, score: scoreProduct(p) }))
      .sort((a, b) => b.score - a.score)
      .slice(0, 3)
      .map(({ p }) => p);

    const holder = $("[data-finder-results]");
    if (!holder) return;
    $$("[data-finder-step]").forEach((step) => step.classList.add("is-hidden"));
    holder.classList.add("is-active");

    const { mood, occasion, strength } = finder.answers;
    const strengthWord = { soft: "close-to-skin", moderate: "balanced", strong: "room-filling" }[strength];
    holder.innerHTML = `
      <p class="eyebrow" style="margin-bottom:10px">Your three</p>
      <h3 class="finder-q" style="font-size:clamp(1.5rem,2.6vw,1.9rem)">Three bottles for a <span>${UI.esc(mood)}</span> mood — ${UI.esc(OCCASION_LABEL[occasion])}.</h3>
      <p class="finder-hint">Shortlisted for ${UI.esc(strengthWord)} projection. Sizes and gift wrap are chosen on the product page.</p>
      <div style="margin-top:14px">
        ${matches
          .map(
            (p) => `
          <div class="result-row">
            <img src="${p.images[0]}" alt="${UI.esc(p.name)}" width="68" height="82" loading="lazy" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
            <div>
              <h4><a href="/product?id=${encodeURIComponent(p.id)}">${UI.esc(p.name)}</a></h4>
              <p>${UI.esc(p.family)} · ${UI.esc(p.category)} · from ${UI.money(p.sizes[0].price)}</p>
              <p class="result-reason">${UI.esc(p.family)} · ${UI.esc(p.projection.toLowerCase())} projection</p>
            </div>
            <button class="result-row__add" type="button" data-add="${UI.esc(p.id)}" data-size="${UI.esc(p.sizes[0].label)}" data-gift="0" aria-label="Add ${UI.esc(p.name)} ${UI.esc(p.sizes[0].label)} to bag">
              ${UI.icon("plus", "w-4 h-4")}
            </button>
          </div>`
          )
          .join("")}
      </div>
      <button class="finder-restart" type="button" data-finder-restart>Start again ${UI.icon("rotate-ccw", "w-3 h-3")}</button>`;

    holder.querySelector("[data-finder-restart]")?.addEventListener("click", () => {
      finder = { step: 0, answers: {} };
      holder.classList.remove("is-active");
      $$("[data-finder-step]").forEach((step, i) => step.classList.toggle("is-hidden", i !== 0));
      renderFinderStep();
    });

    updateFinderChrome();
    UI.refreshIcons();
  };

  const initFinder = () => {
    if (!$("#finder")) return;
    renderFinderStep();

    $("[data-finder-next]")?.addEventListener("click", () => {
      if (!finderReady()) return;
      if (finder.step === QUESTIONS.length - 1) {
        finder.step = QUESTIONS.length;
        showFinderResults();
        return;
      }
      finder.step += 1;
      $$("[data-finder-step]").forEach((step, i) => step.classList.toggle("is-hidden", i !== finder.step));
      renderFinderStep();
    });

    $("[data-finder-back]")?.addEventListener("click", () => {
      if (finder.step === 0) return;
      finder.step -= 1;
      $$("[data-finder-step]").forEach((step, i) => step.classList.toggle("is-hidden", i !== finder.step));
      renderFinderStep();
    });
  };

  /* ------------------------------------------------------------------------
     Shop
     ------------------------------------------------------------------------ */
  const priceFrom = (p) => Math.min(...p.sizes.map((s) => s.price));

  const currentList = () => {
    const q = state.query.trim().toLowerCase();
    let list = PRODUCTS.filter((p) => {
      if (state.category !== "All" && p.category !== state.category) return false;
      if (state.family !== "All" && p.family !== state.family) return false;
      if (state.size !== "All" && !p.sizes.some((s) => s.label === state.size)) return false;
      if (priceFrom(p) > state.maxPrice) return false;
      if (q) {
        const haystack = [
          p.name,
          p.category,
          p.family,
          p.gender,
          p.description,
          ...p.notes.top,
          ...p.notes.heart,
          ...p.notes.base
        ]
          .join(" ")
          .toLowerCase();
        if (!haystack.includes(q)) return false;
      }
      return true;
    });

    const sorters = {
      featured: (a, b) => Number(b.featured) - Number(a.featured) || b.rating - a.rating,
      "price-asc": (a, b) => priceFrom(a) - priceFrom(b),
      "price-desc": (a, b) => priceFrom(b) - priceFrom(a),
      rating: (a, b) => b.rating - a.rating,
      name: (a, b) => a.name.localeCompare(b.name)
    };
    list = list.sort(sorters[state.sort] || sorters.featured);
    return list;
  };

  const renderShop = () => {
    const grid = $("#productGrid");
    if (!grid) return;
    const list = currentList();

    const count = $("[data-shop-count]");
    if (count) count.textContent = list.length;

    if (!list.length) {
      grid.innerHTML = `
        <div class="empty-state">
          <span class="empty-state__mark">${UI.icon("search", "w-6 h-6")}</span>
          <h3>Nothing on this shelf</h3>
          <p>No scent matches those filters. Try a wider price range or clear the filters.</p>
          <button class="btn btn--ghost btn--sm" type="button" data-reset-empty>Clear filters</button>
        </div>`;
      refreshFilterChrome();
      UI.refreshIcons();
      return;
    }

    grid.innerHTML = list.map((p) => UI.productCard(p)).join("");
    grid.querySelectorAll(".reveal").forEach((el, i) => {
      el.style.setProperty("--delay", `${Math.min(i, 7) * 45}ms`);
    });
    UI.initCards(grid);
    UI.initReveals(grid);
    refreshFilterChrome();
    UI.refreshIcons();
  };

  const refreshFilterChrome = () => {
    $$(".tab").forEach((tab) => {
      const active = tab.dataset.category === state.category;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-pressed", String(active));
    });
    $$("#familyChips [data-family]").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.family === state.family);
      chip.setAttribute("aria-pressed", String(chip.dataset.family === state.family));
    });
    $$("#sizeChips [data-size]").forEach((chip) => {
      chip.classList.toggle("is-active", chip.dataset.size === state.size);
      chip.setAttribute("aria-pressed", String(chip.dataset.size === state.size));
    });
  };

  const setCategory = (category) => {
    state.category = CATEGORIES.includes(category) ? category : "All";
    renderShop();
  };

  const setFamily = (family) => {
    state.family = family || "All";
    renderShop();
  };

  const resetFilters = () => {
    state.category = "All";
    state.family = "All";
    state.size = "All";
    state.maxPrice = 9000;
    state.query = "";
    state.sort = "featured";
    const search = $("#shopSearch");
    if (search) search.value = "";
    const range = $("#priceRange");
    if (range) range.value = "9000";
    const out = $("#priceOut");
    if (out) out.textContent = UI.money(9000);
    const sort = $("#sortSelect");
    if (sort) sort.value = "featured";
    renderShop();
  };

  const initShop = () => {
    if (!$("#productGrid")) return;

    const familyChips = $("#familyChips");
    if (familyChips) {
      familyChips.innerHTML = ["All", ...SCENT_FAMILIES.map((f) => f.name)]
        .map(
          (name) =>
            `<button class="chip${name === "All" ? " is-active" : ""}" type="button" data-family="${UI.esc(name)}" aria-pressed="${name === "All"}">${UI.esc(name)}</button>`
        )
        .join("");
      familyChips.addEventListener("click", (event) => {
        const chip = event.target.closest("[data-family]");
        if (chip) setFamily(chip.dataset.family);
      });
    }

    $$(".tab").forEach((tab) => {
      const cat = tab.dataset.category;
      const n = cat === "All" ? PRODUCTS.length : PRODUCTS.filter((p) => p.category === cat).length;
      const small = tab.querySelector("small");
      if (small) small.textContent = n;
      tab.addEventListener("click", () => setCategory(cat));
    });

    const countAll = $("[data-shop-count]");
    if (countAll) countAll.textContent = PRODUCTS.length;

    const priceOut = $("#priceOut");
    if (priceOut) priceOut.textContent = UI.money(state.maxPrice);

    $("#sizeChips")?.addEventListener("click", (event) => {
      const chip = event.target.closest("[data-size]");
      if (!chip) return;
      state.size = chip.dataset.size;
      renderShop();
    });

    let searchTimer = 0;
    $("#shopSearch")?.addEventListener("input", (event) => {
      clearTimeout(searchTimer);
      searchTimer = setTimeout(() => {
        state.query = event.target.value;
        renderShop();
      }, 140);
    });

    $("#priceRange")?.addEventListener("input", (event) => {
      state.maxPrice = Number(event.target.value);
      const out = $("#priceOut");
      if (out) out.textContent = UI.money(state.maxPrice);
      renderShop();
    });

    $("#sortSelect")?.addEventListener("change", (event) => {
      state.sort = event.target.value;
      renderShop();
    });

    $("#resetFilters")?.addEventListener("click", resetFilters);

    $("#productGrid")?.addEventListener("click", (event) => {
      if (event.target.closest("[data-reset-empty]")) resetFilters();
    });

    $$("[data-nav-cat]").forEach((link) => {
      link.addEventListener("click", (event) => {
        event.preventDefault();
        setCategory(link.dataset.navCat);
        $("#shop")?.scrollIntoView({ behavior: UI.prefersReducedMotion() ? "auto" : "smooth" });
      });
    });

    $$("[data-gift-link]").forEach((link) =>
      link.addEventListener("click", (event) => {
        event.preventDefault();
        setCategory("Gift Set");
        $("#shop")?.scrollIntoView({ behavior: UI.prefersReducedMotion() ? "auto" : "smooth" });
      })
    );

    /* category from ?category=Gift+Set */
    const param = new URLSearchParams(window.location.search).get("category");
    if (param) {
      const normalised = param.replace(/\+/g, " ");
      if (CATEGORIES.includes(normalised)) state.category = normalised;
    }

    renderShop();
  };

  /* ------------------------------------------------------------------------
     Hero pick + gift list
     ------------------------------------------------------------------------ */
  const renderHeroPick = () => {
    const p = PRODUCTS.find((x) => x.id === "royal-oud-attar");
    if (!p) return;
    const size = p.sizes.find((s) => s.label === "12ml") || p.sizes[p.sizes.length - 1];
    const nameEl = document.querySelector("[data-feature-name]");
    const metaEl = document.querySelector("[data-feature-meta]");
    if (nameEl) nameEl.textContent = p.name;
    if (metaEl) metaEl.textContent = `${size.label} · ${UI.money(size.price)}`;
    const plate = document.querySelector(".stage__plate");
    if (plate) plate.href = `/product?id=${encodeURIComponent(p.id)}`;
  };

  const renderGifts = () => {
    const holder = $("#giftList");
    if (!holder) return;
    holder.innerHTML = PRODUCTS.filter((p) => p.category === "Gift Set")
      .slice(0, 3)
      .map(
        (p) => `
        <a href="/product?id=${encodeURIComponent(p.id)}">
          <img src="${p.images[0]}" alt="${UI.esc(p.name)}" width="52" height="64" loading="lazy" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
          <span>
            <h3>${UI.esc(p.name)}</h3>
            <p>${UI.esc(p.notes.heart.slice(0, 2).join(" · "))} · ${p.sizes.length} sizes</p>
          </span>
          <span class="gift-price">${UI.money(p.sizes[0].price)}</span>
        </a>`
      )
      .join("");
  };

  /* ------------------------------------------------------------------------
     Reviews
     ------------------------------------------------------------------------ */
  const REVIEWS = [
    {
      quote:
        "I wore Royal Oud at my sister's wedding and three people followed me to ask what it was. It lasted from the nikah to the last plate of biryani.",
      name: "Nusrat Jahan",
      area: "Dhanmondi, Dhaka",
      product: "Royal Oud Attar · 12ml",
      avatar: "https://images.pexels.com/photos/28943474/pexels-photo-28943474.jpeg?auto=compress&cs=tinysrgb&w=160",
      alt: "Portrait of Nusrat Jahan"
    },
    {
      quote:
        "I was sceptical about attar because alcohol perfumes give me a headache. Musk Al Haram is the first scent I can wear to work every single day.",
      name: "Farhana Islam",
      area: "Uttara, Dhaka",
      product: "Musk Al Haram · 6ml",
      avatar: "https://images.pexels.com/photos/28943658/pexels-photo-28943658.jpeg?auto=compress&cs=tinysrgb&w=160",
      alt: "Portrait of Farhana Islam"
    },
    {
      quote:
        "Ordered the Gold Trio for my mother on Thursday, it reached Chattogram on Saturday, wrapped beautifully. The handwritten card made it.",
      name: "Tanvir Ahmed",
      area: "Pahartali, Chattogram",
      product: "The Gold Trio",
      avatar: "https://i.pravatar.cc/160?img=12",
      alt: "Portrait of Tanvir Ahmed"
    },
    {
      quote:
        "The bakhoor is the real thing — not the perfumed charcoal you get in the market. My whole flat smells like my grandmother's house in Puran Dhaka.",
      name: "Rumana Haque",
      area: "Bashundhara, Dhaka",
      product: "Bakhoor Al Layl · 50g",
      avatar: "https://images.pexels.com/photos/28943676/pexels-photo-28943676.jpeg?auto=compress&cs=tinysrgb&w=160",
      alt: "Portrait of Rumana Haque"
    },
    {
      quote:
        "Messaged them on WhatsApp with no idea what I wanted. They sent four voice notes, I picked Emerald Hour, and now it is the only perfume I use.",
      name: "Sakib Rahman",
      area: "Gulshan, Dhaka",
      product: "Emerald Hour EDP · 50ml",
      avatar: "https://i.pravatar.cc/160?img=47",
      alt: "Portrait of Sakib Rahman"
    }
  ];

  const renderReviews = () => {
    const track = $("#reviewTrack");
    if (!track) return;
    track.innerHTML = REVIEWS.map(
      (r) => `
      <article class="review-card reveal">
        <div>
          <span class="stars" role="img" aria-label="5 out of 5 stars">
            ${[1, 2, 3, 4, 5].map(() => UI.icon("star", "w-3 h-3")).join("")}
          </span>
          <p class="review-card__quote">${UI.esc(r.quote)}</p>
        </div>
        <div>
          <div class="review-card__who">
            <img src="${r.avatar}" alt="${UI.esc(r.alt)}" width="42" height="42" loading="lazy" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
            <span>
              <strong>${UI.esc(r.name)}</strong>
              <span>${UI.esc(r.area)}</span>
              <span class="review-card__product">${UI.esc(r.product)}</span>
            </span>
          </div>
        </div>
      </article>`
    ).join("");

    const prev = $("#revPrev");
    const next = $("#revNext");
    const step = () => {
      const card = track.querySelector(".review-card");
      return card ? card.getBoundingClientRect().width + 16 : 320;
    };
    const sync = () => {
      if (!prev || !next) return;
      prev.disabled = track.scrollLeft < 8;
      next.disabled = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;
    };
    prev?.addEventListener("click", () =>
      track.scrollBy({ left: -step(), behavior: UI.prefersReducedMotion() ? "auto" : "smooth" })
    );
    next?.addEventListener("click", () =>
      track.scrollBy({ left: step(), behavior: UI.prefersReducedMotion() ? "auto" : "smooth" })
    );
    track.addEventListener("scroll", sync, { passive: true });
    window.addEventListener("resize", sync);
    setTimeout(sync, 60);
  };

  /* ------------------------------------------------------------------------
     FAQ accordion
     ------------------------------------------------------------------------ */
  const bindFAQ = () => {
    const items = $$(".faq-item");
    if (!items.length) return;

    const closeItem = (item) => {
      item.classList.remove("is-open");
      const btn = item.querySelector(".faq-q");
      const panel = item.querySelector(".faq-a");
      if (btn) btn.setAttribute("aria-expanded", "false");
      if (panel) panel.style.height = "0px";
    };

    items.forEach((item) => {
      const btn = item.querySelector(".faq-q");
      const panel = item.querySelector(".faq-a");
      if (!btn || !panel) return;
      btn.addEventListener("click", () => {
        const open = !item.classList.contains("is-open");
        items.forEach((other) => {
          if (other !== item) closeItem(other);
        });
        if (open) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.height = `${panel.scrollHeight}px`;
        } else {
          closeItem(item);
        }
      });
    });

    window.addEventListener("resize", () => {
      const open = items.find((item) => item.classList.contains("is-open"));
      if (!open) return;
      const panel = open.querySelector(".faq-a");
      if (panel) panel.style.height = `${panel.scrollHeight}px`;
    });
  };

  /* ------------------------------------------------------------------------
     Hero parallax + gift box + reveal
     ------------------------------------------------------------------------ */
  const bindParallax = () => {
    const stage = $("[data-parallax-stage]");
    if (!stage) return;
    if (UI.prefersReducedMotion()) return;
    if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
    const layers = $$("[data-parallax]", stage);
    let raf = 0;
    stage.addEventListener("pointermove", (event) => {
      const rect = stage.getBoundingClientRect();
      const nx = (event.clientX - rect.left) / rect.width - 0.5;
      const ny = (event.clientY - rect.top) / rect.height - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        layers.forEach((layer) => {
          const depth = Number(layer.dataset.parallax) || 1;
          layer.style.setProperty("--px", (nx * 22 * depth).toFixed(2));
          layer.style.setProperty("--py", (ny * 18 * depth).toFixed(2));
        });
      });
    });
    stage.addEventListener("pointerleave", () => {
      cancelAnimationFrame(raf);
      layers.forEach((layer) => {
        layer.style.setProperty("--px", "0");
        layer.style.setProperty("--py", "0");
      });
    });
  };

  const bindGiftBox = () => {
    const box = $("[data-giftbox]");
    if (!box) return;
    const toggle = () => {
      const open = box.classList.toggle("is-open");
      box.setAttribute("aria-pressed", String(open));
    };
    box.addEventListener("click", toggle);
    box.addEventListener("keydown", (event) => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        toggle();
      }
    });
  };

  /* ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderFamilies();
    initFinder();
    initShop();
    renderHeroPick();
    renderGifts();
    renderReviews();
    bindFAQ();
    bindParallax();
    bindGiftBox();
    UI.initReveals();
    UI.refreshIcons();
  });
})();
