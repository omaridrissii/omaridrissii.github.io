/* Content is grouped here so a second locale can be added without rebuilding the layout. */
const copy = {
  en: {
    skip: "Skip to content",
    "nav.menu": "Menu", "nav.about": "About", "nav.work": "Work", "nav.journey": "Journey", "nav.contact": "Let’s talk",
    "hero.availability": "Curious by nature. Building in Trento.",
    "hero.kicker": "Computer · Communication · Electronic Engineering",
    "hero.intro": "I build things that work outside a slide deck: full-stack apps, voice agents, robots and an iOS app of my own.",
    "hero.ctaWork": "See my work", "hero.ctaContact": "Contact me",
    "hero.translation": "Greatness from small beginnings", "hero.location": "University of Trento · Italy", "hero.scroll": "Scroll to explore",
    "sections.about": "A little about me", "sections.work": "Selected work", "sections.skills": "What I’m into", "sections.journey": "Along the way", "sections.contact": "Say hello",
    "about.note": "SMALL STEPS. REAL MOMENTUM.",
    "about.title": "I like the moment<br>an idea becomes <em>real.</em>",
    "about.lead": "I’m Omar, an engineering student at the University of Trento. I like working across software, hardware and design, from the first rough sketch to the details that make a product feel right.",
    "about.body": "Lately that has meant a robot arm at Junction in Finland, a voice agent built solo in seven hours, an airport system with my university team and a parcel-tracking app I keep polishing. One small improvement at a time.",
    "about.educationLabel": "CURRENTLY STUDYING", "about.university": "University of Trento", "about.degree": "Computer, Communication and Electronic Engineering",
    "about.counterProjects": "Projects built", "about.counterHackathons": "Hackathons", "about.counterLanguages": "Languages", "about.languagesLabel": "WORDS I SPEAK",
    "work.note": "SOFTWARE · ROBOTS · VOICE · APPS",
    "work.title": "Things I’ve<br>helped <em>bring to life.</em>",
    "work.intro": "A full-stack airport system, a robot arm that inspects bricks, a voice agent that never sleeps and an iOS app of my own.",
    "work.moreLabel": "MORE BUILDS",
    "skills.note": "ALWAYS IN PROGRESS", "skills.title": "A curious<br>kind of <em>builder.</em>",
    "skills.intro": "I like crossing boundaries: a little logic, a little hardware, a little visual thinking, and the patience to keep iterating.",
    "skills.one": "Software engineering", "skills.two": "AI agents & voice AI", "skills.three": "Robotics & physical AI",
    "skills.four": "iOS & product building", "skills.five": "Embedded systems & IoT",
    "journey.note": "LEARNING BY MAKING", "journey.title": "Good things<br>happen <em>in motion.</em>",
    "journey.intro": "Hackathons, exams and long build nights: a few places where ideas, people and deadlines have met.",
    "journey.current": "NOW", "journey.unitnTitle": "University of Trento",
    "journey.unitnText": "Computer, Communication and Electronic Engineering, taught in English. Software, networks, electronics and everything in between.",
    "journey.studentTag": "STUDENT <span>↗</span>",
    "contact.note": "OPEN TO GOOD CONVERSATIONS", "contact.overline": "Internships, projects, hackathon teams, or a good problem?",
    "contact.title": "Let’s make", "contact.titleEm": "something matter.", "contact.based": "Based in Trento, Italy",
    "footer.overline": "A REMINDER, AND A BEGINNING", "footer.top": "Back to the beginning",
    "dialog.role": "MY ROLE", "dialog.focus": "OUTCOME"
  }
};

