/* Geonexis cinematic presentation engine */

const stage = document.getElementById("stage");
scenes.forEach((s, i) => {
  const el = document.createElement("div");
  el.className = "scene";
  el.id = "scene-" + i;
  el.innerHTML =
    s.render() +
    `<div class="thread-wrap"><svg viewBox="0 0 1000 60" preserveAspectRatio="none"><path d="M0,30 Q250,${10 + (i % 5) * 8} 500,30 T1000,30"/></svg></div>`;
  stage.appendChild(el);
});

let idx = 0;
const total = scenes.length;
const counterEl = document.getElementById("counter");
const titleEl = document.getElementById("scene-title");
const fillEl = document.getElementById("progress-fill");
let animating = false;
let startTime = Date.now();
let playing = false;
let playTimer = null;

/* Slide change speed — cinematic default, adjustable with [ ] or − + */
const Pace = {
  duration: 1.15,
  hold: 11000,
  minDur: 0.55,
  maxDur: 2.2,
  minHold: 5000,
  maxHold: 18000,
  slower() {
    this.duration = Math.min(this.maxDur, Math.round((this.duration + 0.2) * 100) / 100);
    this.hold = Math.min(this.maxHold, this.hold + 1500);
  },
  faster() {
    this.duration = Math.max(this.minDur, Math.round((this.duration - 0.2) * 100) / 100);
    this.hold = Math.max(this.minHold, this.hold - 1500);
  },
};

const SCENE_SFX = {
  login: "login",
  attendance: "verification",
  "start-beat": "beat-start",
  journey: "route",
  "retail-visit": "visit-start",
  transcript: "transcript",
  "ai-insights": "ai-insight",
  "beat-complete": "achievement",
  "exec-score": "achievement",
  leaderboard: "top-performer",
  closing: "achievement",
};

const WORLD_MODE = {
  problem: "chaos",
  intro: "globe",
  before: "chaos",
  with: "converge",
  "connected-journey": "path",
  closing: "globe",
  "final-message": "globe",
};

function pad(n) {
  return String(n).padStart(2, "0");
}

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function renderChrome() {
  counterEl.textContent = `${pad(idx + 1)} / ${pad(total)}`;
  titleEl.textContent = scenes[idx].title;
  fillEl.style.width = `${((idx + 1) / total) * 100}%`;
  document.getElementById("p-current").textContent = scenes[idx].title;
  document.getElementById("p-next").textContent = scenes[idx + 1] ? scenes[idx + 1].title : "— End —";
  document.getElementById("p-notes").textContent = scenes[idx].notes;
}

function killSceneTweens(el) {
  if (typeof gsap !== "undefined") gsap.killTweensOf(el);
  if (el._finalTimer) {
    clearInterval(el._finalTimer);
    el._finalTimer = null;
  }
}

function storyFrom(fromId, toId) {
  if (fromId === "login" && toId === "attendance") return "expand";
  if (fromId === "attendance" && toId === "location") return "pull";
  if (fromId === "journey" && toId === "retail-visit") return "reveal";
  if (fromId === "conversation" && toId === "transcript") return "morph";
  if (fromId === "transcript" && toId === "ai-insights") return "assemble";
  if (toId === "connected-journey" || toId === "closing") return "pullback";
  return "cinematic";
}

