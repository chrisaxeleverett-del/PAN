// ---------- Things you can change ----------
const goal = 12;

const warmThings = [
  { emoji: "☕", name: "hot cocoa" },
  { emoji: "🧣", name: "cozy scarf" },
  { emoji: "🍪", name: "warm cookie" },
  { emoji: "🕯️", name: "candle" },
  { emoji: "🌷", name: "tulip" },
  { emoji: "💜", name: "some love" }
];

const cheers = {
  3: "The rider's hands are warming up ☕",
  6: "Halfway home! Look at that smile 💜",
  9: "Almost there, just a little further ✨"
};

// ---------- Parts of the page ----------
const field = document.getElementById("field");
const falling = document.getElementById("falling");
const rider = document.getElementById("rider");
const startScreen = document.getElementById("start-screen");
const endScreen = document.getElementById("end-screen");
const messageLine = document.getElementById("message");
const warmthText = document.getElementById("warmth-text");
const barFill = document.getElementById("bar-fill");
const skipLink = document.getElementById("skip");

let playing = false;
let caught = 0;
let riderX = 0;
let items = [];
let nextDrop = 0;
let lastTime = 0;
const keys = { ArrowLeft: false, ArrowRight: false };

// ---------- Moving the rider ----------
function moveRider(x) {
  riderX = Math.max(45, Math.min(field.clientWidth - 45, x));
  rider.style.transform = `translateX(${riderX - 45}px)`;
}

function followPointer(event) {
  if (playing) moveRider(event.clientX - field.getBoundingClientRect().left);
}

field.addEventListener("pointerdown", followPointer);
field.addEventListener("pointermove", followPointer);
window.addEventListener("resize", () => moveRider(riderX));

document.addEventListener("keydown", (event) => {
  if (playing && event.key in keys) {
    keys[event.key] = true;
    event.preventDefault();
  }
});

document.addEventListener("keyup", (event) => {
  if (event.key in keys) keys[event.key] = false;
});

// ---------- Falling things ----------
function dropItem() {
  const thing = warmThings[Math.floor(Math.random() * warmThings.length)];
  const element = document.createElement("span");
  element.className = "item";
  element.textContent = thing.emoji;
  falling.appendChild(element);

  items.push({
    element,
    name: thing.name,
    x: 30 + Math.random() * (field.clientWidth - 60),
    y: -30,
    speed: 110 + Math.random() * 50
  });
}

function showPop(text, x, y) {
  const pop = document.createElement("span");
  pop.className = "pop";
  pop.textContent = text;
  pop.style.left = Math.max(70, Math.min(field.clientWidth - 70, x)) + "px";
  pop.style.top = y - 50 + "px";
  field.appendChild(pop);
  setTimeout(() => pop.remove(), 900);
}

function updateWarmth() {
  warmthText.textContent = `Warmth: ${caught} of ${goal}`;
  barFill.style.width = (caught / goal) * 100 + "%";
}

function catchItem(item) {
  caught++;
  updateWarmth();
  showPop(`+ ${item.name}`, item.x, item.y);
  if (cheers[caught]) messageLine.textContent = cheers[caught];

  rider.classList.remove("happy");
  void rider.offsetWidth;
  rider.classList.add("happy");
}

// ---------- The game loop ----------
function loop(time) {
  if (!playing) return;

  const seconds = Math.min((time - lastTime) / 1000, 0.05);
  lastTime = time;

  if (keys.ArrowLeft) moveRider(riderX - 330 * seconds);
  if (keys.ArrowRight) moveRider(riderX + 330 * seconds);

  nextDrop -= seconds;
  if (nextDrop <= 0) {
    dropItem();
    nextDrop = 0.9;
  }

  const riderTop = field.clientHeight - 120;

  items = items.filter((item) => {
    item.y += item.speed * seconds;
    item.element.style.transform = `translate(${item.x - 22}px, ${item.y - 22}px)`;

    const reachedRider = item.y > riderTop && item.y < riderTop + 80;
    if (reachedRider && Math.abs(item.x - riderX) < 50) {
      item.element.remove();
      catchItem(item);
      return false;
    }

    if (item.y > field.clientHeight + 30) {
      item.element.remove();
      return false;
    }

    return true;
  });

  if (caught >= goal) {
    finishGame();
    return;
  }

  requestAnimationFrame(loop);
}

// ---------- Start and finish ----------
function startGame() {
  falling.innerHTML = "";
  items = [];
  caught = 0;
  nextDrop = 0;
  keys.ArrowLeft = false;
  keys.ArrowRight = false;
  updateWarmth();

  startScreen.hidden = true;
  endScreen.hidden = true;
  skipLink.hidden = false;
  messageLine.textContent = "Drag, move your mouse, or use the ← → keys";
  moveRider(field.clientWidth / 2);

  playing = true;
  lastTime = performance.now();
  requestAnimationFrame(loop);
}

function finishGame() {
  playing = false;
  falling.innerHTML = "";
  items = [];
  messageLine.textContent = "Delivery complete ✨";

  setTimeout(() => {
    endScreen.hidden = false;
    skipLink.hidden = true;
  }, 700);
}

document.getElementById("start-btn").addEventListener("click", startGame);
document.getElementById("again-btn").addEventListener("click", startGame);

moveRider(field.clientWidth / 2);