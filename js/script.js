"use strict";

/* ==========================================================================
   TABLE OF CONTENTS
   --------------------------------------------------------------------------
   01. DOM helpers
   02. Data — certificates
   03. Data — artworks
   04. Render — certificates
   05. Render — artworks
   06. Sliders (arrows + scroll sync)
   07. Nav tabs (filter sections)
   08. Ping orb
   09. Boot
   ========================================================================== */


/* ==========================================================================
   01. DOM HELPERS
   ========================================================================== */


function el(tag, cls, text) {
  const node = document.createElement(tag);
  if (cls)  node.className = cls;
  if (text) node.textContent = text;
  return node;
}


function link(src, title, thumb) {
  const a = el("a", "ph");
  a.href = src;
  a.target = "_blank";
  a.rel = "noopener";
  a.title = "Open full size";

  const img = el("img");
  img.alt = title;
  img.loading = "lazy";
  img.decoding = "async";


  img.onerror = () => {
    if (img.dataset.triedFallback === "1") {
      img.remove();
      a.append(document.createTextNode(src));
      return;
    }
    img.dataset.triedFallback = "1";
    img.src = src;
  };

  img.src = thumb || src;
  a.append(img);
  return a;
}


/* ==========================================================================
   02. DATA — CERTIFICATES
   ========================================================================== */
const certificates = [
  {
    title: "NATIONAL CERTIFICATE II in Computer Systems Servicing",
    info:  "TESDA: Technical Education and Skills Development Authority",
    date:  "Issued Nov 2026 · Expires Nov 2031",
    id:    "26130102019023",
    image: "assets/certs/tesda-css-nc2.png"
  },
  {
    title: "Cyber Threat Monitoring Level 1 (CTML)",
    info:  "JTS Technical School Inc., Philippines",
    date:  "August – September 2026",
    id:    "2026-13-74-011039",
    image: "assets/certs/jts-ctml-level-1.png"
  },
  {
    title: "Technical Support Fundamentals",
    info:  "Google",
    date:  "Issued Jul 2026",
    id:    "VAK40GAY64Q6",
    image: "assets/certs/google-tech-support.png"
  },
  {
    title: "CCNA Foundations – Networking Basics and Cisco IOS Essentials",
    info:  "Packt",
    date:  "Issued Jul 2026",
    id:    "EUB0JY6XKEHP",
    image: "assets/certs/packt-ccna-foundations.png"
  },
  {
    title: "AWS Academy Graduate - Cloud Foundations - Training Badge",
    info:  "Amazon Web Services (AWS)",
    date:  "Issued Mar 2026",
    id:    "1543204f-0242-4e87-ab7e-889c6aeb7d78",
    image: "assets/certs/aws-cloud-foundations.png"
  }
];


/* ==========================================================================
   03. DATA — ARTWORKS
   ========================================================================== */
const artworks = [
  { title: "[Artwork 1]", thumb: "assets/art/thumbs/art-01.jpg", image: "assets/art/art-01.jpg" },
  { title: "[Artwork 2]", thumb: "assets/art/thumbs/art-02.jpg", image: "assets/art/art-02.jpg" },
  { title: "[Artwork 3]", thumb: "assets/art/thumbs/art-03.jpg", image: "assets/art/art-03.jpg" },
  { title: "[Artwork 4]", thumb: "assets/art/thumbs/art-04.jpg", image: "assets/art/art-04.jpg" }
];


/* ==========================================================================
   04. RENDER — CERTIFICATES
   ========================================================================== */
certificates.forEach(c => {
  const card = el("div", "cert");
  card.append(
    el("div", "tape"),
    link(c.image, c.title),
    el("h3", "", c.title),
    el("p",  "", c.info),
    el("p",  "", c.date),
    el("p",  "cred",
      (c.id.startsWith("2026-13") ? "Certificate No: " : "Credential ID: ") + c.id)
  );
  document.getElementById("certs").append(card);
});


/* ==========================================================================
   05. RENDER — ARTWORKS
   ========================================================================== */
artworks.forEach(a => {
  const card = el("figure", "art");
  card.style.margin = "0";
  card.append(
    link(a.image, a.title, a.thumb),
    el("figcaption", "hand", a.title)
  );
  document.getElementById("art").append(card);
});


/* ==========================================================================
   06. SLIDERS
   ========================================================================== */
const sliders = document.querySelectorAll(".slider");

function updateArrows(slider) {
  const track = slider.querySelector(".track");
  const max   = track.scrollWidth - track.clientWidth;
  const [prev, next] = slider.querySelectorAll(".arrow");
  prev.hidden   = next.hidden   = max <= 2;
  prev.disabled = track.scrollLeft <= 2;
  next.disabled = track.scrollLeft >= max - 2;
}

sliders.forEach(slider => {
  const track = slider.querySelector(".track");

  slider.querySelectorAll(".arrow").forEach(button => {
    button.onclick = () => track.scrollBy({
      left: Number(button.dataset.dir) * Math.max(track.clientWidth * 0.8, 260)
    });
  });

  track.addEventListener("scroll", () => updateArrows(slider));
});

window.addEventListener("resize", () => sliders.forEach(updateArrows));


/* ==========================================================================
   07. NAV TABS
   ========================================================================== */
const tabs = [
  ["all",      "Show all",       10],
  ["about",    "About me",       52],
  ["resume",   "Resume",          4],
  ["skills",   "Skills",         46],
  ["certs",    "Certifications", 12],
  ["projects", "Projects",       58],
  ["art",      "Artworks",       16]
];

const nav = document.getElementById("nav");

tabs.forEach(([id, label, offset]) => {
  const button = el("button", "icon");
  button.type = "button";
  button.style.marginTop = offset + "px";
  button.setAttribute("aria-pressed", id === "all");

  const tile = el("span", "tile", "icon");
  const img  = el("img");
  img.alt    = "";
  img.onerror = () => img.remove();
  img.src    = "assets/icons/icon-" + id + ".png";
  tile.append(img);

  button.append(tile, el("span", "label", label));

  button.onclick = () => {
    nav.querySelectorAll("button")
       .forEach(b => b.setAttribute("aria-pressed", b === button));
    document.querySelectorAll("[data-tab]")
       .forEach(s => s.hidden = id !== "all" && s.dataset.tab !== id);
    sliders.forEach(updateArrows);
  };

  nav.append(button);
});


/* ==========================================================================
   08. PING ORB
   ========================================================================== */
const ping  = document.getElementById("ping");
const reply = document.getElementById("reply");

ping.onclick = () => {
  reply.hidden = !reply.hidden;
  ping.setAttribute("aria-expanded", !reply.hidden);
};


/* ==========================================================================
   09. BOOT
   ========================================================================== */
sliders.forEach(updateArrows);


/* ==========================================================================
   10. SLIDESHOW
   ========================================================================== */
document.querySelectorAll(".slideshow").forEach(container => {
  const slides = container.querySelectorAll(".slide");
  if (slides.length < 2) return;

  // Respect reduced-motion users: just show the first slide, no autoplay
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  let index = 0;
  let paused = false;

  // Pause on hover / focus so people can read a screen
  container.addEventListener("mouseenter", () => { paused = true; });
  container.addEventListener("mouseleave", () => { paused = false; });
  container.addEventListener("focusin",  () => { paused = true; });
  container.addEventListener("focusout", () => { paused = false; });

  setInterval(() => {
    if (paused) return;
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
    container.href = slides[index].src;   // click opens the current slide
  }, 2000);
});