function goTo(newIdx, dir = 1, velocity = 1) {
  if (animating || newIdx < 0 || newIdx >= total || newIdx === idx) return;
  animating = true;
  const curEl = document.getElementById("scene-" + idx);
  const nextEl = document.getElementById("scene-" + newIdx);
  const fromId = scenes[idx].id;
  const toId = scenes[newIdx].id;
  const kind = storyFrom(fromId, toId);
  const dur = reducedMotion() ? 0.2 : Pace.duration;

  nextEl.classList.add("active");
  if (reducedMotion() || typeof gsap === "undefined") {
    killSceneTweens(curEl);
    curEl.classList.remove("active");
    idx = newIdx;
    afterArrive();
    animating = false;
    return;
  }

  const fromVars = {
    cinematic: { opacity: 0, y: dir > 0 ? -36 : 36, scale: 0.96, filter: "blur(10px)", rotateX: 4 },
    expand: { opacity: 0, scale: 1.18, filter: "blur(14px)" },
    pull: { opacity: 0, scale: 0.86, y: 20, filter: "blur(8px)" },
    reveal: { opacity: 0, scale: 1.08, filter: "blur(16px)" },
    morph: { opacity: 0, filter: "blur(18px) saturate(1.4)", scale: 1.04 },
    assemble: { opacity: 0, y: 28, filter: "blur(8px)" },
    pullback: { opacity: 0, z: -80, scale: 0.9, filter: "blur(10px)" },
  };
  const toStart = {
    cinematic: { opacity: 0, y: dir > 0 ? 40 : -40, scale: 1.04, filter: "blur(10px)", rotateX: -3 },
    expand: { opacity: 0, scale: 0.88, filter: "blur(12px)" },
    pull: { opacity: 0, scale: 1.12, filter: "blur(10px)" },
    reveal: { opacity: 0, scale: 1.12, filter: "blur(18px)" },
    morph: { opacity: 0, filter: "blur(20px)", scale: 0.98 },
    assemble: { opacity: 0, y: 50, stagger: 0.02, filter: "blur(8px)" },
    pullback: { opacity: 0, scale: 1.08, filter: "blur(12px)" },
  };

  gsap.set(nextEl, Object.assign({ transformPerspective: 1200 }, toStart[kind] || toStart.cinematic));
  gsap.to(curEl, Object.assign({
    duration: dur * 0.85,
    ease: "power2.inOut",
    onComplete: () => {
      killSceneTweens(curEl);
      curEl.classList.remove("active");
      gsap.set(curEl, { clearProps: "all" });
    },
  }, fromVars[kind] || fromVars.cinematic));
  gsap.to(nextEl, {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    filter: "blur(0px)",
    duration: dur,
    ease: "power3.inOut",
    delay: 0.04,
    onComplete: () => {
      animating = false;
      runSceneEffects(newIdx);
    },
  });

  idx = newIdx;
  afterArrive();
}

function afterArrive() {
  renderChrome();
  playSceneAudio(idx);
  AudioManager.setIntensity(scenes[idx].id);
  if (window.World3D) window.World3D.setMode(WORLD_MODE[scenes[idx].id] || "none");
  if (window.Phone3D) {
    window.Phone3D.reset();
    if (scenes[idx].id === "attendance") setTimeout(() => window.Phone3D.expand(), 200);
  }
  schedulePlay();
}

function playSceneAudio(i) {
  AudioManager.setIntensity(scenes[i].id);
}

function next(vel) {
  goTo(idx + 1, 1, vel || 1);
  AudioManager.sfx("advance");
}
function prev() {
  goTo(idx - 1, -1);
}

