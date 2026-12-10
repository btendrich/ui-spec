(function () {
  const ICONS = {
    check: '<path d="M5 12.5 9.5 17 19 7.5"/>',
    x: '<path d="M7 7l10 10M17 7 7 17"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    search: '<circle cx="11" cy="11" r="6"/><path d="m16 16 4 4"/>',
    chevron: '<path d="m8 10 4 4 4-4"/>',
    chevronRight: '<path d="m10 8 4 4-4 4"/>',
    chevronLeft: '<path d="m14 8-4 4 4 4"/>',
    menu: '<path d="M5 7h14M5 12h14M5 17h14"/>',
    alert: '<path d="M12 4 3 19h18L12 4z"/><path d="M12 10v4M12 16.5h.01"/>',
    info: '<circle cx="12" cy="12" r="8"/><path d="M12 11v5M12 8h.01"/>',
    calendar: '<rect x="4" y="5" width="16" height="15" rx="2"/><path d="M8 3v4M16 3v4M4 10h16"/>',
    clock: '<circle cx="12" cy="12" r="8"/><path d="M12 8v5l3 2"/>',
    user: '<circle cx="12" cy="9" r="3"/><path d="M6 19c1.2-3 3.2-4.5 6-4.5s4.8 1.5 6 4.5"/>',
    more: '<circle cx="6" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none"/><circle cx="18" cy="12" r="1.2" fill="currentColor" stroke="none"/>',
    trash: '<path d="M5 7h14M9 7V5h6v2M8 7l1 12h6l1-12"/>',
    panelRight: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M15 4v16"/>',
    panelLeft: '<rect x="3" y="4" width="18" height="16" rx="2"/><path d="M9 4v16"/>',
    help: '<circle cx="12" cy="12" r="8"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.2 2.4c-.8.4-1.2.9-1.2 1.6V14M12 17h.01"/>',
    ban: '<circle cx="12" cy="12" r="8"/><path d="m7 7 10 10"/>',
    circle: '<circle cx="12" cy="12" r="8"/>',
    home: '<path d="m4 11 8-7 8 7v8a1 1 0 0 1-1 1h-5v-6H10v6H5a1 1 0 0 1-1-1z"/>',
    list: '<path d="M9 7h11M9 12h11M9 17h11M5 7h.01M5 12h.01M5 17h.01"/>',
    bell: '<path d="M6 16V11a6 6 0 1 1 12 0v5l1.5 2H4.5L6 16z"/><path d="M10 19a2 2 0 0 0 4 0"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M12 3v2M12 19v2M3 12h2M19 12h2M5.6 5.6l1.5 1.5M16.9 16.9l1.5 1.5M18.4 5.6 16.9 7.1M7.1 16.9 5.6 18.4"/>',
    file: '<path d="M7 3h7l5 5v13a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v6h6"/>',
    refresh: '<path d="M20 12a8 8 0 1 1-2.2-5.5"/><path d="M20 4v5h-5"/>',
    undo: '<path d="M8 8H4v4"/><path d="M4 12a8 8 0 1 0 2.3-5.7L4 8"/>',
  };

  function icon(name, className) {
    const body = ICONS[name] || ICONS.info;
    return `<svg class="icon${className ? ` ${className}` : ""}" viewBox="0 0 24 24" aria-hidden="true">${body}</svg>`;
  }

  const FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

  function focusables(root) {
    return [...root.querySelectorAll(FOCUSABLE)].filter((el) => {
      if (el.getAttribute("aria-hidden") === "true") return false;
      const style = getComputedStyle(el);
      return style.display !== "none" && style.visibility !== "hidden";
    });
  }

  function syncThemeColor() {
    const color = getComputedStyle(document.documentElement).getPropertyValue("--ui-color-surface-0").trim();
    let meta = document.querySelector('meta[name="theme-color"]');
    if (!meta) {
      meta = document.createElement("meta");
      meta.name = "theme-color";
      document.head.appendChild(meta);
    }
    meta.content = color;
  }

  function paintToggles() {
    const theme = document.documentElement.dataset.theme || "dark";
    const density = document.documentElement.dataset.density || "compact";
    document.querySelectorAll("[data-set-theme]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setTheme === theme));
    });
    document.querySelectorAll("[data-set-density]").forEach((btn) => {
      btn.setAttribute("aria-pressed", String(btn.dataset.setDensity === density));
    });
    syncThemeColor();
  }

  function initChrome() {
    paintToggles();
    document.addEventListener("click", (event) => {
      const themeBtn = event.target.closest("[data-set-theme]");
      const densityBtn = event.target.closest("[data-set-density]");
      if (themeBtn) {
        document.documentElement.dataset.theme = themeBtn.dataset.setTheme;
        localStorage.setItem("ui-spec.sample.theme", themeBtn.dataset.setTheme);
        paintToggles();
      }
      if (densityBtn) {
        document.documentElement.dataset.density = densityBtn.dataset.setDensity;
        localStorage.setItem("ui-spec.sample.density", densityBtn.dataset.setDensity);
        paintToggles();
      }
    });
    document.querySelectorAll("[data-icon]").forEach((el) => {
      el.innerHTML = icon(el.dataset.icon, el.dataset.iconClass || "");
    });
  }

  let toastRoot;
  const toasts = [];

  function ensureToasts() {
    if (toastRoot) return toastRoot;
    toastRoot = document.createElement("div");
    toastRoot.className = "toasts";
    document.body.appendChild(toastRoot);
    return toastRoot;
  }

  function toast(message, tone) {
    tone = tone || "info";
    const root = ensureToasts();
    const el = document.createElement("div");
    el.className = `toast ${tone}`;
    el.setAttribute("role", tone === "danger" ? "alert" : "status");
    const life = tone === "danger" ? 0 : tone === "warning" ? 8000 : 5000;
    el.innerHTML = `<span class="grow"></span>`;
    el.querySelector(".grow").textContent = message;
    const dismiss = document.createElement("button");
    dismiss.type = "button";
    dismiss.className = "btn btn-ghost btn-sm btn-icon";
    dismiss.setAttribute("aria-label", "Dismiss");
    dismiss.innerHTML = icon("x");
    el.appendChild(dismiss);
    const remove = () => {
      el.remove();
      const index = toasts.indexOf(el);
      if (index >= 0) toasts.splice(index, 1);
    };
    dismiss.addEventListener("click", remove);
    toasts.push(el);
    root.appendChild(el);
    while (toasts.length > 3) {
      const oldest = toasts.find((item) => !item.classList.contains("danger")) || toasts[0];
      oldest.remove();
      toasts.splice(toasts.indexOf(oldest), 1);
    }
    if (life) {
      const timer = window.setTimeout(remove, life);
      el.addEventListener("mouseenter", () => window.clearTimeout(timer), { once: true });
    }
    return el;
  }

  function openDialog(options) {
    const scrim = document.createElement("div");
    scrim.className = "scrim";
    const dialog = document.createElement("div");
    dialog.className = `dialog ${options.size || "md"}`;
    dialog.setAttribute("role", options.alert ? "alertdialog" : "dialog");
    dialog.setAttribute("aria-modal", "true");
    const titleId = `dlg-${Math.random().toString(36).slice(2, 8)}`;
    dialog.setAttribute("aria-labelledby", titleId);
    if (options.description) dialog.setAttribute("aria-describedby", `${titleId}-d`);
    dialog.innerHTML = `
      <div class="dialog-h">
        <h2 id="${titleId}"></h2>
        <button type="button" class="btn btn-ghost btn-icon" data-close aria-label="Close">${icon("x")}</button>
      </div>
      <div class="dialog-b"></div>
      <div class="dialog-f"></div>`;
    dialog.querySelector("h2").textContent = options.title;
    const body = dialog.querySelector(".dialog-b");
    if (options.description) {
      const p = document.createElement("p");
      p.id = `${titleId}-d`;
      p.textContent = options.description;
      body.appendChild(p);
    }
    if (options.body) body.insertAdjacentHTML("beforeend", options.body);
    const footer = dialog.querySelector(".dialog-f");
    const actions = options.actions || [{ label: "Close", variant: "secondary", close: true }];
    actions.forEach((action) => {
      const button = document.createElement("button");
      button.type = "button";
      button.className = `btn btn-${action.variant || "secondary"}`;
      button.textContent = action.label;
      if (action.autofocus) button.dataset.initial = "true";
      button.addEventListener("click", () => {
        if (action.onClick && action.onClick() === false) return;
        if (action.close !== false) close();
      });
      footer.appendChild(button);
    });
    scrim.appendChild(dialog);
    document.body.appendChild(scrim);
    const opener = document.activeElement;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function close() {
      document.removeEventListener("keydown", onKey);
      scrim.remove();
      document.body.style.overflow = previousOverflow;
      if (opener && typeof opener.focus === "function") opener.focus();
      if (options.onClose) options.onClose();
    }

    function onKey(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
        return;
      }
      if (event.key !== "Tab") return;
      const nodes = focusables(dialog);
      if (!nodes.length) {
        event.preventDefault();
        return;
      }
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", onKey);
    scrim.addEventListener("mousedown", (event) => {
      if (event.target === scrim) event.preventDefault();
    });
    window.requestAnimationFrame(() => {
      const preferred = dialog.querySelector("[data-initial], input, select, textarea");
      const target = options.initial === "dialog" ? dialog : preferred || dialog;
      if (target === dialog) dialog.tabIndex = -1;
      target.focus();
    });
    return { close, dialog, scrim };
  }

  function bindResize(handle, options) {
    function clamp(value) {
      const max = typeof options.max === "function" ? options.max() : options.max;
      return Math.round(Math.min(max, Math.max(options.min, value)));
    }
    function apply(value, persist) {
      const next = clamp(value);
      options.set(next);
      const max = typeof options.max === "function" ? options.max() : options.max;
      handle.setAttribute("aria-valuemin", String(options.min));
      handle.setAttribute("aria-valuemax", String(Math.round(max)));
      handle.setAttribute("aria-valuenow", String(next));
      if (persist && options.key) localStorage.setItem(options.key, String(next));
    }
    if (options.key && localStorage.getItem(options.key)) {
      apply(Number(localStorage.getItem(options.key)), false);
    } else {
      apply(options.get(), false);
    }
    handle.addEventListener("pointerdown", (event) => {
      if (event.button !== 0) return;
      event.preventDefault();
      handle.setPointerCapture(event.pointerId);
      const start = options.axis === "x" ? event.clientX : event.clientY;
      const origin = options.get();
      function move(ev) {
        const point = options.axis === "x" ? ev.clientX : ev.clientY;
        const delta = point - start;
        apply(origin + (options.invert ? -delta : delta), false);
      }
      function up() {
        handle.removeEventListener("pointermove", move);
        handle.removeEventListener("pointerup", up);
        apply(options.get(), true);
      }
      handle.addEventListener("pointermove", move);
      handle.addEventListener("pointerup", up);
    });
    handle.addEventListener("keydown", (event) => {
      const step = event.shiftKey ? 32 : 8;
      let next = null;
      if (options.axis === "x" && event.key === "ArrowLeft") next = options.get() + (options.invert ? step : -step);
      if (options.axis === "x" && event.key === "ArrowRight") next = options.get() + (options.invert ? -step : step);
      if (options.axis === "y" && event.key === "ArrowUp") next = options.get() + (options.invert ? step : -step);
      if (options.axis === "y" && event.key === "ArrowDown") next = options.get() + (options.invert ? -step : step);
      if (event.key === "Home") next = options.min;
      if (event.key === "End") next = typeof options.max === "function" ? options.max() : options.max;
      if (event.key === "Enter") next = options.def;
      if (next == null) return;
      event.preventDefault();
      apply(next, true);
    });
    handle.addEventListener("dblclick", () => apply(options.def, true));
  }

  window.UI = { icon, toast, openDialog, bindResize, focusables, paintToggles };
  initChrome();
})();
