/* ==========================================================================
   ATTAR NOOR · product detail page
   Reads ?id=..., renders gallery, size/price, gift wrap, 3D scent pyramid,
   performance meters, accordions, pairs and related products.
   ========================================================================== */

(() => {
  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  const product = PRODUCTS.find(
    (p) => p.id === new URLSearchParams(window.location.search).get("id")
  );

  const state = {
    sizeIndex: 0,
    qty: 1,
    giftWrap: false,
    giftNote: "",
    imageIndex: 0
  };

  const sizeObj = () => product.sizes[state.sizeIndex];
  const unitPrice = () =>
    sizeObj().price + (state.giftWrap ? CONFIG.giftWrapPrice : 0);

  const starRow = () =>
    [1, 2, 3, 4, 5]
      .map((n) =>
        `<i data-lucide="star" class="${n <= Math.round(product.rating) ? "" : "opacity-30"}"></i>`
      )
      .join("");

  const renderNotFound = () => {
    $("#productView").hidden = true;
    $("#notFound").hidden = false;
    const crumb = $("[data-crumb]");
    if (crumb) crumb.textContent = "Not found";
    document.title = `Scent not found — ${CONFIG.brandName}`;
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", "This scent is no longer on the shelf. Browse the Attar Noor collection or use the scent finder.");
    $("#stickyBuy")?.classList.remove("is-visible");
    document.body.classList.remove("has-sticky-bar");
    UI.refreshIcons();
  };

  const renderInfo = () => {
    const p = product;
    const crumb = $("[data-crumb]");
    if (crumb) crumb.textContent = p.category;

    const discount = p.oldPrice
      ? Math.round(((p.oldPrice - p.sizes[0].price) / p.oldPrice) * 100)
      : 0;

    $("#productView").innerHTML = `
      <div class="product-layout">
        <div class="gallery">
          <button class="gallery__main" type="button" data-gallery-open aria-label="Open larger image of ${UI.esc(p.name)}">
            <img src="${p.images[0]}" alt="${UI.esc(p.name)} — ${UI.esc(p.category)} from ${UI.esc(CONFIG.brandName)}" width="900" height="1120" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
            <span class="gallery__hint">${UI.icon("maximize-2", "w-3 h-3")} View</span>
          </button>
          <div class="gallery-thumbs" role="group" aria-label="Product images">
            ${p.images
              .map(
                (src, i) => `
              <button type="button" class="${i === 0 ? "is-active" : ""}" data-thumb="${i}" aria-label="Show image ${i + 1} of ${p.images.length}">
                <img src="${src}" alt="" width="300" height="300" loading="lazy" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
              </button>`
              )
              .join("")}
          </div>
        </div>

        <div>
          <div class="product-chips">
            <span class="chip chip--brass">${UI.esc(p.family)}</span>
            <span class="chip">${UI.esc(p.gender)}</span>
            <span class="chip">${UI.esc(p.category)}</span>
            ${p.alcoholFree ? `<span class="chip chip--af">${UI.icon("droplet", "w-3 h-3")} Alcohol-free</span>` : `<span class="chip">Eau de parfum</span>`}
          </div>

          <h1 class="product-title">${UI.esc(p.name)}</h1>
          <p class="product-sub">${UI.esc([...p.notes.top.slice(0, 2), ...p.notes.heart.slice(0, 1)].join(" · "))}</p>

          <div class="rating-row">
            <span class="stars" aria-hidden="true">${starRow()}</span>
            <b>${p.rating}</b>
            <span>${p.reviews} reviews</span>
            <span aria-hidden="true">·</span>
            <span>${UI.esc(p.longevity)}</span>
          </div>

          <div class="price-row">
            <span class="price-now" data-price>${UI.money(p.sizes[0].price)}</span>
            ${p.oldPrice ? `<span class="price-old" data-old>${UI.money(p.oldPrice)}</span><span class="price-save" data-save>Save ${discount}%</span>` : ""}
            <span class="price-note">Inclusive of all taxes. Delivery is calculated at checkout.</span>
          </div>

          <p class="product-desc">${UI.esc(p.description)}</p>

          <div class="picker">
            <div class="picker-label">
              Choose a size <span data-size-note>${p.sizes.length} sizes available</span>
            </div>
            <div class="size-options" role="group" aria-label="Size">
              ${p.sizes
                .map(
                  (s, i) => `
                <button class="size-btn${i === 0 ? " is-active" : ""}" type="button" data-size-btn="${i}" aria-pressed="${i === 0}">
                  <span>${UI.esc(s.label)}</span>
                  <span>${UI.money(s.price)}</span>
                </button>`
                )
                .join("")}
            </div>
          </div>

          <div class="qty-line">
            <span>Quantity</span>
            <div class="qty qty--lg" role="group" aria-label="Quantity">
              <button type="button" data-qty-step="-1" aria-label="Decrease quantity">−</button>
              <span data-qty aria-live="polite">1</span>
              <button type="button" data-qty-step="1" aria-label="Increase quantity">+</button>
            </div>
            <span class="stock-note">In stock · ships today</span>
          </div>

          <div class="gift-box">
            <label class="gift-switch" for="giftWrap">
              <input type="checkbox" id="giftWrap" data-gift-check>
              <span class="gift-switch__track" aria-hidden="true"></span>
              <span class="gift-switch__text">
                <strong>Add gift wrapping</strong>
                <span>Wine-red paper, brass seal, handwritten card</span>
              </span>
              <span class="gift-switch__price">+${UI.money(CONFIG.giftWrapPrice)}</span>
            </label>
            <div class="gift-note" data-gift-note>
              <label for="giftNote">Gift note <span class="muted">(optional, 140 characters)</span></label>
              <textarea id="giftNote" maxlength="140" placeholder="For Ammu — wear this on Eid. With love, Rafi."></textarea>
            </div>
          </div>

          <div class="buy-row">
            <button class="btn btn--brass" type="button" data-add-main>
              ${UI.icon("shopping-bag", "w-4 h-4")} Add to bag · <span data-add-price>${UI.money(p.sizes[0].price)}</span>
            </button>
            <button class="btn btn--wine" type="button" data-wa-order>
              ${UI.icon("message-circle", "w-4 h-4")} Order on WhatsApp
            </button>
          </div>

          <div class="trust-row">
            <div>${UI.icon("droplet", "w-4 h-4")}${p.alcoholFree ? "Pure oil, no alcohol" : "Eau de parfum, 18% oil"}</div>
            <div>${UI.icon("truck", "w-4 h-4")}Dhaka next day · 2–4 days outside</div>
            <div>${UI.icon("shield-check", "w-4 h-4")}Original oils · sealed bottles</div>
          </div>
        </div>
      </div>`;

    bindInfo();
    UI.refreshIcons();
  };

  const updatePriceUI = () => {
    const s = sizeObj();
    const priceEl = $("[data-price]");
    if (priceEl) priceEl.textContent = UI.money(s.price);
    const addPrice = $("[data-add-price]");
    if (addPrice) addPrice.textContent = UI.money(unitPrice());
    const old = $("[data-old]");
    const save = $("[data-save]");
    if (old && save) {
      const showOld = Boolean(product.oldPrice) && state.sizeIndex === 0;
      old.hidden = !showOld;
      save.hidden = !showOld;
      if (showOld) {
        old.textContent = UI.money(product.oldPrice);
        save.textContent = `Save ${Math.max(1, Math.round((1 - s.price / product.oldPrice) * 100))}%`;
      }
    }
    const note = $("[data-size-note]");
    if (note) note.textContent = `${s.label} selected`;
    const sticky = $("[data-sticky-price]");
    if (sticky) sticky.textContent = UI.money(unitPrice());
    $$("[data-size-btn]").forEach((btn, i) => {
      btn.classList.toggle("is-active", i === state.sizeIndex);
      btn.setAttribute("aria-pressed", String(i === state.sizeIndex));
    });
  };

  const addCurrent = (sourceImg) => {
    const ok = Cart.add(product.id, sizeObj().label, state.giftWrap, state.giftNote, state.qty);
    if (ok && sourceImg) UI.flyToBag(sourceImg);
  };

  const waOrder = () => {
    const s = sizeObj();
    const total = s.price * state.qty + (state.giftWrap ? CONFIG.giftWrapPrice : 0);
    const lines = [
      "🌹 NEW PERFUME ORDER",
      "",
      `🧴 ${product.name} (${s.label}) [ID: ${product.id}] × ${state.qty}`,
      `💰 ${UI.money(s.price)} each = ${UI.money(s.price * state.qty)}`,
      state.giftWrap ? `🎁 Gift wrap: Yes (+${UI.money(CONFIG.giftWrapPrice)})` : null,
      state.giftNote ? `📝 Gift note: ${state.giftNote}` : null,
      "",
      `Total: ${UI.money(total)}`,
      "Payment: Cash on Delivery",
      "",
      "Please confirm availability and share the delivery details."
    ].filter(Boolean);
    UI.openWhatsApp(lines.join("\n"));
  };

  const bindInfo = () => {
    $$("[data-size-btn]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.sizeIndex = Number(btn.dataset.sizeBtn);
        updatePriceUI();
      })
    );

    $$("[data-qty-step]").forEach((btn) =>
      btn.addEventListener("click", () => {
        state.qty = Math.max(1, Math.min(20, state.qty + Number(btn.dataset.qtyStep)));
        const el = $("[data-qty]");
        if (el) el.textContent = state.qty;
      })
    );

    $("[data-gift-check]")?.addEventListener("change", (event) => {
      state.giftWrap = event.target.checked;
      $("[data-gift-note]")?.classList.toggle("is-open", state.giftWrap);
      if (state.giftWrap) setTimeout(() => $("#giftNote")?.focus(), 250);
      updatePriceUI();
    });

    $("#giftNote")?.addEventListener("input", (event) => {
      state.giftNote = event.target.value.trim();
    });

    $("[data-add-main]")?.addEventListener("click", () =>
      addCurrent($(".gallery__main img"))
    );

    $("[data-wa-order]")?.addEventListener("click", waOrder);

    $$("[data-thumb]").forEach((btn) =>
      btn.addEventListener("click", () => setImage(Number(btn.dataset.thumb)))
    );

    $("[data-gallery-open]")?.addEventListener("click", () =>
      openLightbox(state.imageIndex)
    );

    updatePriceUI();
  };

  const setImage = (index) => {
    state.imageIndex = (index + product.images.length) % product.images.length;
    const main = $(".gallery__main img");
    if (main) {
      main.style.opacity = "0";
      setTimeout(() => {
        main.src = product.images[state.imageIndex];
        main.style.opacity = "1";
      }, 120);
    }
    $$("[data-thumb]").forEach((btn, i) =>
      btn.classList.toggle("is-active", i === state.imageIndex)
    );
  };

  /* ---- lightbox -------------------------------------------------------- */
  let lightboxRelease = null;

  const openLightbox = (index) => {
    const box = $("#lightbox");
    if (!box || !product) return;
    state.imageIndex = index;
    const img = $("[data-lightbox-img]", box);
    img.src = product.images[index];
    img.alt = `${product.name} — image ${index + 1}`;
    $("[data-lightbox-count]", box).textContent = `${index + 1} / ${product.images.length}`;
    box.classList.add("is-open");
    box.setAttribute("aria-hidden", "false");
    UI.lockScroll();
    lightboxRelease = UI.trapFocus(box);
    setTimeout(() => $("[data-lightbox-close]", box)?.focus(), 40);
    UI.refreshIcons();
  };

  const closeLightbox = () => {
    const box = $("#lightbox");
    if (!box || !box.classList.contains("is-open")) return;
    box.classList.remove("is-open");
    box.setAttribute("aria-hidden", "true");
    UI.unlockScroll();
    if (lightboxRelease) {
      lightboxRelease();
      lightboxRelease = null;
    }
  };

  const bindLightbox = () => {
    const box = $("#lightbox");
    if (!box) return;
    const step = (dir) => {
      state.imageIndex = (state.imageIndex + dir + product.images.length) % product.images.length;
      const img = $("[data-lightbox-img]", box);
      img.src = product.images[state.imageIndex];
      img.alt = `${product.name} — image ${state.imageIndex + 1}`;
      $("[data-lightbox-count]", box).textContent = `${state.imageIndex + 1} / ${product.images.length}`;
      setImage(state.imageIndex);
    };
    $("[data-lightbox-close]", box).addEventListener("click", closeLightbox);
    $("[data-lightbox-prev]", box).addEventListener("click", () => step(-1));
    $("[data-lightbox-next]", box).addEventListener("click", () => step(1));
    box.addEventListener("click", (event) => {
      if (event.target === box) closeLightbox();
    });
    document.addEventListener("keydown", (event) => {
      if (!box.classList.contains("is-open")) return;
      if (event.key === "Escape") closeLightbox();
      if (event.key === "ArrowLeft") step(-1);
      if (event.key === "ArrowRight") step(1);
    });
  };

  /* ---- scent pyramid --------------------------------------------------- */
  const renderDetails = () => {
    const p = product;
    const holder = $("#detailPanels");
    if (!holder) return;

    const layers = [
      { key: "top", label: "Top notes", title: "The opening", desc: "The first ten minutes — bright, volatile, gone too soon." },
      { key: "heart", label: "Heart notes", title: "The middle", desc: "The body of the scent, once the alcohol and citrus settle." },
      { key: "base", label: "Base notes", title: "The memory", desc: "What stays on skin and cloth until the next morning." }
    ];

    const projectionPct = { Soft: 38, Moderate: 64, Strong: 90 }[p.projection] || 64;
    const hoursMatch = p.longevity.match(/(\d+)(?:\s*[–-]\s*(\d+))?\s*hour/i);
    const longevityPct = hoursMatch
      ? Math.min(100, (Number(hoursMatch[2] || hoursMatch[1]) / 12) * 100)
      : Math.min(100, 55);

    holder.innerHTML = `
      <div class="detail-panels">
        <div class="panel">
          <h2 class="panel-title">The scent pyramid</h2>
          <div class="pyramid-panel">
            <div class="pyramid-stage">
              <div class="pyramid" aria-hidden="true">
                <div class="pyramid-layer pyramid-layer--base" data-layer="base"><span>Base</span></div>
                <div class="pyramid-layer pyramid-layer--heart" data-layer="heart"><span>Heart</span></div>
                <div class="pyramid-layer pyramid-layer--top" data-layer="top"><span>Top</span></div>
              </div>
            </div>
            <div class="note-groups">
              ${layers
                .map(
                  (layer) => `
                <div class="note-group" data-note-group="${layer.key}" tabindex="0">
                  <div class="note-group__label">${layer.label}<span>${p.notes[layer.key].length} notes</span></div>
                  <h3>${layer.title}</h3>
                  <p>${UI.esc(p.notes[layer.key].join(" · "))}</p>
                </div>`
                )
                .join("")}
            </div>
          </div>
        </div>

        <div class="panel">
          <h2 class="panel-title">How it wears</h2>
          <div class="meter-list">
            <div>
              <div class="meter-label"><span>Longevity</span><b>${UI.esc(p.longevity)}</b></div>
              <div class="meter-bar" data-meter style="--w:${longevityPct}%"><span></span></div>
            </div>
            <div>
              <div class="meter-label"><span>Projection</span><b>${UI.esc(p.projection)}</b></div>
              <div class="meter-bar" data-meter style="--w:${projectionPct}%"><span></span></div>
            </div>
            <div>
              <div class="meter-label"><span>Concentration</span><b>${p.category === "Attar" || p.category === "Oud" ? "Pure oil" : p.category === "Bakhoor" ? "Resin / chips" : p.alcoholFree ? "Oil set" : "EDP 18%"}</b></div>
              <div class="meter-bar" data-meter style="--w:${p.alcoholFree ? 100 : 76}%"><span></span></div>
            </div>
          </div>
          <div class="meta-grid">
            <div>Scent family<b>${UI.esc(p.family)}</b></div>
            <div>Wearer<b>${UI.esc(p.gender)}</b></div>
            <div>Longevity<b>${UI.esc(p.longevity)}</b></div>
            <div>Projection<b>${UI.esc(p.projection)}</b></div>
          </div>
          <p class="muted" style="margin-top:16px;font-size:11px;line-height:1.6">
            ${p.alcoholFree ? "Alcohol-free. Suitable for prayer and sensitive skin." : "Contains alcohol. Keep away from open flame."}
            Results vary with skin, weather and how much you apply.
          </p>
        </div>
      </div>

      <div class="panel" style="margin-top:24px">
        <h2 class="panel-title">The details</h2>
        <div class="acc-list" style="margin-top:0;border-top:0">
          <div class="acc-item is-open">
            <button class="acc-btn" type="button" aria-expanded="true">
              Description ${UI.icon("plus", "w-4 h-4")}
            </button>
            <div class="acc-panel" style="height:auto">
              <div class="acc-panel__inner">
                <p>${UI.esc(p.description)}</p>
                <p style="margin-top:10px"><strong>Notes:</strong> ${UI.esc([...p.notes.top, ...p.notes.heart, ...p.notes.base].join(", "))}.</p>
              </div>
            </div>
          </div>
          <div class="acc-item">
            <button class="acc-btn" type="button" aria-expanded="false">
              How to apply ${UI.icon("plus", "w-4 h-4")}
            </button>
            <div class="acc-panel">
              <div class="acc-panel__inner">
                ${applyCopy(p)}
              </div>
            </div>
          </div>
          <div class="acc-item">
            <button class="acc-btn" type="button" aria-expanded="false">
              Delivery &amp; returns ${UI.icon("plus", "w-4 h-4")}
            </button>
            <div class="acc-panel">
              <div class="acc-panel__inner">
                <p><strong>Inside Dhaka:</strong> ${UI.money(CONFIG.delivery.insideDhaka)} · usually next day.<br>
                <strong>Outside Dhaka:</strong> ${UI.money(CONFIG.delivery.outsideDhaka)} · 2–4 working days.<br>
                <strong>Payment:</strong> cash on delivery. You confirm the order on WhatsApp before we dispatch.</p>
                <p style="margin-top:8px">Unopened, sealed bottles can be returned within 3 days. Read the full <a href="/policy#delivery">delivery</a> and <a href="/policy#refund">refund</a> policy.</p>
              </div>
            </div>
          </div>
        </div>
      </div>`;

    bindPyramid();
    bindAccordions();
    animateMeters();
    UI.refreshIcons();
  };

  const applyCopy = (p) => {
    if (p.category === "Bakhoor") {
      return "<p>Place one piece on a lit mabkhara or electric burner and let it smoulder for a minute. Do not leave it unattended. Let the smoke settle on clothes and hair — never directly on skin or near children.</p>";
    }
    if (p.category === "Oud" && /chips/i.test(p.name)) {
      return "<p>Burn a small chip on a mabkhara charcoal disc. Start with one piece — the smoke is strong. Keep the jar sealed and away from sunlight so the resin does not dry out.</p>";
    }
    if (p.category === "Perfume") {
      return "<p>Spray once or twice onto pulse points from 15cm away — wrists, throat, behind the ears. Do not rub. For a softer wear, spray into the air and walk through it. Store away from sunlight and heat.</p>";
    }
    if (p.category === "Gift Set") {
      return "<p>Each bottle in the set is a pure oil attar. Use the glass wand to dab one drop on each wrist and behind the ears. Do not rub your wrists together — it flattens the top notes. Keep the box closed between uses.</p>";
    }
    return "<p>Use the glass wand to place one small dab on each wrist, behind the ears and at the base of the throat. Do not rub. One dab lasts 8–12 hours; two if you want to be noticed.</p>";
  };

  const bindPyramid = () => {
    $$("[data-note-group]").forEach((group) => {
      const layer = $(`[data-layer="${group.dataset.noteGroup}"]`);
      const on = () => {
        layer?.classList.add("is-active");
        group.classList.add("is-active");
      };
      const off = () => {
        layer?.classList.remove("is-active");
        group.classList.remove("is-active");
      };
      group.addEventListener("mouseenter", on);
      group.addEventListener("mouseleave", off);
      group.addEventListener("focus", on);
      group.addEventListener("blur", off);
    });
  };

  const animateMeters = () => {
    const bars = $$("[data-meter]");
    if (!bars.length) return;
    if (!("IntersectionObserver" in window) || UI.prefersReducedMotion()) {
      bars.forEach((bar) => bar.classList.add("is-on"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          entry.target.classList.add("is-on");
          io.unobserve(entry.target);
        });
      },
      { threshold: 0.4 }
    );
    bars.forEach((bar) => io.observe(bar));
  };

  const bindAccordions = () => {
    const items = $$(".acc-item");
    items.forEach((item) => {
      const btn = item.querySelector(".acc-btn");
      const panel = item.querySelector(".acc-panel");
      if (!btn || !panel) return;
      if (item.classList.contains("is-open")) {
        panel.style.height = "auto";
      } else {
        panel.style.height = "0px";
      }
      btn.addEventListener("click", () => {
        const open = !item.classList.contains("is-open");
        if (open) {
          item.classList.add("is-open");
          btn.setAttribute("aria-expanded", "true");
          panel.style.height = `${panel.scrollHeight}px`;
        } else {
          item.classList.remove("is-open");
          btn.setAttribute("aria-expanded", "false");
          panel.style.height = `${panel.scrollHeight}px`;
          requestAnimationFrame(() => {
            panel.style.height = "0px";
          });
        }
      });
    });
  };

  /* ---- pairs + related ------------------------------------------------- */
  const renderPairs = () => {
    const p = product;
    const candidates = PRODUCTS.filter((other) => other.id !== p.id).sort((a, b) => {
      const score = (x) =>
        (x.family === p.family ? 2 : 0) + (x.category !== p.category ? 1 : 0) + x.rating / 10;
      return score(b) - score(a);
    });
    const picks = candidates.slice(0, 3);

    const pairs = $("#pairs");
    const grid = $("#pairsGrid");
    if (!pairs || !grid) return;
    pairs.hidden = false;
    grid.innerHTML = picks
      .map(
        (x) => `
        <a class="pair-card" href="/product?id=${encodeURIComponent(x.id)}">
          <img src="${x.images[0]}" alt="${UI.esc(x.name)}" width="54" height="66" loading="lazy" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
          <span>
            <strong>${UI.esc(x.name)}</strong>
            <span>${x.family === p.family ? "Same family · layers well" : "Brings a different side"}</span>
          </span>
        </a>`
      )
      .join("");
    UI.refreshIcons();
  };

  const renderRelated = () => {
    const p = product;
    const same = PRODUCTS.filter((x) => x.id !== p.id && x.family === p.family);
    const sameCat = PRODUCTS.filter(
      (x) => x.id !== p.id && x.category === p.category && !same.includes(x)
    );
    const list = [...same, ...sameCat, ...PRODUCTS.filter((x) => x.id !== p.id)]
      .filter((x, i, arr) => arr.findIndex((y) => y.id === x.id) === i)
      .slice(0, 4);

    const section = $("#related");
    const grid = $("#relatedGrid");
    if (!section || !grid) return;
    section.hidden = false;
    grid.innerHTML = list.map((x) => UI.productCard(x)).join("");
    UI.initCards(grid);
    UI.initReveals(grid);
    UI.refreshIcons();
  };

  /* ---- sticky bar ------------------------------------------------------ */
  const bindSticky = () => {
    const bar = $("#stickyBuy");
    const trigger = $("[data-add-main]");
    if (!bar || !trigger) return;
    bar.setAttribute("aria-hidden", "false");

    const add = bar.querySelector("[data-sticky-add]");
    add?.addEventListener("click", () => addCurrent($(".gallery__main img")));

    if (!("IntersectionObserver" in window)) {
      bar.classList.add("is-visible");
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const show = !entry.isIntersecting;
          bar.classList.toggle("is-visible", show);
        });
      },
      { rootMargin: "-120px 0px 0px 0px", threshold: 0 }
    );
    io.observe(trigger);
  };

  /* ---- SEO ------------------------------------------------------------- */
  const updateMeta = () => {
    const p = product;
    const title = `${p.name} — ${p.family} ${p.category} | ${CONFIG.brandName}`;
    const description = p.description.slice(0, 158);
    document.title = title;
    const set = (selector, attr, value) => {
      const el = document.querySelector(selector);
      if (el) el.setAttribute(attr, value);
    };
    set('meta[name="description"]', "content", description);
    set('meta[property="og:title"]', "content", title);
    set('meta[property="og:description"]', "content", description);
    set('meta[property="og:image"]', "content", p.images[0]);
    set('meta[property="og:type"]', "content", "product");
    set('link[rel="canonical"]', "href", `https://attarnoor.com/product.html?id=${p.id}`);

    const schema = {
      "@context": "https://schema.org",
      "@type": "Product",
      name: p.name,
      description: p.description,
      image: p.images,
      sku: p.id,
      category: p.category,
      brand: { "@type": "Brand", name: CONFIG.brandName },
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: p.rating,
        reviewCount: p.reviews
      },
      offers: {
        "@type": "AggregateOffer",
        priceCurrency: "BDT",
        lowPrice: Math.min(...p.sizes.map((s) => s.price)),
        highPrice: Math.max(...p.sizes.map((s) => s.price)),
        offerCount: p.sizes.length,
        availability: "https://schema.org/InStock",
        url: `https://attarnoor.com/product.html?id=${p.id}`
      }
    };
    const script = document.createElement("script");
    script.type = "application/ld+json";
    script.id = "productSchema";
    script.textContent = JSON.stringify(schema);
    document.head.appendChild(script);
  };

  /* ---------------------------------------------------------------------- */
  document.addEventListener("DOMContentLoaded", () => {
    if (!product) {
      renderNotFound();
      return;
    }
    renderInfo();
    renderDetails();
    renderPairs();
    renderRelated();
    bindSticky();
    bindLightbox();
    updateMeta();
    UI.initReveals();
    UI.refreshIcons();
  });
})();
