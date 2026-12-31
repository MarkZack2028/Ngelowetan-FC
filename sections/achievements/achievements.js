/* =============================================
   ACHIEVEMENTS.JS — Achievements Section Logic
   Ngelowetan FC | sections/achievements/achievements.js
   ============================================= */

const achievements = [
  {
    id: 4,
    title: "Juara 1 Trofeo Zen_photo 2026",
    count: 4,
    year: "2026",
    icon: "🏆",
  },
  {
    id: 1,
    title: "Juara 1 Futsal Trofeo Liga Ramadhan 2026",
    count: 1,
    year: "2026",
    icon: "🏆",
  },
  {
    id: 2,
    title: "Juara 2 Trofeo Zen_photo 2026",
    count: 2,
    year: "2026",
    icon: "🏆",
  },
  {
    id: 3,
    title:
      "Peringkat 4 Turnamen Sepak Bola Antar Karang Taruna Sekecamatan Mijen 2025",
    count: 3,
    year: "2025",
    icon: "🏆",
  },
];

function renderAchievements() {
  const grid = document.getElementById("achievements-grid");
  if (!grid) return;

  grid.innerHTML = achievements
    .map(
      (a) => `
    <div class="achievement-card fade-in" id="achievement-card-${a.id}">
      <div class="achievement-icon">${a.icon}</div>
      <div class="achievement-count">${a.count}</div>
      <h3 class="achievement-title">${a.title}</h3>
      <p class="achievement-year">${a.year}</p>
    </div>
  `,
    )
    .join("");
}
