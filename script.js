/* =========================================================
   ALL YOUR CONTENT LIVES HERE.
   Edit this object to update the site. No HTML needed.
   Anything marked TODO still needs your real info.
   ========================================================= */

const DATA = {
  email: "ldhawan@torontomu.ca",
  resume: "assets/Lakshya_Dhawan.pdf", // your resume PDF in /assets
  links: [
    { label: "LinkedIn", url: "https://www.linkedin.com/in/lakshya-dhawan" },
    { label: "GitHub",   url: "https://github.com/LakshyaDh" },
    { label: "Resume",   url: "assets/Lakshya_Dhawan.pdf" },
  ],

  heroSub:
    "Third-year aerospace engineering student at TMU with a minor in Finance. " +
    "Technical Lead at the <strong>Metropolitan Aerospace Rocket Society</strong>. " +
    "Looking for an <strong>8 to 16 month engineering co-op</strong> starting in 2027.",

  stats: [
    { num: "1st",  txt: "Out of 30 teams, CASI Beyond Earth" },
    { num: "3rd",  txt: "Consulting case, Metropolitan Engineering Competition" },
    { num: "3.54", txt: "GPA out of 4.33, Dean's List" },
    { num: "100+", txt: "Students mentored at MARS" },
  ],

  about: [
    "I'm a third-year Aerospace Engineering student at Toronto Metropolitan University, minoring in Finance. I've made the Dean's List while working part-time through school.",
    "Most of my time outside class goes into the Metropolitan Aerospace Rocket Society, where I review designs at PDRs, help 100+ students through fabrication, and run launch days. On my own and in class I've built a G-class rocket, a four-legged walking robot, and worked on a flight simulator physics engine in MATLAB and Simulink.",
    "The finance side shows up too. As VP Finance of the Aerospace Course Union I manage a $10,000 budget, and on our winning CASI team I built the budget forecast and risk analysis. I like knowing what something costs, not just how it works.",
  ],

  facts: [
    ["Based in",   "Toronto, ON"],
    ["Studying",   "BEng Aerospace, TMU ('29)"],
    ["Minor",      "Finance"],
    ["GPA",        "3.54 / 4.33, Dean's List"],
    ["Seeking",    "8 to 16 month co-op, 2027"],
    ["Languages",  "English, French (fluent), Hindi"],
  ],

  experience: [
    {
      role: "Technical Lead",
      org: "Metropolitan Aerospace Rocket Society (MARS)",
      date: "Apr 2026 to Present",
      current: true,
      points: [
        "Joined MARS as a competitor in Jan 2025 and became Technical Lead, under the technical director, in Apr 2026.",
        "Guide teams through the rocket design cycle and review CAD and structural design at PDRs.",
        "Mentor 100+ students during fabrication, helping fix design problems so subsystems stay on schedule.",
        "Coordinate test flights and launch day logistics, and enforce range safety rules.",
      ],
    },
    {
      role: "VP Finance",
      org: "Aerospace Course Union",
      date: "Apr 2026 to Present",
      current: true,
      points: [
        "Manage a $10,000 operating budget across club events, initiatives and student resources.",
        "Handle reimbursement requests in Jira and keep the financial ledgers up to date.",
        "Present funding proposals to university bodies to secure money for upcoming projects.",
      ],
    },
    {
      role: "Pharmacy Assistant",
      org: "Sunny Meadow Pharmacy",
      date: "May 2025 to Present",
      current: true,
      points: [
        "Prepare 200+ prescriptions a day, following strict accuracy and safety standards.",
        "Manage inventory for 300+ products, adjusting stock levels and tracking down discrepancies.",
      ],
    },
    {
      role: "Tutor",
      org: "Megamind Learning Centre",
      date: "Jun 2024 to May 2025",
      points: [
        "Tutored 100+ elementary and high school students in math and science, one-on-one and in groups.",
        "Adapted my teaching to different learning styles to help students understand the material.",
      ],
    },
  ],

  // cat must match one of the filters
  filters: ["All", "Design & Build", "Simulation & Code", "Competitions", "Coursework"],
  /* Each project can have:
     id         short unique name (used in the URL, e.g. #glider)
     images     list of { src, caption } — put files in /assets
     details    longer paragraphs shown in the popup
     highlights bullet points shown in the popup
     role       what YOU did (shown in the popup)
     links      list of { label, url } e.g. a report PDF or video
  */
  projects: [
    {
      id: "glider",
      title: "Glider",
      cat: "Design & Build",
      date: "Fall 2026",
      status: "In progress",
      role: "Manufacturing design",
      images: [], // e.g. [{ src: "assets/glider-fuselage.png", caption: "Fuselage CAD" }]
      desc: "AER507 group project to design and build a glider. I own the manufacturing design and I'm modelling the fuselage in CAD.",
      details: [
        "Group project for AER507 Materials and Manufacturing. Each member owns a section of the design, and mine is the manufacturing design: how each part gets made and put together.",
        "Right now I'm modelling the fuselage in CAD. TODO: add the material, process and any numbers once they're set.",
      ],
      highlights: [
        "Own the manufacturing design section of the project",
        "Modelling the fuselage in CAD",
      ],
      tags: ["CAD", "Manufacturing", "Teamwork"],
      links: [],
    },
    {
      id: "drone",
      title: "Drone with Multispectral Payload",
      cat: "Design & Build",
      date: "2027",
      status: "Planned",
      role: "Solo build",
      images: [],
      desc: "Next build: a drone first, then a multispectral camera payload to capture NDVI imagery for vegetation health mapping.",
      details: [
        "The plan is to get a reliable drone flying first, then add a multispectral camera as a payload.",
        "With that camera the drone can capture NDVI images, which show how healthy crops and vegetation are from the air.",
      ],
      highlights: [
        "Phase 1: build and fly the drone",
        "Phase 2: integrate a multispectral (NDVI) camera payload",
      ],
      tags: ["UAV", "Payload integration", "NDVI"],
      links: [],
    },
    {
      id: "rocket",
      title: "G-Class Model Rocket",
      cat: "Design & Build",
      date: "Jan to Apr 2025",
      status: "Complete",
      role: "Design, build and launch",
      images: [],
      desc: "Designed, built and launched a G-class rocket. Used OpenRocket to simulate the flight, check stability and set the parachute deployment altitude.",
      details: [
        "I took it from early concepts all the way to launch day, building it with hand and power tools.",
        "Before building, I used OpenRocket to simulate the flight path, check that the rocket was stable, and pick the altitude for the parachute to deploy.",
      ],
      highlights: [
        "Designed, built and launched a G-class rocket",
        "Simulated the flight path and stability in OpenRocket",
        "Set the parachute deployment altitude from the simulation",
      ],
      tags: ["OpenRocket", "Fabrication", "Flight test"],
      links: [],
    },
    {
      id: "walking-robot",
      title: "Four-Legged Walking Robot",
      cat: "Design & Build",
      date: "Mar to Apr 2026",
      status: "Complete",
      role: "Leg linkage and motor design",
      images: [],
      desc: "Designed the leg linkages and motor setup, built the robot with hand and power tools, and modelled joint velocities in MATLAB.",
      details: [
        "A motor-powered robot that walks on four legs. I designed the leg linkages and how the motors drive them, then built and assembled it by hand.",
        "I used MATLAB to model the joint velocities and check that the step path worked before and during the build.",
      ],
      highlights: [
        "Designed the leg linkages and motor setup",
        "Built and assembled it with hand and power tools",
        "Modelled joint velocities and the step path in MATLAB",
      ],
      tags: ["Mechanisms", "MATLAB", "Assembly"],
      links: [],
    },
    {
      id: "gearbox",
      title: "Gearbox Reverse Engineering",
      cat: "Design & Build",
      date: "Jan to Mar 2026",
      status: "Complete",
      role: "CAD and redesign",
      images: [],
      desc: "Took apart a gearbox, modelled every part and the full assembly in Fusion 360, and redesigned the casing to be cheaper to make.",
      details: [
        "I took a gearbox apart and modelled every part, plus the full assembly, in Fusion 360.",
        "Then I redesigned the casing so it would be cheaper to manufacture, while keeping the original gear ratios.",
      ],
      highlights: [
        "Modelled every part and the full assembly in Fusion 360",
        "Redesigned the casing for lower manufacturing cost",
        "Kept the original gear ratios",
      ],
      tags: ["Fusion 360", "DFM", "Assembly"],
      links: [],
    },
    {
      id: "flight-sim",
      title: "Flight Simulator Physics Engine",
      cat: "Simulation & Code",
      date: "Mar to Apr 2026",
      status: "Complete",
      role: "Flight dynamics model",
      images: [],
      desc: "Worked on a flight dynamics model in MATLAB and Simulink, connected to FlightGear and a joystick so the aircraft could be flown in real time.",
      details: [
        "I worked on a flight dynamics model in MATLAB and Simulink that calculates the aerodynamic forces on the aircraft.",
        "We connected the model to FlightGear and a joystick, so you could actually fly the aircraft in real time.",
      ],
      highlights: [
        "Built aerodynamic force calculations in MATLAB and Simulink",
        "Linked the model to FlightGear and a joystick for real-time flying",
      ],
      tags: ["MATLAB", "Simulink", "FlightGear"],
      links: [],
    },
    {
      id: "hackathon",
      title: "Lunaris Hackathon Web App",
      cat: "Simulation & Code",
      date: "Mar 2026",
      status: "Complete",
      role: "Front end",
      images: [],
      desc: "Team web app built at Hack the Case that shows users which events their network is attending. I coded the front end.",
      details: [
        "Built at the Lunaris Hackathon (Hack the Case). Our team made a web app that shows users which events people in their network are going to.",
        "I coded the front end in HTML.",
      ],
      highlights: ["Coded the front end in HTML", "Built and shipped with a team in one event"],
      tags: ["HTML", "Front end", "Teamwork"],
      links: [],
    },
    {
      id: "obby-worlds",
      title: "Obby Worlds (Roblox)",
      cat: "Simulation & Code",
      date: "2026",
      status: "In progress",
      role: "Solo developer",
      images: [],
      desc: "A kids' obstacle course game with three worlds: Candy Land, Lava Castle and Outer Space, plus a shop, pets, trails, daily rewards and badges.",
      details: [
        "An obby (obstacle course) game for kids, built in Roblox Studio. It has three worlds: Candy Land, Lava Castle and Outer Space.",
        "Players can buy pets and trails in a shop, collect daily rewards and earn badges.",
      ],
      highlights: ["Three themed worlds", "Shop, pets, trails, daily rewards and badges"],
      tags: ["Roblox Studio", "Luau", "Game design"],
      links: [],
    },
    {
      id: "casi",
      title: "CASI Beyond Earth, 1st of 30",
      cat: "Competitions",
      date: "Mar 2026",
      status: "Complete",
      role: "Schedule, budget and risk",
      images: [],
      desc: "Planned the schedule, built the budget forecast and ran the risk analysis for our mission concept, then pitched it to CASI judges.",
      details: [
        "Canadian Aeronautics and Space Institute's Beyond Earth competition. Our team placed 1st out of 30.",
        "I planned the project schedule, built the budget forecast and ran the risk analysis for our mission concept in Excel. We pitched both the technical solution and the business case to the judges.",
      ],
      highlights: [
        "1st place out of 30 teams",
        "Built the schedule, budget forecast and risk analysis",
        "Pitched the technical solution and business case",
      ],
      tags: ["Mission design", "Excel", "Pitching"],
      links: [],
    },
    {
      id: "mec",
      title: "Metropolitan Engineering Competition, 3rd",
      cat: "Competitions",
      date: "Nov 2026",
      status: "Complete",
      role: "Team member",
      images: [],
      desc: "Consulting case. Analyzed a client problem with my team under a strict time limit and presented our recommendation to industry judges.",
      details: [
        "Consulting case at the Metropolitan Engineering Competition. We placed 3rd.",
        "Our team analyzed a client case under a strict time limit, then presented our recommendation and business case to a panel of industry judges. TODO: add what the case was about.",
      ],
      highlights: ["3rd place", "Presented to industry judges"],
      tags: ["Consulting", "Teamwork", "Presenting"],
      links: [],
    },
    {
      id: "photoelastic",
      title: "Photoelastic Coating Calibration",
      cat: "Coursework",
      date: "Fall 2026",
      status: "Complete",
      role: "Group lab",
      images: [],
      desc: "AER520 Stress Analysis lab. Calibrated a photoelastic coating and used the fringe patterns to measure strain, then compared with theory.",
      details: [
        "Lab for AER520 Stress Analysis, done in a group of three.",
        "We calibrated a photoelastic coating and used the fringe patterns to measure strain, then compared the results with theory.",
      ],
      highlights: ["Calibrated a photoelastic coating", "Compared measured strain with theory"],
      tags: ["Stress analysis", "Experimental", "Lab report"],
      links: [],
    },
    {
      id: "materials-labs",
      title: "Hardness Testing & Heat Treatment",
      cat: "Coursework",
      date: "Fall 2026",
      status: "Complete",
      role: "Lab work and reports",
      images: [],
      desc: "AER507 Materials and Manufacturing labs. Measured hardness and looked at how heat treatment changes the properties of metals.",
      details: [
        "Two labs for AER507 Materials and Manufacturing.",
        "In the first we ran hardness tests. In the second we looked at how heat treatment changes the properties of metals.",
      ],
      highlights: ["Hardness testing", "Heat treatment effects on metals"],
      tags: ["Materials", "Lab testing", "Data analysis"],
      links: [],
    },
  ],

  education: [
    {
      deg: "Bachelor of Engineering, Aerospace",
      school: "Toronto Metropolitan University",
      date: "Sep 2024 to Expected Apr 2029",
      current: true,
      points: [
        ["GPA", "3.54 / 4.33"],
        ["Minor", "Finance"],
        ["Dean's List", "Fall 2024, Winter 2025"],
      ],
    },
  ],

  coursework: [
    ["AER504", "Aerodynamics"],
    ["", "Flight Mechanics"],
    ["AER520", "Stress Analysis"],
    ["AER507", "Materials & Manufacturing"],
    ["MTH510", "Numerical Methods"],
    ["", "Dynamics"],
    ["", "Engineering Economics"],
    ["", "Statistics"],
    ["FIN300", "Managerial Finance"],
    ["", "Financial Accounting"],
  ],

  awards: [
    { icon: "1", title: "1st Place out of 30 Teams, CASI Beyond Earth", meta: "Canadian Aeronautics and Space Institute · Mar 2026" },
    { icon: "3", title: "3rd Place, Consulting Case", meta: "Metropolitan Engineering Competition · Nov 2026" },
    { icon: "★", title: "Dean's List", meta: "TMU · Fall 2024, Winter 2025" },
    { icon: "→", title: "SOLIDWORKS CSWA", meta: "In progress" },
    { icon: "○", title: "SOLIDWORKS CSWP", meta: "Planned" },
  ],

  skills: [
    {
      title: "Design & CAD",
      blurb: "Modelling, assemblies and design tools.",
      items: ["CATIA", "Fusion 360", "SOLIDWORKS (CSWA prep)", "OpenRocket", "XFLR5", "Bambu Studio"],
    },
    {
      title: "Programming & Simulation",
      blurb: "From flight dynamics to the web.",
      items: ["MATLAB", "Simulink", "Python", "C", "HTML", "FlightGear"],
    },
    {
      title: "Hands-on",
      blurb: "I like building the thing, not just drawing it.",
      items: ["Hand & power tools", "Mechanical assembly", "Fabrication", "3D printing", "Flight testing"],
    },
    {
      title: "Tools & Business",
      blurb: "The finance minor and club work.",
      items: ["Excel", "Budgeting", "Risk analysis", "Jira", "MS Office", "LaTeX"],
    },
  ],

  nowUpdated: "Last updated: November 2026",
  now: [
    ["CADing our glider's fuselage", "I own the manufacturing design for our AER507 group project."],
    ["Planning a drone build", "The multispectral camera payload comes after it flies."],
    ["Studying for the SOLIDWORKS CSWA", "Then going after the CSWP."],
    ["Applying for 2027 co-ops", "Aerospace, manufacturing and design roles in Ontario."],
    ["Getting better at Python", "Using it for numerical methods and side projects."],
  ],

  // TODO: swap in your actual hobbies
  beyond: [
    { title: "Rocketry", text: "Started with my own G-class rocket. Now I help 100+ students build and fly theirs at MARS." },
    { title: "Languages", text: "I speak English, French (fluent) and Hindi." },
    { title: "Teaching", text: "Spent a year tutoring 100+ students in math and science, and still enjoy explaining things." },
  ],
};

