// ==========================
// IMPORTS
// ==========================

import "./style.css";
import "./universe.js";

import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import Lenis from "@studio-freight/lenis";

gsap.registerPlugin(ScrollTrigger);

// ==========================
// LOADER
// ==========================

window.addEventListener("load", () => {
  const loader = document.querySelector(".loader");

  if (loader) {
    loader.style.opacity = "0";
    setTimeout(() => {
      loader.style.display = "none";
    }, 600);
  }
});

// ==========================
// LENIS
// ==========================

const lenis = new Lenis({
  duration: 1.2,
  smoothWheel: true,
});

function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}
requestAnimationFrame(raf);

lenis.on("scroll", ScrollTrigger.update);

gsap.ticker.add((time) => {
  lenis.raf(time * 1000);
});

gsap.ticker.lagSmoothing(0);

// ==========================
// LOGO SCROLL TOP
// ==========================

const logo = document.getElementById("logo");

if (logo) {
  logo.addEventListener("click", () => {
    lenis.scrollTo(0);
  });
}

// ==========================
// BUTTON ANIMATION
// ==========================

gsap.fromTo(".magnetic",
  { opacity: 0, y: 50 },
  {
    opacity: 1,
    y: 0,
    duration: 1,
    delay: 1.2,
    ease: "power3.out"
  }
);

// ==========================
// MAGNETIC BUTTON
// ==========================

const button = document.querySelector(".magnetic");

if (button) {
  button.addEventListener("mousemove", (e) => {
    const rect = button.getBoundingClientRect();

    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;

    gsap.to(button, {
      x: x * 0.3,
      y: y * 0.3,
      duration: 0.3,
    });
  });

  button.addEventListener("mouseleave", () => {
    gsap.to(button, {
      x: 0,
      y: 0,
      duration: 0.5,
      ease: "elastic.out(1,0.3)",
    });
  });
}

// ==========================
// CURSOR
// ==========================

const cursor = document.querySelector(".cursor");

let mouseX = 0;
let mouseY = 0;
let posX = 0;
let posY = 0;

document.addEventListener("mousemove", (e) => {
  mouseX = e.clientX;
  mouseY = e.clientY;
});

function animateCursor() {
  posX += (mouseX - posX) * 0.3;
  posY += (mouseY - posY) * 0.3;

  cursor.style.left = posX + "px";
  cursor.style.top = posY + "px";

  requestAnimationFrame(animateCursor);
}

animateCursor();

// ==========================
// TYPING EFFECT
// ==========================

document.querySelectorAll(".typing").forEach((el) => {
  const text = el.textContent;
  el.textContent = "";

  let typed = false;

  ScrollTrigger.create({
    trigger: el,
    start: "top 80%",
    onEnter: () => {
      if (typed) return;

      let i = 0;
      function type() {
        if (i < text.length) {
          el.textContent += text.charAt(i);
          i++;
          setTimeout(type, 25);
        }
      }

      type();
      typed = true;
    },
  });
});

// ==========================
// SECTION ANIMATION
// ==========================

gsap.utils.toArray(".section").forEach((section) => {
  gsap.fromTo(section,
    { opacity: 0, y: 100 },
    {
      opacity: 1,
      y: 0,
      duration: 1.2,
      ease: "power3.out",
      scrollTrigger: {
        trigger: section,
        start: "top 85%",
        toggleActions: "play none none reverse"
      }
    }
  );
});

// ==========================
// NAVBAR HIDE/SHOW
// ==========================

let lastScroll = 0;
const navbar = document.querySelector(".navbar");

lenis.on("scroll", (e) => {
  const current = e.scroll;

  if (Math.abs(current - lastScroll) > 5) {
    navbar.style.transform =
      current > lastScroll ? "translateY(-100%)" : "translateY(0)";
    lastScroll = current;
  }
});

// ==========================
// ✅ FINAL ICON SYSTEM (FIXED)
// ==========================

const track = document.querySelector(".icon-track");
const icons = document.querySelectorAll(".icon");

let offset = 0;
let direction = 0; // -1 = left, +1 = right

// detect ONLY direction
lenis.on("scroll", (e) => {
  if (Math.abs(e.velocity) > 0.1) {
    direction = e.velocity > 0 ? -1 : 1;
  }
});

function animateIcons() {

  // move ONLY in one direction
  offset += direction * 0.4;

  // LIMIT movement (no going out)
  offset = Math.max(-60, Math.min(60, offset));

  // slowly return to center
  offset *= 0.94;

  track.style.transform = `translateX(${offset}px)`;

  requestAnimationFrame(animateIcons);
}

animateIcons();

// ==========================
// 🐍 SNAKE WAVE
// ==========================

icons.forEach((icon, i) => {
  gsap.to(icon, {
    y: 30,
    duration: 2.2 + i * 0.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut",
    delay: i * 0.05
  });
});

// ==========================
// CURSOR PROXIMITY
// ==========================

document.addEventListener("mousemove", (e) => {

  icons.forEach(icon => {

    const rect = icon.getBoundingClientRect();

    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);

    const distance = Math.sqrt(dx * dx + dy * dy);

    if (distance < 120) {
      gsap.to(icon, {
        scale: 1.15,
        duration: 0.4
      });
    } else {
      gsap.to(icon, {
        scale: 1,
        duration: 0.6
      });
    }

  });

});