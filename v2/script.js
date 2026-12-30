const menuButton = document.querySelector(".menu-toggle");
const mobileMenu = document.querySelector(".mobile-menu");

menuButton?.addEventListener("click", () => {
  const open = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!open));
  menuButton.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
  mobileMenu.classList.toggle("open", !open);
  mobileMenu.setAttribute("aria-hidden", String(open));
});

mobileMenu?.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    mobileMenu.classList.remove("open");
    mobileMenu.setAttribute("aria-hidden", "true");
  })
);

// Low-threshold observer so tall sections and <footer> reliably reveal
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.02, rootMargin: "0px 0px -40px 0px" }
);

document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));

// Scroll progress bar
const progress = document.querySelector(".progress");
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.width = (max > 0 ? (scrollY / max) * 100 : 0) + "%";
}
addEventListener("scroll", updateProgress, { passive: true });
updateProgress();

document.querySelector("#year").textContent = new Date().getFullYear();

// Build radial spoke ring
const spokeGroup = document.querySelector(".dial-spokes");
if (spokeGroup) {
  const count = 24;
  for (let i = 0; i < count; i++) {
    const angle = (i / count) * Math.PI * 2;
    const inner = i % 3 === 0 ? 112 : 148;
    const outer = i % 2 === 0 ? 228 : 206;

    const line = document.createElementNS("http://www.w3.org/2000/svg", "line");
    line.setAttribute("class", "spoke-line");
    line.setAttribute("x1", (Math.cos(angle) * inner).toFixed(1));
    line.setAttribute("y1", (Math.sin(angle) * inner).toFixed(1));
    line.setAttribute("x2", (Math.cos(angle) * outer).toFixed(1));
    line.setAttribute("y2", (Math.sin(angle) * outer).toFixed(1));

    const dot = document.createElementNS("http://www.w3.org/2000/svg", "circle");
    dot.setAttribute("class", i % 6 === 0 ? "spoke-dot accent" : "spoke-dot");
    dot.setAttribute("cx", (Math.cos(angle) * outer).toFixed(1));
    dot.setAttribute("cy", (Math.sin(angle) * outer).toFixed(1));
    dot.setAttribute("r", i % 3 === 0 ? "5.5" : "3.2");
    dot.style.animationDelay = `${(i * 0.14).toFixed(2)}s`;

    spokeGroup.append(line, dot);
  }
}

// Hero headline rotator
const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
if (!reducedMotion) {
  const mainEl = document.querySelector(".hero-rotator");
  const subEl = document.querySelector(".hero-rotator-sub");
  const mainPhrases = JSON.parse(mainEl?.dataset.phrases || "[]");
  const subPhrases = JSON.parse(subEl?.dataset.phrases || "[]");
  let idx = 0;

  if (mainEl && subEl && mainPhrases.length > 1) {
    setInterval(() => {
      idx = (idx + 1) % mainPhrases.length;
      mainEl.classList.add("is-swapping");
      subEl.classList.add("is-swapping");
      setTimeout(() => {
        mainEl.innerHTML = mainPhrases[idx];
        subEl.innerHTML = subPhrases[idx];
        mainEl.classList.remove("is-swapping");
        subEl.classList.remove("is-swapping");
      }, 240);
    }, 3400);
  }
}

// Hero parallax for floating badges
const art = document.querySelector(".hero-art");
if (art && matchMedia("(pointer:fine)").matches && !reducedMotion) {
  art.addEventListener("mousemove", (e) => {
    const r = art.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    art.querySelectorAll(".tech-float").forEach((el, i) => {
      el.style.translate = `${x * (i % 2 ? 12 : -12)}px ${y * (i % 2 ? 10 : -10)}px`;
    });
  });
  art.addEventListener("mouseleave", () =>
    art.querySelectorAll(".tech-float").forEach((el) => (el.style.translate = "0 0"))
  );
}