/* =========================================================
   RENDERING (you shouldn't need to touch this)
   ========================================================= */

const $ = (s) => document.querySelector(s);
const el = (tag, cls, html) => {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (html !== undefined) n.innerHTML = html;
  return n;
};

// Hero + resume
$("#heroSub").innerHTML = DATA.heroSub;
$("#resumeBtn").href = DATA.resume;
DATA.stats.forEach((s) =>
  $("#stats").append(el("li", "", `<div class="stats__num">${s.num}</div><div class="stats__txt">${s.txt}</div>`))
);

// About
DATA.about.forEach((p) => $("#aboutBody").append(el("p", "", p)));
DATA.facts.forEach(([k, v]) => $("#facts").append(el("div", "", `<dt>${k}</dt><dd>${v}</dd>`)));

// Experience
DATA.experience.forEach((x) => {
  const li = el("li", "reveal");
  li.innerHTML = `
    <div class="tl__date">${x.date}${x.current ? '<br><span class="tl__now">Current</span>' : ""}</div>
    <div>
      <div class="tl__role">${x.role}</div>
      <div class="tl__org">${x.org}</div>
      <ul class="tl__points">${x.points.map((p) => `<li>${p}</li>`).join("")}</ul>
    </div>`;
  $("#timeline").append(li);
});

