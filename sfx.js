console.log("sfx.js loaded");
// ==========================
// CONFIG — CHANGE THESE
// ==========================
const HOVER_SRC = "audio/hover.mp3";
const CLICK_SRC = "audio/click.mp3";
const MUSIC_SRC = "audio/websitemusic.mp3";

const HOVER_VOL = 1;
const CLICK_VOL = 1;
const MUSIC_VOL = 1;

const HOVER_COOLDOWN_MS = 120;

// Images for toggle button
const ICON_ON = "images/musicon.png";
const ICON_OFF = "images/musicoff.png";

// ==========================
// PRELOAD SFX
// ==========================
const hoverSfx = new Audio(HOVER_SRC);
hoverSfx.volume = HOVER_VOL;

const clickSfx = new Audio(CLICK_SRC);
clickSfx.volume = CLICK_VOL;

// ==========================
// BACKGROUND MUSIC SETUP
// ==========================
const music = new Audio(MUSIC_SRC);
music.loop = true;
music.volume = MUSIC_VOL;

// Toggle elements
const toggleBtn = document.getElementById("music-toggle");
const toggleIcon = document.getElementById("music-icon");

const LS_KEY = "siteMusicEnabled";

// Restore saved setting
let musicEnabled = localStorage.getItem(LS_KEY) === "true";

updateMusicIcon(musicEnabled);

// Required because browsers block autoplay until user interacts
function attemptAutoplay() {
  window.removeEventListener("pointerdown", attemptAutoplay, true);
  if (musicEnabled) {
    music.play().catch(() => {});
  }
}
window.addEventListener("pointerdown", attemptAutoplay, true);

// Toggle button click
if (toggleBtn) {
  toggleBtn.addEventListener("click", () => {
    musicEnabled = !musicEnabled;
    localStorage.setItem(LS_KEY, String(musicEnabled));
    updateMusicIcon(musicEnabled);

    if (musicEnabled) {
      music.play().catch(() => {});
    } else {
      music.pause();
      music.currentTime = 0;
    }
  });
}

// Update icon based on state
function updateMusicIcon(enabled) {
  if (!toggleIcon) return;
  toggleIcon.src = enabled ? ICON_ON : ICON_OFF;
  toggleBtn?.setAttribute("aria-pressed", enabled ? "true" : "false");
}

// ==========================
// NAVBAR SOUND EFFECTS
// ==========================
let lastHoverTime = 0;

// links that should make noise
const navLinks = document.querySelectorAll(
  ".nav-links a, .logo a, .dropdown-content a, .dropbtn"
);

navLinks.forEach(link => {
  // Hover sound
  link.addEventListener("mouseenter", () => {
    const now = Date.now();
    if (now - lastHoverTime < HOVER_COOLDOWN_MS) return;
    lastHoverTime = now;

    hoverSfx.currentTime = 0;
    hoverSfx.play().catch(() => {});
  });

  // Click sound
  link.addEventListener("mousedown", () => {
    clickSfx.currentTime = 0;
    clickSfx.play().catch(() => {});
  });
});
