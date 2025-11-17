const STATIC_IMAGES = [
  "IMG-20251113-WA0001.jpg",
  "IMG-20251113-WA0003.jpg",
  "IMG-20251113-WA0010.jpg",
  "IMG-20251115-WA0003.jpg",
  "IMG-20251115-WA0011.jpg",
  "IMG-20251117-WA0006.jpg",
  "IMG-20251117-WA0007.jpg",
  "IMG-20251117-WA0008.jpg",
  "IMG-20251117-WA0009.jpg",
  "IMG-20251117-WA0010.jpg",
  "IMG-20251117-WA0017.jpg",
  "IMG-20251117-WA0019.jpg",
  "IMG-20251117-WA0021.jpg",
  "IMG-20251117-WA0022.jpg",
  "IMG-20251117-WA0023.jpg",
  "IMG-20251117-WA0024.jpg",
  "IMG-20251117-WA0025.jpg",
  "IMG-20251117-WA0026.jpg",
  "IMG-20251117-WA0027.jpg",
  "IMG-20251117-WA0028.jpg",
  "IMG-20251117-WA0029.jpg",
  "IMG-20251117-WA0030.jpg",
  "IMG-20251117-WA0031.jpg",
  "IMG-20251117-WA0032.jpg",
  "IMG-20251117-WA0033.jpg",
  "IMG-20251117-WA0034.jpg",
  "IMG-20251117-WA0035.jpg",
  "IMG-20251117-WA0036.jpg",
  "IMG-20251117-WA0037.jpg",
  "IMG-20251117-WA0038.jpg",
  "IMG-20251117-WA0039.jpg",
  "IMG-20251117-WA0040.jpg",
  "IMG-20251117-WA0041.jpg",
  "IMG-20251117-WA0042.jpg",
  "IMG-20251117-WA0043.jpg",
];

const STATIC_VIDEOS = [
  "VID-20251113-WA0001.mp4",
  "VID-20251113-WA0010.mp4",
  "VID-20251115-WA0003.mp4",
  "VID-20251117-WA0002.mp4",
  "VID-20251117-WA0003.mp4",
  "VID-20251117-WA0004.mp4",
  "VID-20251117-WA0006.mp4",
  "VID-20251117-WA0007.mp4",
  "VID-20251117-WA0008.mp4",
  "VID-20251117-WA0009.mp4",
  "VID-20251117-WA0010.mp4",
  "VID-20251117-WA0011.mp4",
  "VID-20251117-WA0012.mp4",
  "VID-20251117-WA0013.mp4",
  "VID-20251117-WA0014.mp4",
  "VID-20251117-WA0015.mp4",
  "VID-20251117-WA0016.mp4",
  "VID-20251117-WA0017.mp4",
];

const FLIRTY_LINES = [
  "You’re the reason midnight blushes.",
  "Keep looking at me like that.",
  "Dangerously adorable. Hopelessly mine.",
  "Every pixel is craving you.",
  "I want this smile on repeat.",
  "You ruin my sleep and I love it.",
  "This is how the night falls for us.",
  "I’m addicted to your glow.",
  "We look good making the stars jealous.",
  "Sweet trouble. Perfect chaos.",
];

document.addEventListener("DOMContentLoaded", () => {
  const navToggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".site-nav");
  if (navToggle && nav) navToggle.addEventListener("click", () => nav.classList.toggle("open"));

  const observeEls = document.querySelectorAll(".in-view-trigger");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) e.target.classList.add("in-view"); });
  }, { threshold: 0.15 });
  observeEls.forEach((el) => observer.observe(el));

  heartRain();

  typewriterInit();

  galleryInit();
  videoInit();

  contactInit();
});

function heartRain() {
  const layer = document.querySelector(".heart-layer");
  if (!layer) return;
  const count = Math.min(40, Math.max(20, Math.floor(window.innerWidth / 40)));
  for (let i = 0; i < count; i++) {
    const h = document.createElement("div");
    h.className = "heart";
    const s = `${Math.random() * 18 + 8}px`;
    h.style.setProperty("--s", s);
    h.style.left = `${Math.random() * 100}vw`;
    h.style.top = `${Math.random() * 100}vh`;
    h.style.animationDelay = `${Math.random() * 6}s`;
    h.style.setProperty("--dur", `${Math.random() * 12 + 10}s`);
    layer.appendChild(h);
  }
}