function runSceneEffects(i) {
  const s = scenes[i];
  const root = document.getElementById("scene-" + i);
  if (typeof gsap === "undefined") return;
  const quiet = reducedMotion();

  if (s.id === "problem" || s.id === "before") {
    const chips = root.querySelectorAll(".chaos-chip");
    const n = chips.length;
    chips.forEach((c, ci) => {
      const ang = (ci / n) * Math.PI * 2 - Math.PI / 2;
      const r = window.matchMedia("(max-width:820px)").matches ? 128 : 168;
      gsap.set(c, { x: 0, y: 0, opacity: 0, scale: 0.6 });
      gsap.to(c, {
        x: Math.cos(ang) * r,
        y: Math.sin(ang) * r,
        opacity: 1,
        scale: 1,
        duration: 1.05,
        delay: 0.12 + ci * 0.07,
        ease: "power3.out",
      });
    });
  }

  if (s.id === "attendance" && !quiet) {
    const status = root.querySelector("#scanStatus");
    const gps = root.querySelector("#gpsMatch");
    const gpsStatus = root.querySelector("#gpsStatus");
    const done = root.querySelector("#checkinDone");
    gsap.set(done, { opacity: 0, y: 10 });
    const tl = gsap.timeline();
    tl.to({}, { duration: 1.1, onComplete: () => { status.textContent = "Identity Match 98.7%"; AudioManager.sfx("verification"); } })
      .to({}, { duration: 0.45, onComplete: () => { status.textContent = "FACE VERIFIED ✓"; } })
      .to({}, { duration: 0.35, onComplete: () => { gps.classList.add("matched"); gpsStatus.textContent = "MATCH VERIFIED"; AudioManager.sfx("gps"); } })
      .to(done, { opacity: 1, y: 0, duration: 0.55, onComplete: () => { gpsStatus.textContent = "LOCATION VERIFIED ✓"; } });
  }

  if (s.id === "start-beat") {
    const items = root.querySelectorAll(".check-item");
    items.forEach((it, ii) => {
      gsap.delayedCall(0.3 + ii * 0.25, () => {
        it.classList.add("on");
        it.querySelector(".box").textContent = "✓";
      });
    });
  }

  if (s.id === "journey" && !quiet) {
    const m = root.querySelector("#travelMarker");
    if (m) gsap.fromTo(m, { left: "18%", top: "70%" }, { left: "74%", top: "34%", duration: 3.2, ease: "power1.inOut" });
  }

  if (s.id === "min-duration" && !quiet) {
    const ring = root.querySelector("#timerRing");
    const read = root.querySelector("#timerRead");
    const obj = { p: 0 };
    gsap.to(obj, {
      p: 1,
      duration: 5,
      ease: "none",
      onUpdate: () => {
        const p = obj.p;
        const deg = p * 360;
        if (ring) ring.style.background = `conic-gradient(var(--cyan) ${deg}deg, rgba(255,255,255,0.06) ${deg}deg)`;
        const left = Math.round(20 * 60 * (1 - p));
        if (read) {
          const mm = String(Math.floor(left / 60)).padStart(2, "0");
          const ss = String(left % 60).padStart(2, "0");
          read.textContent = mm + ":" + ss;
        }
      },
    });
  }

  if (s.id === "geofence" && !quiet) {
    const dot = root.querySelector("#roamDot");
    const status = root.querySelector("#geoStatus");
    const tl = gsap.timeline();
    tl.to(dot, {
      left: "8%",
      top: "20%",
      duration: 1.4,
      ease: "power2.inOut",
      onComplete: () => {
        status.textContent = "OUTSIDE VERIFIED LOCATION · Visit timer paused.";
        status.classList.remove("ok");
      },
    }).to(dot, {
      left: "50%",
      top: "50%",
      duration: 1.4,
      delay: 0.7,
      ease: "power2.inOut",
      onComplete: () => {
        status.textContent = "Back inside · Timer resumed";
        status.classList.add("ok");
      },
    });
  }

  if (s.id === "conversation" && !quiet) {
    root.querySelectorAll(".waveform span").forEach((bar, bi) => {
      gsap.set(bar, { height: 8 + Math.random() * 46 + "px" });
      gsap.to(bar, {
        height: 8 + Math.random() * 46 + "px",
        duration: 0.5 + Math.random() * 0.6,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: bi * 0.02,
      });
    });
    root.querySelectorAll(".speech").forEach((el, i) => {
      gsap.fromTo(el, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: 0.6, delay: 0.2 + i * 0.35 });
    });
  }

  if (s.id === "transcript" && !quiet) {
    root.querySelectorAll("mark").forEach((m, i) => {
      gsap.fromTo(m, { backgroundColor: "rgba(62,214,232,0.35)" }, { backgroundColor: "transparent", duration: 1.1, delay: 0.2 + i * 0.12 });
    });
  }

  if (s.id === "ai-insights" && !quiet) {
    root.querySelectorAll(".ai-chip").forEach((c, i) => {
      gsap.fromTo(c, { opacity: 0, y: 18, filter: "blur(8px)" }, { opacity: 1, y: 0, filter: "blur(0px)", duration: 0.45, delay: i * 0.05 });
    });
  }

  if (s.id === "beat-continues" && !quiet) {
    const pins = root.querySelectorAll(".lapse-pin");
    const pct = root.querySelector("#lapsePct");
    const lab = root.querySelector("#lapseLabel");
    const steps = [12, 25, 50, 75, 100];
    pins.forEach((p, i) => {
      gsap.delayedCall(0.25 + i * 0.28, () => {
        p.classList.add("done");
        const n = i + 1;
        if (lab) lab.textContent = n + " / 8 Completed";
        if (pct) pct.textContent = steps[Math.min(i, steps.length - 1)] + (i === 7 ? "%" : "%");
        if (i === 7 && pct) pct.textContent = "100%";
      });
    });
  }

  if (s.id === "exec-score" && !quiet) {
    const num = root.querySelector("#scoreNum");
    const ring = root.querySelector("#scoreRing");
    const obj = { v: 72 };
    gsap.to(obj, {
      v: 95,
      duration: 2.2,
      ease: "power2.out",
      onUpdate: () => {
        const v = Math.round(obj.v);
        if (num) num.textContent = v;
        if (ring) ring.style.background = `conic-gradient(var(--cyan) ${(v / 100) * 360}deg, rgba(255,255,255,0.06) ${(v / 100) * 360}deg)`;
      },
    });
    root.querySelectorAll(".score-bar-fill").forEach((f) => {
      const w = f.style.width;
      gsap.fromTo(f, { width: "0%" }, { width: w, duration: 1.1, ease: "power2.out" });
    });
  }

  if (s.id === "jackie" && !quiet) {
    root.querySelectorAll(".chat-bubble").forEach((b, i) => {
      gsap.fromTo(b, { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.45, delay: i * 0.22 });
    });
  }

  if (s.id === "connected-journey" && !quiet) {
    root.querySelectorAll(".journey-node").forEach((n, i) => {
      gsap.fromTo(n, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.35, delay: i * 0.06 });
    });
  }

  if (s.id === "final-message" && !quiet) {
    const el = root.querySelector("#finalMsg");
    const lines = [
      "Don't Just Track Your Field Workforce.",
      "Understand It.",
      "Improve It.",
      "Grow With It.",
    ];
    let li = 0;
    gsap.set(el, { opacity: 1 });
    const cycle = () => {
      if (idx !== i) return;
      gsap.to(el, {
        opacity: 0,
        duration: 0.5,
        onComplete: () => {
          li = (li + 1) % lines.length;
          el.textContent = lines[li];
          gsap.to(el, { opacity: 1, duration: 0.6 });
        },
      });
    };
    if (root._finalTimer) clearInterval(root._finalTimer);
    root._finalTimer = setInterval(cycle, 2200);
  }

  if (s.id === "admin" && !quiet) {
    root.querySelectorAll(".cmd-tile").forEach((t, i) => {
      gsap.fromTo(t, { opacity: 0, y: 10 }, { opacity: 1, y: 0, duration: 0.3, delay: i * 0.03 });
    });
  }
}

