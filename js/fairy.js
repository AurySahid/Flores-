const area = document.getElementById("fairy-area");

const tulipColors = ["#e63946", "#f1c0e8", "#ffb703", "#c1121f", "#9d4edd"];
const peonyColors = ["#ffafcc", "#f72585", "#e56b6f", "#ffcad4"];
const lilyColors  = ["#ffffff", "#f1faee", "#e9ecef", "#f8edeb"];

area.addEventListener("click", (e) => {
    const rect = area.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const flowers = [tulip, peony, lily];
    const flowerSVG = flowers[Math.floor(Math.random() * flowers.length)]();

    const flower = document.createElement("div");
    flower.className = "flower";

    // Tamaño grande por defecto
    const size = 120;
    flower.style.width = size + "px";
    flower.style.height = size + "px";

    // Centrar la flor donde se hace clic
    flower.style.left = x - size / 2 + "px";
    flower.style.top = y - size / 2 + "px";

    flower.innerHTML = flowerSVG;
    area.appendChild(flower);

    // Remover después de 5 segundos
    setTimeout(() => flower.remove(), 10000);
});

/* =========================
   🌷 TULIPÁN REALISTA
   ========================= */
function tulip() {
    const color = tulipColors[Math.floor(Math.random() * tulipColors.length)];
    return `
<svg viewBox="0 0 100 120">
  <defs>
    <linearGradient id="tulipShade" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#ffffff44"/>
      <stop offset="100%" stop-color="#00000022"/>
    </linearGradient>
  </defs>

  <path d="M30 35 C20 65, 35 95, 50 100 C35 85, 32 55, 40 35Z" fill="${color}" />
  <path d="M70 35 C80 65, 65 95, 50 100 C65 85, 68 55, 60 35Z" fill="${color}" />
  <path d="M50 20 C35 30, 35 70, 50 95 C65 70, 65 30, 50 20Z" fill="${color}" />
  <path d="M50 20 C35 30, 35 70, 50 95 C65 70, 65 30, 50 20Z" fill="url(#tulipShade)"/>
  <rect x="48" y="95" width="4" height="25" fill="#3a7d44"/>
</svg>`;
}

/* =========================
   🌺 PEONÍA COLORIDA
   ========================= */
function peony() {
    const color = peonyColors[Math.floor(Math.random() * peonyColors.length)];
    return `
<svg viewBox="0 0 100 100">
  ${Array.from({ length: 14 }).map((_, i) => `
    <ellipse cx="50" cy="50" rx="30" ry="14"
      fill="${color}"
      opacity="${0.85 - i * 0.02}"
      transform="rotate(${i * 25} 50 50)"/>`).join("")}
  <circle cx="50" cy="50" r="10" fill="#ffd166"/>
</svg>`;
}

/* =========================
   🌸 LIRIO ELEGANTE
   ========================= */
function lily() {
    const color = lilyColors[Math.floor(Math.random() * lilyColors.length)];
    return `
<svg viewBox="0 0 100 100">
  ${Array.from({ length: 6 }).map((_, i) => `
    <path d="M50 15 C38 45, 35 75, 50 90 C65 75, 62 45, 50 15Z"
          fill="${color}"
          stroke="#d4a373"
          stroke-width="1"
          transform="rotate(${i * 60} 50 50)"/>`).join("")}
  <circle cx="50" cy="50" r="7" fill="#f4a261"/>
</svg>`;
}