function typewriterInit() {
  const el = document.getElementById("typewriter");
  if (!el) return;
  const lines = [
    "I adore the way you ruin my sleep.",
    "Meet me in the dark—bring your smile.",
    "Every kiss writes a chapter only we can read.",
    "You’re the secret I love showing off.",
  ];
  let idx = 0, pos = 0, deleting = false;
  const speed = () => (deleting ? 35 : 70);
  const tick = () => {
    const text = lines[idx];
    el.textContent = text.slice(0, pos);
    if (!deleting) { pos++; if (pos > text.length + 6) deleting = true; }
    else { pos--; if (pos <= 0) { deleting = false; idx = (idx + 1) % lines.length; } }
    setTimeout(tick, speed());
  };
  tick();
}

function galleryInit() {
  const input = document.getElementById("image-input");
  const drop = document.getElementById("image-drop");
  const grid = document.getElementById("gallery-grid");
  if (!input || !drop || !grid) return;

  const appendImage = (src, name, capIdx) => {
    const fig = document.createElement("figure");
    fig.className = "masonry-item";
    const img = document.createElement("img");
    img.src = src;
    img.alt = name || "";
    const cap = document.createElement("figcaption");
    cap.className = "masonry-caption";
    cap.textContent = FLIRTY_LINES[capIdx % FLIRTY_LINES.length];
    fig.appendChild(img);
    fig.appendChild(cap);
    grid.appendChild(fig);
  };

  STATIC_IMAGES.forEach((f, i) => appendImage(`images/${f}`, f, i));

  const handleFiles = (files) => {
    [...files].forEach((file) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        appendImage(e.target.result, file.name, grid.children.length);
      };
      reader.readAsDataURL(file);
    });
  };

  input.addEventListener("change", (e) => handleFiles(e.target.files));
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("dragging"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("dragging"); }));
  drop.addEventListener("drop", (e) => handleFiles(e.dataTransfer.files));
}

function videoInit() {
  const input = document.getElementById("video-input");
  const drop = document.getElementById("video-drop");
  const grid = document.getElementById("video-grid");
  if (!input || !drop || !grid) return;

  const appendVideo = (src, name, capIdx) => {
    const wrap = document.createElement("div");
    wrap.className = "video-item";
    const video = document.createElement("video");
    video.src = src;
    video.controls = true;
    video.preload = "metadata";
    video.muted = true;
    video.loop = true;
    video.autoplay = true;
    video.playsInline = true;
    video.setAttribute("muted", "");
    video.setAttribute("autoplay", "");
    video.setAttribute("playsinline", "");
    video.setAttribute("loop", "");
    video.addEventListener("canplay", () => {
      const p = video.play();
      if (p && typeof p.catch === "function") p.catch(() => {});
    });
    const cap = document.createElement("div");
    cap.className = "video-caption";
    cap.textContent = FLIRTY_LINES[capIdx % FLIRTY_LINES.length];
    wrap.appendChild(video);
    wrap.appendChild(cap);
    grid.appendChild(wrap);
  };

  STATIC_VIDEOS.forEach((f, i) => appendVideo(`video/${f}`, f, i));

  const handleFiles = (files) => {
    [...files].forEach((file) => {
      if (!file.type.startsWith("video/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        appendVideo(e.target.result, file.name, grid.children.length);
      };
      reader.readAsDataURL(file);
    });
  };

  input.addEventListener("change", (e) => handleFiles(e.target.files));
  ["dragenter", "dragover"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.add("dragging"); }));
  ["dragleave", "drop"].forEach((ev) => drop.addEventListener(ev, (e) => { e.preventDefault(); drop.classList.remove("dragging"); }));
  drop.addEventListener("drop", (e) => handleFiles(e.dataTransfer.files));
}

function contactInit() {
  const form = document.getElementById("contact-form");
  const feedback = document.getElementById("contact-feedback");
  if (!form || !feedback) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value.trim();
    const msg = document.getElementById("message").value.trim();
    feedback.innerHTML = `💌 Message sent to the heart.<br>From ${name || "You"}: ${msg || "(sweet nothing)"}`;
    const burstCount = 20;
    for (let i = 0; i < burstCount; i++) {
      const h = document.createElement("div");
      h.className = "heart";
      h.style.left = `${50 + (Math.random() * 40 - 20)}vw`;
      h.style.top = `${50 + (Math.random() * 10 - 5)}vh`;
      h.style.setProperty("--s", `${Math.random() * 16 + 6}px`);
      h.style.setProperty("--dur", `${Math.random() * 6 + 5}s`);
      h.style.animationDelay = `${Math.random() * 1.5}s`;
      document.querySelector(".heart-layer").appendChild(h);
    }
    form.reset();
  });
}