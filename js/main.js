/* Omar Idrissi — portfolio. Copy lives in `copy` and `projects` (EN + IT). */

const REPOS = {
  olla: "https://github.com/omaridrissii/olla-system",
  junction: "https://github.com/omaridrissii/junction-2026"
};
const OLLA_SLIDES = "https://www.canva.com/design/DAHNSo-fTDQ/P66Uii1axh_viLBkCXtZQw/view";
const JUNCTION_VIDEOS = ["fDdRyTmyP8A", "LbArdQnrQYg"];

const copy = {
  en: {
    skip: "Skip to content",
    "nav.work": "Work", "nav.journey": "Journey", "nav.about": "About", "nav.contact": "Contact",
    "hero.sub": "Greatness from small beginnings. I’m Omar, an engineering student in Trento building full-stack apps, voice agents and robots that work outside the slide deck.",
    "hero.email": "Email me", "hero.work": "See my work",
    "chip.1": "Full-stack apps", "chip.1s": "FastAPI · JS", "chip.2": "Voice agents", "chip.2s": "ElevenLabs",
    "chip.3": "Robotics", "chip.3s": "SO-101 · OpenVINO", "chip.4": "iOS apps", "chip.4s": "SwiftUI",
    "chip.5": "Embedded", "chip.5s": "Arduino · C++",
    "hero.cardA": "Top 3 at Hack The Peak.", "hero.cardAs": "A voice agent for Casavo, built solo in seven hours.",
    "hero.cardB": "30 cum laude in Software Engineering.", "hero.cardBs": "OLLA, a full airport system built with my team.",
    "hero.built": "Where I’ve built", "hero.motto": "Small steps today,<br>bigger things tomorrow.",
    "about.kicker": "Who I am", "about.title": "Small steps,<br>real things.",
    "about.lead": "I learn by building: a robot arm in Finland, a voice agent in seven hours, an airport system with my team and an iOS app I keep polishing.",
    "about.p1": "I’m Omar Idrissi, a Computer, Communication and Electronic Engineering student at the University of Trento, taught in English. I like the part of a project where an idea stops being a slide and starts working: software, hardware or both.",
    "about.p2": "I’d rather start early and improve along the way than wait for the perfect plan. Hackathons are where I test that: different teams, tight deadlines, real hardware and real users on the other end of the line.",
    "about.strong": "Fewer slides, more things that work.",
    "about.f1": "Projects built", "about.f2": "Hackathons", "about.f3": "Languages",
    "work.kicker": "Work", "work.title": "What I build",
    "work.intro": "Four projects I’m proud of, from a university team to a hackathon floor to my own phone.",
    "card.olla": "Flights, check-in, cargo, gates, staff and Stripe payments for a fictional airport. Six role-based dashboards.",
    "card.ollaMeta": "Team · 30L/30", "card.open": "Open",
    "card.junction": "An SO-101 arm picks Duplo bricks, shows every side to a camera and sorts the defective ones.",
    "card.junctionMeta": "Junction 2026 · Intel challenge",
    "card.casavo": "A voice agent that qualifies homeowners, values the property and books a visit with an agent.",
    "card.casavoMeta": "Hack The Peak · Top 3",
    "card.parcel": "Paste a tracking number or a seller’s message: the app finds the carrier and follows the parcel on a map.",
    "card.parcelMeta": "My own iOS app · in progress",
    "work.more": "More builds",
    "more.commute": "Tell it where to go, it plans the trip on a live map",
    "more.morse": "Morse over laser and sound, between two Arduinos",
    "more.hex": "A hexagon color-sort puzzle for phones",
    "journey.kicker": "Journey", "journey.title": "Along<br>the way",
    "t1.date": "Nov 2026 · Espoo", "t1.text": "Intel Physical AI Challenge with team Byte Vinci.", "t.hack": "Hackathon",
    "t2.date": "Sep 2026 · Bolzano", "t2.text": "Solo, seven hours, Casavo’s voice front-desk challenge.",
    "t3.text": "OLLA Airport System, from use cases and UML to a working app.",
    "t4.text": "Team VibeCoders, AI trip planning on a live city map.",
    "t5.date": "Now · Trento", "t5.title": "University of Trento", "t5.text": "Computer, Communication and Electronic Engineering.", "t5.tag": "Student",
    "contact.kicker": "Contact", "contact.pre": "Let’s start", "contact.title": "Got a hard<br>problem?",
    "contact.text": "Internships, projects, a hackathon team that needs one more person. Write to me and tell me what you’re building.",
    "footer.where": "Trento, Italy", "footer.top": "Back to top ↑",
    "sheet.role": "My role", "sheet.outcome": "Outcome", "sheet.code": "View code on GitHub", "sheet.slides": "View the presentation", "sheet.yt": "Watch on YouTube", "sheet.demo": "Demo"
  },
  it: {
    skip: "Vai al contenuto",
    "nav.work": "Lavori", "nav.journey": "Percorso", "nav.about": "Chi sono", "nav.contact": "Contatti",
    "hero.sub": "Le grandi cose nascono da quelle piccole. Sono Omar, studente di ingegneria a Trento: costruisco app full-stack, agenti vocali e robot che funzionano davvero, non solo nelle slide.",
    "hero.email": "Scrivimi", "hero.work": "Guarda i lavori",
    "chip.1": "App full-stack", "chip.1s": "FastAPI · JS", "chip.2": "Agenti vocali", "chip.2s": "ElevenLabs",
    "chip.3": "Robotica", "chip.3s": "SO-101 · OpenVINO", "chip.4": "App iOS", "chip.4s": "SwiftUI",
    "chip.5": "Embedded", "chip.5s": "Arduino · C++",
    "hero.cardA": "Top 3 a Hack The Peak.", "hero.cardAs": "Un agente vocale per Casavo, fatto da solo in sette ore.",
    "hero.cardB": "30 e lode in Software Engineering.", "hero.cardBs": "OLLA, un sistema aeroportuale completo fatto col mio team.",
    "hero.built": "Dove ho costruito", "hero.motto": "Piccoli passi oggi,<br>cose più grandi domani.",
    "about.kicker": "Chi sono", "about.title": "Piccoli passi,<br>cose vere.",
    "about.lead": "Imparo costruendo: un braccio robotico in Finlandia, un agente vocale in sette ore, un sistema aeroportuale col mio team e un’app iOS che continuo a rifinire.",
    "about.p1": "Sono Omar Idrissi, studente di Computer, Communication and Electronic Engineering all’Università di Trento, in inglese. Mi piace il momento in cui un’idea smette di essere una slide e inizia a funzionare: software, hardware o tutti e due.",
    "about.p2": "Preferisco partire subito e migliorare strada facendo, invece di aspettare il piano perfetto. Gli hackathon sono il mio banco di prova: team diversi, scadenze strette, hardware vero e persone vere dall’altra parte.",
    "about.strong": "Meno slide, più cose che funzionano.",
    "about.f1": "Progetti", "about.f2": "Hackathon", "about.f3": "Lingue",
    "work.kicker": "Lavori", "work.title": "Cosa costruisco",
    "work.intro": "Quattro progetti di cui vado fiero: dal team universitario al tavolo di un hackathon, fino al mio telefono.",
    "card.olla": "Voli, check-in, cargo, gate, personale e pagamenti Stripe per un aeroporto immaginario. Sei dashboard, una per ruolo.",
    "card.ollaMeta": "Team · 30L/30", "card.open": "Apri",
    "card.junction": "Un braccio SO-101 prende dei mattoncini Duplo, ne mostra ogni lato a una telecamera e scarta quelli difettosi.",
    "card.junctionMeta": "Junction 2026 · sfida Intel",
    "card.casavo": "Un agente vocale che qualifica chi vuole vendere casa, stima l’immobile e prenota la visita con un agente.",
    "card.casavoMeta": "Hack The Peak · Top 3",
    "card.parcel": "Incolli un numero di tracking o il messaggio del venditore: l’app trova il corriere e segue il pacco sulla mappa.",
    "card.parcelMeta": "La mia app iOS · in sviluppo",
    "work.more": "Altri progetti",
    "more.commute": "Dici dove vuoi andare, pianifica il viaggio su una mappa live",
    "more.morse": "Morse via laser e suono tra due Arduino",
    "more.hex": "Un puzzle di esagoni colorati per smartphone",
    "journey.kicker": "Percorso", "journey.title": "Strada<br>facendo",
    "t1.date": "Nov 2026 · Espoo", "t1.text": "Intel Physical AI Challenge con il team Byte Vinci.", "t.hack": "Hackathon",
    "t2.date": "Set 2026 · Bolzano", "t2.text": "Da solo, sette ore, la sfida del front desk vocale di Casavo.",
    "t3.text": "OLLA Airport System, dai casi d’uso e UML a un’app funzionante.",
    "t4.text": "Team VibeCoders, viaggi pianificati con l’AI su una mappa live.",
    "t5.date": "Oggi · Trento", "t5.title": "Università di Trento", "t5.text": "Computer, Communication and Electronic Engineering.", "t5.tag": "Studente",
    "contact.kicker": "Contatti", "contact.pre": "Iniziamo", "contact.title": "Hai un problema<br>difficile?",
    "contact.text": "Tirocini, progetti, un team di hackathon a cui manca una persona. Scrivimi e raccontami cosa stai costruendo.",
    "footer.where": "Trento, Italia", "footer.top": "Torna su ↑",
    "sheet.role": "Il mio ruolo", "sheet.outcome": "Risultato", "sheet.code": "Vedi il codice su GitHub", "sheet.slides": "Guarda la presentazione", "sheet.yt": "Guarda su YouTube", "sheet.demo": "Demo"
  }
};

