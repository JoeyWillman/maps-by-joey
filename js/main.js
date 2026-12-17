/* =========================================================================
   main.js — rendering + routing. You shouldn't need to edit this file for
   ordinary content changes; edit js/content.js instead.
   ========================================================================= */

(function () {
  "use strict";

  const root = document.getElementById("screen-root");

  /* ---------- Frame shapes (Maps gallery + About headshot + Hero gallery) ----------
     Aspect ratios come from the actual hand-drawn frame artwork so the
     mask lines up with the frame outline. */
  const FRAME_RATIOS = {
    oval: 652 / 945,
    hex: 972 / 948,
    square: 992 / 983,
    wide: 1239 / 754,
    tall: 784 / 981,
  };

  function framedPhoto(photo, shape, extraClass) {
    const ratio = FRAME_RATIOS[shape] || 1;
    const maskUrl = `assets/frames/mask_${shape}.png`;
    const artUrl = `assets/frames/clean_${shape}.png`;
    return `
      <div class="framed-photo ${extraClass || ""}" style="aspect-ratio:${ratio};">
        <img class="frame-photo-img" src="${photo}" alt=""
             style="-webkit-mask-image:url('${maskUrl}'); mask-image:url('${maskUrl}');">
        <img class="frame-art-img" src="${artUrl}" alt="" aria-hidden="true">
      </div>`;
  }

  /* ---------- Nav (desktop / mobile menu / icon screen all read NAV_ITEMS) ---------- */
  function buildChrome() {
    document.getElementById("wordmark-btn").textContent = SITE.wordmark;
    document.getElementById("wordmark-btn").addEventListener("click", () => go(""));

    const desktopNav = document.getElementById("desktop-nav");
    desktopNav.innerHTML = NAV_ITEMS.map(
      (item) => `<button data-nav="${item.screen}">${item.label}</button>`
    ).join("");
    desktopNav.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => go(btn.dataset.nav));
    });

    const mobileItems = document.getElementById("mobile-menu-items");
    mobileItems.innerHTML = NAV_ITEMS.map(
      (item) => `<button data-nav="${item.screen}">${item.label}</button>`
    ).join("");
    mobileItems.querySelectorAll("button").forEach((btn) => {
      btn.addEventListener("click", () => {
        closeMobileMenu();
        go(btn.dataset.nav);
      });
    });

    document.getElementById("mobile-menu-open-btn").addEventListener("click", openMobileMenu);
    document.getElementById("mobile-menu-close-btn").addEventListener("click", closeMobileMenu);

    document.getElementById("lightbox-close-btn").addEventListener("click", closeLightbox);
  }

  function openMobileMenu() { document.getElementById("mobile-menu").classList.add("open"); }
  function closeMobileMenu() { document.getElementById("mobile-menu").classList.remove("open"); }

  /* ---------- Router ----------
     #/            -> hero
     #/iconnav     -> icon screen
     #/maps        -> maps gallery
     #/maps/<id>   -> map detail
     #/timeline    -> timeline
     #/journal     -> journal
     #/about       -> about                                            */
  function go(path) {
    window.location.hash = "#/" + (path || "");
  }

  function parseRoute() {
    const hash = window.location.hash.replace(/^#\/?/, "");
    const parts = hash.split("/").filter(Boolean);
    return { screen: parts[0] || "hero", param: parts[1] || null };
  }

  function render() {
    const { screen, param } = parseRoute();
    closeMobileMenu();
    window.scrollTo(0, 0);
    switch (screen) {
      case "maps":
        root.innerHTML = param ? renderMapDetail(param) : renderMaps();
        wireMaps(!!param);
        break;
      case "timeline":
        root.innerHTML = renderTimeline();
        break;
      case "journal":
        root.innerHTML = renderJournal();
        wireJournal();
        break;
      case "about":
        root.innerHTML = renderAbout();
        break;
      case "iconnav":
        root.innerHTML = renderIconNav();
        wireIconNav();
        break;
      case "hero":
      default:
        root.innerHTML = renderHero();
        wireHero();
        break;
    }
    // Every inner screen has a Back button; wire them all in one place.
    root.querySelectorAll(".back-btn").forEach((btn) => {
      btn.addEventListener("click", () => go(btn.dataset.nav));
    });
  }

  window.addEventListener("hashchange", render);

  /* ---------- Hero ----------
     A scattered gallery of mini framed maps, taped photos, and icons sits
     behind the banner — same framedPhoto()/tape pieces as the Maps and
     Journal screens, just smaller and positioned absolutely. Hidden on
     narrow screens (see .hero-deco-wrap in style.css), so there's nothing
     to keep in sync for mobile. */
  function renderHero() {
    return `
      <div class="screen screen-hero">
        ${renderHeroDeco()}
        <img class="banner" src="assets/photos/banner.png" alt="${SITE.wordmark}">
        <p class="tagline">${SITE.heroTagline}</p>
        <button class="down-btn" id="hero-down-btn" aria-label="Explore the site">
          <img src="assets/icons/arrow-up.png" alt="" aria-hidden="true">
        </button>
      </div>`;
  }
  function wireHero() {
    document.getElementById("hero-down-btn").addEventListener("click", () => go("iconnav"));
  }

  function heroFrameDeco(photo, shape, top, left, width, rot, opacity) {
    if (!photo) return "";
    return `
      <div class="hero-deco" style="top:${top}; left:${left}; width:${width}px; transform: translate(-50%,-50%) rotate(${rot}deg); opacity:${opacity};">
        ${framedPhoto(photo, shape)}
      </div>`;
  }
  function heroTapeDeco(photo, top, left, width, cardRot, presetIndex, opacity) {
    if (!photo) return "";
    const preset = TAPE_PRESETS[presetIndex % TAPE_PRESETS.length];
    const tape = preset.map(tapePieceHtml).join("");
    return `
      <div class="hero-deco" style="top:${top}; left:${left}; width:${width}px; transform: translate(-50%,-50%) rotate(${cardRot}deg); opacity:${opacity};">
        <div class="journal-photo-wrap">
          <img class="journal-photo" src="${photo}" alt="">
          ${tape}
        </div>
      </div>`;
  }
  function heroIconDeco(src, top, left, width, rot, opacity) {
    return `
      <div class="hero-deco" style="top:${top}; left:${left}; width:${width}px; transform: translate(-50%,-50%) rotate(${rot}deg); opacity:${opacity};">
        <img src="${src}" alt="" aria-hidden="true" style="width:100%; display:block;">
      </div>`;
  }

  function renderHeroDeco() {
    // Home-screen thumbnails come from whichever maps are flagged
    // `featured: true` in content.js — mark exactly three there to
    // control what shows up here.
    const maps = MAPS.filter((m) => m.photo && m.featured);
    const pieces = [];

    // Mini framed maps, left + right margins.
    if (maps[0]) pieces.push(heroFrameDeco(maps[0].photo, maps[0].frameShape, "16%", "10%", 108, -8, 0.85));
    if (maps[1]) pieces.push(heroFrameDeco(maps[1].photo, maps[1].frameShape, "62%", "12%", 94, 7, 0.8));
    if (maps[2]) pieces.push(heroFrameDeco(maps[2].photo, "oval", "20%", "88%", 90, 10, 0.75));

    // A couple of taped scrapbook photos from the Journal.
    if (JOURNAL[0]) pieces.push(heroTapeDeco(JOURNAL[0].img, "76%", "89%", 118, -5, 0, 0.9));
    if (JOURNAL[1]) pieces.push(heroTapeDeco(JOURNAL[1].img, "9%", "80%", 102, 4, 2, 0.85));

    // Doodle icons scattered around the edges.
    pieces.push(heroIconDeco("assets/icons/compass.png", "44%", "6%", 48, -10, 0.55));
    pieces.push(heroIconDeco("assets/icons/camera.png", "90%", "25%", 44, 8, 0.5));
    pieces.push(heroIconDeco("assets/icons/map.png", "6%", "24%", 46, 6, 0.55));
    pieces.push(heroIconDeco("assets/icons/timeline/turtle.png", "50%", "93%", 44, -12, 0.5));
    pieces.push(heroIconDeco("assets/icons/timeline/audubon-binoculars.png", "92%", "76%", 46, 10, 0.55));

    return `<div class="hero-deco-wrap" aria-hidden="true">${pieces.join("")}</div>`;
  }

  /* ---------- Icon nav ---------- */
  function renderIconNav() {
    const buttons = NAV_ITEMS.map(
      (item) => `
      <button data-nav="${item.screen}">
        <img src="${item.icon}" alt="" aria-hidden="true">
        <span class="hand">${item.label}</span>
      </button>`
    ).join("");
    return `
      <div class="screen screen-iconnav">
        <div class="icon-grid">${buttons}</div>
      </div>`;
  }
  function wireIconNav() {
    document.querySelectorAll(".icon-grid button").forEach((btn) => {
      btn.addEventListener("click", () => go(btn.dataset.nav));
    });
  }

  /* ---------- Maps gallery ---------- */
  function backButton() {
    return `
      <button class="back-btn" data-nav="iconnav">
        <img src="assets/icons/back-arrow.png" alt="" aria-hidden="true">
        Back
      </button>`;
  }

  function renderMaps() {
    const cards = MAPS.map(
      (m) => `
      <button class="map-card" data-map="${m.id}">
        ${framedPhoto(m.photo, m.frameShape)}
        <div class="map-card-label">
          <span class="cat">${m.cat}</span>
          <span class="title">${m.title}</span>
        </div>
      </button>`
    ).join("");
    return `
      <div class="screen screen-inner">
        <div class="screen-wrap">
          ${backButton()}
          <div class="maps-head">
            <h2 class="screen-heading">Cartography Projects</h2>
          </div>
          <div class="maps-gallery">${cards}</div>
        </div>
      </div>`;
  }

  function renderMapDetail(id) {
    const m = MAPS.find((x) => x.id === id);
    if (!m) {
      return `
        <div class="screen screen-inner">
          <div class="screen-wrap">
            ${backButton()}
            <p>Map not found.</p>
          </div>
        </div>`;
    }
    const linkBtn = m.link
      ? `<a class="map-link-btn hand" href="${m.link}" target="_blank" rel="noopener">View Live Map</a>`
      : "";
    // `embed` is forgiving about what you paste: a bare URL gets wrapped in
    // an iframe automatically; a full <iframe ...></iframe> snippet (what
    // Google My Maps / ArcGIS "embed code" dialogs actually hand you) is
    // used as-is so you don't have to go dig the URL out of it.
    const embed = m.embed
      ? `<div class="map-embed-wrap">${
          /<iframe[\s>]/i.test(m.embed)
            ? m.embed
            : `<iframe src="${m.embed}" loading="lazy" title="${m.title}"></iframe>`
        }</div>`
      : "";
    // The photo sits in its own column that just caps width/height and lets
    // the browser pick whichever one actually constrains it — so a tall
    // kiosk-map scan, a wide trail map, and a square map all look right
    // without any per-map sizing. The text sits alongside it on wide
    // screens and stacks below it once things get narrow (see
    // .map-detail-layout in style.css). If there's no description or link
    // yet, the info column is skipped and the media is just centered.
    const hasInfo = !!(m.description || linkBtn);
    // Most maps show a single photo, but a couple of entries (e.g. the two
    // "trippy terrain" pieces) are meant to be shown together — set the
    // optional `photo2` field in content.js and it stacks below the main one.
    const photos = [m.photo, m.photo2].filter(Boolean);
    const media = `
      <div class="map-detail-media">
        ${photos.map((p) => `<img class="map-detail-photo" src="${p}" alt="${m.title}">`).join("")}
        ${embed}
      </div>`;
    const info = hasInfo
      ? `
      <div class="map-detail-info">
        ${m.description ? `<p class="map-detail-desc">${m.description}</p>` : ""}
        ${linkBtn ? `<div class="map-detail-actions">${linkBtn}</div>` : ""}
      </div>`
      : "";
    return `
      <div class="screen screen-inner">
        <div class="screen-wrap">
          <button class="back-btn" data-nav="maps">
            <img src="assets/icons/back-arrow.png" alt="" aria-hidden="true">
            Back
          </button>
          <div class="map-detail-cat">${m.cat}</div>
          <h2 class="screen-heading">${m.title}</h2>
          <div class="map-detail-layout${hasInfo ? "" : " media-only"}">
            ${media}
            ${info}
          </div>
        </div>
      </div>`;
  }

  function wireMaps(isDetail) {
    if (!isDetail) {
      document.querySelectorAll(".map-card").forEach((btn) => {
        btn.addEventListener("click", () => go("maps/" + btn.dataset.map));
      });
    }
  }

  /* ---------- Timeline ---------- */
  function timelineGroup(items) {
    const rows = items
      .map(
        (it) => `
      <div class="timeline-item">
        <div class="timeline-icon"><img src="${it.icon}" alt=""></div>
        <div class="timeline-body">
          <div class="timeline-meta">${it.dates}${it.location ? " · " + it.location : ""}</div>
          <div class="timeline-org hand">${it.org}</div>
          <div class="timeline-role">${it.role}</div>
          <div class="timeline-blurb">${it.blurb}</div>
        </div>
      </div>`
      )
      .join("");
    return `
      <div class="timeline-group">
        <div class="timeline-trail"></div>
        ${rows}
      </div>`;
  }

  function renderTimeline() {
    return `
      <div class="screen screen-inner">
        <div class="screen-wrap narrow">
          ${backButton()}
          <h2 class="screen-heading" style="margin-bottom:48px;">Where I've Worked</h2>
          ${timelineGroup(JOBS)}
          <h3 class="timeline-subheading hand">Volunteering</h3>
          ${timelineGroup(VOLUNTEER)}
        </div>
      </div>`;
  }

  /* ---------- Journal ---------- */
  // Each preset places two tape pieces using the card's own box (0%-100%),
  // centered exactly on the edge/corner so roughly half sits on the photo
  // and half hangs off — see css .journal-tape.
    const TAPE_PRESETS = [
    // top + bottom, straight
    [
      { top: "0%", left: "30%", rot: -2 },
      { top: "100%", left: "68%", rot: 3 },
    ],
    // both top corners, "normal taping" diagonal
    [
      { top: "0%", left: "0%", rot: -45 },
      { top: "0%", left: "100%", rot: 45 },
    ],
    // vertical, both sides
    [
      { top: "50%", left: "0%", rot: 90 },
      { top: "50%", left: "100%", rot: 90 },
    ],
    // diagonal opposite corners: top-left & bottom-right
    [
      { top: "0%", left: "0%", rot: -45 },
      { top: "100%", left: "100%", rot: -45 },
    ],
    // diagonal opposite corners: top-right & bottom-left
    [
      { top: "0%", left: "100%", rot: 45 },
      { top: "100%", left: "0%", rot: 45 },
    ],
  ];
  const CARD_ROTATIONS = [-3, 2, -2, 4, -5, 3, -4, 2.5, -2.5, 3.5];

  function tapePieceHtml(p) {
    return `<img class="journal-tape" src="assets/journal/tape.png" alt="" aria-hidden="true"
                 style="top:${p.top}; left:${p.left}; transform: translate(-50%,-50%) rotate(${p.rot}deg);">`;
  }

  function renderJournal() {
    const cards = JOURNAL.map((j, i) => {
      const rot = CARD_ROTATIONS[i % CARD_ROTATIONS.length];
      const preset = TAPE_PRESETS[i % TAPE_PRESETS.length];
      const tape = preset.map(tapePieceHtml).join("");
      return `
        <div class="journal-card" data-index="${i}" style="transform: rotate(${rot}deg);">
          <div class="journal-photo-wrap">
            <img class="journal-photo" src="${j.img}" alt="">
            ${tape}
          </div>
          <div class="journal-caption">${j.caption}</div>
        </div>`;
    }).join("");
    return `
      <div class="screen screen-inner">
        <div class="screen-wrap">
          ${backButton()}
          <h2 class="screen-heading">From the Field</h2>
          <p class="screen-sub"></p>
          <div class="journal-gallery">${cards}</div>
        </div>
      </div>`;
  }

  function wireJournal() {
    document.querySelectorAll(".journal-card").forEach((card) => {
      card.addEventListener("click", () => {
        const i = Number(card.dataset.index);
        openLightbox(JOURNAL[i]);
      });
    });
  }

  function openLightbox(item) {
    document.getElementById("lightbox-img").src = item.img;
    document.getElementById("lightbox-caption").textContent = item.caption;
    document.getElementById("lightbox").classList.remove("hidden");
  }
  function closeLightbox() {
    document.getElementById("lightbox").classList.add("hidden");
  }

  /* ---------- About ---------- */
  function renderAbout() {
    const doodlePositions = [
      { top: "-10px", left: "94%", rot: 16, size: 46 },
      { top: "32px", left: "90%", rot: -12, size: 40 },
      { top: "74px", left: "96%", rot: -14, size: 40 },
      { top: "116px", left: "91%", rot: 10, size: 46 },
      { top: "158px", left: "95%", rot: 8, size: 44 },
      { top: "200px", left: "92%", rot: 14, size: 46 },
      { top: "242px", left: "97%", rot: -10, size: 46 },
      { top: "284px", left: "90%", rot: -9, size: 44 },
    ];
    const doodles = (ABOUT.doodles || [])
      .map((src, i) => {
        const p = doodlePositions[i % doodlePositions.length];
        return `<img class="about-doodle" src="${src}" alt="" aria-hidden="true"
                  style="top:${p.top}; left:${p.left}; width:${p.size}px; height:auto; transform:rotate(${p.rot}deg); opacity:0.5;">`;
      })
      .join("");
    // Links with no real URL yet (href "#" or empty) are hidden rather than
    // rendered — a "#" href would trip the router and bounce to the home page.
    const links = ABOUT.links
      .filter((l) => l.href && l.href !== "#")
      .map((l) => {
        const external = /^https?:/i.test(l.href) ? ` target="_blank" rel="noopener"` : "";
        return `<a href="${l.href}" aria-label="${l.label}"${external}><img src="${l.icon}" alt=""></a>`;
      })
      .join("");
    return `
      <div class="screen screen-about">
        <div class="screen-wrap main screen-inner" style="padding-bottom:0;">
          ${backButton()}
          <div class="about-top">
            ${doodles}
            <div class="about-photo-col">
              ${framedPhoto(ABOUT.photo, ABOUT.photoFrameShape)}
            </div>
            <div class="about-text-col">
              <h2 class="screen-heading">${ABOUT.heading}</h2>
              <p class="about-bio">${ABOUT.bio}</p>
              <p class="about-contact-note">${ABOUT.contactNote}</p>
              <div class="about-links">${links}</div>
            </div>
          </div>
        </div>
        <div class="about-footer">
          <span class="foot-mark hand">${SITE.wordmark}</span>
          <span class="foot-copy">${SITE.footerCopyright}</span>
        </div>
      </div>`;
  }

  /* ---------- Boot ---------- */
  buildChrome();
  render();
})();
