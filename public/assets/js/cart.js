/* ==========================================================================
   ATTAR NOOR · shared storefront UI
   Money formatting, WhatsApp links, bag state, bag drawer, search overlay,
   toasts, WhatsApp bubble and back-to-top. Loaded on every page after
   config.js + products.js and before the page-specific script.
   ========================================================================== */

const UI = (() => {
  const esc = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");

  const money = (amount) =>
    `${CONFIG.currency}${new Intl.NumberFormat("en-IN", {
      maximumFractionDigits: 0
    }).format(Math.round(amount || 0))}`;

  const icon = (name, cls = "w-5 h-5") =>
    `<i data-lucide="${name}" class="${cls}" aria-hidden="true"></i>`;

  const refreshIcons = () => {
    if (window.lucide && typeof window.lucide.createIcons === "function") {
      window.lucide.createIcons();
    }
  };

  const waLink = (message) =>
    `https://wa.me/${CONFIG.whatsappNumber}?text=${encodeURIComponent(message)}`;

  const openWhatsApp = (message) => window.open(waLink(message), "_blank", "noopener");

  /* ---- overlays -------------------------------------------------------- */
  let lockCount = 0;
  const lockScroll = () => {
    lockCount += 1;
    document.body.classList.add("is-locked");
  };
  const unlockScroll = () => {
    lockCount = Math.max(0, lockCount - 1);
    if (!lockCount) document.body.classList.remove("is-locked");
  };

  const FOCUSABLE =
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  const trapFocus = (container) => {
    const previous = document.activeElement;
    const onKey = (event) => {
      if (event.key !== "Tab") return;
      const nodes = Array.from(container.querySelectorAll(FOCUSABLE)).filter(
        (node) => node.offsetParent !== null
      );
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    container.addEventListener("keydown", onKey);
    return () => {
      container.removeEventListener("keydown", onKey);
      if (previous && typeof previous.focus === "function") previous.focus();
    };
  };

  const prefersReducedMotion = () =>
    window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---- toasts ---------------------------------------------------------- */
  const toast = (message, type = "success") => {
    let stack = document.querySelector(".toast-stack");
    if (!stack) {
      stack = document.createElement("div");
      stack.className = "toast-stack";
      stack.setAttribute("aria-live", "polite");
      stack.setAttribute("aria-atomic", "false");
      document.body.appendChild(stack);
    }
    const name = type === "error" ? "alert-circle" : type === "info" ? "info" : "check";
    const el = document.createElement("div");
    el.className = `toast toast--${type}`;
    el.innerHTML = `<span class="toast__icon">${icon(name, "w-4 h-4")}</span><p>${esc(message)}</p><button class="toast__x" type="button" aria-label="Dismiss">${icon("x", "w-4 h-4")}</button>`;
    stack.appendChild(el);
    refreshIcons();
    const kill = () => {
      el.classList.add("is-out");
      setTimeout(() => el.remove(), 320);
    };
    el.querySelector(".toast__x").addEventListener("click", kill);
    setTimeout(kill, 3600);
  };

  /* ---- product card ---------------------------------------------------- */
  const productCard = (p) => {
    const from = p.sizes[0];
    const discount = p.oldPrice
      ? Math.round(((p.oldPrice - from.price) / p.oldPrice) * 100)
      : 0;
    const notes = [...p.notes.top.slice(0, 1), ...p.notes.heart.slice(0, 1)].join(" · ");
    return `
      <article class="product-card tilt" data-product-id="${esc(p.id)}">
        <a class="product-media" href="/product?id=${encodeURIComponent(p.id)}" aria-label="View ${esc(p.name)}">
          <img src="${esc(p.images[0])}" alt="${esc(p.name)} — ${esc(p.category.toLowerCase())} photographed in warm light" width="600" height="750" loading="lazy" decoding="async" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
          <span class="card-sheen" aria-hidden="true"></span>
          ${p.badge ? `<span class="product-badge">${esc(p.badge)}</span>` : ""}
          ${discount > 0 ? `<span class="product-save">−${discount}%</span>` : ""}
          <span class="product-family">${esc(p.family)}</span>
        </a>
        <div class="product-body">
          <div class="flex items-start justify-between gap-3">
            <div>
              <h3 class="product-name"><a href="/product?id=${encodeURIComponent(p.id)}">${esc(p.name)}</a></h3>
              <p class="product-notes">${esc(notes)}</p>
            </div>
            <span class="product-rating" role="img" aria-label="Rated ${p.rating} out of 5">${icon("star", "w-3 h-3")}${p.rating}</span>
          </div>
          <div class="product-foot">
            <p class="product-price">
              <span class="product-from">from</span>
              ${money(from.price)}
              ${p.oldPrice ? `<s>${money(p.oldPrice)}</s>` : ""}
            </p>
            <div class="quick-add" data-quick>
              <button class="quick-add__btn" type="button" data-quick-toggle aria-expanded="false" aria-haspopup="true" aria-label="Choose a size of ${esc(p.name)}">
                ${icon("plus", "w-4 h-4")}<span>Add</span>
              </button>
              <div class="quick-sizes" role="menu" aria-label="Choose size">
                ${p.sizes
                  .map(
                    (s) =>
                      `<button type="button" role="menuitem" data-add="${esc(p.id)}" data-size="${esc(s.label)}" data-gift="0" data-src="${esc(p.images[0])}">
                        <span>${esc(s.label)}</span><span>${money(s.price)}</span>
                      </button>`
                  )
                  .join("")}
                <a class="quick-sizes__more" href="/product?id=${encodeURIComponent(p.id)}">Gift wrap &amp; notes ${icon("arrow-right", "w-3 h-3")}</a>
              </div>
            </div>
          </div>
        </div>
      </article>`;
  };

  const closeAllQuick = (except) => {
    document.querySelectorAll("[data-quick].is-open").forEach((node) => {
      if (node === except) return;
      node.classList.remove("is-open");
      const btn = node.querySelector("[data-quick-toggle]");
      if (btn) btn.setAttribute("aria-expanded", "false");
    });
  };

  const flyToBag = (sourceImg) => {
    if (prefersReducedMotion() || !sourceImg) return;
    const bag = document.querySelector("[data-open-bag]");
    if (!bag) return;
    const from = sourceImg.getBoundingClientRect();
    const to = bag.getBoundingClientRect();
    if (!from.width || !to.width) return;
    const clone = document.createElement("img");
    clone.src = sourceImg.currentSrc || sourceImg.src;
    clone.alt = "";
    clone.className = "fly-clone";
    clone.style.cssText = `left:${from.left}px;top:${from.top}px;width:${from.width}px;height:${from.height}px;`;
    document.body.appendChild(clone);
    const dx = to.left + to.width / 2 - (from.left + from.width / 2);
    const dy = to.top + to.height / 2 - (from.top + from.height / 2);
    clone
      .animate(
        [
          { transform: "translate(0,0) scale(1)", opacity: 0.95, borderRadius: "6px" },
          {
            transform: `translate(${dx * 0.55}px,${dy * 0.4 - 60}px) scale(.42) rotate(-8deg)`,
            opacity: 0.8,
            offset: 0.55
          },
          { transform: `translate(${dx}px,${dy}px) scale(.08)`, opacity: 0, borderRadius: "50%" }
        ],
        { duration: 720, easing: "cubic-bezier(.22,1,.36,1)" }
      )
      .onfinish = () => clone.remove();
  };

  const initCards = (scope = document) => {
    scope.querySelectorAll(".product-card.tilt").forEach((card) => {
      if (card.dataset.tiltReady) return;
      card.dataset.tiltReady = "1";
      if (!window.matchMedia("(hover: hover) and (pointer: fine)").matches) return;
      if (prefersReducedMotion()) return;
      let raf = 0;
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width;
        const py = (event.clientY - rect.top) / rect.height;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(() => {
          card.style.setProperty("--ry", `${(px - 0.5) * 9}deg`);
          card.style.setProperty("--rx", `${(0.5 - py) * 9}deg`);
          card.style.setProperty("--gx", `${px * 100}%`);
          card.style.setProperty("--gy", `${py * 100}%`);
        });
      });
      card.addEventListener("pointerleave", () => {
        cancelAnimationFrame(raf);
        card.style.setProperty("--rx", "0deg");
        card.style.setProperty("--ry", "0deg");
      });
    });
  };

  let revealObserver = null;
  const initReveals = (scope = document) => {
    const nodes = scope.querySelectorAll(".reveal:not([data-revealed])");
    if (!nodes.length) return;
    if (prefersReducedMotion() || !("IntersectionObserver" in window)) {
      nodes.forEach((node) => {
        node.dataset.revealed = "1";
        node.classList.add("is-in");
      });
      return;
    }
    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add("is-in");
            entry.target.dataset.revealed = "1";
            revealObserver.unobserve(entry.target);
          });
        },
        { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
      );
    }
    nodes.forEach((node) => revealObserver.observe(node));
  };

  document.addEventListener("click", (event) => {
    const toggle = event.target.closest("[data-quick-toggle]");
    if (toggle) {
      const wrap = toggle.closest("[data-quick]");
      const open = !wrap.classList.contains("is-open");
      closeAllQuick(wrap);
      wrap.classList.toggle("is-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      return;
    }
    if (!event.target.closest("[data-quick]")) closeAllQuick();

    const add = event.target.closest("[data-add]");
    if (add) {
      event.preventDefault();
      Cart.add(add.dataset.add, add.dataset.size, add.dataset.gift === "1", "");
      const card = add.closest(".product-card");
      const img = card ? card.querySelector("img") : add.closest(".result-row")?.querySelector("img");
      if (img) flyToBag(img);
      closeAllQuick();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeAllQuick();
  });

  /* ---- header + mobile menu ------------------------------------------- */
  const mountHeader = () => {
    const header = document.querySelector("[data-header]");
    if (header) {
      const onScroll = () => header.classList.toggle("is-scrolled", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
    }

    const menu = document.getElementById("mobileMenu");
    const openBtn = document.querySelector("[data-menu-open]");
    const closeBtn = document.querySelector("[data-menu-close]");
    if (!menu || !openBtn) return;
    let release = null;

    const openMenu = () => {
      menu.classList.add("is-open");
      menu.setAttribute("aria-hidden", "false");
      openBtn.setAttribute("aria-expanded", "true");
      lockScroll();
      release = trapFocus(menu);
      const first = menu.querySelector("a, button");
      if (first) setTimeout(() => first.focus(), 80);
    };

    const closeMenu = () => {
      if (!menu.classList.contains("is-open")) return;
      menu.classList.remove("is-open");
      menu.setAttribute("aria-hidden", "true");
      openBtn.setAttribute("aria-expanded", "false");
      unlockScroll();
      if (release) {
        release();
        release = null;
      }
      openBtn.focus();
    };

    openBtn.addEventListener("click", openMenu);
    closeBtn?.addEventListener("click", closeMenu);
    menu.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeMenu();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 1024) closeMenu();
    });
  };

  /* ---- bag drawer ------------------------------------------------------ */
  let drawerRelease = null;

  const drawerMarkup = () => `
    <div class="drawer-root" id="bagRoot" aria-hidden="true">
      <div class="drawer-overlay" data-close-bag></div>
      <div class="drawer" role="dialog" aria-modal="true" aria-labelledby="bagTitle" tabindex="-1">
        <header class="drawer-head">
          <div>
            <p class="eyebrow">Your selection</p>
            <h2 id="bagTitle" class="drawer-title">The Bag <span class="drawer-count" data-drawer-count>0</span></h2>
          </div>
          <button class="icon-btn" type="button" data-close-bag aria-label="Close bag">${icon("x")}</button>
        </header>
        <div class="drawer-body" data-drawer-body></div>
        <footer class="drawer-foot" data-drawer-foot></footer>
      </div>
    </div>`;

  const renderDrawer = () => {
    const lines = Cart.detailed();
    const count = Cart.count();
    const body = document.querySelector("[data-drawer-body]");
    const foot = document.querySelector("[data-drawer-foot]");
    const countEl = document.querySelector("[data-drawer-count]");
    if (!body || !foot) return;
    if (countEl) countEl.textContent = count;

    if (!lines.length) {
      body.innerHTML = `
        <div class="drawer-empty">
          <span class="drawer-empty__mark">${icon("shopping-bag", "w-7 h-7")}</span>
          <h3>Your bag is empty</h3>
          <p>No perfume chosen yet. Start with a scent family, or let the scent finder decide for you.</p>
          <a href="/#finder" class="btn btn--brass" data-close-bag>Find your scent ${icon("arrow-right", "w-4 h-4")}</a>
          <a href="/#shop" class="text-link" data-close-bag>Browse the collection</a>
        </div>`;
      foot.innerHTML = "";
      refreshIcons();
      return;
    }

    body.innerHTML = lines
      .map(
        (line) => `
        <article class="bag-line" data-key="${esc(line.key)}">
          <a class="bag-line__media" href="/product?id=${encodeURIComponent(line.product.id)}">
            <img src="${esc(line.product.images[0])}" alt="${esc(line.product.name)}" width="84" height="104" loading="lazy" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
          </a>
          <div class="bag-line__body">
            <div class="bag-line__top">
              <h3><a href="/product?id=${encodeURIComponent(line.product.id)}">${esc(line.product.name)}</a></h3>
              <button class="bag-line__remove" type="button" data-remove="${esc(line.key)}" aria-label="Remove ${esc(line.product.name)}">${icon("x", "w-4 h-4")}</button>
            </div>
            <p class="bag-line__meta">${esc(line.size)} · ${esc(line.product.family)}${line.giftWrap ? " · gift wrapped" : ""}</p>
            ${line.giftNote ? `<p class="bag-line__note">${icon("gift", "w-3 h-3")} “${esc(line.giftNote)}”</p>` : ""}
            <div class="bag-line__foot">
              <div class="qty" role="group" aria-label="Quantity for ${esc(line.product.name)}">
                <button type="button" data-qty="${esc(line.key)}" data-step="-1" aria-label="Decrease quantity">−</button>
                <span aria-live="polite">${line.qty}</span>
                <button type="button" data-qty="${esc(line.key)}" data-step="1" aria-label="Increase quantity">+</button>
              </div>
              <p class="bag-line__price">${money(line.lineTotal)}</p>
            </div>
          </div>
        </article>`
      )
      .join("");

    const subtotal = Cart.subtotal();
    foot.innerHTML = `
      <div class="bag-total"><span>Subtotal</span><strong>${money(subtotal)}</strong></div>
      <p class="bag-hint">Gift wrapping is ${money(CONFIG.giftWrapPrice)} per item. Delivery is added at checkout. Payment is cash on delivery.</p>
      <a class="btn btn--brass w-full justify-center" href="/checkout">Checkout ${icon("arrow-right", "w-4 h-4")}</a>
      <button type="button" class="bag-continue" data-close-bag>Keep browsing</button>`;
    refreshIcons();
  };

  const openBag = () => {
    const root = document.getElementById("bagRoot");
    if (!root) return;
    renderDrawer();
    root.classList.add("is-open");
    root.setAttribute("aria-hidden", "false");
    lockScroll();
    const panel = root.querySelector(".drawer");
    drawerRelease = trapFocus(panel);
    setTimeout(() => panel.focus(), 30);
  };

  const closeBag = () => {
    const root = document.getElementById("bagRoot");
    if (!root || !root.classList.contains("is-open")) return;
    root.classList.remove("is-open");
    root.setAttribute("aria-hidden", "true");
    unlockScroll();
    if (drawerRelease) {
      drawerRelease();
      drawerRelease = null;
    }
  };

  const mountChrome = () => {
    /* brand text from CONFIG */
    document.querySelectorAll("[data-brand]").forEach((el) => {
      el.textContent = CONFIG.brandName;
    });
    document.querySelectorAll("[data-brand-bn]").forEach((el) => {
      el.textContent = CONFIG.brandNameBn;
    });
    document.querySelectorAll("[data-tagline-bn]").forEach((el) => {
      el.textContent = CONFIG.taglineBn;
    });
    document.querySelectorAll("[data-footer-about]").forEach((el) => {
      el.textContent = CONFIG.footerAbout;
    });
    document.querySelectorAll("[data-address]").forEach((el) => {
      el.textContent = CONFIG.address;
    });
    document.querySelectorAll("[data-hours]").forEach((el) => {
      el.textContent = CONFIG.openingHours;
    });
    document.querySelectorAll("[data-email]").forEach((el) => {
      el.textContent = CONFIG.email;
    });
    document.querySelectorAll("[data-email-link]").forEach((el) => {
      el.href = `mailto:${CONFIG.email}`;
    });
    document.querySelectorAll("[data-social]").forEach((el) => {
      el.href = CONFIG.social[el.dataset.social] || "#";
    });
    document.querySelectorAll("[data-year]").forEach((el) => {
      el.textContent = new Date().getFullYear();
    });
    document.querySelectorAll("[data-wa-phone]").forEach((el) => {
      el.textContent = CONFIG.phoneDisplay;
    });
    document.querySelectorAll("[data-phone-link]").forEach((el) => {
      el.href = `tel:+${CONFIG.whatsappNumber}`;
    });
    document.querySelectorAll("[data-wa-link]").forEach((el) => {
      el.href = waLink(el.dataset.waMessage || "Hi, I want help choosing a perfume.");
    });
    document.querySelectorAll("[data-delivery-inside]").forEach((el) => {
      el.textContent = money(CONFIG.delivery.insideDhaka);
    });
    document.querySelectorAll("[data-delivery-outside]").forEach((el) => {
      el.textContent = money(CONFIG.delivery.outsideDhaka);
    });
    document.querySelectorAll("[data-gift-wrap]").forEach((el) => {
      el.textContent = money(CONFIG.giftWrapPrice);
    });

    if (!document.getElementById("bagRoot")) {
      document.body.insertAdjacentHTML("beforeend", drawerMarkup());
      const root = document.getElementById("bagRoot");
      root.querySelectorAll("[data-close-bag]").forEach((el) =>
        el.addEventListener("click", closeBag)
      );
      root.addEventListener("click", (event) => {
        const qty = event.target.closest("[data-qty]");
        if (qty) {
          Cart.changeQty(qty.dataset.qty, Number(qty.dataset.step));
          return;
        }
        const remove = event.target.closest("[data-remove]");
        if (remove) {
          Cart.remove(remove.dataset.remove);
          toast("Removed from your bag", "info");
        }
      });
      document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") closeBag();
      });
    }

    document.querySelectorAll("[data-open-bag]").forEach((btn) => {
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        openBag();
      });
    });

    mountSearch();
    mountBubble();
    mountBackToTop();
    mountHeader();
    updateBadges();
    refreshIcons();
  };

  /* ---- search overlay -------------------------------------------------- */
  const searchMarkup = () => `
    <div class="search-root" id="searchRoot" aria-hidden="true">
      <div class="search-panel" role="dialog" aria-modal="true" aria-labelledby="searchTitle">
        <div class="search-head">
          <div class="search-field">
            ${icon("search", "w-5 h-5")}
            <input id="searchInput" type="search" placeholder="Search attar, oud, notes…" autocomplete="off" aria-label="Search perfumes">
            <button class="icon-btn" type="button" data-close-search aria-label="Close search">${icon("x")}</button>
          </div>
          <p class="search-hint">Try “oud”, “rose”, “gift”, or a scent family.</p>
        </div>
        <div class="search-results" data-search-results></div>
      </div>
    </div>`;

  let searchRelease = null;

  const searchRender = (term) => {
    const box = document.querySelector("[data-search-results]");
    if (!box) return;
    const q = term.trim().toLowerCase();
    if (!q) {
      box.innerHTML = `<p class="search-empty">Start typing to search ${PRODUCTS.length} scents.</p>`;
      return;
    }
    const hits = PRODUCTS.filter((p) =>
      [p.name, p.category, p.family, p.gender, p.description, ...p.notes.top, ...p.notes.heart, ...p.notes.base]
        .join(" ")
        .toLowerCase()
        .includes(q)
    ).slice(0, 6);
    if (!hits.length) {
      box.innerHTML = `<div class="search-empty"><p>No scent matches “${esc(term)}”.</p><a href="/#finder" class="text-link">Let the scent finder help</a></div>`;
      return;
    }
    box.innerHTML = hits
      .map(
        (p) => `
        <a class="search-hit" href="/product?id=${encodeURIComponent(p.id)}">
          <img src="${esc(p.images[0])}" alt="" width="56" height="68" loading="lazy" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
          <span>
            <strong>${esc(p.name)}</strong>
            <small>${esc(p.family)} · ${esc(p.category)} · from ${money(p.sizes[0].price)}</small>
          </span>
          ${icon("arrow-up-right", "w-4 h-4 ml-auto")}
        </a>`
      )
      .join("");
  };

  const openSearch = () => {
    const root = document.getElementById("searchRoot");
    if (!root) return;
    root.classList.add("is-open");
    root.setAttribute("aria-hidden", "false");
    lockScroll();
    searchRelease = trapFocus(root.querySelector(".search-panel"));
    const input = root.querySelector("#searchInput");
    input.value = "";
    searchRender("");
    setTimeout(() => input.focus(), 40);
    refreshIcons();
  };

  const closeSearch = () => {
    const root = document.getElementById("searchRoot");
    if (!root || !root.classList.contains("is-open")) return;
    root.classList.remove("is-open");
    root.setAttribute("aria-hidden", "true");
    unlockScroll();
    if (searchRelease) {
      searchRelease();
      searchRelease = null;
    }
  };

  const mountSearch = () => {
    if (document.getElementById("searchRoot")) return;
    document.body.insertAdjacentHTML("beforeend", searchMarkup());
    const root = document.getElementById("searchRoot");
    root.querySelector("[data-close-search]").addEventListener("click", closeSearch);
    root.addEventListener("click", (event) => {
      if (event.target === root) closeSearch();
    });
    const input = root.querySelector("#searchInput");
    input.addEventListener("input", () => searchRender(input.value));
    input.addEventListener("keydown", (event) => {
      if (event.key === "Enter") {
        const first = root.querySelector(".search-hit");
        if (first) {
          event.preventDefault();
          window.location.href = first.getAttribute("href");
        }
      }
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") closeSearch();
    });
    document.querySelectorAll("[data-open-search]").forEach((btn) =>
      btn.addEventListener("click", (event) => {
        event.preventDefault();
        openSearch();
      })
    );
  };

  /* ---- WhatsApp bubble + back to top ----------------------------------- */
  const mountBubble = () => {
    if (document.querySelector(".wa-bubble")) return;
    const bubble = document.createElement("div");
    bubble.className = "wa-bubble";
    bubble.setAttribute("role", "complementary");
    bubble.setAttribute("aria-label", "Chat on WhatsApp");
    bubble.innerHTML = `
      <span class="wa-tip" role="status">Find your signature scent</span>
      <a class="wa-fab" href="${waLink("Hi, I want help choosing a perfume")}" target="_blank" rel="noopener" aria-label="Chat with ${esc(CONFIG.brandName)} on WhatsApp">
        <span class="wa-pulse" aria-hidden="true"></span>
        <svg viewBox="0 0 32 32" aria-hidden="true" class="wa-glyph"><path d="M16.04 3C8.9 3 3.1 8.8 3.1 15.94c0 2.52.72 4.87 1.98 6.87L3 29l6.37-2.02a12.9 12.9 0 0 0 6.66 1.84h.01c7.14 0 12.94-5.8 12.94-12.94C28.98 8.8 23.18 3 16.04 3zm0 23.6h-.01a10.7 10.7 0 0 1-5.46-1.5l-.39-.23-4.05 1.28 1.3-3.95-.25-.4a10.62 10.62 0 0 1-1.63-5.66c0-5.93 4.83-10.76 10.77-10.76 2.87 0 5.57 1.12 7.6 3.15a10.69 10.69 0 0 1 3.15 7.61c0 5.93-4.83 10.76-10.76 10.76zm5.9-8.06c-.32-.16-1.91-.94-2.21-1.05-.3-.11-.52-.16-.73.16-.22.32-.84 1.05-1.03 1.27-.19.21-.38.24-.7.08-.32-.16-1.36-.5-2.59-1.6a9.7 9.7 0 0 1-1.79-2.23c-.19-.32-.02-.5.14-.66.14-.14.32-.38.48-.57.16-.19.21-.32.32-.54.11-.21.05-.4-.03-.57-.08-.16-.73-1.76-1-2.41-.26-.63-.53-.55-.73-.56h-.62c-.22 0-.57.08-.86.4-.3.32-1.13 1.1-1.13 2.69 0 1.58 1.16 3.11 1.32 3.33.16.21 2.28 3.48 5.52 4.88.77.33 1.37.53 1.84.68.77.25 1.48.21 2.04.13.62-.09 1.91-.78 2.18-1.54.27-.75.27-1.4.19-1.54-.08-.13-.3-.21-.62-.37z" fill="currentColor"/></svg>
      </a>`;
    document.body.appendChild(bubble);
    const tip = bubble.querySelector(".wa-tip");
    let seen = false;
    try {
      seen = localStorage.getItem(CONFIG.storageKeys.bubbleSeen) === "1";
    } catch (err) {
      seen = false;
    }
    if (!seen) {
      setTimeout(() => {
        bubble.classList.add("show-tip");
        try {
          localStorage.setItem(CONFIG.storageKeys.bubbleSeen, "1");
        } catch (err) {
          /* storage unavailable — tooltip simply repeats next visit */
        }
        setTimeout(() => bubble.classList.remove("show-tip"), 5200);
      }, 4000);
    }
    bubble.querySelector(".wa-fab").addEventListener("mouseenter", () => {
      bubble.classList.add("show-tip");
    });
    bubble.querySelector(".wa-fab").addEventListener("mouseleave", () => {
      bubble.classList.remove("show-tip");
    });
  };

  const mountBackToTop = () => {
    if (document.querySelector(".to-top")) return;
    const btn = document.createElement("button");
    btn.className = "to-top";
    btn.type = "button";
    btn.setAttribute("aria-label", "Back to top");
    btn.innerHTML = icon("arrow-up", "w-4 h-4");
    document.body.appendChild(btn);
    btn.addEventListener("click", () =>
      window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? "auto" : "smooth" })
    );
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          btn.classList.toggle("is-visible", window.scrollY > 700);
          ticking = false;
        });
      },
      { passive: true }
    );
    refreshIcons();
  };

  /* ---- cart events ----------------------------------------------------- */
  const updateBadges = () => {
    const count = Cart.count();
    document.querySelectorAll("[data-bag-count]").forEach((el) => {
      el.textContent = count;
      el.classList.toggle("is-empty", count === 0);
      el.setAttribute("aria-label", `${count} item${count === 1 ? "" : "s"} in the bag`);
      const wrap = el.closest("[data-bag-wrap]");
      if (wrap) wrap.classList.toggle("has-items", count > 0);
    });
  };

  const bumpBag = () => {
    document.querySelectorAll("[data-open-bag]").forEach((btn) => {
      btn.classList.remove("is-bumped");
      void btn.offsetWidth;
      btn.classList.add("is-bumped");
      setTimeout(() => btn.classList.remove("is-bumped"), 650);
    });
    document.querySelectorAll("[data-bag-count]").forEach((count) => {
      count.classList.remove("is-bumped");
      void count.offsetWidth;
      count.classList.add("is-bumped");
      setTimeout(() => count.classList.remove("is-bumped"), 650);
    });
  };

  document.addEventListener("cart:change", () => {
    updateBadges();
    renderDrawer();
  });
  document.addEventListener("cart:added", () => {
    bumpBag();
  });

  return {
    esc,
    money,
    icon,
    refreshIcons,
    waLink,
    openWhatsApp,
    trapFocus,
    lockScroll,
    unlockScroll,
    prefersReducedMotion,
    toast,
    productCard,
    initCards,
    initReveals,
    flyToBag,
    renderDrawer,
    openBag,
    closeBag,
    closeSearch,
    updateBadges,
    mountChrome
  };
})();

