(() => {
  const params = new URLSearchParams(window.location.search);
  const isPrint = params.get("print") === "1";
  const stage = document.getElementById("deck-stage");
  const slides = [...document.querySelectorAll(".deck-slide")];
  const counter = document.getElementById("slide-counter");
  const progress = document.getElementById("slide-progress");
  const prevBtn = document.getElementById("prev-slide");
  const nextBtn = document.getElementById("next-slide");
  const gridBtn = document.getElementById("toggle-grid");
  const fsBtn = document.getElementById("toggle-fs");
  const gridModal = document.getElementById("slide-grid-modal");
  const closeGridBtn = document.getElementById("close-grid");
  const gridItems = [...document.querySelectorAll("[data-jump-slide]")];

  if (isPrint) {
    document.body.classList.add("deck-print-mode");
    slides.forEach((s) => {
      s.classList.remove("hidden");
      s.style.transform = "";
    });
    return;
  }

  let current = 0;
  const total = slides.length;

  const isMobileStack = () => window.innerWidth < 768;

  const parseHash = () => {
    const m = window.location.hash.match(/^#(\d+)$/);
    if (!m) return 0;
    const idx = parseInt(m[1], 10) - 1;
    return idx >= 0 && idx < total ? idx : 0;
  };

  const scaleSlides = () => {
    if (isMobileStack()) {
      document.body.classList.add("deck-mobile-stack");
      const availW = Math.max(300, window.innerWidth - 24);
      const scale = Math.min(1, availW / 1280);
      slides.forEach((s) => {
        s.classList.remove("hidden");
        const wrap = s.parentElement;
        if (wrap && wrap.classList.contains("slide-shell")) {
          wrap.classList.remove("hidden");
          wrap.style.width = `${Math.round(1280 * scale)}px`;
          wrap.style.height = `${Math.round(720 * scale)}px`;
        }
        s.style.transform = `scale(${scale})`;
      });
      return;
    }

    document.body.classList.remove("deck-mobile-stack");
    const padX = 32;
    const padY = 88;
    const availW = Math.max(320, window.innerWidth - padX);
    const availH = Math.max(240, window.innerHeight - padY);
    const scale = Math.min(availW / 1280, availH / 720);

    slides.forEach((s, idx) => {
      const wrap = s.parentElement;
      const active = idx === current;
      if (wrap && wrap.classList.contains("slide-shell")) {
        wrap.classList.toggle("hidden", !active);
        wrap.style.width = `${Math.round(1280 * scale)}px`;
        wrap.style.height = `${Math.round(720 * scale)}px`;
      }
      s.classList.toggle("hidden", !active);
      s.style.transform = `scale(${scale})`;
    });
  };

  const render = (updateHash = true) => {
    if (counter) {
      counter.textContent = `${String(current + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    }
    if (progress) {
      progress.style.width = `${((current + 1) / total) * 100}%`;
    }
    if (prevBtn) prevBtn.disabled = current === 0;
    if (nextBtn) nextBtn.disabled = current === total - 1;
    gridItems.forEach((btn) => {
      const idx = parseInt(btn.getAttribute("data-jump-slide"), 10);
      btn.classList.toggle("ring-2", idx === current);
      btn.classList.toggle("ring-bcs-yellow", idx === current);
      btn.classList.toggle("bg-bcs-cream/60", idx === current);
    });
    scaleSlides();
    if (updateHash && !isMobileStack()) {
      history.replaceState(null, "", `#${current + 1}`);
    }
  };

  const go = (idx) => {
    current = Math.max(0, Math.min(total - 1, idx));
    render(true);
    if (isMobileStack()) {
      const targetWrap = slides[current]?.parentElement;
      if (targetWrap) targetWrap.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const openGrid = () => {
    if (!gridModal) return;
    gridModal.classList.remove("hidden");
    gridBtn?.setAttribute("aria-expanded", "true");
  };

  const closeGrid = () => {
    if (!gridModal) return;
    gridModal.classList.add("hidden");
    gridBtn?.setAttribute("aria-expanded", "false");
  };

  prevBtn?.addEventListener("click", () => go(current - 1));
  nextBtn?.addEventListener("click", () => go(current + 1));
  gridBtn?.addEventListener("click", () => {
    if (gridModal?.classList.contains("hidden")) openGrid();
    else closeGrid();
  });
  closeGridBtn?.addEventListener("click", closeGrid);
  gridModal?.addEventListener("click", (e) => {
    if (e.target === gridModal) closeGrid();
  });
  gridItems.forEach((btn) => {
    btn.addEventListener("click", () => {
      const idx = parseInt(btn.getAttribute("data-jump-slide"), 10);
      closeGrid();
      go(idx);
    });
  });

  fsBtn?.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().catch(() => {});
    } else {
      document.exitFullscreen?.().catch(() => {});
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.target && ["INPUT", "TEXTAREA", "SELECT"].includes(e.target.tagName)) return;
    if (e.key === "Escape") {
      closeGrid();
      return;
    }
    if (e.key === "g" || e.key === "G") {
      e.preventDefault();
      if (gridModal?.classList.contains("hidden")) openGrid();
      else closeGrid();
      return;
    }
    if (e.key === "f" || e.key === "F") {
      e.preventDefault();
      fsBtn?.click();
      return;
    }
    if (!gridModal?.classList.contains("hidden")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown" || e.key === " ") {
      e.preventDefault();
      go(current + 1);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") {
      e.preventDefault();
      go(current - 1);
    } else if (e.key === "Home") {
      e.preventDefault();
      go(0);
    } else if (e.key === "End") {
      e.preventDefault();
      go(total - 1);
    }
  });

  // Touch swipe for non-stacked tablets
  let touchX = 0;
  stage?.addEventListener("touchstart", (e) => {
    touchX = e.changedTouches[0]?.clientX || 0;
  }, { passive: true });
  stage?.addEventListener("touchend", (e) => {
    if (isMobileStack()) return;
    const dx = (e.changedTouches[0]?.clientX || 0) - touchX;
    if (Math.abs(dx) > 48) {
      go(dx < 0 ? current + 1 : current - 1);
    }
  }, { passive: true });

  window.addEventListener("resize", scaleSlides);
  window.addEventListener("hashchange", () => {
    current = parseHash();
    render(false);
  });

  current = parseHash();
  render(false);
})();
