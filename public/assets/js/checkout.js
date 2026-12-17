/* ==========================================================================
   ATTAR NOOR · checkout
   Validates the delivery form, keeps totals live, saves the address locally
   and hands the order to WhatsApp in the exact message format.
   ========================================================================== */

(() => {
  const $ = (sel, scope = document) => scope.querySelector(sel);
  const $$ = (sel, scope = document) => Array.from(scope.querySelectorAll(sel));

  const DISTRICTS = [
    { division: "Dhaka", names: ["Dhaka", "Faridpur", "Gazipur", "Gopalganj", "Kishoreganj", "Madaripur", "Manikganj", "Munshiganj", "Narayanganj", "Narsingdi", "Rajbari", "Shariatpur", "Tangail"] },
    { division: "Chattogram", names: ["Bandarban", "Brahmanbaria", "Chandpur", "Chattogram", "Cox's Bazar", "Cumilla", "Feni", "Khagrachhari", "Lakshmipur", "Noakhali", "Rangamati"] },
    { division: "Rajshahi", names: ["Bogura", "Chapainawabganj", "Joypurhat", "Naogaon", "Natore", "Pabna", "Rajshahi", "Sirajganj"] },
    { division: "Khulna", names: ["Bagerhat", "Chuadanga", "Jashore", "Jhenaidah", "Khulna", "Kushtia", "Magura", "Meherpur", "Narail", "Satkhira"] },
    { division: "Barishal", names: ["Barguna", "Barishal", "Bhola", "Jhalokati", "Patuakhali", "Pirojpur"] },
    { division: "Sylhet", names: ["Habiganj", "Moulvibazar", "Sunamganj", "Sylhet"] },
    { division: "Rangpur", names: ["Dinajpur", "Gaibandha", "Kurigram", "Lalmonirhat", "Nilphamari", "Panchagarh", "Rangpur", "Thakurgaon"] },
    { division: "Mymensingh", names: ["Jamalpur", "Mymensingh", "Netrokona", "Sherpur"] }
  ];

  const form = $("#checkoutForm");
  const emptyState = $("#checkoutEmpty");
  const content = $("#checkoutContent");
  const success = $("#checkoutSuccess");
  const saveBox = $("#saveDetails");

  let completed = false;
  let lastMessage = "";

  /* ---- helpers --------------------------------------------------------- */
  const cleanPhone = (value) => {
    let digits = String(value || "").replace(/\D/g, "");
    if (digits.startsWith("880")) digits = `0${digits.slice(3)}`;
    return digits;
  };

  const selectedZone = () =>
    form.querySelector('input[name="zone"]:checked')?.value === "outside" ? "outside" : "inside";

  const deliveryPrice = () =>
    selectedZone() === "inside" ? CONFIG.delivery.insideDhaka : CONFIG.delivery.outsideDhaka;

  const zoneLabel = () =>
    selectedZone() === "inside" ? "Inside Dhaka" : "Outside Dhaka";

  const totals = () => {
    const subtotal = Cart.subtotal();
    const delivery = deliveryPrice();
    return { subtotal, delivery, total: subtotal + delivery };
  };

  const readSaved = () => {
    try {
      const raw = localStorage.getItem(CONFIG.storageKeys.address);
      return raw ? JSON.parse(raw) : null;
    } catch (err) {
      return null;
    }
  };

  const savedAddress = readSaved();

  const saveAddress = () => {
    try {
      localStorage.setItem(
        CONFIG.storageKeys.address,
        JSON.stringify({
          fullName: $("#fullName").value.trim(),
          phone: $("#phone").value.trim(),
          address: $("#address").value.trim(),
          area: $("#area").value.trim(),
          district: $("#district").value
        })
      );
    } catch (err) {
      /* storage blocked — the order still goes through */
    }
  };

  const clearSaved = () => {
    try {
      localStorage.removeItem(CONFIG.storageKeys.address);
    } catch (err) {
      /* ignore */
    }
  };

  const fields = ["fullName", "phone", "address", "area", "district"];

  const setError = (id, message) => {
    const input = document.getElementById(id);
    const holder = document.querySelector(`[data-error-for="${id}"]`);
    if (holder) holder.textContent = message || "";
    if (input) {
      if (message) {
        input.setAttribute("aria-invalid", "true");
        if (holder) {
          holder.id = `err-${id}`;
          input.setAttribute("aria-describedby", `err-${id}`);
        }
      } else {
        input.removeAttribute("aria-invalid");
        input.removeAttribute("aria-describedby");
      }
    }
  };

  const validate = () => {
    const errors = [];
    const name = $("#fullName").value.trim();
    const phone = cleanPhone($("#phone").value);
    const address = $("#address").value.trim();
    const area = $("#area").value.trim();
    const district = $("#district").value;

    fields.forEach((id) => setError(id, ""));

    if (name.length < 3) {
      setError("fullName", "Please write your full name (at least 3 letters).");
      errors.push("fullName");
    }
    if (!/^01[3-9]\d{8}$/.test(phone)) {
      setError("phone", "Enter an 11-digit Bangladeshi number, e.g. 01712345678.");
      errors.push("phone");
    }
    if (address.length < 10) {
      setError("address", "Add house, road and a nearby landmark (at least 10 characters).");
      errors.push("address");
    }
    if (area.length < 2) {
      setError("area", "Which area or thana?");
      errors.push("area");
    }
    if (!district) {
      setError("district", "Choose your district.");
      errors.push("district");
    }
    return errors;
  };

  /* ---- summary --------------------------------------------------------- */
  const renderSummary = () => {
    if (completed) return;
    const lines = Cart.detailed();
    if (!lines.length) {
      content.hidden = true;
      emptyState.hidden = false;
      UI.refreshIcons();
      return;
    }
    emptyState.hidden = true;
    content.hidden = false;

    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const countEl = $("[data-summary-count]");
    if (countEl) countEl.textContent = `${count} item${count === 1 ? "" : "s"}`;

    const linesEl = $("[data-sum-lines]");
    if (linesEl) {
      linesEl.innerHTML = lines
        .map(
          (line) => `
        <div class="sum-line">
          <img src="${line.product.images[0]}" alt="" width="46" height="56" loading="lazy" onerror="this.onerror=null;this.src='/assets/img/fallback.svg'">
          <div>
            <h3>${UI.esc(line.product.name)}</h3>
            <p>${UI.esc(line.size)}${line.giftWrap ? " · gift wrap" : ""} × ${line.qty}${line.giftNote ? ` · “${UI.esc(line.giftNote)}”` : ""}</p>
          </div>
          <span class="sum-line__price">${UI.money(line.lineTotal)}</span>
        </div>`
        )
        .join("");
    }

    const t = totals();
    const set = (sel, value) => {
      const el = $(sel);
      if (el) el.textContent = value;
    };
    set("[data-sum-subtotal]", UI.money(t.subtotal));
    set("[data-sum-delivery]", UI.money(t.delivery));
    set("[data-sum-total]", UI.money(t.total));
    set("[data-zone-label]", `(${zoneLabel()})`);
    UI.refreshIcons();
  };

  /* ---- message --------------------------------------------------------- */
  const buildMessage = () => {
    const lines = Cart.detailed();
    const t = totals();
    const name = $("#fullName").value.trim();
    const phone = cleanPhone($("#phone").value);
    const address = $("#address").value.trim();
    const area = $("#area").value.trim();
    const district = $("#district").value;
    const note = $("#orderNote").value.trim();
    const stamp = new Date().toLocaleString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });

    const parts = [
      "🌹 NEW PERFUME ORDER",
      "",
      `👤 Name: ${name}`,
      `📞 Phone: ${phone}`,
      `📍 Address: ${address}, ${area}, ${district}`,
      `🚚 Delivery: ${zoneLabel()} (${UI.money(t.delivery)})`
    ];
    if (note) parts.push(`📝 Note: ${note}`);
    parts.push("", "🧴 Items:");

    lines.forEach((line, i) => {
      const wrap = line.giftWrap ? ", gift wrap" : "";
      parts.push(
        `${i + 1}. ${line.product.name} (${line.size}${wrap}) [ID: ${line.product.id}] × ${line.qty} = ${UI.money(line.lineTotal)}`
      );
      if (line.giftNote) parts.push(`   🎁 Gift note: ${line.giftNote}`);
    });

    parts.push(
      "",
      `Subtotal: ${UI.money(t.subtotal)}`,
      `Delivery: ${UI.money(t.delivery)}`,
      `Total: ${UI.money(t.total)}`,
      "Payment: Cash on Delivery",
      `Order time: ${stamp}`
    );

    const initials = (CONFIG.brandName.replace(/[^A-Za-z]/g, "").slice(0, 2) || "AN").toUpperCase();
    return {
      text: parts.join("\n"),
      name,
      phone,
      zone: zoneLabel(),
      total: t.total,
      orderId: `${initials}-${String(Date.now()).slice(-6)}`
    };
  };

  /* ---- success --------------------------------------------------------- */
  const showSuccess = (order) => {
    completed = true;
    lastMessage = UI.waLink(order.text);

    content.hidden = true;
    emptyState.hidden = true;
    success.hidden = false;

    $("[data-order-id]").textContent = order.orderId;
    $("[data-success-name]").textContent = order.name;
    $("[data-success-phone]").textContent = order.phone;
    $("[data-success-zone]").textContent = order.zone;
    $("[data-success-total]").textContent = UI.money(order.total);

    const resend = $("[data-success-resend]");
    if (resend) resend.href = lastMessage;

    const savedNote = $("[data-saved-note]");
    if (savedNote) {
      savedNote.textContent = order.saved
        ? "Saved your delivery details for next time."
        : "Your delivery details were not saved on this device.";
    }

    const head = $(".checkout-head h1");
    if (head) head.textContent = "Order sent";
    const steps = $$(".checkout-steps span");
    steps.forEach((s) => s.classList.add("is-active"));

    Cart.clear();
    window.scrollTo({ top: 0, behavior: UI.prefersReducedMotion() ? "auto" : "smooth" });
    UI.refreshIcons();
    UI.toast("Order message ready in WhatsApp", "success");
  };

  /* ---- populate + bind ------------------------------------------------- */
  const fillSaved = () => {
    if (!savedAddress) return;
    const set = (id, value) => {
      const el = document.getElementById(id);
      if (el && value) el.value = value;
    };
    set("fullName", savedAddress.fullName);
    set("phone", savedAddress.phone);
    set("address", savedAddress.address);
    set("area", savedAddress.area);
    const district = $("#district");
    if (district && savedAddress.district) district.value = savedAddress.district;
  };

  const init = () => {
    if (!form) return;

    const district = $("#district");
    if (district) {
      DISTRICTS.forEach((group) => {
        const optgroup = document.createElement("optgroup");
        optgroup.label = group.division;
        group.names.forEach((name) => {
          const option = document.createElement("option");
          option.value = name;
          option.textContent = name;
          optgroup.appendChild(option);
        });
        district.appendChild(optgroup);
      });
    }

    if (savedAddress) {
      fillSaved();
      if (saveBox) saveBox.checked = true;
    } else if (saveBox) {
      saveBox.checked = true;
    }

    renderSummary();
    UI.initReveals();
    UI.refreshIcons();

    form.addEventListener("input", (event) => {
      const field = event.target;
      if (field.id && fields.includes(field.id)) setError(field.id, "");
    });

    form.addEventListener("change", (event) => {
      if (event.target.name === "zone") renderSummary();
    });

    $("#clearSaved")?.addEventListener("click", () => {
      clearSaved();
      fields.forEach((id) => {
        const el = document.getElementById(id);
        if (el) el.value = "";
      });
      const note = $("#orderNote");
      if (note) note.value = "";
      if (saveBox) saveBox.checked = false;
      UI.toast("Saved details cleared from this device", "info");
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      const errors = validate();
      if (errors.length) {
        UI.toast("Please check the highlighted fields", "error");
        const first = document.getElementById(errors[0]);
        if (first) {
          first.focus({ preventScroll: true });
          first.scrollIntoView({ behavior: UI.prefersReducedMotion() ? "auto" : "smooth", block: "center" });
        }
        return;
      }
      const lines = Cart.detailed();
      if (!lines.length) {
        renderSummary();
        UI.toast("Your bag is empty", "error");
        return;
      }

      if (saveBox && saveBox.checked) saveAddress();
      else clearSaved();

      const order = buildMessage();
      order.saved = Boolean(saveBox && saveBox.checked);
      window.open(UI.waLink(order.text), "_blank", "noopener");
      showSuccess(order);
    });

    document.addEventListener("cart:change", renderSummary);
  };

  document.addEventListener("DOMContentLoaded", init);
})();
