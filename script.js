const display = document.getElementById("display");
const history = document.getElementById("history");

function append(value) {
  if (display.innerText === "0") {
    display.innerText = value;
  } else {
    display.innerText += value;
  }
}

function clearAll() {
  display.innerText = "0";
  history.innerText = "";
}

function deleteLast() {
  display.innerText =
    display.innerText.length > 1
      ? display.innerText.slice(0, -1)
      : "0";
}

function func(type) {
  if (type === "sin") append("Math.sin(");
  if (type === "cos") append("Math.cos(");
  if (type === "tan") append("Math.tan(");
  if (type === "log") append("Math.log10(");
  if (type === "sqrt") append("Math.sqrt(");
}

 function calculate() {
  try {
    history.innerText = display.innerText;
    const result = eval(display.innerText);
    display.innerText = result;
    launchResultRocket(result);
    triggerFireworks();
  } catch {
    display.innerText = "Error";
  }
}

/* Keyboard support */
document.addEventListener("keydown", e => {
  if (!isNaN(e.key) || "+-*/().".includes(e.key)) append(e.key);
  if (e.key === "Enter") calculate();
  if (e.key === "Backspace") deleteLast();
  if (e.key === "Escape") clearAll();
});
const warZone = document.getElementById("warZone");
const UNIT_COUNT = 220;

function spawnUnit() {
  const unit = document.createElement("div");
  const isAlien = Math.random() > 0.5;

  unit.classList.add("unit", isAlien ? "alien" : "human");

  const x = Math.random() * window.innerWidth + "px";
  const dx = (Math.random() * 200 - 100) + "px";
  const z = (Math.random() * -300) + "px";
  const scale = (Math.random() * 0.6 + 0.2).toFixed(2);
  const duration = (Math.random() * 10 + 6) + "s";

  unit.style.setProperty("--x", x);
  unit.style.setProperty("--dx", dx);
  unit.style.setProperty("--z", z);
  unit.style.setProperty("--s", scale);
  unit.style.animationDuration = duration;

  warZone.appendChild(unit);

  setTimeout(() => unit.remove(), parseFloat(duration) * 1000);
}

function startWar() {
  for (let i = 0; i < UNIT_COUNT; i++) {
    setTimeout(spawnUnit, i * 80);
  }
  setInterval(spawnUnit, 120);
}

startWar();
const laserLayer = document.getElementById("laserLayer");

/* LASER FIRE */
function fireLaser(x, y, faction) {
  const laser = document.createElement("div");
  laser.className = `laser ${faction}`;
  laser.style.left = x + "px";
  laser.style.top = y + "px";
  laserLayer.appendChild(laser);
  setTimeout(() => laser.remove(), 600);
}

/* EXPLOSIONS */
function explode(x, y, faction) {
  const boom = document.createElement("div");
  boom.className = "explosion";
  boom.style.left = x + "px";
  boom.style.top = y + "px";
  boom.style.background =
    faction === "alien" ? "#ff2a6d" : "#00eaff";
  document.body.appendChild(boom);
  setTimeout(() => boom.remove(), 500);
}

/* RANDOM COMBAT EVENTS */
setInterval(() => {
  const x = Math.random() * window.innerWidth;
  const y = Math.random() * window.innerHeight;
  const faction = Math.random() > 0.5 ? "alien" : "human";
  fireLaser(x, y, faction);

  if (Math.random() > 0.6) {
    explode(x, y, faction);
  }
}, 120);

/* CAMERA PARALLAX */
document.addEventListener("mousemove", e => {
  const x = (e.clientX / window.innerWidth - 0.5) * 20;
  const y = (e.clientY / window.innerHeight - 0.5) * 20;
  document.querySelector(".calculator").style.transform =
    `translate(${x}px, ${y}px)`;
});
function launchResultRocket(value) {
  const rocket = document.createElement("div");
  rocket.className = "result-rocket";
  rocket.innerText = value;
  document.body.appendChild(rocket);

  for (let i = 0; i < 6; i++) {
    const trail = document.createElement("div");
    trail.className = "rocket-trail";
    trail.style.left = `calc(50% + ${Math.random()*20-10}px)`;
    trail.style.bottom = "45%";
    document.body.appendChild(trail);
    setTimeout(() => trail.remove(), 600);
  }

  setTimeout(() => rocket.remove(), 1200);
}

/* FIREWORK BURSTS */
function triggerFireworks() {
  for (let i = 0; i < 6; i++) {
    setTimeout(() => {
      explode(
        Math.random() * window.innerWidth,
        Math.random() * window.innerHeight * 0.6,
        Math.random() > 0.5 ? "alien" : "human"
      );
    }, i * 120);
  }
}