// Projects + filters
DATA.filters.forEach((f, i) => {
  const b = el("button", "filter" + (i === 0 ? " is-active" : ""), f);
  b.onclick = () => {
    document.querySelectorAll(".filter").forEach((x) => x.classList.remove("is-active"));
    b.classList.add("is-active");
    document.querySelectorAll(".card").forEach((c) =>
      c.classList.toggle("is-hidden", f !== "All" && c.dataset.cat !== f)
    );
  };
  $("#filters").append(b);
});

DATA.projects.forEach((p, i) => {
  const card = el("article", "card reveal");
  card.dataset.cat = p.cat;
  card.tabIndex = 0;
  card.setAttribute("role", "button");
  card.setAttribute("aria-label", `Open ${p.title}`);
  card.onclick = () => openProject(i);
  card.onkeydown = (e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(i); } };
  const num = String(i + 1).padStart(2, "0");
  const cover = (p.images && p.images[0]) ? p.images[0].src : p.img;
  const media = cover
    ? `<img src="${cover}" alt="${p.title}" loading="lazy">`
    : `<div class="card__ph"><span>${num}</span></div>`;
  card.innerHTML = `
    <div class="card__media">${media}<span class="card__status" data-s="${p.status}">${p.status}</span></div>
    <div class="card__body">
      <div class="card__meta"><span class="card__cat">${p.cat}</span><span class="card__cat">${p.date || ""}</span></div>
      <h3 class="card__title">${p.title}</h3>
      <p class="card__desc">${p.desc}</p>
      <div class="card__tags">${p.tags.map((t) => `<span>${t}</span>`).join("")}</div>
      <span class="card__more">View details →</span>
    </div>`;
  $("#projectGrid").append(card);
});

