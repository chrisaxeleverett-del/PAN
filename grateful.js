// ---------- Your seven reasons: edit the words here ----------
const reasons = [
  "I'm grateful that you were put into my path.",
  "I'm grateful to have someone as amazing as you as my friend.",
  "I'm grateful for your kindness, and all the lil act of kindness you do. I am a better man, the world is a better place bc of you, Dearest Miss Pan.",
  "I'm grateful for your sweetness and your softness. They make the world gentler. I am greatful the lil happy dance you make everytime you are excited abt sth.",
  "I'm grateful for your silliness. It makes my ordinary days so much brighter, and full with laughter, and love.",
  "I'm grateful for your brilliance. I adore the way your mind works, the way you are curious and passionate about so many things.",
  "I'm grateful that you're you. There's nobody else like you, my lil gremlin."
];

const petalColors = ["#f49ac1", "#ffce73", "#d58bea", "#ffb3d1", "#ff9a9e", "#c3a2ff", "#ffd1e3"];

// ---------- Fairy lights ----------
const lights = document.getElementById("lights");
const bulbColors = ["#ffce73", "#f49ac1", "#bfe6ff", "#cdb4ec"];

lights.innerHTML = `
  <svg viewBox="0 0 400 40" preserveAspectRatio="none">
    <path d="M0 6 Q50 46 100 6 Q150 46 200 6 Q250 46 300 6 Q350 46 400 6"
      fill="none" stroke="#2a1740" stroke-width="2" vector-effect="non-scaling-stroke"/>
  </svg>`;

for (let i = 0; i < 12; i++) {
  const place = i % 3;
  const bulb = document.createElement("span");
  bulb.className = "bulb";
  bulb.style.left = Math.floor(i / 3) * 25 + (place + 1) * 6.25 + "%";
  bulb.style.top = place === 1 ? "26px" : "21px";
  bulb.style.setProperty("--bulb", bulbColors[i % bulbColors.length]);
  bulb.style.animationDelay = -i * 0.4 + "s";
  lights.appendChild(bulb);
}

// ---------- Plant the seven tulips ----------
const tulips = document.getElementById("tulips");
const reasonCard = document.getElementById("reason");
const count = document.getElementById("count");
const nextGift = document.getElementById("next-gift");
let bloomed = 0;

reasons.forEach((reason, i) => {
  const tulip = document.createElement("button");
  tulip.type = "button";
  tulip.className = "tulip-btn";
  tulip.setAttribute("aria-label", `Tulip ${i + 1}`);
  tulip.style.setProperty("--petal", petalColors[i % petalColors.length]);

  tulip.innerHTML = `
    <svg viewBox="0 0 80 130" aria-hidden="true">
      <g class="whole">
        <path d="M40 52 V120" stroke="#5f9b6b" stroke-width="4" fill="none"/>
        <path d="M40 118 C22 110 19 92 23 78 C34 88 40 102 40 118" fill="#6fae7b"/>
        <path d="M40 118 C58 112 61 96 57 84 C46 92 40 104 40 118" fill="#5f9b6b"/>
        <path class="petal" d="M40 8 C50 20 52 40 40 54 C28 40 30 20 40 8" fill="currentColor" opacity="0.7"/>
        <path class="petal petal-left" d="M22 14 C34 20 42 38 40 56 C24 56 16 38 22 14" fill="currentColor"/>
        <path class="petal petal-right" d="M58 14 C46 20 38 38 40 56 C56 56 64 38 58 14" fill="currentColor" opacity="0.88"/>
      </g>
      <ellipse cx="40" cy="121" rx="32" ry="8" fill="#f7f1ff"/>
    </svg>`;

  tulip.addEventListener("click", () => {
    // Show this tulip's reason, with a fresh fade each time
    reasonCard.textContent = reason;
    reasonCard.classList.remove("show");
    void reasonCard.offsetWidth;
    reasonCard.classList.add("show");

    // Only count each tulip once
    if (tulip.classList.contains("bloomed")) return;
    tulip.classList.add("bloomed");
    bloomed++;

    if (bloomed === reasons.length) {
      count.textContent = "All seven bloomed, just for you 💜";
      nextGift.hidden = false;
    } else {
      count.textContent = `${bloomed} of ${reasons.length} bloomed`;
    }
  });

  tulips.appendChild(tulip);
});
