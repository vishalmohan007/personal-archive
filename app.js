(() => {
  "use strict";

  const data = window.ARCHIVE_DATA || {};

  const profile = data.profile || {};
  const stats = data.stats || [];
  const collections = data.collections || [];
  const timeline = data.timeline || [];
  const patterns = data.patterns || [];
  const skills = data.skills || [];
  const achievements = data.achievements || [];
  const learning = data.currentlyLearning || [];
  const interests = data.interests || [];
  const about = data.about || {};
  const journey = data.journey || {};
  const footer = data.footer || {};

  const $ = (selector) => document.querySelector(selector);

  const escapeHTML = (value) => {
    if (value === null || value === undefined) return "";

    return String(value)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  };


  /* -------------------------
     PROFILE
  ------------------------- */

  const heroTitle = $("#heroTitle");

  if (heroTitle && profile.name) {
    const cleanName = profile.name
      .replace("’s Archives", "")
      .replace("'s Archives", "");

    heroTitle.innerHTML = `${escapeHTML(cleanName)}’s<br />Archives<span class="heading-period">.</span>`;
  }

  if ($("#heroEyebrow")) {
    $("#heroEyebrow").textContent =
      profile.eyebrow ||
      "PERSONAL ARCHIVE · ENGINEERING · LEARNING";
  }

  if ($("#heroDescription")) {
    $("#heroDescription").textContent =
      profile.description || "";
  }

  if ($("#heroNote")) {
    $("#heroNote").textContent =
      profile.note || "";
  }

  if ($("#statusPill")) {
    $("#statusPill").textContent =
      profile.status === "Always learning" ? "IN PROGRESS" : "ACTIVE";
  }

  if ($("#cardStatus")) {
    $("#cardStatus").textContent =
      profile.status || "Always learning";
  }


  /* -------------------------
     STATS
  ------------------------- */

  const statsGrid = $("#statsGrid");

  if (statsGrid) {
    statsGrid.innerHTML = stats
      .map(
        (item, index) => `
          <article class="stat-card reveal">
            <div class="stat-index">0${index + 1}</div>

            <div class="stat-value">
              ${escapeHTML(item.value)}
            </div>

            <div class="stat-label">
              ${escapeHTML(item.label)}
            </div>

            <p>
              ${escapeHTML(item.detail)}
            </p>
          </article>
        `
      )
      .join("");
  }


  /* -------------------------
     ABOUT
  ------------------------- */

  if ($("#aboutTitle")) {
    $("#aboutTitle").textContent =
      about.title || "A little about me";
  }

  if ($("#aboutSubtitle")) {
    $("#aboutSubtitle").textContent =
      about.subtitle || "";
  }

  if ($("#profileIntro")) {
    $("#profileIntro").textContent =
      profile.intro || profile.about || "";
  }

  if ($("#profilePhilosophy")) {
    $("#profilePhilosophy").textContent =
      profile.philosophy || "";
  }

  const aboutParagraphs = $("#aboutParagraphs");

  if (aboutParagraphs) {
    aboutParagraphs.innerHTML = (about.paragraphs || [])
      .map(
        (paragraph) => `
          <p>${escapeHTML(paragraph)}</p>
        `
      )
      .join("");
  }


  /* -------------------------
     CURRENTLY LEARNING
  ------------------------- */

  if ($("#currentlyText")) {
    $("#currentlyText").textContent =
      profile.currently || "";
  }

  const learningList = $("#learningList");

  if (learningList) {
    learningList.innerHTML = learning
      .map(
        (item, index) => `
          <div class="learning-item reveal">
            <span class="learning-number">
              ${String(index + 1).padStart(2, "0")}
            </span>

            <span>${escapeHTML(item)}</span>

            <span class="learning-arrow">↗</span>
          </div>
        `
      )
      .join("");
  }


  /* -------------------------
     SKILLS
  ------------------------- */

  const skillsGrid = $("#skillsGrid");

  if (skillsGrid) {
    skillsGrid.innerHTML = skills
      .map(
        (skill, index) => `
          <article class="skill-card reveal">

            <div class="skill-top">
              <span class="skill-number">
                ${String(index + 1).padStart(2, "0")}
              </span>

              <span class="skill-category">
                ${escapeHTML(skill.category)}
              </span>
            </div>

            <h3>${escapeHTML(skill.name)}</h3>

            <p>${escapeHTML(skill.description)}</p>

            <span class="card-arrow">↗</span>

          </article>
        `
      )
      .join("");
  }


  /* -------------------------
     ACHIEVEMENTS
  ------------------------- */

  const achievementsGrid = $("#achievementsGrid");

  if (achievementsGrid) {
    achievementsGrid.innerHTML = achievements.map(item => `
      <article class="achievement-card reveal${item.value ? " achievement-feature" : ""}">
        <span class="achievement-type">${escapeHTML(item.type)}</span>
        ${item.value ? `<div class="achievement-score">${escapeHTML(item.value)} <span>${escapeHTML(item.unit)}</span></div>` : ""}
        <h3>${escapeHTML(item.title)}</h3>
        <p>${escapeHTML(item.description)}</p>
        <ul class="achievement-tags" aria-label="Areas of focus">
          ${(item.tags || []).map(tag => `<li>${escapeHTML(tag)}</li>`).join("")}
        </ul>
      </article>
    `).join("");
  }


  const miniProjectsGrid = $("#miniProjectsGrid");

  if (miniProjectsGrid) {
    miniProjectsGrid.innerHTML = (data.miniProjects || []).map(project => `
      <article class="achievement-card mini-project-card reveal">
        <div class="project-art" aria-hidden="true"><div class="project-shape"></div><div class="project-shape"></div><div class="project-shape"></div></div>
        <span class="achievement-type">${escapeHTML(project.type)}</span>
        <h4>${escapeHTML(project.title)}</h4>
        <p>${escapeHTML(project.description)}</p>
      </article>
    `).join("");
  }


  /* -------------------------
     COLLECTIONS
  ------------------------- */

  const collectionsGrid = $("#collectionsGrid");

  if (collectionsGrid) {
    collectionsGrid.innerHTML = collections
      .map(
        (collection) => `
          <article
            class="collection-card ${escapeHTML(
              collection.accent || ""
            )} reveal"
          >

            <div class="collection-header">

              <span class="collection-index">
                ${escapeHTML(collection.index)}
              </span>

              <span class="collection-arrow">
                ↗
              </span>

            </div>

            <div class="collection-content">

              <span class="collection-kicker">
                ${escapeHTML(collection.subtitle)}
              </span>

              <h3>
                ${escapeHTML(collection.title)}
              </h3>

              <p>
                ${escapeHTML(collection.summary)}
              </p>

              <div class="tag-list">

                ${(collection.tags || [])
                  .map(
                    (tag) =>
                      `<span>${escapeHTML(tag)}</span>`
                  )
                  .join("")}

              </div>

            </div>

          </article>
        `
      )
      .join("");
  }


  /* -------------------------
     PATTERNS
  ------------------------- */

  const patternsList = $("#patternsList");

  if (patternsList) {
    patternsList.innerHTML = patterns
      .map(
        (pattern) => `
          <div class="pattern-row reveal">

            <div class="pattern-info">

              <strong>
                ${escapeHTML(pattern.label)}
              </strong>

              <span>
                ${escapeHTML(pattern.detail)}
              </span>

            </div>

            <div class="pattern-bar">

              <span
                class="pattern-fill ${escapeHTML(
                  pattern.accent || ""
                )}"
                style="width:${Number(pattern.value) || 0}%"
              ></span>

            </div>

            <strong class="pattern-value">
              ${escapeHTML(pattern.value)}%
            </strong>

          </div>
        `
      )
      .join("");
  }


  /* -------------------------
     JOURNEY
  ------------------------- */

  if ($("#journeyTitle")) {
    $("#journeyTitle").textContent =
      journey.title || "The journey";
  }

  if ($("#journeySubtitle")) {
    $("#journeySubtitle").textContent =
      journey.subtitle || "";
  }

  const journeyGrid = $("#journeyGrid");

  if (journeyGrid) {
    journeyGrid.innerHTML = (journey.stages || [])
      .map(
        (stage) => `
          <article class="journey-card reveal">

            <span class="journey-number">
              ${escapeHTML(stage.number)}
            </span>

            <h3>
              ${escapeHTML(stage.title)}
            </h3>

            <p>
              ${escapeHTML(stage.description)}
            </p>

          </article>
        `
      )
      .join("");
  }


  /* -------------------------
     TIMELINE
  ------------------------- */

  const timelineList = $("#timelineList");

  if (timelineList) {
    timelineList.innerHTML = timeline
      .map(
        (item, index) => `
          <article class="timeline-item reveal">

            <div class="timeline-marker">
              <span></span>
            </div>

            <div class="timeline-meta">

              <span class="timeline-index">
                ${String(index + 1).padStart(2, "0")}
              </span>

              <span class="timeline-category">
                ${escapeHTML(item.category)}
              </span>

              <span class="timeline-marker-text">
                ${escapeHTML(item.marker)}
              </span>

            </div>

            <div class="timeline-content">

              <span class="timeline-eyebrow">
                ${escapeHTML(item.eyebrow)}
              </span>

              <h3>
                ${escapeHTML(item.title)}
              </h3>

              <p>
                ${escapeHTML(item.description)}
              </p>

            </div>

          </article>
        `
      )
      .join("");
  }


  /* -------------------------
     INTERESTS
  ------------------------- */

  const interestsGrid = $("#interestsGrid");

  if (interestsGrid) {
    interestsGrid.innerHTML = interests
      .map(
        (interest, index) => `
          <article class="interest-card reveal">

            <span class="interest-number">
              0${index + 1}
            </span>

            <h3>
              ${escapeHTML(interest.title)}
            </h3>

            <p>
              ${escapeHTML(interest.description)}
            </p>

          </article>
        `
      )
      .join("");
  }


  /* -------------------------
     FOOTER
  ------------------------- */

  if ($("#footerDescription")) {
    $("#footerDescription").textContent =
      footer.description ||
      "A personal archive that grows with the person behind it.";
  }

  if ($("#privacyText")) {
    $("#privacyText").textContent =
      footer.privacy ||
      "Private information stays outside the public archive.";
  }

  if ($("#currentYear")) {
    $("#currentYear").textContent =
      new Date().getFullYear();
  }


  /* -------------------------
     THEME
  ------------------------- */

  const themeToggle = $("#themeToggle");
  const themeIcon = $("#themeIcon");

  const savedTheme =
    localStorage.getItem("archive-theme");

  if (savedTheme === "dark") {
    document.body.classList.add("dark");
  }

  const updateThemeIcon = () => {
    if (!themeIcon) return;

    themeIcon.textContent =
      document.body.classList.contains("dark")
        ? "☀"
        : "☾";
  };

  updateThemeIcon();

  themeToggle?.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    const isDark =
      document.body.classList.contains("dark");

    localStorage.setItem(
      "archive-theme",
      isDark ? "dark" : "light"
    );

    updateThemeIcon();
  });


  /* -------------------------
     MOBILE MENU
  ------------------------- */

  const menuToggle = $("#menuToggle");
  const mobileNav = $("#mobileNav");

  menuToggle?.addEventListener("click", () => {
    const open = mobileNav?.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(Boolean(open)));
  });

  mobileNav
    ?.querySelectorAll("a")
    .forEach((link) => {

      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
        menuToggle?.setAttribute("aria-expanded", "false");
      });

    });


  /* -------------------------
     SMOOTH SCROLL
  ------------------------- */

  document
    .querySelectorAll('a[href^="#"]')
    .forEach((link) => {

      link.addEventListener("click", (event) => {

        const targetId =
          link.getAttribute("href");

        if (!targetId || targetId === "#") return;

        const target =
          document.querySelector(targetId);

        if (!target) return;

        event.preventDefault();

        history.replaceState(null, "", targetId);
        target.scrollIntoView({
          behavior: "auto",
          block: "start"
        });

      });

    });


  // Keep navigation synchronized with the reading position.
  const navLinks = [...document.querySelectorAll(".desktop-nav a, .mobile-nav a")];
  const navSections = [...new Set(navLinks.map(link => link.getAttribute("href")))]
    .map(hash => document.querySelector(hash)).filter(Boolean);
  function updateNavigation() {
    const y = window.innerHeight * .25;
    const current = navSections.filter(section => section.getBoundingClientRect().top <= y)
      .sort((a,b) => b.getBoundingClientRect().top - a.getBoundingClientRect().top)[0];
    navLinks.forEach(link => {
      const selected = link.getAttribute("href") === "#" + current?.id;
      link.classList.toggle("is-active", selected);
      if (selected) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateNavigation, {passive:true});
  window.addEventListener("resize", updateNavigation);
  updateNavigation();

  /* -------------------------
     SCROLL REVEAL
  ------------------------- */

  const revealElements =
    document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer =
      new IntersectionObserver(
        (entries) => {

          entries.forEach((entry) => {

            if (entry.isIntersecting) {

              entry.target.classList.add(
                "visible"
              );

              observer.unobserve(
                entry.target
              );
            }

          });

        },
        {
          threshold: 0.12
        }
      );

    revealElements.forEach((element) => {
      observer.observe(element);
    });

  } else {

    revealElements.forEach((element) => {
      element.classList.add("visible");
    });

  }

  /* Scroll motion follows the viewport in both directions. */
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
  const header = $(".site-header");
  const grid = $(".tech-grid");
  const glow = $(".tech-glow");
  const circuit = $(".tech-circuits");

  // Angular traces and terminal pads form the circuit-board motif.
  function drawCircuits() {
    const w = circuit.clientWidth;
    const h = circuit.clientHeight;
    const ctx = circuit.getContext("2d");
    if (!ctx || !w || !h) return;
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    circuit.width = Math.round(w * scale);
    circuit.height = Math.round(h * scale);
    ctx.scale(scale, scale);
    ctx.lineWidth = 1.15;
    ctx.strokeStyle = "#478ba9";
    ctx.fillStyle = "#478ba9";

    function trace(points, pad = true) {
      ctx.beginPath();
      points.forEach(([x, y], i) => i ? ctx.lineTo(x, y) : ctx.moveTo(x, y));
      ctx.stroke();
      if (pad) {
        const [x, y] = points[points.length - 1];
        ctx.beginPath();
        ctx.arc(x, y, 3.1, 0, Math.PI * 2);
        ctx.stroke();
        ctx.beginPath();
        ctx.arc(x, y, 1.2, 0, Math.PI * 2);
        ctx.fill();
      }
    }

    // Trace bundles hug both sides, leaving the reading area clear.
    const edge = Math.min(280, w * .27);
    const elbow = Math.min(56, edge * .23);
    for (const side of [1, -1]) {
      const x = n => side === 1 ? n : w - n;
      for (let i = 0; i < 8; i++) {
        const y = 34 + i * 22;
        const run = edge - i * 7;
        const end = h * (.26 + i * .065);
        trace([[x(0), y], [x(run - elbow), y],
          [x(run), y + elbow], [x(run), end - elbow],
          [x(run + elbow), end], [x(run + elbow + 25), end]]);
        const base = h - 34 - i * 22;
        trace([[x(0), base], [x(run * .58), base],
          [x(run * .58 + elbow), base - elbow],
          [x(run * .58 + elbow), base - elbow - 42 - i * 7]]);
      }
      for (let i = 0; i < 5; i++) {
        const px = x(24 + i * 18);
        const py = h * .5 + i * 17;
        ctx.strokeRect(px - 2, py - 2, 4, 4);
      }
    }
  }

  drawCircuits();
  window.addEventListener("resize", drawCircuits);
  const orbit = $(".orbit-system");
  const heroCard = $(".hero-card-wrap");
  const heroCopy = $(".hero-copy");
  const sections = Array.from(document.querySelectorAll("main section:not(.hero)"),
    section => ({ section, layers: Array.from(section.children) }));
  let frame = 0;

  function paintScroll() {
    frame = 0;
    const height = window.innerHeight;
    const range = Math.max(1, document.documentElement.scrollHeight - height);
    const y = Math.max(0, Math.min(range, window.scrollY));
    const phase = y / Math.max(540, height);
    const compact = window.innerWidth <= 650;
    const distance = compact ? 6 : 14;
    const positions = sections.map(({ section }) => section.getBoundingClientRect());

    header.style.setProperty("--progress", y / range);
    grid.style.transform = `translate3d(0, ${-(y * .12) % 144}px, 0)`;
    circuit.style.transform = `translate3d(${18 * Math.sin(phase)}px, ${-54 * Math.sin(phase * .65)}px, 0)`;
    glow.style.transform = `translate3d(${-8 * Math.sin(phase)}vw, ${16 * Math.sin(phase * .7)}vh, 0)`;

    const travel = Math.min(y, 1500);
    orbit.style.transform = `translate(-50%, -50%) rotate(${travel * .22}deg)`;
    heroCard.style.translate = `0 ${Math.min(travel * .035, distance * 2)}px`;
    heroCopy.style.translate = `0 ${-Math.min(travel * .06, distance)}px`;

    sections.forEach(({ layers }, i) => {
      const { top, bottom, height: size } = positions[i];
      if (bottom < -100 || top > height + 100) return;
      const offset = (top + bottom - height) / (size + height);
      layers.forEach((layer, index) => {
        const depth = index === 0 ? 1 : .42;
        layer.style.translate = `0 ${offset * depth * distance}px`;
      });
    });
  }

  function scheduleScroll() {
    if (!frame && !reduced.matches) frame = requestAnimationFrame(paintScroll);
  }

  function syncMotion() {
    if (!reduced.matches) {
      scheduleScroll();
      return;
    }
    cancelAnimationFrame(frame);
    frame = 0;
    header.style.removeProperty("--progress");
    [grid, glow, circuit, orbit].forEach(el => el.style.removeProperty("transform"));
    [heroCard, heroCopy, ...sections.flatMap(item => item.layers)]
      .forEach(el => el.style.removeProperty("translate"));
  }

  window.addEventListener("scroll", scheduleScroll, { passive: true });
  window.addEventListener("resize", scheduleScroll);
  window.addEventListener("pageshow", scheduleScroll);
  reduced.addEventListener("change", syncMotion);
  if ("ResizeObserver" in window) new ResizeObserver(scheduleScroll).observe(document.body);
  syncMotion();
})();
