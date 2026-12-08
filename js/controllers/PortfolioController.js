export class PortfolioController {
  constructor(model, view) {
    this.model = model;
    this.view = view;

    this.isDragging = false;
    this.dragStartX = 0;
    this.dragInitialTargetX = 0;
    this.touchStartX = 0;
    this.touchStartY = 0;
    this.touchInitialTargetX = 0;
    this.copyTimer = null;

    this.init();
  }

  init() {
    this.view.render(this.model.data);
    this.model.subscribe((state) => this.view.update(state));

    this.recalculateBounds();
    this.bindEvents();
    this.startAnimationLoop();
  }

  recalculateBounds() {
    const totalPanels = this.model.data.panels.length;
    const maxScroll = (totalPanels - 1) * window.innerWidth;
    this.model.setMaxScroll(maxScroll);
    this.model.updateCurrentX(this.model.state.currentX, window.innerWidth);
  }

  goToPanel(index) {
    const targetX = index * window.innerWidth;
    this.model.setTargetX(targetX);
  }

  bindEvents() {
    this.view.bindWheel((event) => {
      event.preventDefault();
      const delta = Math.abs(event.deltaY) > Math.abs(event.deltaX)
        ? event.deltaY
        : event.deltaX;
      this.model.setTargetX(this.model.state.targetX + delta * 1.15);
    });

    this.view.bindPointerDrag({
      onStart: (event) => {
        if (event.target.closest("button, a")) return;
        this.isDragging = true;
        this.dragStartX = event.clientX;
        this.dragInitialTargetX = this.model.state.targetX;
        this.view.setDragging(true);
      },
      onMove: (event) => {
        if (!this.isDragging) return;
        const dx = this.dragStartX - event.clientX;
        this.model.setTargetX(this.dragInitialTargetX + dx * 1.4);
      },
      onEnd: () => {
        if (!this.isDragging) return;
        this.isDragging = false;
        this.view.setDragging(false);
      }
    });

    this.view.bindTouch({
      onStart: (event) => {
        const touch = event.touches[0];
        this.touchStartX = touch.clientX;
        this.touchStartY = touch.clientY;
        this.touchInitialTargetX = this.model.state.targetX;
      },
      onMove: (event) => {
        const touch = event.touches[0];
        const dx = this.touchStartX - touch.clientX;
        const dy = this.touchStartY - touch.clientY;

        if (Math.abs(dx) > Math.abs(dy)) {
          event.preventDefault();
          this.model.setTargetX(this.touchInitialTargetX + dx * 1.3);
        }
      },
      onEnd: () => {}
    });

    this.view.bindKeyboard((event) => {
      if (event.key === "ArrowRight") {
        this.goToPanel(this.model.state.activePanelIndex + 1);
      } else if (event.key === "ArrowLeft") {
        this.goToPanel(this.model.state.activePanelIndex - 1);
      }
    });

    this.view.bindNavClick((index) => this.goToPanel(index));

    this.view.bindCopyEmail(async () => {
      try {
        await navigator.clipboard.writeText(this.model.data.contact.email);
        this.model.setCopiedEmail(true);
        clearTimeout(this.copyTimer);
        this.copyTimer = setTimeout(() => {
          this.model.setCopiedEmail(false);
        }, 2000);
      } catch {
        window.location.href = `mailto:${this.model.data.contact.email}`;
      }
    });

    this.view.bindResize(() => this.recalculateBounds());
  }

  startAnimationLoop() {
    const animate = () => {
      const { currentX, targetX } = this.model.state;
      const diff = targetX - currentX;

      if (Math.abs(diff) > 0.2) {
        this.model.updateCurrentX(currentX + diff * 0.1, window.innerWidth);
      } else if (currentX !== targetX) {
        this.model.updateCurrentX(targetX, window.innerWidth);
      }

      requestAnimationFrame(animate);
    };

    requestAnimationFrame(animate);
  }
}