const projectDetails = {
  olla: {
    category: "University team project · Software Engineering · UniTN",
    title: "OLLA Airport System",
    image: "assets/olla-landing.jpg", caption: "The public landing page, with flight search, cargo quotes and check-in.",
    description: "A full-stack airport management web app for the fictional Olla International (OLA), built with my team OLLA for the Software Engineering course. It covers the whole airport: passengers, cargo customers, airlines, ground staff, management and admins.",
    points: [
      "Passengers search flights, pick seats on a live seat map, add baggage, pay by card through Stripe, check in online and get a boarding pass.",
      "Business customers get cargo quotes by weight and volume, book and track shipments.",
      "Airlines manage their fleet and recurring weekly schedules that turn into bookable flights automatically.",
      "Airport management assigns gates and ground staff and reads reports on passengers, cargo and delays.",
      "FastAPI REST backend in layers (routers, services, repository), JWT auth and atomic, per-collection writes that prevent double-booked seats and gates."
    ],
    role: "Team member across the whole cycle: use cases, user flows, requirements coverage, UML and the Figma interface, then the documentation of the final deliverable.",
    focus: "Course grade: 30 cum laude out of 30.",
    tags: ["FastAPI", "Python", "JavaScript", "JWT", "Stripe", "UML", "Figma", "FigJam"],
    links: [{ label: "View code on GitHub", href: "https://github.com/lucabottelli/olla-system" }]
  },
  junction: {
    category: "Junction 2026 · Espoo, Finland · Intel Physical AI Challenge",
    title: "Robot brick inspector",
    image: "assets/junction-station.jpg", caption: "The station from the top camera: the SO-101 arm, the brick and the good and defect plates.",
    description: "With team Byte Vinci (Luca, Taufge, Andrea and me) I took on Intel’s Physical AI Challenge at Junction, one of Europe’s biggest hackathons. We built a sorting station where an SO-101 robot arm picks Duplo bricks, shows every side to a camera and decides whether each one is defective.",
    points: [
      "Two Intel RealSense D415 depth cameras plus a wrist camera, with locked exposure and white balance for repeatable images.",
      "Anomaly detection with Anomalib: the arm inspects the whole surface of the brick and stops at the first defect.",
      "Pick demonstrations recorded by teleoperation to train an ACT policy with LeRobot, exported to OpenVINO for Intel CPU, GPU and NPU.",
      "A web control console with one page per step: connect, waypoints, crop, record, train, inspect and sort."
    ],
    role: "Part of a four-person team building the station over the hackathon weekend.",
    focus: "A working pick, inspect and sort loop on real hardware, and the people I met along the way.",
    tags: ["SO-101", "LeRobot", "Anomalib", "OpenVINO", "RealSense", "Python", "Computer vision"],
    links: [{ label: "View code on GitHub", href: "https://github.com/lucabottelli/junction-2026" }]
  },
  casavo: {
    category: "Hack The Peak 2026 · Museion, Bolzano · Solo",
    title: "The Front Desk That Never Sleeps",
    description: "Casavo’s challenge at Hack The Peak: a voice agent that answers homeowners who want to sell, at any hour. I entered alone and had seven hours, from 10:00 to the 17:00 submission.",
    points: [
      "A voice agent on ElevenLabs that talks with the homeowner and qualifies the lead.",
      "Values the property and books a visit with a Casavo agent.",
      "Hands over a complete dossier to the team through a console and database built on Lovable.",
      "Integrated with Casavo’s simulated backend through its APIs."
    ],
    role: "Everything: conversation design, voice agent, console, integrations and pitch.",
    focus: "Top 3 overall.",
    tags: ["ElevenLabs", "Lovable", "Voice AI", "REST APIs", "Solo build"],
    links: []
  },
  parcelwatch: {
    category: "Personal project · iOS app + server",
    title: "ParcelWatch",
    image: "assets/parcelwatch-icon.png", caption: "The app icon: a parcel dot travelling along the watch ring.", imageSmall: true,
    description: "Every delivery, in view. An iOS app to follow parcels from any store and carrier in one place: international couriers, national posts, cross-border networks from China and the handoffs between them.",
    points: [
      "Paste a bare tracking number, a whole seller message (Vinted, Subito, Amazon, AliExpress…) or a link: the number and carrier are pulled out automatically.",
      "135 carriers recognised on the device, with confidence and a manual picker.",
      "A journey map linked to the timeline, built with MapKit and Liquid Glass on iOS 26.",
      "Gmail import that reads shipping emails on the phone, never on a server.",
      "A zero-dependency TypeScript server with 17TRACK integration, webhooks, retries and rate limits. Over 150 automated tests across app and server."
    ],
    role: "Solo: product, design system, iOS app and backend.",
    focus: "In active development. The code is private for now.",
    tags: ["SwiftUI", "MapKit", "Liquid Glass", "TypeScript", "Node", "SQLite", "Accessibility"],
    links: []
  },
  commutesync: {
    category: "Hackathon · Rovereto · Team VibeCoders",
    title: "CommuteSync",
    description: "An AI-powered commute orchestrator built at a hackathon in Rovereto on the Municipality of Rovereto’s open data, so that daily trips around the city line up better.",
    points: [],
    role: "Member of team VibeCoders.",
    focus: "Top 10.",
    tags: ["AI", "Open data", "Hackathon", "Teamwork"],
    links: []
  },
  morselink: {
    category: "Embedded Software for the IoT · UniTN · 2026/27",
    title: "MorseLink",
    description: "A two-channel Morse code link between two Arduino boards. Type a sentence on the PC and it travels at the same time as laser pulses and as a 2 kHz tone. The receiver decodes both channels on its own and shows the two transcripts side by side, so light and sound can be compared.",
    points: [
      "A hardware-independent core library, unit-tested on the PC before it ever touches a board.",
      "A fixed-point Goertzel detector for the audio tone and an adaptive decoder that follows the sender’s speed.",
      "Interrupt-driven sampling on an ATmega328P, with a lock-free queue between the ISR and the main loop.",
      "A trainer mode on the roadmap: key a letter with a button and get it graded."
    ],
    role: "Course project: firmware, the shared Morse library and tests.",
    focus: "In development. The emitter is complete and the receiver decodes both channels.",
    tags: ["C++", "Arduino", "PlatformIO", "DSP", "Embedded"],
    links: []
  },
  hexsort: {
    category: "Mobile game · Unity 6",
    title: "HexSortPuzzle",
    description: "A hexagon color-sort puzzle for phones: stack, move and merge tiles until the board clicks into place. A side project to learn Unity and game feel.",
    points: [],
    role: "Solo: game design and Unity build.",
    focus: "Prototype in progress.",
    tags: ["Unity", "C#", "Mobile", "Game design"],
    links: []
  }
};