// Education
DATA.education.forEach((e) =>
  $("#eduList").append(
    el("div", "edu__card reveal" + (e.current ? " is-current" : ""), `
      <div class="edu__date">${e.date}</div>
      <div class="edu__deg">${e.deg}</div>
      <div class="edu__school">${e.school}</div>
      ${e.points ? `<ul class="edu__points">${e.points.map(([k, v]) => `<li><b>${k}</b>${v}</li>`).join("")}</ul>` : ""}`)
  )
);
DATA.coursework.forEach(([c, n]) => $("#coursework").append(el("li", "", `${c ? `<b>${c}</b>` : ""}${n}`)));

// Awards
DATA.awards.forEach((a) =>
  $("#awardList").append(
    el("li", "reveal", `<div class="award__icon">${a.icon}</div><div><div class="award__title">${a.title}</div><div class="award__meta">${a.meta}</div></div>`)
  )
);

// Skills
DATA.skills.forEach((s) =>
  $("#skillGroups").append(
    el("div", "skill reveal", `<h3>${s.title}</h3><p>${s.blurb}</p><ul>${s.items.map((i) => `<li>${i}</li>`).join("")}</ul>`)
  )
);

// Now
$("#nowUpdated").textContent = DATA.nowUpdated;
DATA.now.forEach(([t, sub]) =>
  $("#nowList").append(el("li", "", `<span class="now__dot"></span><div>${t}<span class="muted">${sub}</span></div>`))
);

