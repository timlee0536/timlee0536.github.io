let animationInterval;
const waveContainer = document.getElementById("waveContainer");

function createWave() {
  const wave = document.createElement("div");
  wave.className = "wave";
  waveContainer.appendChild(wave);

  // Remove wave element after animation
  setTimeout(() => wave.remove(), 1200);
}

function startRipple() {
  // Create initial waves
  createWave();
  createWave();

  // Continue creating waves while hovering
  animationInterval = setInterval(() => {
    createWave();
  }, 300);
}

function stopRipple() {
  clearInterval(animationInterval);
}

// Reset animation when mouse leaves
waveContainer.addEventListener("mouseleave", stopRipple);

// JavaScript to handle hover effects
const hoverElements = document.querySelectorAll("a, button, [data-hover]");

const cursor = document.getElementById("custom-cursor");

document.addEventListener("mousemove", (e) => {
  cursor.style.left = `${e.clientX}px`;
  cursor.style.top = `${e.clientY}px`;
});