const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

function applyCopy(locale) {
  const dictionary = copy[locale] || copy.en;
  document.documentElement.lang = locale;
  document.querySelectorAll("[data-copy]").forEach((element) => {
    const key = element.dataset.copy;
    if (dictionary[key]) element.innerHTML = dictionary[key];
  });
}

function initNavigation() {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".navigation");
  if (!toggle || !nav) return;
  const closeMenu = () => {
    toggle.setAttribute("aria-expanded", "false");
    nav.classList.remove("is-open");
  };
  toggle.addEventListener("click", () => {
    const open = toggle.getAttribute("aria-expanded") !== "true";
    toggle.setAttribute("aria-expanded", String(open));
    nav.classList.toggle("is-open", open);
  });
  nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function initProjectDialog() {
  const dialog = document.querySelector("#project-dialog");
  if (!dialog) return;
  const $ = (id) => dialog.querySelector(id);
  const make = (tag, text, cls) => { const el = document.createElement(tag); el.textContent = text; if (cls) el.className = cls; return el; };
  let lastTrigger = null;
  const open = (key, trigger) => {
    const d = projectDetails[key];
    if (!d) return;
    lastTrigger = trigger;
    $("#dialog-category").textContent = d.category;
    $("#dialog-title").textContent = d.title;
    $("#dialog-description").textContent = d.description;
    $("#dialog-role").textContent = d.role;
    $("#dialog-focus").textContent = d.focus;
    const media = $("#dialog-media");
    if (d.image) {
      const img = $("#dialog-image");
      img.src = d.image; img.alt = d.caption || d.title;
      $("#dialog-caption").textContent = d.caption || "";
      media.classList.toggle("is-small", Boolean(d.imageSmall));
      media.hidden = false;
    } else media.hidden = true;
    $("#dialog-points").replaceChildren(...(d.points || []).map((p) => make("li", p)));
    $("#dialog-points").hidden = !(d.points && d.points.length);
    $("#dialog-tags").replaceChildren(...d.tags.map((t) => make("span", t)));
    const links = $("#dialog-links");
    links.replaceChildren(...(d.links || []).map((l) => {
      const a = make("a", l.label, "button button--primary");
      a.href = l.href; a.target = "_blank"; a.rel = "noopener";
      a.append(make("span", "↗", "button__arrow"));
      return a;
    }));
    links.hidden = !(d.links && d.links.length);
    dialog.showModal();
    dialog.scrollTop = 0;
    document.body.classList.add("dialog-open");
  };
  document.querySelectorAll("[data-project]").forEach((el) => {
    el.addEventListener("click", (e) => { if (e.target.closest("a")) return; open(el.dataset.project, el); });
    if (el.tagName !== "BUTTON") el.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(el.dataset.project, el); }
    });
  });
  dialog.addEventListener("close", () => {
    document.body.classList.remove("dialog-open");
    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  });
  dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
}