// Beyond
DATA.beyond.forEach((b) =>
  $("#beyondGrid").append(el("div", "beyond__item reveal", `<h3>${b.title}</h3><p>${b.text}</p>`))
);

// Contact
$("#contactEmail").textContent = DATA.email;
$("#contactEmail").href = `mailto:${DATA.email}`;
DATA.links.forEach((l) =>
  $("#contactLinks").append(el("li", "", `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`))
);
$("#year").textContent = new Date().getFullYear();

/* ---------- Interactions ---------- */

// Nav background on scroll
const nav = $("#nav");
const onScroll = () => nav.classList.toggle("is-scrolled", window.scrollY > 20);
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

// Mobile menu
$("#navToggle").onclick = () => nav.classList.toggle("is-open");
document.querySelectorAll(".nav__links a").forEach((a) => (a.onclick = () => nav.classList.remove("is-open")));

// Highlight current section in nav
const links = [...document.querySelectorAll(".nav__links a")];
const spy = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        links.forEach((l) => l.classList.toggle("is-active", l.getAttribute("href") === `#${e.target.id}`));
      }
    }),
  { rootMargin: "-45% 0px -50% 0px" }
);
document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

// Reveal on scroll
const io = new IntersectionObserver(
  (entries) =>
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("is-in");
        io.unobserve(e.target);
      }
    }),
  { threshold: 0.12 }
);
document.querySelectorAll(".reveal").forEach((n) => io.observe(n));

