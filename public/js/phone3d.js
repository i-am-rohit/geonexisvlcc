/* Reusable Phone3D — same device across login / plan / checkout / attendance. */
const Phone3D = {
  reduced: false,
  nx: 0,
  ny: 0,
  expanded: false,

  init() {
    this.reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.addEventListener("pointermove", (e) => {
      if (this.reduced) return;
      this.nx = (e.clientX / window.innerWidth) * 2 - 1;
      this.ny = (e.clientY / window.innerHeight) * 2 - 1;
      this._apply();
      if (window.World3D) window.World3D.tilt(this.nx * 0.15, this.ny * 0.1);
    });
  },

  activePhone() {
    const scene = document.querySelector(".scene.active");
    return scene ? scene.querySelector("[data-phone]") : null;
  },

  _apply() {
    const el = this.activePhone();
    if (!el || this.expanded) return;
    const rx = (-this.ny * 7).toFixed(2);
    const ry = (this.nx * 10).toFixed(2);
    el.style.transform = `perspective(1200px) rotateX(${rx}deg) rotateY(${ry}deg) translateZ(24px)`;
  },

  reset() {
    this.expanded = false;
    document.querySelectorAll("[data-phone]").forEach((el) => {
      el.classList.remove("phone-expanded");
      el.style.transform = "";
    });
  },

  expand() {
    const el = this.activePhone();
    if (!el) return;
    this.expanded = true;
    el.classList.add("phone-expanded");
  },

  collapse() {
    this.expanded = false;
    const el = this.activePhone();
    if (el) el.classList.remove("phone-expanded");
  },
};