let wheelLock = false;
window.addEventListener(
  "wheel",
  (e) => {
    if (!document.getElementById("enter-screen").classList.contains("hidden")) return;
    if (wheelLock) return;
    wheelLock = true;
    if (e.deltaY > 18) next();
    else if (e.deltaY < -18) prev();
    setTimeout(() => (wheelLock = false), Pace.duration * 1000 + 200);
  },
  { passive: true }
);

let touchStartY = null;
window.addEventListener("touchstart", (e) => { touchStartY = e.touches[0].clientY; }, { passive: true });
window.addEventListener(
  "touchend",
  (e) => {
    if (touchStartY === null) return;
    const dy = touchStartY - e.changedTouches[0].clientY;
    if (Math.abs(dy) > 50) dy > 0 ? next() : prev();
    touchStartY = null;
  },
  { passive: true }
);

let presenterOn = false;
window.addEventListener("keydown", (e) => {
  if (!document.getElementById("enter-screen").classList.contains("hidden")) return;
  switch (e.key) {
    case "ArrowRight":
    case " ":
    case "PageDown":
      next();
      e.preventDefault();
      break;
    case "ArrowLeft":
    case "PageUp":
      prev();
      e.preventDefault();
      break;
    case "f":
    case "F":
      toggleFullscreen();
      break;
    case "m":
    case "M":
      toggleMute();
      break;
    case "p":
    case "P":
      if (e.shiftKey) togglePresenter();
      else togglePlay();
      break;
    case "[":
      Pace.slower();
      schedulePlay();
      break;
    case "]":
      Pace.faster();
      schedulePlay();
      break;
    case "Escape":
      if (document.fullscreenElement) document.exitFullscreen();
      break;
  }
});

