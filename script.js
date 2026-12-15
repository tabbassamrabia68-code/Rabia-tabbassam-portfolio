const menuToggle = document.querySelector("#menuToggle");
const siteNav = document.querySelector("#siteNav");

menuToggle?.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});

siteNav?.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

// Add the verified DAX workshop certificate to the existing training section.
const trainingGrid = document.querySelector(".training-grid");
if (trainingGrid && !document.querySelector("#dax-certificate")) {
  const certificate = document.createElement("article");
  certificate.className = "training-card certificate-card reveal";
  certificate.id = "dax-certificate";
  certificate.innerHTML = `
    <div class="training-card-top">
      <span class="training-icon" aria-hidden="true">✦</span>
      <span class="training-status">CERTIFICATE OF COMPLETION</span>
    </div>
    <h3>Beginning DAX Functions Workshop</h3>
    <p class="training-provider">Pragmatic Works</p>
    <p>Completed a workshop focused on Beginning DAX Functions, adding foundational exposure to DAX for data analysis and Power BI reporting.</p>
    <div class="project-tags"><span>DAX</span><span>Power BI</span><span>Workshop</span></div>
    <p class="certificate-date">Awarded: 05/07/2025</p>
  `;
  trainingGrid.append(certificate);
}

const revealItems = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealItems.forEach((item) => observer.observe(item));
} else {
  revealItems.forEach((item) => item.classList.add("visible"));
}


// Lightweight pointer-driven 3D card tilt. Disabled for touch and reduced-motion users.
const motionPreference = window.matchMedia("(prefers-reduced-motion: reduce)");
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
if (finePointer.matches && !motionPreference.matches) {
  const tiltCards = document.querySelectorAll(".skill-card, .project-card, .training-card, .featured-project");
  tiltCards.forEach((card) => {
    card.addEventListener("pointermove", (event) => {
      const bounds = card.getBoundingClientRect();
      const x = (event.clientX - bounds.left) / bounds.width;
      const y = (event.clientY - bounds.top) / bounds.height;
      const rotateY = (x - 0.5) * 7;
      const rotateX = (0.5 - y) * 7;
      card.style.setProperty("--tilt-x", rotateX.toFixed(2) + "deg");
      card.style.setProperty("--tilt-y", rotateY.toFixed(2) + "deg");
    });
    card.addEventListener("pointerleave", () => {
      card.style.setProperty("--tilt-x", "0deg");
      card.style.setProperty("--tilt-y", "0deg");
    });
  });
}


// Give the work showcase a calm, sequential entrance as it enters the viewport.
document.querySelectorAll(".projects-section .reveal").forEach((item, index) => {
  item.style.setProperty("--reveal-delay", `${Math.min(index * 110, 550)}ms`);
});
