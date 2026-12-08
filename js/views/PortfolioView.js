export class PortfolioView {
  constructor() {
    this.viewport = document.getElementById("viewport");
    this.track = document.getElementById("track");
    this.bottomNav = document.getElementById("bottom-nav");
    this.panelElements = [];
    this.navButtons = [];
    this.progressFill = null;
    this.copyFeedback = null;
  }

  render(data) {
    this.track.innerHTML = [
      this.renderCoverPanel(data),
      this.renderAboutPanel(data),
      this.renderStackPanel(data),
      this.renderProjectsPanel(data),
      this.renderContactPanel(data)
    ].join("");

    this.renderBottomNav(data.panels);

    this.panelElements = Array.from(this.track.querySelectorAll(".panel"));
    this.navButtons = Array.from(this.bottomNav.querySelectorAll(".nav-btn"));
    this.progressFill = this.bottomNav.querySelector(".progress-fill");
    this.copyFeedback = this.track.querySelector("#copy-feedback");
  }

  renderCutoutLine(line) {
    const letters = line.text
      .split("")
      .map((char) => `<span class="cutout-letter">${char}</span>`)
      .join("");

    return `<div class="cutout-line cutout-line--${line.size}">${letters}</div>`;
  }

  renderStarSVG(className) {
    return `
      <svg class="${className}" viewBox="0 0 64 64" aria-hidden="true">
        <polygon points="32,4 39.5,23.5 60,24.5 43.8,37.2 49.5,57 32,45.5 14.5,57 20.2,37.2 4,24.5 24.5,23.5" />
      </svg>
    `;
  }

  renderSketchStars() {
    return `
      <svg class="sketch-star sketch-star--tr" viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 8 L48 30 L72 31 L53 45 L60 68 L40 54 L20 68 L27 45 L8 31 L32 30 Z" />
        <path d="M42 12 L49 32 L69 33 L51 46 L57 65 L40 52 L23 65 L29 46 L11 33 L33 32 Z" opacity="0.55" />
      </svg>
      <svg class="sketch-star sketch-star--tr-sm" viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 10 L48 31 L70 32 L52 46 L58 67 L40 54 L22 67 L28 46 L10 32 L32 31 Z" />
      </svg>
      <svg class="sketch-star sketch-star--bl" viewBox="0 0 80 80" aria-hidden="true">
        <path d="M40 8 L48 30 L72 31 L53 45 L60 68 L40 54 L20 68 L27 45 L8 31 L32 30 Z" />
        <path d="M38 11 L46 31 L68 33 L50 47 L56 66 L39 53 L21 66 L28 47 L11 32 L31 31 Z" opacity="0.55" />
      </svg>
    `;
  }

  renderCoverPanel(data) {
    const stars = Array.from({ length: 9 }, (_, i) =>
      this.renderStarSVG(`sky-star sky-star--${i + 1}`)
    ).join("");

    const titleHTML = data.nameLines.map((line) => this.renderCutoutLine(line)).join("");

    return `
      <section class="panel panel--cover is-active" data-index="0">
        <div class="cover-frame"></div>
        <div class="cover-stars">${stars}</div>
        <div class="cover-content">
          <h1 class="cutout-title" aria-label="${data.fullName}">
            ${titleHTML}
          </h1>
          <div class="cover-hint">
            <span>role para o lado</span>
            <span aria-hidden="true">&rarr;</span>
          </div>
        </div>
      </section>
    `;
  }

  renderAboutPanel(data) {
    const allPills = [...data.pillsRow1, ...data.pillsRow2]
      .map((item) => `<span class="pill">&bull; ${item} &bull;</span>`)
      .join("");

    const cards = data.about.highlights
      .map(
        (item, index) => `
          <article class="paper-card reveal reveal--delay-${index + 1}">
            <p class="paper-card__label">${item.label}</p>
            <h3 class="paper-card__title">${item.title}</h3>
            <p class="paper-card__desc">${item.desc}</p>
          </article>
        `
      )
      .join("");

    return `
      <section class="panel panel--paper" data-index="1">
        ${this.renderSketchStars()}
        <div class="paper-inner">
          <p class="section-eyebrow reveal">${data.about.eyebrow}</p>
          <h2 class="section-title reveal">${data.about.title}</h2>
          <div class="about-grid">
            <div class="reveal reveal--delay-1">
              <p class="about-bio">${data.about.bio}</p>
              <div class="pills-group">${allPills}</div>
            </div>
            <div class="about-highlights">
              ${cards}
            </div>
          </div>
        </div>
      </section>
    `;
  }

  renderStackPanel(data) {
    const categoriesHTML = data.stack.categories
      .map(
        (cat, index) => `
          <article class="stack-card reveal reveal--delay-${index + 1}">
            <h3 class="stack-card__title">${cat.title}</h3>
            <div class="stack-tags">
              ${cat.items.map((tag) => `<span class="stack-tag">${tag}</span>`).join("")}
            </div>
          </article>
        `
      )
      .join("");

    return `
      <section class="panel panel--paper" data-index="2">
        ${this.renderSketchStars()}
        <div class="paper-inner">
          <p class="section-eyebrow reveal">${data.stack.eyebrow}</p>
          <h2 class="section-title reveal">${data.stack.title}</h2>
          <div class="stack-grid">${categoriesHTML}</div>
        </div>
      </section>
    `;
  }

  renderProjectsPanel(data) {
    return `
      <section class="panel panel--paper" data-index="3">
        ${this.renderSketchStars()}
        <div class="paper-inner">
          <p class="section-eyebrow reveal" style="text-align: center;">${data.projects.eyebrow}</p>
          <h2 class="section-title reveal" style="text-align: center;">${data.projects.title}</h2>
          <div class="projects-soon-box reveal reveal--delay-1">
            <div class="soon-badge">
              <span class="soon-dot"></span>
              <span>${data.projects.badge}</span>
            </div>
            <h3 class="soon-heading">${data.projects.heading}</h3>
            <p class="soon-text">${data.projects.description}</p>
          </div>
        </div>
      </section>
    `;
  }

  renderContactPanel(data) {
    const row1 = data.pillsRow1.map((p) => `<span class="pill">&bull; ${p} &bull;</span>`).join("");
    const row2 = data.pillsRow2.map((p) => `<span class="pill">&bull; ${p} &bull;</span>`).join("");

    return `
      <section class="panel panel--paper" data-index="4">
        ${this.renderSketchStars()}
        <div class="paper-inner">
          <div class="contact-layout">
            <div class="reveal">
              <h2 class="contact-name">${data.fullName}</h2>

              <div class="contact-pills">
                <div class="contact-pills__row">${row1}</div>
                <div class="contact-pills__row">${row2}</div>
              </div>

              <div class="contact-info-list">
                <button
                  type="button"
                  id="copy-email-btn"
                  class="contact-row contact-row--action"
                  title="Clique para copiar o e-mail"
                >
                  <svg
                    class="contact-icon"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    stroke-width="2.2"
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    aria-hidden="true"
                  >
                    <rect x="3" y="5" width="18" height="14" rx="2.5"></rect>
                    <path d="M3 7l9 6 9-6"></path>
                  </svg>
                  <span>${data.contact.email}</span>
                  <span id="copy-feedback" class="copy-feedback">Copiado!</span>
                </button>

                <div class="contact-row">
                  <svg class="contact-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a7 7 0 0 0-7 7c0 5.25 7 13 7 13s7-7.75 7-13a7 7 0 0 0-7-7zm0 9.5a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5z" />
                  </svg>
                  <span>${data.contact.location}</span>
                </div>
              </div>
            </div>

            <div class="qr-column reveal reveal--delay-1">
              <div class="qr-frame">
                <div class="qr-inner">
                  <svg viewBox="0 0 100 100" width="100%" height="100%" fill="#1e293b" aria-label="QR Code do portfólio">
                    <rect x="4" y="4" width="26" height="26" fill="none" stroke="#1e293b" stroke-width="6" />
                    <rect x="12" y="12" width="10" height="10" />
                    <rect x="70" y="4" width="26" height="26" fill="none" stroke="#1e293b" stroke-width="6" />
                    <rect x="78" y="12" width="10" height="10" />
                    <rect x="4" y="70" width="26" height="26" fill="none" stroke="#1e293b" stroke-width="6" />
                    <rect x="12" y="78" width="10" height="10" />
                    <rect x="38" y="6" width="8" height="8" />
                    <rect x="52" y="6" width="10" height="8" />
                    <rect x="44" y="18" width="8" height="10" />
                    <rect x="38" y="34" width="14" height="8" />
                    <rect x="58" y="30" width="8" height="16" />
                    <rect x="6" y="40" width="12" height="8" />
                    <rect x="24" y="44" width="8" height="14" />
                    <rect x="40" y="48" width="12" height="12" />
                    <rect x="72" y="42" width="12" height="8" />
                    <rect x="88" y="42" width="8" height="16" />
                    <rect x="58" y="54" width="14" height="8" />
                    <rect x="40" y="68" width="10" height="14" />
                    <rect x="56" y="68" width="8" height="8" />
                    <rect x="70" y="64" width="14" height="12" />
                    <rect x="88" y="66" width="8" height="10" />
                    <rect x="54" y="84" width="16" height="10" />
                    <rect x="76" y="82" width="18" height="12" />
                  </svg>
                </div>
              </div>
              <p class="qr-caption">${data.contact.qrCaption}</p>
            </div>
          </div>
        </div>
      </section>
    `;
  }

  renderBottomNav(panels) {
    const buttons = panels
      .map(
        (panel, index) => `
          <button
            type="button"
            class="nav-btn ${index === 0 ? "is-active" : ""}"
            data-target-index="${index}"
          >
            ${panel.label}
          </button>
        `
      )
      .join("");

    this.bottomNav.innerHTML = `
      <div class="nav-items">${buttons}</div>
      <div class="progress-rail">
        <div class="progress-fill">
          <svg class="progress-star" viewBox="0 0 24 24" aria-hidden="true">
            <polygon points="12,1 14.9,8.6 23,9.2 16.8,14.5 18.7,22.5 12,18.2 5.3,22.5 7.2,14.5 1,9.2 9.1,8.6" />
          </svg>
        </div>
      </div>
    `;
  }

  update(state) {
    this.track.style.transform = `translate3d(${-state.currentX}px, 0, 0)`;

    if (this.progressFill) {
      this.progressFill.style.width = `${state.progress}%`;
    }

    this.panelElements.forEach((panel, index) => {
      panel.classList.toggle("is-active", index === state.activePanelIndex);
    });

    this.navButtons.forEach((btn, index) => {
      btn.classList.toggle("is-active", index === state.activePanelIndex);
    });

    if (this.copyFeedback) {
      this.copyFeedback.classList.toggle("is-visible", state.copiedEmail);
    }
  }

  setDragging(isDragging) {
    this.viewport.classList.toggle("is-dragging", isDragging);
  }

  bindWheel(handler) {
    window.addEventListener("wheel", handler, { passive: false });
  }

  bindPointerDrag({ onStart, onMove, onEnd }) {
    this.viewport.addEventListener("mousedown", onStart);
    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseup", onEnd);
  }

  bindTouch({ onStart, onMove, onEnd }) {
    this.viewport.addEventListener("touchstart", onStart, { passive: true });
    this.viewport.addEventListener("touchmove", onMove, { passive: false });
    this.viewport.addEventListener("touchend", onEnd);
  }

  bindKeyboard(handler) {
    window.addEventListener("keydown", handler);
  }

  bindNavClick(handler) {
    this.bottomNav.addEventListener("click", (event) => {
      const btn = event.target.closest(".nav-btn");
      if (!btn) return;
      handler(Number(btn.dataset.targetIndex));
    });
  }

  bindCopyEmail(handler) {
    const btn = this.track.querySelector("#copy-email-btn");
    if (btn) {
      btn.addEventListener("click", handler);
    }
  }

  bindResize(handler) {
    window.addEventListener("resize", handler);
  }
}