document.getElementById("btn-next").addEventListener("click", () => next());
document.getElementById("btn-prev").addEventListener("click", prev);
document.getElementById("btn-mute").addEventListener("click", toggleMute);
document.getElementById("btn-fs").addEventListener("click", toggleFullscreen);
const btnPlay = document.getElementById("btn-play");
if (btnPlay) btnPlay.addEventListener("click", togglePlay);
const vol = document.getElementById("vol");
if (vol) vol.addEventListener("input", (e) => AudioManager.setMaster(Number(e.target.value)));
const btnSlower = document.getElementById("btn-slower");
const btnFaster = document.getElementById("btn-faster");
if (btnSlower) btnSlower.addEventListener("click", () => { Pace.slower(); schedulePlay(); });
if (btnFaster) btnFaster.addEventListener("click", () => { Pace.faster(); schedulePlay(); });

function toggleMute() {
  const m = AudioManager.toggleMute();
  document.getElementById("btn-mute").textContent = m ? "✕" : "♪";
}
function enterFullscreen() {
  const el = document.documentElement;
  const req = el.requestFullscreen || el.webkitRequestFullscreen || el.msRequestFullscreen;
  if (req && !document.fullscreenElement) return req.call(el).catch(() => {});
  return Promise.resolve();
}
function toggleFullscreen() {
  if (!document.fullscreenElement && !document.webkitFullscreenElement) enterFullscreen();
  else if (document.exitFullscreen) document.exitFullscreen();
  else if (document.webkitExitFullscreen) document.webkitExitFullscreen();
}
function togglePresenter() {
  presenterOn = !presenterOn;
  document.getElementById("presenter-panel").classList.toggle("show", presenterOn);
}
function togglePlay() {
  playing = !playing;
  if (btnPlay) btnPlay.textContent = playing ? "❚❚" : "▶";
  schedulePlay();
}
function schedulePlay() {
  clearTimeout(playTimer);
  if (!playing) return;
  playTimer = setTimeout(() => {
    if (idx < total - 1) next();
    else playing = false;
  }, Pace.hold);
}

setInterval(() => {
  const s = Math.floor((Date.now() - startTime) / 1000);
  document.getElementById("p-elapsed").textContent = `${pad(Math.floor(s / 60))}:${pad(s % 60)}`;
}, 1000);

let hideTimer;
function wake() {
  document.getElementById("chrome").classList.remove("dim");
  clearTimeout(hideTimer);
  hideTimer = setTimeout(() => document.getElementById("chrome").classList.add("dim"), 3200);
}
["mousemove", "keydown", "touchstart"].forEach((ev) => window.addEventListener(ev, wake));
wake();

const enterScreen = document.getElementById("enter-screen");
const enterBtn = document.getElementById("enter-btn");
setTimeout(() => enterBtn.classList.add("show"), 600);

if (window.Phone3D) Phone3D.init();
window.addEventListener("pointermove", (e) => {
  if (reducedMotion()) return;
  const inner = document.querySelector(".scene.active .scene-inner");
  if (!inner) return;
  const nx = (e.clientX / window.innerWidth - 0.5) * 10;
  const ny = (e.clientY / window.innerHeight - 0.5) * 7;
  inner.style.transform = `translate3d(${nx}px, ${ny}px, 0)`;
});
const audioReady = AudioManager.init();

let started = false;
async function startExperience() {
  if (started) return;
  started = true;
  await enterFullscreen();
  await audioReady;
  enterScreen.classList.add("hidden");
  document.getElementById("scene-0").classList.add("active");
  renderChrome();
  runSceneEffects(0);
  AudioManager.playBg();
  AudioManager.setIntensity(scenes[0].id);
  if (window.World3D) window.World3D.setMode("chaos");
}

enterBtn.addEventListener("click", (e) => {
  e.stopPropagation();
  startExperience();
});
enterScreen.addEventListener("click", startExperience);
window.addEventListener("keydown", (e) => {
  if (enterScreen.classList.contains("hidden")) return;
  if (e.key === "Enter" || e.key === " " || e.key === "f" || e.key === "F") {
    e.preventDefault();
    startExperience();
  }
});
