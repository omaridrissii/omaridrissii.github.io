/* Content is grouped here so a second locale can be added without rebuilding the layout. */
const copy = {
  en: {
    skip: "Skip to content",
    "nav.menu": "Menu", "nav.about": "About", "nav.work": "Work", "nav.journey": "Journey", "nav.contact": "Let’s talk",
    "hero.availability": "Curious by nature. Building in Trento.",
    "hero.kicker": "Computer · Communication · Electronic Engineering",
    "hero.intro": "I turn curious questions into useful software, playful products and things worth sharing.",
    "hero.ctaWork": "See my work", "hero.ctaContact": "Contact me",
    "hero.translation": "Greatness from small beginnings", "hero.location": "University of Trento · Italy", "hero.scroll": "Scroll to explore",
    "sections.about": "A little about me", "sections.work": "Selected work", "sections.skills": "What I’m into", "sections.journey": "Along the way", "sections.contact": "Say hello",
    "about.note": "SMALL STEPS. REAL MOMENTUM.",
    "about.title": "I like the moment<br>an idea becomes <em>real.</em>",
    "about.lead": "I’m Omar — an engineering student, product tinkerer and lifelong learner based in Trento. I enjoy working across software and design, from the first rough sketch to the details that make a product feel right.",
    "about.body": "At university, in a team project or at a hackathon, I’m happiest when there’s something new to understand and something tangible to make. One small improvement at a time.",
    "about.educationLabel": "CURRENTLY STUDYING", "about.university": "University of Trento", "about.degree": "Computer, Communication and Electronic Engineering",
    "about.counterProjects": "Projects in focus", "about.counterHackathons": "Hackathons", "about.counterLanguages": "Languages", "about.languagesLabel": "WORDS I SPEAK",
    "work.note": "THREE DIFFERENT WAYS TO MAKE",
    "work.title": "Things I’ve<br>helped <em>bring to life.</em>",
    "work.intro": "A team-built university project, an app of my own, and a little puzzle made for a phone screen.",
    "projects.fly.type": "UNIVERSITY PROJECT · TEAM OF ENGINEERS",
    "projects.fly.description": "Software engineering and UI design, brought together in a university team project.",
    "projects.parcel.type": "PERSONAL PROJECT · APP",
    "projects.parcel.description": "An app of my own, made to make the wait between checkout and doorstep feel simpler.",
    "projects.hex.type": "MOBILE GAME · SOLO BUILD",
    "projects.hex.description": "A satisfying color-sort puzzle: hexagons, small moves and a board that clicks into place.",
    "work.footnote": "Early-stage projects, made with care. More experiments are always underway.",
    "skills.note": "ALWAYS IN PROGRESS", "skills.title": "A curious<br>kind of <em>builder.</em>",
    "skills.intro": "I like crossing boundaries: a little logic, a little visual thinking, and the patience to keep iterating.",
    "skills.one": "Software engineering", "skills.two": "AI & machine learning", "skills.three": "Product & app building",
    "skills.four": "UI design & prototyping", "skills.five": "Unity & playful systems",
    "journey.note": "LEARNING BY MAKING", "journey.title": "Good things<br>happen <em>in motion.</em>",
    "journey.intro": "A few places where ideas, people and deadlines have met.",
    "journey.junctionTitle": "Junction", "journey.junctionText": "Hackathon participant · A fast-moving week of turning a team idea into a working product concept.",
    "journey.peakTitle": "Hack The Peak", "journey.peakText": "Hackathon participant · New challenges, quick collaboration and learning through building.",
    "journey.current": "CURRENT", "journey.unitnTitle": "University of Trento",
    "journey.unitnText": "Computer, Communication and Electronic Engineering · Building a foundation across systems, software and electronics.",
    "journey.studentTag": "STUDENT",
    "contact.note": "OPEN TO GOOD CONVERSATIONS", "contact.overline": "Have a question, a project, or a good problem?",
    "contact.title": "Let’s make", "contact.titleEm": "something matter.", "contact.based": "Based in Trento, Italy",
    "footer.overline": "A REMINDER, AND A BEGINNING", "footer.top": "Back to the beginning",
    "dialog.role": "MY ROLE", "dialog.focus": "FOCUS",
    "dialog.note": "Project details and live links can be added here when you’re ready."
  }
};

const projectDetails = {
  "fly-t3": {
    category: "University team project · FLY T3 (OLLA)",
    title: "FLY T3 (OLLA)",
    description: "A university team project combining software engineering with UI design. This card is ready for the final project story, screenshots and a live demo link.",
    role: "Software engineering and UI design, as part of a university team.",
    focus: "Turning project requirements into a clear, usable interface and a working software experience.",
    tags: ["Team project", "Software engineering", "UI design", "University of Trento"]
  },
  parcelwatch: {
    category: "Personal project · app",
    title: "ParcelWatch",
    description: "An app of my own. Add the real feature set, the decisions behind it and a link to the project when you’re ready to share more.",
    role: "Personal project — product direction and app development.",
    focus: "Making parcel status feel easier to check and understand.",
    tags: ["Personal build", "App", "Product thinking"]
  },
  hexsort: {
    category: "Mobile game · Unity",
    title: "HexSortPuzzle",
    description: "A mobile hex color-sort puzzle game built in Unity. The simple premise leaves room for satisfying strategy, quick rounds and a colorful board.",
    role: "Solo project — game concept and Unity build.",
    focus: "Hexagon-based color sorting and a clean, touch-friendly mobile puzzle.",
    tags: ["Unity", "Mobile game", "Puzzle", "Game design"]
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
  const fields = {
    category: dialog.querySelector("#dialog-category"),
    title: dialog.querySelector("#dialog-title"),
    description: dialog.querySelector("#dialog-description"),
    role: dialog.querySelector("#dialog-role"),
    focus: dialog.querySelector("#dialog-focus"),
    tags: dialog.querySelector("#dialog-tags")
  };
  document.querySelectorAll("[data-project]").forEach((button) => {
    button.addEventListener("click", () => {
      const details = projectDetails[button.dataset.project];
      if (!details) return;
      fields.category.textContent = details.category;
      fields.title.textContent = details.title;
      fields.description.textContent = details.description;
      fields.role.textContent = details.role;
      fields.focus.textContent = details.focus;
      fields.tags.replaceChildren(...details.tags.map((tag) => {
        const chip = document.createElement("span");
        chip.textContent = tag;
        return chip;
      }));
      dialog.showModal();
      document.body.classList.add("dialog-open");
    });
  });
  dialog.addEventListener("close", () => document.body.classList.remove("dialog-open"));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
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
    document.querySelectorAll("a, button, .project-card").forEach((element) => {
      element.addEventListener("pointerenter", () => {
        cursor.classList.add("is-active");
        label.textContent = element.matches(".project-card") ? "VIEW" : "";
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
  initCounters();
  initReveals();
  initIntro();
  initHeroMotion();
  initPointerEffects();
  document.querySelector("#year").textContent = String(new Date().getFullYear());
}

document.addEventListener("DOMContentLoaded", init);