function initHeader() {
  const header = document.querySelector(".site-header");
  if (!header) return;
  let ticking = false;
  const update = () => { header.classList.toggle("is-scrolled", window.scrollY > 40); ticking = false; };
  window.addEventListener("scroll", () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
  update();
}

function initWorkMotion() {
  if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
  gsap.utils.toArray(".project-card__visual--junction img").forEach((img) => {
    gsap.fromTo(img, { yPercent: -4, scale: 1.08 }, {
      yPercent: 4, scale: 1.08, ease: "none",
      scrollTrigger: { trigger: img.closest(".project-card"), start: "top bottom", end: "bottom top", scrub: .6 }
    });
  });
  gsap.utils.toArray(".project-card__visual").forEach((visual) => {
    gsap.fromTo(visual, { clipPath: "inset(12% 6% 12% 6% round 6px)" }, {
      clipPath: "inset(0% 0% 0% 0% round 6px)", duration: 1.2, ease: "power3.out",
      scrollTrigger: { trigger: visual, start: "top 88%", once: true }
    });
  });
}

function initCounters() {
  const counters = document.querySelectorAll("[data-count]");
  const setFinal = (element) => { element.textContent = element.dataset.count; };
  if (reducedMotion || !window.gsap || !window.ScrollTrigger) {
    counters.forEach(setFinal);
    return;
  }
  gsap.registerPlugin(ScrollTrigger);
  counters.forEach((element) => {
    element.textContent = "0";
    const number = { value: 0 };
    gsap.to(number, {
      value: Number(element.dataset.count),
      duration: 1.4,
      ease: "power2.out",
      snap: { value: 1 },
      scrollTrigger: { trigger: element, start: "top 88%", once: true },
      onUpdate: () => { element.textContent = String(number.value); }
    });
  });
}

function initReveals() {
  const items = document.querySelectorAll(".reveal");
  if (reducedMotion) return;
  if (window.gsap && window.ScrollTrigger) {
    gsap.registerPlugin(ScrollTrigger);
    items.forEach((item) => {
      gsap.fromTo(item, { y: 24, opacity: 0 }, {
        y: 0, opacity: 1, duration: .85, ease: "power3.out",
        scrollTrigger: { trigger: item, start: "top 89%", once: true }
      });
    });
    return;
  }
  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: .12 });
  items.forEach((item) => {
    item.style.opacity = "0";
    item.style.transform = "translateY(20px)";
    item.style.transition = "opacity .7s ease, transform .7s cubic-bezier(.16,1,.3,1)";
    observer.observe(item);
  });
}

function initIntro() {
  const page = document.documentElement;
  const preloader = document.querySelector(".preloader");
  if (reducedMotion || !window.gsap || !preloader) return;
  page.classList.add("is-loading");
  const name = preloader.querySelector(".preloader__name");
  const dot = preloader.querySelector(".preloader__dot");
  const timeline = gsap.timeline({
    defaults: { ease: "power3.inOut" },
    onComplete: () => {
      page.classList.remove("is-loading");
      preloader.style.display = "none";
      document.querySelectorAll(".hero__main, .hero__motto-wrap, .hero__bottom").forEach((element) => {
        gsap.set(element, { clearProps: "opacity,transform" });
      });
    }
  });
  timeline.set(dot, { scale: 0, transformOrigin: "center" })
    .to(dot, { scale: 520, duration: .56, ease: "power3.in" })
    .to(name, { clipPath: "inset(0 0% 0 0)", duration: .42, ease: "power4.out" }, "-=.12")
    .to({}, { duration: .16 })
    .to(preloader, { yPercent: -100, duration: .72, ease: "power4.inOut" })
    .set(preloader, { display: "none" });
  gsap.fromTo(".hero__kicker, .hero__title-line, .hero__intro, .hero__actions", { y: 24, opacity: 0 }, {
    y: 0, opacity: 1, duration: .76, stagger: .08, delay: 1.04, ease: "power3.out"
  });
  gsap.fromTo(".hero__motto-wrap", { scale: .94, opacity: 0 }, { scale: 1, opacity: 1, duration: .95, delay: 1.2, ease: "power3.out" });
  gsap.fromTo(".hero__motto-word", { y: 25, opacity: 0, rotate: 2 }, {
    y: 0, opacity: 1, rotate: 0, duration: .72, stagger: .15, delay: 1.36, ease: "power3.out"
  });
  gsap.fromTo(".hero__bottom", { y: 10, opacity: 0 }, { y: 0, opacity: 1, duration: .7, delay: 1.4, ease: "power3.out" });
}