const projects = {
  olla: {
    image: "assets/olla-dashboard.jpg", links: [["sheet.code", REPOS.olla], ["sheet.slides", OLLA_SLIDES]],
    tags: ["FastAPI", "Python", "JavaScript", "JWT", "Stripe", "UML", "Figma"],
    en: {
      cat: "University team project · Software Engineering · UniTN", title: "OLLA Airport System",
      desc: "A full-stack airport management web app for the fictional Olla International, built with my team OLLA for the Software Engineering course. It covers the whole airport: passengers, cargo customers, airlines, ground staff, management and admins.",
      points: [
        "Passengers search flights, pick seats on a live seat map, add baggage, pay by card through Stripe, check in online and get a boarding pass.",
        "Business customers get cargo quotes by weight and volume, then book and track shipments.",
        "Airlines manage their fleet and weekly schedules that turn into bookable flights automatically.",
        "Management assigns gates and ground staff and reads reports on passengers, cargo and delays.",
        "FastAPI backend in layers, JWT auth and atomic writes that prevent double-booked seats and gates."
      ],
      role: "Team member across the whole cycle: use cases, user flows, requirements, UML and the Figma interface, then the final documentation.",
      outcome: "Course grade: 30 cum laude."
    },
    it: {
      cat: "Progetto di gruppo · Software Engineering · UniTN", title: "OLLA Airport System",
      desc: "Una web app full-stack per gestire l’aeroporto immaginario Olla International, fatta con il mio team OLLA per il corso di Software Engineering. Copre tutto l’aeroporto: passeggeri, clienti cargo, compagnie aeree, personale di terra, direzione e amministratori.",
      points: [
        "I passeggeri cercano voli, scelgono il posto sulla mappa dei sedili, aggiungono bagagli, pagano con carta tramite Stripe, fanno il check-in online e ricevono la carta d’imbarco.",
        "I clienti business ottengono preventivi cargo per peso e volume, poi prenotano e tracciano le spedizioni.",
        "Le compagnie gestiscono la flotta e gli orari settimanali, che diventano voli prenotabili in automatico.",
        "La direzione assegna gate e personale di terra e consulta report su passeggeri, cargo e ritardi.",
        "Backend FastAPI a livelli, autenticazione JWT e scritture atomiche che evitano posti e gate prenotati due volte."
      ],
      role: "Membro del team su tutto il ciclo: casi d’uso, user flow, requisiti, UML e interfaccia in Figma, poi la documentazione finale.",
      outcome: "Voto del corso: 30 e lode."
    }
  },
  junction: {
    youtube: JUNCTION_VIDEOS, links: [["sheet.code", REPOS.junction], ["sheet.yt", "https://www.youtube.com/watch?v=fDdRyTmyP8A"]],
    tags: ["SO-101", "LeRobot", "Anomalib", "OpenVINO", "RealSense", "Python"],
    en: {
      cat: "Junction 2026 · Espoo, Finland · Intel Physical AI Challenge", title: "Robot inspector",
      desc: "With team Byte Vinci (Luca, Taufge, Andrea and me) I took on Intel’s Physical AI Challenge at Junction. We built a station where an SO-101 robot arm picks Duplo bricks, shows every side to a camera and decides whether each one is defective.",
      points: [
        "Two Intel RealSense D415 depth cameras plus a wrist camera, with locked exposure and white balance.",
        "Anomaly detection with Anomalib: the arm inspects the whole surface and stops at the first defect.",
        "Pick demonstrations recorded by teleoperation to train an ACT policy, exported to OpenVINO for Intel CPU, GPU and NPU.",
        "A web console with one page per step: connect, waypoints, crop, record, train, inspect and sort."
      ],
      role: "Part of a four-person team building the station over the hackathon weekend.",
      outcome: "A working pick, inspect and sort loop on real hardware."
    },
    it: {
      cat: "Junction 2026 · Espoo, Finlandia · Intel Physical AI Challenge", title: "Ispettore robotico",
      desc: "Con il team Byte Vinci (Luca, Taufge, Andrea e io) ho affrontato la Physical AI Challenge di Intel a Junction. Abbiamo costruito una postazione in cui un braccio robotico SO-101 prende dei mattoncini Duplo, ne mostra ogni lato a una telecamera e decide se sono difettosi.",
      points: [
        "Due telecamere di profondità Intel RealSense D415 e una telecamera sul polso, con esposizione e bilanciamento del bianco bloccati.",
        "Anomaly detection con Anomalib: il braccio ispeziona tutta la superficie e si ferma al primo difetto.",
        "Dimostrazioni di presa registrate in teleoperazione per addestrare una policy ACT, esportata in OpenVINO per CPU, GPU e NPU Intel.",
        "Una console web con una pagina per ogni passo: connessione, waypoint, crop, registrazione, training, ispezione e smistamento."
      ],
      role: "Parte di un team di quattro persone che ha costruito la postazione nel weekend dell’hackathon.",
      outcome: "Un ciclo completo di presa, ispezione e smistamento su hardware vero."
    }
  },
  casavo: {
    image: "assets/wall/voice.jpg",
    tags: ["ElevenLabs", "Lovable", "Voice AI", "REST APIs"],
    en: {
      cat: "Hack The Peak 2026 · Museion, Bolzano · Solo", title: "The front desk that never sleeps",
      desc: "Casavo’s challenge at Hack The Peak: a voice agent that answers homeowners who want to sell, at any hour. I entered alone and had seven hours, from 10:00 to the 17:00 submission.",
      points: [
        "A voice agent on ElevenLabs that talks with the homeowner and qualifies the lead.",
        "It values the property and books a visit with a Casavo agent.",
        "It hands a complete dossier to the team through a console and database built on Lovable.",
        "Integrated with Casavo’s simulated backend through its APIs."
      ],
      role: "Everything: conversation design, voice agent, console, integrations and pitch.",
      outcome: "Top 3 overall."
    },
    it: {
      cat: "Hack The Peak 2026 · Museion, Bolzano · Da solo", title: "Il front desk che non dorme mai",
      desc: "La sfida di Casavo a Hack The Peak: un agente vocale che risponde a qualsiasi ora a chi vuole vendere casa. Ho partecipato da solo, con sette ore a disposizione, dalle 10:00 alla consegna delle 17:00.",
      points: [
        "Un agente vocale su ElevenLabs che parla con il proprietario e qualifica il contatto.",
        "Stima il valore dell’immobile e prenota una visita con un agente Casavo.",
        "Consegna al team un dossier completo tramite una console e un database fatti con Lovable.",
        "Integrato con il backend simulato di Casavo tramite le sue API."
      ],
      role: "Tutto: design della conversazione, agente vocale, console, integrazioni e pitch.",
      outcome: "Top 3 assoluto."
    }
  },
  parcelwatch: {
    image: "assets/wall/parcel.jpg",
    tags: ["SwiftUI", "MapKit", "Liquid Glass", "TypeScript", "SQLite"],
    en: {
      cat: "Personal project · iOS app + server", title: "ParcelWatch",
      desc: "Every delivery, in view. An iOS app to follow parcels from any store and carrier in one place: couriers, national posts, cross-border networks and the handoffs between them.",
      points: [
        "Paste a bare tracking number, a whole seller message (Vinted, Subito, Amazon…) or a link: number and carrier are pulled out automatically.",
        "135 carriers recognised on the device, with a confidence score and a manual picker.",
        "A journey map linked to the timeline, built with MapKit and Liquid Glass on iOS 26.",
        "Gmail import that reads shipping emails on the phone, never on a server.",
        "A zero-dependency TypeScript server with 17TRACK integration. Over 150 automated tests."
      ],
      role: "Solo: product, design system, iOS app and backend.",
      outcome: "In active development. The code is private for now."
    },
    it: {
      cat: "Progetto personale · App iOS + server", title: "ParcelWatch",
      desc: "Ogni consegna, sotto controllo. Un’app iOS per seguire in un unico posto i pacchi di qualsiasi negozio e corriere: corrieri, poste nazionali, reti internazionali e i passaggi tra l’uno e l’altro.",
      points: [
        "Incolli un numero di tracking, l’intero messaggio di un venditore (Vinted, Subito, Amazon…) o un link: numero e corriere vengono estratti da soli.",
        "135 corrieri riconosciuti sul dispositivo, con un punteggio di affidabilità e la scelta manuale.",
        "Una mappa del viaggio collegata alla timeline, con MapKit e Liquid Glass su iOS 26.",
        "Import da Gmail che legge le email di spedizione sul telefono, mai su un server.",
        "Un server TypeScript senza dipendenze con integrazione 17TRACK. Oltre 150 test automatici."
      ],
      role: "Da solo: prodotto, design system, app iOS e backend.",
      outcome: "In sviluppo. Per ora il codice è privato."
    }
  },
  commutesync: {
    video: "assets/video/commutesync.mp4", poster: "assets/commutesync-poster.jpg", extra: "assets/commutesync-route.jpg",
    tags: ["AI", "Maps", "Open data", "Hackathon"],
    en: {
      cat: "Hackathon · Rovereto · Team VibeCoders", title: "CommuteSync",
      desc: "Tell it where you want to go in plain words, like “get to the Castello del Buonconsiglio”, and CommuteSync plans the trip on a live map of the city: taxis, parking, bus stops and walking paths, built on public open data.",
      points: [
        "A dark live map with vehicles, parking areas and stops, plus a prompt bar for natural-language requests.",
        "For each destination it compares taxi, car plus parking, urban bus and walking, with door-to-door time and cost.",
        "Each option breaks down into legs, for example drive to a car park, then walk the last stretch."
      ],
      role: "Member of team VibeCoders.", outcome: "Top 10."
    },
    it: {
      cat: "Hackathon · Rovereto · Team VibeCoders", title: "CommuteSync",
      desc: "Scrivi dove vuoi andare a parole, tipo “raggiungere il Castello del Buonconsiglio”, e CommuteSync pianifica il viaggio su una mappa live della città: taxi, parcheggi, fermate del bus e percorsi a piedi, costruita su open data pubblici.",
      points: [
        "Una mappa live scura con veicoli, aree di parcheggio e fermate, più una barra per le richieste in linguaggio naturale.",
        "Per ogni destinazione confronta taxi, auto più parcheggio, bus urbano e a piedi, con tempo porta a porta e costo.",
        "Ogni opzione è divisa in tratte, per esempio in auto fino al parcheggio e poi l’ultimo pezzo a piedi."
      ],
      role: "Membro del team VibeCoders.", outcome: "Top 10."
    }
  },
  morselink: {
    image: "assets/wall/morse.jpg",
    tags: ["C++", "Arduino", "PlatformIO", "DSP"],
    en: {
      cat: "Embedded Software for the IoT · UniTN", title: "MorseLink",
      desc: "A two-channel Morse code link between two Arduino boards. A sentence typed on the PC travels at the same time as laser pulses and as a 2 kHz tone; the receiver decodes both channels and shows the two transcripts side by side.",
      points: [
        "A hardware-independent core library, unit-tested on the PC before it touches a board.",
        "A fixed-point Goertzel detector for the tone and an adaptive decoder that follows the sender’s speed.",
        "Interrupt-driven sampling on an ATmega328P with a lock-free queue between ISR and main loop."
      ],
      role: "Course project: firmware, the shared Morse library and tests.", outcome: "In development: emitter done, receiver decodes both channels."
    },
    it: {
      cat: "Embedded Software for the IoT · UniTN", title: "MorseLink",
      desc: "Un collegamento Morse a due canali tra due schede Arduino. Una frase scritta sul PC viaggia insieme come impulsi laser e come tono a 2 kHz; il ricevitore decodifica entrambi i canali e mostra le due trascrizioni affiancate.",
      points: [
        "Una libreria di base indipendente dall’hardware, testata sul PC prima di finire su una scheda.",
        "Un rilevatore Goertzel in virgola fissa per il tono e un decoder adattivo che segue la velocità di chi trasmette.",
        "Campionamento a interrupt su ATmega328P con una coda lock-free tra ISR e loop principale."
      ],
      role: "Progetto del corso: firmware, libreria Morse condivisa e test.", outcome: "In sviluppo: emettitore completo, il ricevitore decodifica entrambi i canali."
    }
  },
  hexsort: {
    image: "assets/wall/hex.jpg",
    tags: ["Unity", "C#", "Mobile"],
    en: { cat: "Mobile game · Unity 6", title: "HexSortPuzzle", desc: "A hexagon color-sort puzzle for phones: stack, move and merge tiles until the board clicks into place. A side project to learn Unity and game feel.", points: [], role: "Solo: game design and Unity build.", outcome: "Prototype in progress." },
    it: { cat: "Gioco mobile · Unity 6", title: "HexSortPuzzle", desc: "Un puzzle di esagoni colorati per smartphone: impili, sposti e unisci le tessere finché la griglia non torna in ordine. Un progetto parallelo per imparare Unity e la sensazione di gioco.", points: [], role: "Da solo: game design e sviluppo in Unity.", outcome: "Prototipo in corso." }
  }
};