/* ---------- Project popup ---------- */
const modal = $("#modal");
let current = 0, slide = 0;

function renderSlides(p) {
  const imgs = p.images || [];
  const stage = $("#mStage"), thumbs = $("#mThumbs");
  if (!imgs.length) {
    stage.innerHTML = `<div class="modal__ph"><span>${String(current + 1).padStart(2, "0")}</span><p>Photos coming soon</p></div>`;
    thumbs.innerHTML = "";
    $("#mPrev").hidden = $("#mNext").hidden = true;
    $("#mCaption").textContent = "";
    return;
  }
  const im = imgs[slide];
  stage.innerHTML = `<img src="${im.src}" alt="${im.caption || p.title}">`;
  $("#mCaption").textContent = im.caption ? `${im.caption}  ·  ${slide + 1} / ${imgs.length}` : `${slide + 1} / ${imgs.length}`;
  $("#mPrev").hidden = $("#mNext").hidden = imgs.length < 2;
  thumbs.innerHTML = imgs.length < 2 ? "" : imgs
    .map((x, k) => `<button class="modal__thumb${k === slide ? " is-on" : ""}" data-k="${k}"><img src="${x.src}" alt=""></button>`)
    .join("");
  thumbs.querySelectorAll("button").forEach((b) => (b.onclick = () => { slide = +b.dataset.k; renderSlides(p); }));
}