function initHeroMotion() {
  if (reducedMotion || !window.gsap || !window.ScrollTrigger) return;
  gsap.registerPlugin(ScrollTrigger);
  gsap.to(".hero__title", {
    scale: 1.04, y: -16, transformOrigin: "left center", ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .6 }
  });
  gsap.to(".hero__motto-wrap", {
    y: 40, ease: "none",
    scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: .7 }
  });
}

function initPointerEffects() {
  const glow = document.querySelector(".hero__glow");
  if (finePointer) {
    document.body.classList.add("has-custom-cursor");
    const cursor = document.querySelector(".cursor");
    const label = cursor.querySelector(".cursor__label");
    let pointerX = -100;
    let pointerY = -100;
    let frame = 0;
    window.addEventListener("pointermove", (event) => {
      pointerX = event.clientX;
      pointerY = event.clientY;
      if (!frame) {
        frame = requestAnimationFrame(() => {
          cursor.style.left = pointerX + "px";
          cursor.style.top = pointerY + "px";
          cursor.classList.add("is-visible");
          frame = 0;
        });
      }
    }, { passive: true });
    document.querySelectorAll("a, button, .project-card, .more-work__row").forEach((element) => {
      element.addEventListener("pointerenter", () => {
        cursor.classList.add("is-active");
        label.textContent = element.matches(".project-card, .more-work__row") ? "VIEW" : "";
      });
      element.addEventListener("pointerleave", () => {
        cursor.classList.remove("is-active");
        label.textContent = "";
      });
    });
    document.addEventListener("pointerleave", () => cursor.classList.remove("is-visible"));
  }
  if (glow && finePointer && !reducedMotion) {
    let frame = 0;
    let x = 0;
    let y = 0;
    window.addEventListener("pointermove", (event) => {
      x = (event.clientX / window.innerWidth - .5) * 22;
      y = (event.clientY / window.innerHeight - .5) * 18;
      if (!frame) frame = requestAnimationFrame(() => {
        glow.style.transform = "translate3d(" + x + "px," + y + "px,0)";
        frame = 0;
      });
    }, { passive: true });
  }
  if (finePointer && !reducedMotion) {
    document.querySelectorAll(".magnetic").forEach((element) => {
      element.addEventListener("pointermove", (event) => {
        const rect = element.getBoundingClientRect();
        const x = event.clientX - rect.left - rect.width / 2;
        const y = event.clientY - rect.top - rect.height / 2;
        element.style.transform = "translate3d(" + x * .12 + "px," + y * .18 + "px,0)";
      });
      element.addEventListener("pointerleave", () => { element.style.transform = ""; });
    });
    document.querySelectorAll(".project-card__visual").forEach((card) => {
      card.addEventListener("pointermove", (event) => {
        const rect = card.getBoundingClientRect();
        const x = (event.clientX - rect.left) / rect.width - .5;
        const y = (event.clientY - rect.top) / rect.height - .5;
        card.style.transform = "perspective(1000px) rotateX(" + (-y * 2.4) + "deg) rotateY(" + (x * 2.4) + "deg)";
      });
      card.addEventListener("pointerleave", () => { card.style.transform = ""; });
    });
  }
}

function init() {
  applyCopy(document.documentElement.dataset.locale || "en");
  initNavigation();
  initProjectDialog();
  initHeader();
  initCounters();
  initReveals();
  initIntro();
  initHeroMotion();
  initWorkMotion();
  initPointerEffects();
  document.querySelector("#year").textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", init);