/* ---------- Setup ---------- */
const root = document.documentElement;
const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
const hasGsap = () => window.gsap && window.ScrollTrigger;
if (reduced) root.classList.add("reduced");
let lang = (() => {
  try { const saved = localStorage.getItem("lang"); if (saved) return saved; } catch (e) {}
  return (navigator.language || "en").toLowerCase().startsWith("it") ? "it" : "en";
})();
let litTriggers = [];

/* ---------- i18n ---------- */
function splitWords(el) {
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === 3) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) frag.append(part);
          else { const s = document.createElement("span"); s.className = "w"; s.textContent = part; frag.append(s); }
        });
        child.replaceWith(frag);
      } else if (child.nodeType === 1 && child.tagName !== "BR") walk(child);
    });
  };
  walk(el);
}

function applyLang(next) {
  lang = next;
  const dict = copy[lang];
  root.lang = lang;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const v = dict[el.dataset.i18n];
    if (v !== undefined) el.innerHTML = v;
  });
  document.querySelectorAll(".nav__lang span").forEach((s) => s.classList.toggle("is-on", s.dataset.lang === lang));
  document.querySelectorAll(".lit, .lit-words").forEach(splitWords);
  try { localStorage.setItem("lang", lang); } catch (e) {}
  initLit();
}

