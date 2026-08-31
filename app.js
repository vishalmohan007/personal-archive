(() => {
  "use strict";

  const data = window.ARCHIVE_DATA || {};

  const profile = data.profile || {};
  const stats = data.stats || [];
  const collections = data.collections || [];
  const timeline = data.timeline || [];
  const patterns = data.patterns || [];
  const skills = data.skills || [];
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

    heroTitle.innerHTML = `${escapeHTML(cleanName)}’s<br />Archives`;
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
      profile.status === "Always learning" ? "LOCAL" : "ACTIVE";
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
    mobileNav?.classList.toggle("open");
  });

  mobileNav
    ?.querySelectorAll("a")
    .forEach((link) => {

      link.addEventListener("click", () => {
        mobileNav.classList.remove("open");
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

        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });

      });

    });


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

})();