function openProject(i) {
  current = i; slide = 0;
  const p = DATA.projects[i];
  $("#mCat").textContent = p.cat;
  $("#mTitle").textContent = p.title;
  $("#mMeta").innerHTML = [
    p.date && `<span><b>When</b>${p.date}</span>`,
    p.role && `<span><b>My role</b>${p.role}</span>`,
    p.status && `<span><b>Status</b>${p.status}</span>`,
  ].filter(Boolean).join("");
  $("#mBody").innerHTML = (p.details && p.details.length ? p.details : [p.desc]).map((t) => `<p>${t}</p>`).join("");
  $("#mHigh").innerHTML = p.highlights && p.highlights.length
    ? `<h4>Highlights</h4><ul>${p.highlights.map((h) => `<li>${h}</li>`).join("")}</ul>` : "";
  $("#mTags").innerHTML = p.tags.map((t) => `<span>${t}</span>`).join("");
  $("#mLinks").innerHTML = p.links.map((l) => `<a href="${l.url}" target="_blank" rel="noopener">${l.label} ↗</a>`).join("");
  renderSlides(p);
  modal.classList.add("is-open");
  modal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  if (p.id) history.replaceState(null, "", `#${p.id}`);
  $("#mClose").focus();
}

function closeProject() {
  modal.classList.remove("is-open");
  modal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
  history.replaceState(null, "", "#projects");
}

function step(d) {
  const imgs = DATA.projects[current].images || [];
  if (imgs.length < 2) return;
  slide = (slide + d + imgs.length) % imgs.length;
  renderSlides(DATA.projects[current]);
}

$("#mClose").onclick = closeProject;
$("#mBackdrop").onclick = closeProject;
$("#mPrev").onclick = () => step(-1);
$("#mNext").onclick = () => step(1);
$("#mPrevProj").onclick = () => openProject((current - 1 + DATA.projects.length) % DATA.projects.length);
$("#mNextProj").onclick = () => openProject((current + 1) % DATA.projects.length);
document.addEventListener("keydown", (e) => {
  if (!modal.classList.contains("is-open")) return;
  if (e.key === "Escape") closeProject();
  if (e.key === "ArrowLeft") step(-1);
  if (e.key === "ArrowRight") step(1);
});

// Open a project straight from a link like yoursite.com/#glider
const fromHash = DATA.projects.findIndex((p) => p.id && `#${p.id}` === location.hash);
if (fromHash > -1) openProject(fromHash);

/* ---------- Resume popup (desktop) ---------- */
// Phones and tablets don't show PDFs well inside a page, so they just open it in a new tab.
const resumeModal = $("#resumeModal");
const isSmallOrTouch = () =>
  window.matchMedia("(max-width: 860px)").matches || window.matchMedia("(pointer: coarse)").matches;

function openResume() {
  $("#resumeFrame").src = DATA.resume + "#view=FitH";
  $("#resumeDownload").href = DATA.resume;
  $("#resumeNewTab").href = DATA.resume;
  resumeModal.classList.add("is-open");
  resumeModal.setAttribute("aria-hidden", "false");
  document.body.classList.add("no-scroll");
  $("#resumeClose").focus();
}
function closeResume() {
  resumeModal.classList.remove("is-open");
  resumeModal.setAttribute("aria-hidden", "true");
  document.body.classList.remove("no-scroll");
}

document.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a || a.getAttribute("href") !== DATA.resume || a.hasAttribute("download") || a.id === "resumeNewTab") return;
  if (isSmallOrTouch()) return; // let it open normally
  e.preventDefault();
  openResume();
});
$("#resumeClose").onclick = closeResume;
$("#resumeBackdrop").onclick = closeResume;
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && resumeModal.classList.contains("is-open")) closeResume();
});