/* ---------- Scroll-lit headings ---------- */
function initLit() {
  litTriggers.forEach((t) => t.kill());
  litTriggers = [];
  if (reduced || !hasGsap()) {
    document.querySelectorAll(".lit .w, .lit-words .w").forEach((w) => { w.style.opacity = 1; });
    return;
  }
  document.querySelectorAll(".lit, .lit-words").forEach((el) => {
    const words = el.querySelectorAll(".w");
    const tween = gsap.fromTo(words, { opacity: .14 }, {
      opacity: 1, ease: "none", stagger: .1,
      scrollTrigger: { trigger: el, start: "top 85%", end: el.classList.contains("lit") ? "bottom 55%" : "bottom 60%", scrub: .4 }
    });
    litTriggers.push(tween.scrollTrigger);
  });
  ScrollTrigger.refresh();
}

/* ---------- Smooth scroll ---------- */
let lenis = null;
function initScroll() {
  if (reduced || !window.Lenis) return;
  lenis = new Lenis({ duration: 1.15, smoothWheel: true });
  if (hasGsap()) {
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((t) => lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else {
    const raf = (t) => { lenis.raf(t); requestAnimationFrame(raf); };
    requestAnimationFrame(raf);
  }
  document.querySelectorAll('a[href^="#"]').forEach((a) => a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id === "#top" ? 0 : document.querySelector(id);
    if (target === null) return;
    e.preventDefault();
    lenis.scrollTo(target, { offset: id === "#top" ? 0 : -20 });
  }));
}

