/* ==========================================================================
   Bygger sidene ut fra content/site.js.
   Du trenger normalt ikke å endre noe her — all tekst ligger i innholdsfila.
   ========================================================================== */
(function () {
  "use strict";

  var S = window.SITE || SITE;
  var projects = S.projects.filter(function (p) { return !p.hidden; });
  var page = document.body.dataset.page;

  /* ------------------------------------------------------------- helpers -- */
  function el(html) {
    var t = document.createElement("template");
    t.innerHTML = html.trim();
    return t.content.firstElementChild;
  }
  function num(i) { return String(i + 1).padStart(2, "0"); }

  function shot(img, opts) {
    opts = opts || {};
    return (
      '<figure class="shot' + (opts.reveal === false ? '' : ' reveal') +
        (img.size ? ' is-' + img.size : '') + (img.bare ? ' is-bare' : '') + '">' +
        '<img src="' + img.src + '" alt="' + (img.alt || "") + '"' +
          (opts.eager ? ' fetchpriority="high"' : ' loading="lazy"') +
          ' decoding="async" class="fade-img">' +
        (img.caption ? '<figcaption>' + img.caption + '</figcaption>' : '') +
      '</figure>'
    );
  }

  /* -------------------------------------------------------------- header -- */
  function mountHeader() {
    var nav = [
      { href: "index.html", label: "Work",  page: "home" },
      { href: "about.html", label: "About me", page: "about" }
    ].map(function (n) {
      return '<a href="' + n.href + '"' + (n.page === page ? ' aria-current="page"' : '') + '>' + n.label + '</a>';
    }).join("");

    document.getElementById("site-head").replaceWith(el(
      '<header class="head">' +
        '<div class="head__in">' +
          '<a class="head__name" href="index.html">' + S.name + ' <span style="color:var(--muted)">— ' + S.role + '</span></a>' +
          '<span class="head__clock" id="clock">' + S.location + '</span>' +
          '<nav class="head__nav">' + nav + '</nav>' +
        '</div>' +
      '</header>'
    ));

    var out = document.getElementById("clock");
    function tick() {
      var t = new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit", minute: "2-digit", timeZone: S.timezone
      }).format(new Date());
      out.textContent = S.location + " — " + t;
    }
    tick();
    setInterval(tick, 15000);

    var head = document.querySelector(".head");
    var onScroll = function () { head.classList.toggle("is-stuck", window.scrollY > 4); };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
  }

  /* -------------------------------------------------------------- footer -- */
  function mountFooter() {
    var links = S.links.map(function (l) {
      return '<a href="' + l.url + '" target="_blank" rel="noopener">' + l.label + '</a>';
    }).join("");

    document.getElementById("site-foot").replaceWith(el(
      '<footer class="foot">' +
        '<div class="wrap">' +
          '<div class="foot__top">' +
            '<div>' +
              '<p class="label" style="padding-bottom:10px">Get in touch</p>' +
              '<a class="foot__mail link-u" href="mailto:' + S.email + '">' + S.email + '</a>' +
            '</div>' +
            '<div class="foot__links">' +
              '<p class="label" style="padding-bottom:6px">Elsewhere</p>' + links +
            '</div>' +
            '<a class="label" href="#top" style="color:var(--ink)">Back to top ↑</a>' +
          '</div>' +
          '<div class="foot__bottom">' +
            '<span>© ' + new Date().getFullYear() + ' ' + S.name + '</span>' +
            '<span>' + S.location + '</span>' +
          '</div>' +
        '</div>' +
      '</footer>'
    ));
  }

  /* ---------------------------------------------------------------- home -- */
  function mountHome() {
    var rows = projects.map(function (p, i) {
      return (
        '<a class="row" href="' + p.slug + '.html">' +
          '<span class="row__bg" aria-hidden="true">' +
            '<img src="' + (p.rowBg || p.cover.src) + '" alt="" loading="lazy" decoding="async">' +
          '</span>' +
          '<span class="row__idx">' + num(i) + '</span>' +
          '<span class="row__title">' + p.title + '</span>' +
          '<span class="row__desc">' + p.tagline + '</span>' +
          '<span class="row__year">' + p.year + '</span>' +
          '<span class="row__go" aria-hidden="true">↗</span>' +
        '</a>'
      );
    }).join("");

    var cards = projects.map(function (p, i) {
      return (
        '<a class="card reveal" href="' + p.slug + '.html">' +
          '<figure><img src="' + p.cover.src + '" alt="' + p.cover.alt + '" loading="lazy" decoding="async" class="fade-img"></figure>' +
          '<div class="card__meta"><b>' + num(i) + ' — ' + p.title + '</b><span>' + p.category + ', ' + p.year + '</span></div>' +
        '</a>'
      );
    }).join("");

    document.getElementById("main").innerHTML =
      '<section class="hero-banner">' +
        '<div class="hero-banner__bg"><img src="' + S.home.banner + '" alt="" loading="eager" fetchpriority="high" decoding="async" class="fade-img"></div>' +
        '<div class="hero-banner__scrim" aria-hidden="true"></div>' +
        '<div class="wrap hero">' +
          '<h1 class="hero__statement">' + S.home.statement + '</h1>' +
          '<div class="hero__aside">' +
            '<p class="hero__intro">' + S.home.intro + '</p>' +
            (S.home.availability ? '<p class="hero__where label">' + S.home.availability + '</p>' : '') +
          '</div>' +
        '</div>' +
      '</section>' +

      '<section class="wrap work" id="work">' +
        '<div class="work__bar">' +
          '<p class="label">' + S.home.workLabel + ' <span style="color:var(--line-strong)">/</span> ' + S.home.workYears + '</p>' +
          '<div class="work__views">' +
            '<button type="button" data-view="list" aria-pressed="false">Index</button>' +
            '<button type="button" data-view="grid" aria-pressed="false">Grid</button>' +
          '</div>' +
        '</div>' +
        '<div class="list" id="view-list" hidden>' + rows + '</div>' +
        '<div class="grid" id="view-grid" hidden>' + cards + '</div>' +
      '</section>';

    /* view toggle ------------------------------------------------------ */
    var list = document.getElementById("view-list");
    var grid = document.getElementById("view-grid");
    var btns = document.querySelectorAll("[data-view]");

    function setView(v, persist) {
      list.hidden = v !== "list";
      grid.hidden = v !== "grid";
      btns.forEach(function (b) { b.setAttribute("aria-pressed", String(b.dataset.view === v)); });
      if (persist) { try { localStorage.setItem("gfn-view", v); } catch (e) {} }
    }
    btns.forEach(function (b) { b.addEventListener("click", function () { setView(b.dataset.view, true); }); });

    /* default: Index everywhere. Only a view the visitor has actually
       clicked gets remembered — the computed default is never written to
       storage. */
    var storedView = null;
    try { storedView = localStorage.getItem("gfn-view"); } catch (e) {}
    var initialView = (storedView === "list" || storedView === "grid") ? storedView : "list";
    setView(initialView, false);
  }


  /* ------------------------------------------------------ process strip -- */
  var TONES = ["#F7F5F0", "#F2EFE8", "#F6F3ED", "#EFEBE3", "#F8F6F1", "#F1EEE6"];

  function stripHTML(list) {
    var items = list.map(function (it, i) {
      if (it.empty) {
        return '<button class="strip__item is-empty" type="button" data-i="' + i +
               '" aria-label="Process image ' + (i + 1) + '" style="background:' +
               TONES[i % TONES.length] + '"></button>';
      }
      return '<button class="strip__item" type="button" data-i="' + i + '">' +
               '<img src="' + it.src + '" alt="' + (it.alt || "") + '" loading="lazy" decoding="async">' +
             '</button>';
    }).join("");
    return '<section class="wrap"><p class="label strip__label">' + (S.processLabel || "Process") + '</p></section>' +
           '<div class="wrap strip-wrap">' +
             '<button class="strip__nav strip__nav--prev" type="button" aria-label="Scroll left">←</button>' +
             '<div class="strip"><div class="strip__track">' + items + '</div></div>' +
             '<button class="strip__nav strip__nav--next" type="button" aria-label="Scroll right">→</button>' +
           '</div>';
  }

  function wireStrip(root, list) {
    var strip = root.querySelector(".strip");
    if (!strip) return;

    var wrap = root.querySelector(".strip-wrap");
    var track = strip.querySelector(".strip__track");
    var prevBtn = wrap.querySelector(".strip__nav--prev");
    var nextBtn = wrap.querySelector(".strip__nav--next");

    /* statisk bånd — bla med finger/touchpad, eller pilene under */
    function updateNav() {
      var max = strip.scrollWidth - strip.clientWidth;
      var fits = max <= 1;
      wrap.classList.toggle("strip-wrap--no-nav", fits);
      if (fits) return;
      prevBtn.disabled = strip.scrollLeft <= 1;
      nextBtn.disabled = strip.scrollLeft >= max - 1;
    }
    function scrollByPage(dir) {
      strip.scrollBy({ left: dir * strip.clientWidth * 0.85, behavior: "smooth" });
    }
    prevBtn.addEventListener("click", function () { scrollByPage(-1); });
    nextBtn.addEventListener("click", function () { scrollByPage(1); });
    strip.addEventListener("scroll", updateNav, { passive: true });
    addEventListener("resize", updateNav);
    updateNav();

    /* one lightbox for the page */
    var lb = el(
      '<div class="lb" hidden>' +
        '<button class="lb__nav lb__prev" type="button" aria-label="Previous">\u2190</button>' +
        '<div class="lb__stage"><img alt=""></div>' +
        '<button class="lb__nav lb__next" type="button" aria-label="Next">\u2192</button>' +
        '<button class="lb__x" type="button" aria-label="Close">\u2715</button>' +
      '</div>');
    document.body.appendChild(lb);

    var stage = lb.querySelector(".lb__stage");
    var img = lb.querySelector("img");
    var at = 0;

    function show(i) {
      at = (i + list.length) % list.length;
      var it = list[at];
      stage.classList.toggle("is-empty", !!it.empty);
      stage.style.setProperty("--tone", TONES[at % TONES.length]);
      if (it.empty) { img.removeAttribute("src"); img.hidden = true; }
      else { img.hidden = false; img.src = it.src; img.alt = it.alt || ""; }
    }
    function open(i) { show(i); lb.hidden = false; document.body.classList.add("is-locked"); }
    function close() { lb.hidden = true; document.body.classList.remove("is-locked"); }

    strip.addEventListener("click", function (e) {
      var b = e.target.closest(".strip__item");
      if (b) open(parseInt(b.dataset.i, 10));
    });
    lb.querySelector(".lb__x").addEventListener("click", close);
    lb.querySelector(".lb__prev").addEventListener("click", function () { show(at - 1); });
    lb.querySelector(".lb__next").addEventListener("click", function () { show(at + 1); });
    lb.addEventListener("click", function (e) { if (e.target === lb || e.target === stage) close(); });
    addEventListener("keydown", function (e) {
      if (lb.hidden) return;
      if (e.key === "Escape") close();
      else if (e.key === "ArrowLeft") show(at - 1);
      else if (e.key === "ArrowRight") show(at + 1);
    });
  }

  /* ------------------------------------------------------------- project -- */
  function mountProject() {
    var slug = document.body.dataset.project;
    var i = projects.findIndex(function (p) { return p.slug === slug; });
    if (i < 0) { document.getElementById("main").innerHTML = '<div class="wrap hero"><h1 class="hero__statement">Not found</h1></div>'; return; }

    var p = projects[i];
    var next = projects[(i + 1) % projects.length];
    document.title = p.title + " — " + S.name;

    var list = (p.process && p.process.length)
      ? p.process
      : new Array(S.processPlaceholders || 10).fill(0).map(function () { return { empty: true }; });

    var meta = p.meta.map(function (m) {
      return '<div class="pmeta__row"><dt class="label" style="color:var(--muted)">' + m[0] + '</dt><dd>' + m[1] + '</dd></div>';
    }).join("");

    var blocks = p.blocks.map(function (b, bi) {
      if (b.type === "text") {
        return '<div class="block-text reveal"><h2>' + b.heading + '</h2><p>' + b.body + '</p></div>';
      }
      if (b.type === "duo") {
        return '<div class="duo">' + b.images.map(function (im) { return shot(im); }).join("") + '</div>';
      }
      if (b.type === "split") {
        return '<div class="split">' +
          '<div class="block-text"><h2>' + b.heading + '</h2><p>' + b.body + '</p></div>' +
          shot(b.image) +
        '</div>';
      }
      return shot(b, { eager: bi === 0, reveal: bi !== 0 });
    }).join("");

    var award = p.award
      ? '<a class="award" href="' + p.award.href + '" target="_blank" rel="noopener">' +
          '<img src="' + p.award.src + '" alt="' + p.award.alt +
          '" loading="lazy" decoding="async"></a>'
      : "";

    document.getElementById("main").innerHTML =
      '<header class="wrap phead">' +
        '<p class="phead__top label">' + num(i) + ' <span style="color:var(--line-strong)">/</span> ' + p.category + '</p>' +
        '<div class="phead__grid">' +
          '<h1>' + p.title + '</h1>' +
          '<p class="phead__tag">' + p.tagline + '</p>' +
        '</div>' +
        '<dl class="pmeta">' + meta + '</dl>' +
        award +
      '</header>' +

      '<div class="wrap pbody">' +
        '<p class="plead reveal">' + p.intro + '</p>' +
        blocks +
      '</div>' +

      stripHTML(list) +

      '<div class="wrap">' +
        '<a class="pnext" href="' + next.slug + '.html">' +
          '<span class="label">Next project</span>' +
          '<span class="pnext__title">' + next.title + ' ↗</span>' +
        '</a>' +
      '</div>';

    wireStrip(document.getElementById("main"), list);
  }

  /* --------------------------------------------------------------- about -- */
  function renderAboutList(l) {
    return '<div class="about__list"><h2>' + l.title + '</h2><ul>' +
      l.items.map(function (it) {
        if (!Array.isArray(it)) return '<li>' + it + '</li>';
        if (it[0] === "") return '<li class="group">' + it[1] + '</li>';
        /* tredje element (valgfritt) = et merke/bilde vist i egen kolonne til høyre */
        if (it[2]) {
          return '<li class="pair pair--aside"><span>' + it[0] + '</span><span>' + it[1] + '</span><span class="pair__aside">' + it[2] + '</span></li>';
        }
        return '<li class="pair"><span>' + it[0] + '</span><span>' + it[1] + '</span></li>';
      }).join("") +
    '</ul></div>';
  }

  function mountAbout() {
    var a = S.about;

    var listBlocks = a.lists.map(function (l) {
      return { pair: !!l.pair, html: renderAboutList(l) };
    });

    /* To etterfølgende lister merket "pair: true" i content/site.js vises
       side om side i én rad, i stedet for stablet under hverandre. */
    var lists = "";
    for (var li = 0; li < listBlocks.length; li++) {
      if (listBlocks[li].pair && listBlocks[li + 1] && listBlocks[li + 1].pair) {
        lists += '<div class="about__list-pair">' + listBlocks[li].html + listBlocks[li + 1].html + '</div>';
        li++;
      } else {
        lists += listBlocks[li].html;
      }
    }

    document.getElementById("main").innerHTML =
      '<section class="wrap about">' +
        '<h1>' + a.title + '</h1>' +
        '<div class="about__cols">' +
          '<div class="about__text">' +
            a.paragraphs.map(function (t) { return '<p>' + t + '</p>'; }).join("") +
            '<p class="label" style="padding-top:8px">' + a.contactNote + '</p>' +
            '<div class="about__media about__media--inline about__media--desktop">' + shot(a.portrait, { eager: true, reveal: false }) + '</div>' +
            (a.recognition ? '<div class="about__recognition">' + renderAboutList(a.recognition) + '</div>' : '') +
          '</div>' +
          '<div class="about__side">' +
            '<div class="about__media">' +
              shot(a.second) +
            '</div>' +
            '<div class="about__lists">' + lists + '</div>' +
          '</div>' +
          '<div class="about__media about__media--inline about__media--mobile">' + shot(a.portrait, { reveal: false }) + '</div>' +
        '</div>' +
      '</section>';
  }

  /* --------------------------------------------------------------- motion -- */
  function polish() {
    document.querySelectorAll("img.fade-img").forEach(function (img) {
      if (img.complete) img.classList.add("is-loaded");
      else img.addEventListener("load", function () { img.classList.add("is-loaded"); }, { once: true });
    });

    if (!("IntersectionObserver" in window)) {
      document.querySelectorAll(".reveal").forEach(function (n) { n.classList.add("is-in"); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add("is-in"); io.unobserve(e.target); }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.05 });
    document.querySelectorAll(".reveal").forEach(function (n) { io.observe(n); });
  }

  mountHeader();
  if (page === "home") mountHome();
  else if (page === "project") mountProject();
  else if (page === "about") mountAbout();
  mountFooter();
  polish();
})();
