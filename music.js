const record = document.getElementById("record");
const player = document.querySelector(".player");
const notes = document.getElementById("notes");
const recordHint = document.getElementById("record-hint");
const spotifyBtn = document.getElementById("spotify-btn");
const noteShapes = ["♪", "♫", "♩", "♬"];
let noteTimer = null;

// ---------- One floating note ----------
function floatNote() {
  const note = document.createElement("span");
  note.className = "note";
  note.textContent = noteShapes[Math.floor(Math.random() * noteShapes.length)];
  note.style.left = 15 + Math.random() * 65 + "%";
  note.style.setProperty("--drift", Math.random() * 80 - 40 + "px");
  notes.appendChild(note);
  setTimeout(() => note.remove(), 2800);
}

// ---------- Start or stop the record ----------
function spinRecord(shouldSpin) {
  player.classList.toggle("playing", shouldSpin);
  record.setAttribute("aria-pressed", shouldSpin);
  clearInterval(noteTimer);

  if (shouldSpin) {
    recordHint.textContent = "Round and round it goes 🎶";
    floatNote();
    noteTimer = setInterval(floatNote, 700);
  } else {
    recordHint.textContent = "Tap the record to make it spin";
  }
}

record.addEventListener("click", () => {
  spinRecord(!player.classList.contains("playing"));
});

// The Spotify button starts the record too
spotifyBtn.addEventListener("click", () => spinRecord(true));