/* ---------- Intro ---------- */
function initIntro() {
  const loader = document.querySelector(".loader");
  if (reduced || !hasGsap()) { loader.remove(); return; }
  document.body.classList.add("no-scroll");
  lenis && lenis.stop();
  const tl = gsap.timeline({ defaults: { ease: "power4.out" }, onComplete: () => {
    document.body.classList.remove("no-scroll");
    lenis && lenis.start();
  } });
  tl.to(".loader__word", { clipPath: "inset(0 0% 0 0)", duration: .7, ease: "power3.inOut" })
    .to(".loader__dot", { scale: 3, duration: .3, ease: "power2.in" }, "-=.1")
    .to(".loader", { yPercent: -100, duration: .8, ease: "power4.inOut" })
    .add(() => loader.remove())
    .from(".line__in", { yPercent: 110, duration: 1.1, stagger: .1 }, "-=.45")
    .from(".hero__sub, .hero__cta", { y: 24, opacity: 0, duration: .9, stagger: .08 }, "-=.8")
    .from(".hero__photo", { y: 80, opacity: 0, duration: 1.3 }, "-=1")
    .from(".wire", { strokeDashoffset: 400, opacity: 0, duration: 1.4, ease: "power2.out" }, "-=1")
    .from(".glass--left", { x: -60, opacity: 0, duration: 1 }, "-=1.1")
    .from(".glass--right", { x: 60, opacity: 0, duration: 1 }, "-=.9")
    .from(".float-shot", { scale: .6, opacity: 0, duration: .9, stagger: .1 }, "-=.9")
    .from(".hero__chips, .hero__foot", { opacity: 0, y: 20, duration: .8 }, "-=.7");
}

