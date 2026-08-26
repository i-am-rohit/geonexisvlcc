/* Centralized presentation media — swap files here, not in scenes. */
const presentationAssets = {
  executive: "/images/amit-portrait.webp",
  executiveField: "/images/amit-field-phone.webp",
  retailerMeeting: "/images/amit-retailer-meeting.webp",
  storefront: "/images/retail-storefront-aura.webp",
  managerDashboard: "/images/asm-manager-dashboard.webp",
  heroAtmosphere: "/images/hero-atmosphere.webp",
  productsShelf: "/images/retail-products-shelf.webp",
  neha: "/images/exec-neha.webp",
  rahul: "/images/exec-rahul.webp",
  pooja: "/images/exec-pooja.webp",
  vikram: "/images/exec-rahul.webp",
  vlcc: "/images/vlcc-logo.png",
};

const BEAT_OUTLETS = [
  { name: "Aura Beauty Store", x: 18, y: 40 },
  { name: "Elite Cosmetics", x: 34, y: 24 },
  { name: "Urban Wellness", x: 50, y: 34 },
  { name: "Glow Retail", x: 64, y: 18 },
  { name: "Prime Beauty", x: 78, y: 38 },
  { name: "Lifestyle Cosmetics", x: 68, y: 58 },
  { name: "Care & Beauty", x: 46, y: 70 },
  { name: "Wellness Point", x: 26, y: 62 },
];

const TERRITORY_AREAS = [
  { name: "Jasola", x: 34, y: 52, score: 93 },
  { name: "Okhla", x: 18, y: 30, score: 88 },
  { name: "Nehru Place", x: 58, y: 22, score: 91 },
  { name: "Saket", x: 72, y: 60, score: 84 },
  { name: "Greater Kailash", x: 48, y: 74, score: 90 },
  { name: "Sarita Vihar", x: 20, y: 68, score: 86 },
];

const SCENE_INTENSITY = {
  problem: 0.16,
  intro: 0.28,
  "meet-amit": 0.24,
  login: 0.3,
  attendance: 0.32,
  location: 0.3,
  territory: 0.3,
  plan: 0.3,
  beat: 0.32,
  "start-beat": 0.34,
  journey: 0.34,
  "retail-visit": 0.32,
  "min-duration": 0.28,
  geofence: 0.3,
  conversation: 0.26,
  transcript: 0.28,
  "ai-insights": 0.24,
  "sales-intelligence": 0.3,
  "visit-complete": 0.34,
  "beat-continues": 0.36,
  "beat-complete": 0.4,
  checkout: 0.3,
  "exec-score": 0.38,
  "team-score": 0.36,
  leaderboard: 0.36,
  "top-team": 0.36,
  jackie: 0.24,
  "manager-view": 0.3,
  leadership: 0.3,
  admin: 0.28,
  before: 0.16,
  with: 0.32,
  "connected-journey": 0.34,
  "business-value": 0.32,
  "final-message": 0.38,
  closing: 0.42,
};

function cobrandHTML(size) {
  return `<div class="cobrand cobrand-${size || "lg"}">
    <span class="brand-word">GEONEXIS</span>
    <span class="cobrand-x">×</span>
    <img class="vlcc-logo" src="${presentationAssets.vlcc}" alt="VLCC">
  </div>`;
}

function sceneBg(key) {
  const src = presentationAssets[key];
  if (!src) return "";
  return `<div class="scene-bg ken-burns" style="background-image:url('${src}')"></div><div class="scene-bg-veil"></div>`;
}

function phoneShell(inner) {
  return `<div class="phone-3d" data-phone>
    <div class="phone-3d-glow"></div>
    <div class="phone">
      <div class="phone-bezel"></div>
      <div class="phone-screen">${inner}</div>
    </div>
  </div>`;
}

function heatClass(score) {
  if (score >= 92) return "heat-high";
  if (score >= 88) return "heat-mid";
  return "heat-low";
}
