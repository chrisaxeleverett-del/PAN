const lessMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// ---------- Keep the title on one line (every page) ----------
const title = document.querySelector(".one-line");

function fitTitle() {
  const biggest = 72;
  const space = Math.min(document.documentElement.clientWidth - 48, 640);

  title.style.fontSize = biggest + "px";
  if (!title.offsetWidth) return;

  const size = Math.min(biggest, (biggest * space) / title.offsetWidth);
  title.style.fontSize = size + "px";
}

if (title) {
  fitTitle();
  document.fonts.ready.then(fitTitle);
  window.addEventListener("load", fitTitle);
  window.addEventListener("resize", fitTitle);
}

// ---------- Snow, petals and fireflies (every page) ----------
const snow = document.getElementById("snow");

if (snow && !lessMotion) {
  const shapes = ["❄", "•", "•", "🌸"];

  for (let i = 0; i < 24; i++) {
    const flake = document.createElement("span");
    flake.className = "flake";
    flake.textContent = shapes[i % shapes.length];
    flake.style.left = Math.random() * 100 + "%";
    flake.style.fontSize = 10 + Math.random() * 12 + "px";
    flake.style.animationDuration = 8 + Math.random() * 10 + "s";
    flake.style.animationDelay = -Math.random() * 18 + "s";
    snow.appendChild(flake);
  }

  for (let i = 0; i < 10; i++) {
    const firefly = document.createElement("span");
    firefly.className = "firefly";
    firefly.style.left = Math.random() * 95 + "%";
    firefly.style.top = 20 + Math.random() * 75 + "%";
    firefly.style.animationDelay = -Math.random() * 6 + "s";
    snow.appendChild(firefly);
  }
}

// ---------- Plant the garden ----------
const garden = document.getElementById("garden");

if (garden) {
  const tulipColors = ["#f49ac1", "#ffd1e3", "#d58bea", "#ffce73"];
  const howMany = Math.ceil(window.innerWidth / 36) + 1;

  for (let i = 0; i < howMany; i++) {
    const isTulip = i % 3 !== 2;
    const flower = document.createElement("span");
    flower.className = "flower";
    flower.style.height = 80 + Math.random() * 45 + "px";
    flower.style.color = isTulip ? tulipColors[Math.floor(Math.random() * tulipColors.length)] : "#a98be8";
    flower.style.transitionDelay = Math.random() * 1.2 + "s";
    flower.innerHTML = `<svg viewBox="0 0 60 140"><use href="#${isTulip ? "tulip" : "lavender"}"></use></svg>`;
    flower.firstChild.style.animationDelay = -Math.random() * 7 + "s";
    garden.appendChild(flower);
  }
}

// ---------- Sparkles where she taps (every page) ----------
if (!lessMotion) {
  const sparkles = ["✨", "💜", "🌷", "✨", "🌸"];

  document.addEventListener("pointerdown", (event) => {
    sparkles.forEach((shape) => {
      const spark = document.createElement("span");
      spark.className = "spark";
      spark.textContent = shape;
      spark.style.left = event.clientX + "px";
      spark.style.top = event.clientY + "px";
      spark.style.setProperty("--dx", Math.random() * 120 - 60 + "px");
      spark.style.setProperty("--dy", Math.random() * -90 - 10 + "px");
      spark.addEventListener("animationend", () => spark.remove());
      document.body.appendChild(spark);
    });
  });
}

// ---------- Stickers bounce when tapped (every page) ----------
document.querySelectorAll(".sticker").forEach((sticker) => {
  sticker.addEventListener("click", () => sticker.classList.add("bounce"));
  sticker.addEventListener("animationend", () => sticker.classList.remove("bounce"));
});

// ---------- Welcome page: the button or the candle lights it ----------
const candle = document.getElementById("candle");
const lightBtn = document.getElementById("light-btn");

function lightCandle() {
  document.body.classList.add("lit");
  candle.setAttribute("aria-label", "The candles are lit");
}

if (candle && lightBtn) {
  candle.addEventListener("click", lightCandle);
  lightBtn.addEventListener("click", lightCandle);
}

// ---------- Letter page: open the envelope, then turn the pages ----------
const envelopeView = document.getElementById("envelope-view");

if (envelopeView) {
  const letter = document.getElementById("letter");
  const sheets = letter.querySelectorAll(".sheet");
  const backBtn = document.getElementById("back-btn");
  const nextBtn = document.getElementById("next-btn");
  const pageCount = document.getElementById("page-count");
  let current = 0;
  let opened = false;

  function showSheet(number) {
    current = number;
    sheets.forEach((sheet, i) => { sheet.hidden = i !== current; });
    pageCount.textContent = `${current + 1} / ${sheets.length}`;
    backBtn.disabled = current === 0;
    nextBtn.textContent = current === sheets.length - 1 ? "Next gift 🌷" : "Next";
    window.scrollTo(0, 0);
    sheets[current].focus({ preventScroll: true });
  }

  function openLetter() {
    if (opened) return;
    opened = true;
    envelopeView.classList.add("open");

    setTimeout(() => {
      envelopeView.hidden = true;
      letter.hidden = false;
      showSheet(0);
    }, lessMotion ? 0 : 1900);
  }

  document.getElementById("envelope").addEventListener("click", openLetter);
  document.getElementById("open-btn").addEventListener("click", openLetter);

  backBtn.addEventListener("click", () => {
    if (current > 0) showSheet(current - 1);
  });

  nextBtn.addEventListener("click", () => {
    if (current < sheets.length - 1) {
      showSheet(current + 1);
    } else {
      window.location.href = "grateful.html";
    }
  });
}