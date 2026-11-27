// Rubesh V portfolio interactions — lightweight, dependency-free JavaScript
const nav = document.getElementById("mainNav");
const menuToggle = document.getElementById("menuToggle");
const toast = document.getElementById("toast");

// Mobile navigation
menuToggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

nav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

// Reveal elements as they enter the viewport
const revealObserver = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".reveal").forEach(element => revealObserver.observe(element));

// Active navigation item
const sections = document.querySelectorAll("main section[id]");
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      nav.querySelectorAll("a").forEach(a => a.classList.toggle(
        "active", a.getAttribute("href") === `#${entry.target.id}`
      ));
    }
  });
}, { rootMargin: "-35% 0px -55% 0px" });
sections.forEach(section => sectionObserver.observe(section));

// Typing effect cycles through role-related phrases
const typedRole = document.getElementById("typedRole");
const phrases = ["Aspiring Software Developer", "B.Tech IT Student", "Technology Enthusiast"];
let phraseIndex = 0, charIndex = phrases[0].length, deleting = false;
function typeRole() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const current = phrases[phraseIndex];
  if (!deleting) {
    charIndex++;
    typedRole.textContent = current.slice(0, charIndex);
    if (charIndex >= current.length) {
      deleting = true;
      setTimeout(typeRole, 1500);
      return;
    }
  } else {
    charIndex--;
    typedRole.textContent = current.slice(0, charIndex);
    if (charIndex <= 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % phrases.length;
    }
  }
  setTimeout(typeRole, deleting ? 35 : 65);
}
setTimeout(typeRole, 1800);

// Resume button: no fake resume is generated. Add your own file to enable download.
document.getElementById("resumeButton").addEventListener("click", async () => {
  try {
    const response = await fetch("assets/resume.pdf", { method: "HEAD" });
    if (response.ok) {
      const link = document.createElement("a");
      link.href = "assets/resume.pdf";
      link.download = "Rubesh_V_Resume.pdf";
      link.click();
    } else {
      showToast("Add your real resume as assets/resume.pdf to enable this button.");
    }
  } catch {
    showToast("Add your real resume as assets/resume.pdf to enable this button.");
  }
});

// Contact form prepares an email in the visitor's default email application.
document.getElementById("contactForm").addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("senderName").value.trim();
  const email = document.getElementById("senderEmail").value.trim();
  const message = document.getElementById("senderMessage").value.trim();
  if (!name || !email || !message) return;

  const subject = encodeURIComponent(`Portfolio enquiry from ${name}`);
  const body = encodeURIComponent(`Name: ${name}\nEmail: ${email}\n\n${message}`);
  window.location.href = `mailto:rubiirubii0301@gmail.com?subject=${subject}&body=${body}`;
  showToast("Your email app should open with the message prepared.");
});

// Lightweight animated background particles
const canvas = document.getElementById("particleCanvas");
const context = canvas.getContext("2d");
let particles = [];
let canvasWidth = 0, canvasHeight = 0;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function resizeCanvas() {
  const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
  canvasWidth = window.innerWidth;
  canvasHeight = window.innerHeight;
  canvas.width = Math.floor(canvasWidth * dpr);
  canvas.height = Math.floor(canvasHeight * dpr);
  context.setTransform(dpr, 0, 0, dpr, 0, 0);
  const count = Math.min(48, Math.floor(canvasWidth / 25));
  particles = Array.from({ length: count }, () => ({
    x: Math.random() * canvasWidth,
    y: Math.random() * canvasHeight,
    radius: Math.random() * 1.4 + 0.35,
    speed: Math.random() * 0.22 + 0.06,
    alpha: Math.random() * 0.45 + 0.12
  }));
}
function drawParticles() {
  context.clearRect(0, 0, canvasWidth, canvasHeight);
  particles.forEach(p => {
    if (!reducedMotion) {
      p.y -= p.speed;
      if (p.y < -4) { p.y = canvasHeight + 4; p.x = Math.random() * canvasWidth; }
    }
    context.beginPath();
    context.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    context.fillStyle = `rgba(151, 139, 255, ${p.alpha})`;
    context.fill();
  });
  if (!reducedMotion) requestAnimationFrame(drawParticles);
}
window.addEventListener("resize", resizeCanvas);
resizeCanvas();
drawParticles();

// Subtle pointer parallax on the hero orb (desktop only)
const heroArt = document.querySelector(".hero-art");
const orb = document.querySelector(".hero-orb");
if (window.matchMedia("(pointer:fine)").matches && !reducedMotion) {
  heroArt.addEventListener("pointermove", event => {
    const rect = heroArt.getBoundingClientRect();
    const x = (event.clientX - rect.left) / rect.width - 0.5;
    const y = (event.clientY - rect.top) / rect.height - 0.5;
    orb.style.marginLeft = `${x * 12}px`;
    orb.style.marginTop = `${y * 12}px`;
  });
  heroArt.addEventListener("pointerleave", () => {
    orb.style.marginLeft = "0";
    orb.style.marginTop = "0";
  });
}

let toastTimer;
function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 3800);
}