/* ==========================================================================
   Bag state — localStorage, lines keyed by id + size + gift wrap
   ========================================================================== */
const Cart = (() => {
  const key = () => CONFIG.storageKeys.cart;
  let state = [];

  const read = () => {
    try {
      const raw = localStorage.getItem(key());
      const parsed = raw ? JSON.parse(raw) : [];
      return Array.isArray(parsed) ? parsed.filter((l) => l && l.id && l.size) : [];
    } catch (err) {
      return [];
    }
  };

  const save = () => {
    try {
      localStorage.setItem(key(), JSON.stringify(state));
    } catch (err) {
      /* private mode / quota — the bag still works for this page view */
    }
    document.dispatchEvent(new CustomEvent("cart:change", { detail: { lines: state } }));
  };

  const lineKey = (id, size, giftWrap) => `${id}::${size}::${giftWrap ? 1 : 0}`;

  const detailed = () =>
    state
      .map((line) => {
        const product = PRODUCTS.find((p) => p.id === line.id);
        if (!product) return null;
        const size = product.sizes.find((s) => s.label === line.size);
        if (!size) return null;
        const unit = size.price + (line.giftWrap ? CONFIG.giftWrapPrice : 0);
        const qty = Math.max(1, Math.min(20, Number(line.qty) || 1));
        return {
          key: lineKey(line.id, line.size, line.giftWrap),
          product,
          size: line.size,
          giftWrap: Boolean(line.giftWrap),
          giftNote: line.giftNote || "",
          qty,
          unitPrice: unit,
          lineTotal: unit * qty
        };
      })
      .filter(Boolean);

  const count = () => state.reduce((sum, line) => sum + (Number(line.qty) || 0), 0);
  const subtotal = () => detailed().reduce((sum, line) => sum + line.lineTotal, 0);

  const add = (id, size, giftWrap = false, giftNote = "", qty = 1) => {
    const product = PRODUCTS.find((p) => p.id === id);
    if (!product || !product.sizes.some((s) => s.label === size)) {
      UI.toast("That size is no longer available", "error");
      return false;
    }
    const k = lineKey(id, size, giftWrap);
    const existing = state.find((line) => lineKey(line.id, line.size, line.giftWrap) === k);
    if (existing) {
      existing.qty = Math.min(20, (Number(existing.qty) || 1) + qty);
      if (giftNote) existing.giftNote = giftNote;
    } else {
      state.push({ id, size, giftWrap: Boolean(giftWrap), giftNote: giftNote || "", qty });
    }
    save();
    document.dispatchEvent(new CustomEvent("cart:added", { detail: { id, size } }));
    UI.toast(`${product.name} (${size}) added to your bag`);
    return true;
  };

  const changeQty = (k, delta) => {
    const line = state.find((l) => lineKey(l.id, l.size, l.giftWrap) === k);
    if (!line) return;
    line.qty = Math.max(0, Math.min(20, (Number(line.qty) || 1) + delta));
    if (line.qty === 0) {
      state = state.filter((l) => lineKey(l.id, l.size, l.giftWrap) !== k);
    }
    save();
  };

  const remove = (k) => {
    state = state.filter((l) => lineKey(l.id, l.size, l.giftWrap) !== k);
    save();
  };

  const clear = () => {
    state = [];
    save();
  };

  state = read();

  return { lines: () => state.slice(), detailed, count, subtotal, add, changeQty, remove, clear, read };
})();

/* Mount shared chrome once the page markup exists. */
document.addEventListener("DOMContentLoaded", () => {
  UI.mountChrome();
});