/* ---------- Hero motion ---------- */
function initHero() {
  if (reduced || !hasGsap()) return;
  gsap.to(".glass--left", { y: -14, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.to(".glass--right", { y: 14, duration: 3.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
  gsap.utils.toArray(".float-shot").forEach((el, i) => gsap.to(el, { y: i % 2 ? 10 : -10, duration: 2.6 + i * .4, ease: "sine.inOut", yoyo: true, repeat: -1 }));
  gsap.to(".hero__title", { yPercent: -30, opacity: .2, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  gsap.to(".hero__photo", { yPercent: 8, ease: "none", scrollTrigger: { trigger: ".hero", start: "top top", end: "bottom top", scrub: true } });
  if (fine) {
    const layers = [[".glass--left", 18], [".glass--right", -18], [".float-shot--a", 26], [".float-shot--b", -26], [".float-shot--c", 14]];
    const setters = layers.map(([sel, d]) => ({ x: gsap.quickTo(sel, "x", { duration: .9, ease: "power3" }), d }));
    window.addEventListener("pointermove", (e) => {
      const nx = e.clientX / innerWidth - .5;
      setters.forEach(({ x, d }) => x(nx * d));
    }, { passive: true });
  }
}

/* ---------- Work wall ---------- */
function initWall() {
  const rows = document.querySelectorAll(".wall__row");
  if (!rows.length) return;
  if (reduced || !hasGsap()) return;
  rows.forEach((row) => {
    const dir = Number(row.dataset.dir);
    const loop = gsap.fromTo(row, { xPercent: dir < 0 ? 0 : -50 }, { xPercent: dir < 0 ? -50 : 0, duration: 60, ease: "none", repeat: -1 });
    ScrollTrigger.create({
      trigger: ".wall", start: "top bottom", end: "bottom top",
      onUpdate: (self) => gsap.to(loop, { timeScale: 1 + Math.min(Math.abs(self.getVelocity()) / 300, 6), duration: .2, overwrite: true, onComplete: () => gsap.to(loop, { timeScale: 1, duration: 1 }) })
    });
  });
}

/* ---------- Reveals & counters ---------- */
function initReveals() {
  if (reduced || !hasGsap()) return;
  gsap.utils.toArray(".card, .more__row, .timeline li, .photo, .about__text > *").forEach((el) => {
    gsap.from(el, { y: 40, opacity: 0, duration: 1, ease: "power3.out", scrollTrigger: { trigger: el, start: "top 90%", once: true } });
  });
  gsap.utils.toArray(".card__media img").forEach((img) => {
    gsap.fromTo(img, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: img, start: "top bottom", end: "bottom top", scrub: true } });
  });
  document.querySelectorAll("[data-count]").forEach((el) => {
    const n = { v: 0 };
    el.textContent = "0";
    gsap.to(n, { v: Number(el.dataset.count), duration: 1.4, ease: "power2.out", snap: { v: 1 }, scrollTrigger: { trigger: el, start: "top 90%", once: true }, onUpdate: () => { el.textContent = n.v; } });
  });
  gsap.fromTo(".footer__big", { xPercent: 4 }, { xPercent: -4, ease: "none", scrollTrigger: { trigger: ".footer", start: "top bottom", end: "bottom bottom", scrub: true } });
}

/* ---------- Nav ---------- */
function initNav() {
  const nav = document.querySelector(".nav");
  const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 30);
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  document.querySelectorAll(".nav__lang").forEach((b) => b.addEventListener("click", () => applyLang(lang === "en" ? "it" : "en")));
  const burger = document.querySelector(".nav__burger");
  const menu = document.querySelector("#mobile-menu");
  const setMenu = (open) => {
    burger.setAttribute("aria-expanded", String(open));
    burger.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    menu.hidden = !open;
    document.body.classList.toggle("no-scroll", open);
    open ? lenis && lenis.stop() : lenis && lenis.start();
  };
  burger.addEventListener("click", () => setMenu(burger.getAttribute("aria-expanded") !== "true"));
  menu.querySelectorAll("a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) setMenu(false); });
}

/* ---------- Project sheet ---------- */
function initSheet() {
  const sheet = document.querySelector("#sheet");
  const $ = (s) => sheet.querySelector(s);
  const el = (tag, text, cls) => { const e = document.createElement(tag); e.textContent = text; if (cls) e.className = cls; return e; };
  let trigger = null;
  const open = (key, from) => {
    const p = projects[key];
    if (!p) return;
    const t = p[lang];
    trigger = from;
    $("#sheet-cat").textContent = t.cat;
    $("#sheet-title").textContent = t.title;
    $("#sheet-desc").textContent = t.desc;
    $("#sheet-role").textContent = t.role;
    $("#sheet-outcome").textContent = t.outcome;
    $("#sheet-points").replaceChildren(...t.points.map((x) => el("li", x)));
    $("#sheet-tags").replaceChildren(...p.tags.map((x) => el("span", x)));
    const media = $("#sheet-media");
    media.replaceChildren();
    media.className = "sheet__media";
    if (p.youtube) {
      media.classList.add("sheet__media--videos");
      p.youtube.forEach((id) => {
        const f = document.createElement("iframe");
        f.src = `https://www.youtube-nocookie.com/embed/${id}?rel=0&modestbranding=1`;
        f.title = `${t.title} — ${copy[lang]["sheet.demo"]}`;
        f.allow = "accelerometer; encrypted-media; gyroscope; picture-in-picture; fullscreen";
        f.loading = "lazy"; f.allowFullscreen = true;
        media.append(f);
      });
    } else if (p.video) {
      const v = document.createElement("video");
      Object.assign(v, { src: p.video, poster: p.poster || "", muted: true, loop: true, playsInline: true, autoplay: !reduced, controls: reduced });
      v.setAttribute("aria-label", t.title);
      media.append(v);
      if (!reduced) v.play().catch(() => { v.controls = true; });
    } else if (p.image) {
      const img = document.createElement("img");
      img.src = p.image; img.alt = t.title;
      media.append(img);
    }
    media.hidden = !media.children.length;
    const extra = $("#sheet-extra");
    extra.hidden = !p.extra;
    if (p.extra) { extra.querySelector("img").src = p.extra; extra.querySelector("img").alt = t.title; }
    const links = $("#sheet-links");
    links.replaceChildren(...(p.links || []).map(([key, href], i) => {
      const a = el("a", copy[lang][key], i ? "pill pill--dark" : "pill pill--light");
      a.href = href; a.target = "_blank"; a.rel = "noopener";
      a.append(el("span", "↗", "pill__arrow"));
      return a;
    }));
    sheet.showModal();
    sheet.scrollTop = 0;
    lenis && lenis.stop();
  };
  document.querySelectorAll("[data-project]").forEach((b) => b.addEventListener("click", () => open(b.dataset.project, b)));
  $(".sheet__close").addEventListener("click", () => sheet.close());
  sheet.addEventListener("click", (e) => { if (e.target === sheet) sheet.close(); });
  sheet.addEventListener("close", () => { $("#sheet-media").replaceChildren(); lenis && lenis.start(); trigger && trigger.focus({ preventScroll: true }); });
}

/* ---------- Magnetic buttons ---------- */
function initMagnetic() {
  if (!fine || reduced) return;
  document.querySelectorAll(".pill").forEach((b) => {
    b.addEventListener("pointermove", (e) => {
      const r = b.getBoundingClientRect();
      b.style.transform = `translate(${(e.clientX - r.left - r.width / 2) * .15}px, ${(e.clientY - r.top - r.height / 2) * .25}px)`;
    });
    b.addEventListener("pointerleave", () => { b.style.transform = ""; });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (hasGsap()) gsap.registerPlugin(ScrollTrigger);
  document.querySelector("#year").textContent = new Date().getFullYear();
  initScroll();
  applyLang(lang);
  initNav();
  initSheet();
  initIntro();
  initHero();
  initWall();
  initReveals();
  initMagnetic();
});
