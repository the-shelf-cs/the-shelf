/* ==========================================================================
   Study Shelf — app
   Plain JS, no build step, no fetch(). Subjects come from window.SUBJECTS,
   registered by the files in content/ that index.html loads with <script>.
   ========================================================================== */
(function () {
  "use strict";

  var STORE_KEY = "study-shelf:v1";
  var FLIP_KEY = "study-shelf:flipped";
  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var narrowMQ = window.matchMedia("(max-width: 860px)");
  var anim = !reduceMQ.matches;

  /* How wide a figure is drawn, so the browser picks the smallest rendition
     that still looks sharp: the 44rem reading column on a wide screen, the
     full width on a phone. */
  var FIG_SIZES = "(min-width: 1180px) 660px, (min-width: 720px) calc(100vw - 7rem), calc(100vw - 4rem)";

  var app = document.getElementById("app");
  var main = document.getElementById("main");

  /* ---------------------------------------------------------------- storage */

  var store = (function () {
    var d = { theme: null, last: {}, read: {}, mode: {}, score: {} };
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) {
        var v = JSON.parse(raw);
        if (v && typeof v === "object") {
          if (v.theme === "light" || v.theme === "dark") d.theme = v.theme;
          if (v.last && typeof v.last === "object") d.last = v.last;
          if (v.read && typeof v.read === "object") d.read = v.read;
          if (v.mode && typeof v.mode === "object") d.mode = v.mode;
          if (v.score && typeof v.score === "object") d.score = v.score;
        }
      }
    } catch (e) { /* storage blocked: run without memory */ }
    return d;
  })();

  var saveTimer = null;
  function persist(now) {
    if (saveTimer) { window.clearTimeout(saveTimer); saveTimer = null; }
    var write = function () {
      try { window.localStorage.setItem(STORE_KEY, JSON.stringify(store)); } catch (e) {}
    };
    if (now) write();
    else saveTimer = window.setTimeout(write, 1200);
  }

  function isRead(slug, i) {
    var list = store.read[slug];
    return Array.isArray(list) && list.indexOf(i) !== -1;
  }
  /* How a question set went: one entry per question answered, 1 for right and
     0 for wrong, kept per subject and set. Nothing leaves the browser. */
  function scoreKey(slug, setId) { return slug + "/" + setId; }
  function scoreSummary(slug, setId) {
    var m = store.score[scoreKey(slug, setId)];
    if (!m) return null;
    var ids = Object.keys(m);
    if (!ids.length) return null;
    var correct = 0;
    ids.forEach(function (id) { if (m[id]) correct++; });
    return { answered: ids.length, correct: correct };
  }
  function recordAnswer(slug, setId, qid, right) {
    var k = scoreKey(slug, setId);
    var m = store.score[k] || (store.score[k] = {});
    m[qid] = right ? 1 : 0;
    persist(true);
  }

  function markRead(slug, i) {
    if (!Array.isArray(store.read[slug])) store.read[slug] = [];
    if (store.read[slug].indexOf(i) === -1) {
      store.read[slug].push(i);
      persist(true);
    }
  }

  /* Which language a lecture is read in: "en" for the original, "ar" for the
     Arabic explanation. Kept per lecture, so switching one leaves the rest. */
  function modeKey(slug, i) { return slug + ":" + i; }
  function readMode(slug, i) {
    return store.mode[modeKey(slug, i)] === "ar" ? "ar" : "en";
  }
  function writeMode(slug, i, mode) {
    store.mode[modeKey(slug, i)] = mode;
    persist(true);
  }

  /* ------------------------------------------------------------------ utils */

  var ESC = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
  function esc(s) {
    return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) { return ESC[c]; });
  }
  /* tiny inline formatter: `code`, **bold**, *italic* */
  function inline(s) {
    var out = esc(s);
    out = out.replace(/`([^`]+)`/g, "<code>$1</code>");
    out = out.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    out = out.replace(/(^|[\s(])\*([^*\n]+)\*/g, "$1<em>$2</em>");
    return out;
  }
  function h(tag, attrs, kids) {
    var node = document.createElement(tag);
    if (attrs) {
      Object.keys(attrs).forEach(function (k) {
        var v = attrs[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") node.className = v;
        else if (k === "html") node.innerHTML = v;
        else if (k === "text") node.textContent = v;
        else if (k.slice(0, 2) === "on" && typeof v === "function") node.addEventListener(k.slice(2), v);
        else node.setAttribute(k, v === true ? "" : v);
      });
    }
    (kids || []).forEach(function (c) {
      if (c === null || c === undefined || c === false) return;
      node.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
    });
    return node;
  }
  function svgArrow(dir) {
    var d = dir === "left" ? "M14 5l-6 6 6 6" : "M6 5l6 6-6 6";
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 20 20");
    svg.setAttribute("width", "14");
    svg.setAttribute("height", "14");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.7");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", d);
    svg.appendChild(p);
    return svg;
  }
  function svgTick() {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 20 20");
    svg.setAttribute("width", "12");
    svg.setAttribute("height", "12");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "2.2");
    svg.setAttribute("stroke-linecap", "round");
    svg.setAttribute("stroke-linejoin", "round");
    var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
    p.setAttribute("d", "M4 10.5l4 4 8-9");
    svg.appendChild(p);
    return svg;
  }

  /* Images in a figure carry their real pixel size, so the page reserves the
     space before the file arrives and nothing jumps while you read.
     Each one is also upgraded to a <picture>: AVIF first, then WebP, at three
     widths, with the original PNG left as the fallback. Both lists come from
     assets/figures.js, built by tools/build-figures.mjs. */
  function upgradeFigures(root) {
    var sizes = window.FIGURE_SIZES || null;
    var variants = window.FIGURE_VARIANTS || null;
    Array.prototype.forEach.call(root.querySelectorAll("img"), function (img) {
      if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
      if (!img.getAttribute("loading")) img.setAttribute("loading", "lazy");
      var src = img.getAttribute("src");
      var size = sizes && sizes[src];
      var v = variants && variants[src];
      if (size && size.length === 2) {
        if (!img.getAttribute("width")) img.setAttribute("width", size[0]);
        if (!img.getAttribute("height")) img.setAttribute("height", size[1]);
      }
      var frame = img.closest ? img.closest(".figure__frame") : null;

      /* Which plate the figure sits on, and whether the dark theme inverts it.
         This is a property of the picture, not of the renditions: a tree that
         has never run tools/build-figures.mjs has no renditions at all, and
         its figures still need the right plate in the dark theme. */
      if (v && v.plain) {
        if (frame) frame.classList.add("figure__frame--plain");
      } else if (v && v.paper) {
        if (frame) frame.classList.add("figure__frame--paper");
      }

      if (frame) enableZoom(img, frame);
      if (!v || !img.parentNode) return;

      /* The original PNG in src is the one file that is always there.
         Renditions are generated, so a tree that has not been through
         tools/build-figures.mjs has none: figures.js then lists none and the
         PNG is used at full size. If a listed rendition is missing anyway (a
         file deleted after the build, a deploy that skipped it), the browser
         picks that <source> and reports the failure on the img — which never
         falls back to src by itself — so the handler drops the <source>s and
         loads the PNG. A missing rendition costs weight, never the figure. */
      var original = src;
      var dropped = false;
      img.addEventListener("error", function () {
        if (dropped) return;
        dropped = true;
        var pic = img.parentNode;
        if (pic && pic.tagName === "PICTURE") {
          Array.prototype.forEach.call(pic.querySelectorAll("source"), function (s) {
            s.parentNode.removeChild(s);
          });
        }
        img.removeAttribute("srcset");
        img.removeAttribute("sizes");
        if (img.getAttribute("src") !== original) img.setAttribute("src", original);
      });

      var rend = v.rend || null;
      var sources = rend ? [
        ["image/avif", "avif", rend.avif || []],
        ["image/webp", "webp", rend.webp || []]
      ].filter(function (pair) { return pair[2].length; }) : [];
      if (!sources.length) return;

      var stem = src.replace(/\.[a-z0-9]+$/i, "");
      var picture = document.createElement("picture");
      sources.forEach(function (pair) {
        var source = document.createElement("source");
        source.type = pair[0];
        source.setAttribute("srcset", pair[2].map(function (w) {
          return stem + ".w" + w + "." + pair[1] + " " + w + "w";
        }).join(", "));
        source.setAttribute("sizes", FIG_SIZES);
        picture.appendChild(source);
      });
      img.setAttribute("sizes", FIG_SIZES);
      img.parentNode.insertBefore(picture, img);
      picture.appendChild(img);
    });
  }

  /* ------------------------------------------------------------ figure zoom */

  /* A slide is dense, and the reading column is 44rem wide: the smallest type
     on a lecture slide is not readable there. Clicking a figure (or Enter on
     it) opens the same picture over the page, at its own size and scrollable,
     keeping the plate and inversion it had inline so the zoomed view never
     changes colour under the reader. */
  var ZOOM = { root: null, stage: null, img: null, nat: { w: 0, h: 0 }, scale: 1, fit: true, from: null };

  function zoomName(img) {
    var alt = (img.getAttribute("alt") || "").trim();
    if (alt) return alt;
    var fig = img.closest ? img.closest("figure") : null;
    var cap = fig ? fig.querySelector("figcaption") : null;
    return (cap && cap.textContent.trim()) || "Figure";
  }

  function zoomApply() {
    var img = ZOOM.img;
    if (!img) return;
    if (ZOOM.fit) {
      img.style.width = "";
      img.style.maxWidth = "100%";
      img.style.maxHeight = "calc(100vh - 9rem)";
    } else {
      img.style.maxWidth = "none";
      img.style.maxHeight = "none";
      img.style.width = ZOOM.nat.w ? Math.round(ZOOM.nat.w * ZOOM.scale) + "px" : "auto";
    }
  }

  function closeZoom() {
    if (!ZOOM.root) return;
    if (ZOOM.root.parentNode) ZOOM.root.parentNode.removeChild(ZOOM.root);
    document.documentElement.classList.remove("zoom-open");
    var back = ZOOM.from;
    ZOOM.root = ZOOM.stage = ZOOM.img = null;
    ZOOM.from = null;
    if (back && back.focus) { try { back.focus({ preventScroll: true }); } catch (e) {} }
  }

  function openZoom(img, frame) {
    closeZoom();
    var src = img.currentSrc || img.getAttribute("src");
    if (!src) return;
    var name = zoomName(img);
    ZOOM.from = img;
    ZOOM.scale = 1;
    ZOOM.fit = true;

    var big = h("img", { class: "zoom__img", src: src, alt: img.getAttribute("alt") || "" });
    ZOOM.img = big;
    ZOOM.nat = { w: img.naturalWidth || Number(img.getAttribute("width")) || 0, h: img.naturalHeight || 0 };

    var stage = h("div", { class: "zoom__stage" }, [big]);
    var bar = h("div", { class: "zoom__bar" });
    var cap = h("p", { class: "zoom__cap", text: name });

    var btn = function (text, label, on) {
      var b = h("button", { class: "zoom__btn", type: "button", text: text, "aria-label": label || text });
      b.addEventListener("click", on);
      return b;
    };
    var zoomBy = function (dir) {
      ZOOM.fit = false;
      ZOOM.scale = Math.min(4, Math.max(0.5, ZOOM.scale * (dir > 0 ? 1.25 : 0.8)));
      zoomApply();
    };
    var fit = btn("Fit", "Fit the figure to the screen", function () { ZOOM.fit = true; zoomApply(); });
    var actual = btn("1:1", "Show the figure at its own pixel size", function () { ZOOM.fit = false; ZOOM.scale = 1; zoomApply(); });
    var out = btn("−", "Zoom out", function () { zoomBy(-1); });
    var into = btn("+", "Zoom in", function () { zoomBy(1); });
    var shut = btn("Close", "Close the enlarged figure", closeZoom);
    bar.appendChild(h("span", { class: "zoom__tools" }, [out, into, fit, actual]));
    bar.appendChild(shut);

    var root = h("div", {
      class: "zoom" + (frame && frame.classList.contains("figure__frame--paper") ? " zoom--paper" : "") +
        (frame && frame.classList.contains("figure__frame--plain") ? " zoom--plain" : ""),
      role: "dialog", "aria-modal": "true", "aria-label": "Enlarged figure: " + name
    }, [bar, stage, cap]);
    ZOOM.root = root;
    ZOOM.stage = stage;

    root.addEventListener("mousedown", function (e) { if (e.target === root || e.target === stage) closeZoom(); });
    root.addEventListener("keydown", function (e) {
      if (e.key === "Escape") { e.preventDefault(); closeZoom(); return; }
      if (e.key === "+" || e.key === "=") { e.preventDefault(); zoomBy(1); return; }
      if (e.key === "-" || e.key === "_") { e.preventDefault(); zoomBy(-1); return; }
      if (e.key === "0") { e.preventDefault(); ZOOM.fit = true; zoomApply(); return; }
      if (e.key === "Tab") {
        var items = Array.prototype.slice.call(root.querySelectorAll("button"));
        var at = items.indexOf(document.activeElement);
        if (!items.length) return;
        if (e.shiftKey && at <= 0) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && at === items.length - 1) { e.preventDefault(); items[0].focus(); }
      }
    });

    document.body.appendChild(root);
    document.documentElement.classList.add("zoom-open");
    zoomApply();
    /* The rendition on the page is already in cache; the original carries the
       detail the zoom exists for, so it is swapped in once it has loaded. */
    var original = img.getAttribute("src");
    if (original && original !== src) {
      var pre = new Image();
      pre.onload = function () { if (ZOOM.img && ZOOM.img.parentNode) ZOOM.img.src = original; };
      pre.src = original;
    }
    try { shut.focus(); } catch (e) {}
  }

  /* Clicking the picture is the obvious gesture; the keyboard gets the same
     thing through Enter or Space on a focused figure. */
  function enableZoom(img, frame) {
    if (img.getAttribute("data-zoom")) return;
    img.setAttribute("data-zoom", "on");
    img.setAttribute("tabindex", "0");
    img.setAttribute("role", "button");
    img.setAttribute("aria-label", "Enlarge figure: " + zoomName(img));
    img.addEventListener("click", function () { openZoom(img, frame); });
    img.addEventListener("keydown", function (e) {
      if (e.key === "Enter" || e.key === " " || e.key === "Spacebar") {
        e.preventDefault();
        openZoom(img, frame);
      }
    });
  }

  function words(text) {
    if (!text) return 0;
    return String(text).trim().split(/\s+/).filter(Boolean).length;
  }
  function lectureWords(lec) {
    var n = words(lec.bigPicture) + words(lec.title);
    (lec.sections || []).forEach(function (s) {
      n += words(s.heading) + words(s.define) + words(s.explain) + words(s.example) + words(s.connect);
      (s.blocks || []).forEach(function (b) {
        n += words(b.text) + words(b.caption) + words(b.title) + words(b.formula) +
          words(b.purpose) + words(b.why) + words(b.output) + words(b.measures) + words(b.when);
        if (b.items) b.items.forEach(function (it) { n += words(typeof it === "string" ? it : (it.term || "") + " " + (it.definition || "") + " " + (it.text || "") + " " + (it.code || "")); });
        if (b.rows) b.rows.forEach(function (r) { r.forEach(function (c) { n += words(c); }); });
        if (b.symbols) b.symbols.forEach(function (sy) { n += words(sy.symbol) + words(sy.meaning); });
        if (b.trace) b.trace.forEach(function (st) { n += words(st.step || st.text) + words(st.vars); });
        if (b.example && b.example.steps) b.example.steps.forEach(function (st) { n += words(st.text) + words(st.math); });
      });
    });
    (lec.keyTerms || []).forEach(function (t) { n += words(t.term) + words(t.definition); });
    (lec.oral || []).forEach(function (t) { n += words(t.concept || t.question) + words(t.answer); });
    (lec.professorQuestions || lec.doctorQuestions || []).forEach(function (t) {
      if (typeof t === "string") n += words(t);
      else n += words(t.question || t.q || t.text) + words(t.answer || t.a);
    });
    (lec.recap || []).forEach(function (t) { n += words(t); });
    return n;
  }
  function readMinutes(lec) {
    return Math.max(2, Math.round(lectureWords(lec) / 190));
  }

  /* --------------------------------------------------------------- subjects */

  /* Every subject starts as one line in window.SHELF_INDEX (content/index.js):
     the cover, the lecture count, the practice papers. The book itself —
     lectures, sections, figures — is a separate file that arrives only when the
     subject is opened, and then replaces its line in this list. */
  function subjectMeta(slug) {
    var list = window.SHELF_INDEX || [];
    for (var i = 0; i < list.length; i++) if (list[i].slug === slug) return list[i];
    return null;
  }
  function listSubjects() {
    var bag = window.SUBJECTS || {};
    var out = [];
    var seen = {};
    (window.SHELF_INDEX || []).forEach(function (m) {
      seen[m.slug] = true;
      out.push(bag[m.slug] || {
        slug: m.slug, title: m.title, subtitle: m.subtitle, kicker: m.kicker,
        accent: m.accent, order: m.order, dir: m.dir, demo: m.demo,
        practice: m.practice || {}, lectureCount: m.lectureCount,
        titles: m.titles || [], lectures: null
      });
    });
    Object.keys(bag).forEach(function (k) {
      if (!seen[k]) out.push(bag[k]);
    });
    return out.sort(function (a, b) {
      var ao = typeof a.order === "number" ? a.order : 999;
      var bo = typeof b.order === "number" ? b.order : 999;
      if (ao !== bo) return ao - bo;
      return String(a.title || a.slug).localeCompare(String(b.title || b.slug));
    });
  }
  function findSubject(slug) {
    var all = listSubjects();
    for (var i = 0; i < all.length; i++) if (all[i].slug === slug) return all[i];
    return null;
  }
  function countLabel(subject) {
    var n = subject && subject.lectures ? subject.lectures.length : ((subject && subject.lectureCount) || 0);
    var L = labelsFor(subject);
    return n === 0 ? L.noLectures : L.lectures(n);
  }
  function bookMeta(s, lectures, L) {
    var parts = [countLabel(s)];
    if (lectures.length) parts.push(L.minutes(totalMinutes(lectures)));
    var read = 0;
    lectures.forEach(function (l, i) { if (isRead(s.slug, i)) read++; });
    if (read) parts.push(L.readCount(read, lectures.length));
    return parts.join(" · ");
  }

  function scoreSuffix(slug, set, L) {
    var sum = scoreSummary(slug, set.lectureId);
    return sum ? " · " + L.scored(sum.correct, set.counts.total) : "";
  }

  function accentFor(s) {
    return (s && s.accent) || "#a9482a";
  }

  /* Interface labels. Arabic lectures get Arabic section labels; a subject can
     override any of them with its own `labels` object. */
  var LABELS = {
    en: {
      bigPicture: "The Big Picture",
      define: "Precise definition", explain: "In plain words", example: "Small example", connect: "Connection",
      keyTerms: "Key terms", oral: "Say It in the Oral",
      oralLede: "Complete answers you can say out loud, word for word.",
      professor: "Professor's Questions & Answers",
      professorLede: "The professor's own questions, worded exactly as asked, answered from this lecture only.",
      answerMissing: "The answer is not available in the provided lecture materials.",
      recap: "Quick Revision",
      contents: "Contents", onThisPage: "On this page",
      prevLecture: "Previous lecture", nextLecture: "Next lecture",
      contentsLink: "Contents", backToContents: "Back to contents",
      fSymbols: "Symbols", fMeasures: "What it measures", fWhen: "When it is used",
      fWorked: "Worked example", fResult: "Result",
      cPurpose: "Purpose", cKey: "Important statements", cTrace: "Execution trace",
      cOutput: "Output", cWhy: "Why this output appears",
      srcLecture: "Lecture content", srcInterpretation: "Interpretation", srcExtra: "Extra note",

      questions: "Questions",
      questionsLede: "Practice on this lecture: multiple choice, true or false, and oral questions. Every answer stays hidden until you check or reveal it.",
      noQuestions: "No questions for this subject yet.",
      questionSets: function (n) {
        if (!n) return "none";
        return n + (n === 1 ? " lecture with questions" : " lectures with questions");
      },
      questionsChip: function (n) { return "Questions · " + n; },
      catMcq: "MCQ", catTf: "True / False", catOral: "Oral / Essay",
      countMcq: function (n) { return n + " MCQ"; },
      countTf: function (n) { return n + " True / False"; },
      countOral: function (n) { return n + " Oral"; },
      chooseOne: "Choose one answer", chooseTf: "True or false?",
      check: "Check answer", retry: "Try again", reveal: "Reveal model answer", hide: "Hide answer",
      correct: "Correct.", incorrect: "Not correct.",
      answerLabel: "Correct answer",
      trueLabel: "True", falseLabel: "False",
      correction: "Corrected statement", explanation: "Explanation",
      modelAnswer: "Model answer", keyPoints: "Key points",
      noModel: "No model answer in the provided lecture materials.",
      difficulty: "Difficulty", topic: "Topic", source: "Source",
      prevQuestions: "Previous questions", nextQuestions: "Next questions", qBack: "All questions",
      demoNote: "Demo questions, written to test this system. To remove them, delete the questions/demo-networks/ folder and run node tools/build-questions.mjs.",

      lectures: function (n) { return n + (n === 1 ? " lecture" : " lectures"); },
      minutes: function (n) { return n + " min"; },
      lectureOf: function (i, n) { return "Lecture " + i + " / " + n; },
      lectureTag: function (i) { return "Lecture " + pad(i); },
      noLectures: "No lectures in this subject yet.",

      practicePaper: "Practice paper",
      practicePapers: "Practice papers",
      paper: "Paper",
      paperAndKey: "Paper and answer key",
      paperLede: "Try the paper with answers hidden until you check or reveal them.",
      tryPaper: "Try the paper",
      scannedPaper: "Scanned paper and answer key",
      readCount: function (n, total) { return n + " of " + total + " read"; },
      scoreLine: function (a, c, total) { return a + " of " + total + " answered · " + c + " correct"; },
      scored: function (c, total) { return "Score " + c + "/" + total; },
      checkYourself: "Check yourself",
      checkYourselfNote: "Answer the questions on this lecture while it is still fresh.",
      questionsOn: function (n) { return n + (n === 1 ? " question" : " questions") + " on this lecture"; },
      lastRead: "Last read",
      arabicTag: "Arabic",
      arabicHint: "Arabic explanation available"
    },
    ar: {
      bigPicture: "الصورة الكبيرة",
      define: "تعريف دقيق", explain: "بكلام أبسط", example: "مثال صغير", connect: "الصلة بما قبله",
      keyTerms: "مصطلحات أساسية", oral: "قولها في الشفوي",
      oralLede: "إجابات كاملة يمكنك قولها بصوتك كما هي.",
      professor: "أسئلة الدكتور والإجابات",
      professorLede: "أسئلة الدكتور بنصها كما وردت، وإجاباتها من المحاضرة فقط.",
      answerMissing: "الإجابة غير متوفرة في مواد المحاضرة المقدمة.",
      recap: "مراجعة سريعة",
      contents: "المحتويات", onThisPage: "في هذه الصفحة",
      prevLecture: "المحاضرة السابقة", nextLecture: "المحاضرة التالية",
      contentsLink: "المحتويات", backToContents: "رجوع إلى المحتويات",
      fSymbols: "الرموز", fMeasures: "اللي بيقيسه", fWhen: "إمتى وليه بنستخدمه",
      fWorked: "مثال محلول", fResult: "الناتج",
      cPurpose: "الهدف", cKey: "الأجزاء المهمة", cTrace: "تتبع التنفيذ",
      cOutput: "الناتج", cWhy: "ليه الناتج ده",
      srcLecture: "من المحاضرة", srcInterpretation: "فهم وشرح", srcExtra: "ملاحظة إضافية",

      questions: "الأسئلة",
      questionsLede: "تدريب على المحاضرة: اختيار من متعدد، صح أو خطأ، وأسئلة شفوية. كل إجابة مخفية لحد ما تختار إنك تشوفها.",
      noQuestions: "لا توجد أسئلة لهذه المادة بعد.",
      questionSets: function (n) {
        if (!n) return "لا شيء";
        return n === 1 ? "محاضرة واحدة فيها أسئلة" : n + " محاضرات فيها أسئلة";
      },
      questionsChip: function (n) { return "أسئلة · " + n; },
      catMcq: "اختيار من متعدد", catTf: "صح أو خطأ", catOral: "شفوي / مقالي",
      countMcq: function (n) { return n + " اختيار من متعدد"; },
      countTf: function (n) { return n + " صح أو خطأ"; },
      countOral: function (n) { return n + " شفوي"; },
      chooseOne: "اختر إجابة واحدة", chooseTf: "صح أم خطأ؟",
      check: "تحقق من الإجابة", retry: "حاول تاني", reveal: "اعرض الإجابة النموذجية", hide: "اخفي الإجابة",
      correct: "صح.", incorrect: "مش صح.",
      answerLabel: "الإجابة الصحيحة",
      trueLabel: "صح", falseLabel: "خطأ",
      correction: "البيان المصحّح", explanation: "الشرح",
      modelAnswer: "الإجابة النموذجية", keyPoints: "النقاط المهمة",
      noModel: "لا توجد إجابة نموذجية في مواد المحاضرة المقدمة.",
      difficulty: "الصعوبة", topic: "الموضوع", source: "المصدر",
      prevQuestions: "الأسئلة السابقة", nextQuestions: "الأسئلة التالية", qBack: "كل الأسئلة",
      demoNote: "أسئلة تجريبية، مكتوبة لتجربة النظام. عشان تشيلها، امسح فولدر الأسئلة التجريبي وأعد بناء الحزمة. الطريقة كاملة في README.",

      lectures: function (n) { return n === 1 ? "محاضرة واحدة" : n + " محاضرات"; },
      minutes: function (n) { return n + " دقيقة"; },
      lectureOf: function (i, n) { return "المحاضرة " + i + " من " + n; },
      lectureTag: function (i) { return "المحاضرة " + pad(i); },
      noLectures: "لا توجد محاضرات في هذه المادة بعد.",

      practicePaper: "ورقة تدريب",
      practicePapers: "أوراق التدريب",
      paper: "ورقة",
      paperAndKey: "الورقة ونموذج الإجابة",
      paperLede: "جرّب الورقة والإجابات مخفية لحد ما تتحقق منها أو تعرضها.",
      tryPaper: "جرّب الورقة",
      scannedPaper: "الورقة الممسوحة ونموذج الإجابة",
      readCount: function (n, total) { return n + " من " + total + " مقروءة"; },
      scoreLine: function (a, c, total) { return "أجبت " + a + " من " + total + " · " + c + " صح"; },
      scored: function (c, total) { return "نتيجة " + c + "/" + total; },
      checkYourself: "اختبر نفسك",
      checkYourselfNote: "حل أسئلة المحاضرة وهي لسه طازة في دماغك.",
      questionsOn: function (n) { return n + " سؤال على المحاضرة"; },
      lastRead: "آخر قراءة",
      arabicTag: "عربي",
      arabicHint: "شرح بالعربية متاح"
    }
  };
  /* The interface stays English in both reading modes, by decision: the Arabic
     explanation translates the lecture, not the furniture around it. The `ar`
     table below is kept for a subject that is itself right to left; no subject
     sets `dir` today, so nothing here reaches the page. */
  function labelsFor(s, lec) {
    var dir = (lec && lec.dir) || (s && s.dir);
    var base = dir === "rtl" ? LABELS.ar : LABELS.en;
    var out = {};
    Object.keys(base).forEach(function (k) { out[k] = base[k]; });
    if (s && s.labels && typeof s.labels === "object") {
      Object.keys(s.labels).forEach(function (k) { out[k] = s.labels[k]; });
    }
    return out;
  }

  /* ---------------------------------------------------------------- routing */

  function practiceHref(slug, id) {
    return "#/s/" + encodeURIComponent(slug) + "/practice/" + encodeURIComponent(id);
  }

  function practiceFor(s, id) {
    return s.practice && Object.prototype.hasOwnProperty.call(s.practice, id) ? s.practice[id] : null;
  }

  function parseHash() {
    var raw = (window.location.hash || "").replace(/^#/, "");
    var m = /^\/s\/([^/]+)(?:\/l\/(\d+)(?:\/s\/([^/]+))?)?\/?$/.exec(raw);
    if (m) {
      var idx = m[2] ? parseInt(m[2], 10) : 0;
      return {
        view: m[2] === undefined ? "contents" : "lecture",
        slug: decodeURIComponent(m[1]),
        index: isNaN(idx) ? 0 : idx,
        anchor: m[3] ? decodeURIComponent(m[3]) : null
      };
    }
    m = /^\/s\/([^/]+)\/practice\/([^/]+)\/?$/.exec(raw);
    if (m) return { view: "practice", slug: decodeURIComponent(m[1]), paperId: decodeURIComponent(m[2]) };
    /* #/s/<slug>/q        → all the subject's question sets
       #/s/<slug>/q/<id>   → one lecture or practice question set */
    m = /^\/s\/([^/]+)\/q(?:\/([^/]+))?(?:\/q\/([^/]+))?\/?$/.exec(raw);
    if (m) {
      return {
        view: "questions",
        slug: decodeURIComponent(m[1]),
        setId: m[2] ? decodeURIComponent(m[2]) : null,
        qid: m[3] ? decodeURIComponent(m[3]) : null
      };
    }
    return { view: "home" };
  }

  var cleanup = null;
  var reader = null;          // active lecture state
  var lastKey = null;

  /* Put a search hit on screen: scroll it clear of the sticky header and move
     focus to it, so a keyboard reader lands on the matched section rather than
     at the top of a long page. */
  function jumpTo(id) {
    var el = document.getElementById(id);
    if (!el) return;
    var top = el.getBoundingClientRect().top + (window.scrollY || 0) - 84;
    window.scrollTo(0, Math.max(0, top));
    if (!el.hasAttribute("tabindex")) el.setAttribute("tabindex", "-1");
    try { el.focus({ preventScroll: true }); } catch (e) {}
  }

  function swap(node, meta, onMount) {
    closeZoom();
    if (cleanup) { try { cleanup(); } catch (e) {} cleanup = null; }
    reader = null;
    app.innerHTML = "";
    app.appendChild(node);
    document.body.dataset.view = meta.view;
    document.documentElement.style.setProperty("--accent", meta.accent || "#a9482a");
    document.title = meta.title;
    var fill = document.getElementById("readmeter-fill");
    if (fill) fill.style.width = "0%";
    if (main) { try { main.focus({ preventScroll: true }); } catch (e) { main.focus(); } }
    if (onMount) onMount(node);
  }

  /* ---------------------------------------------------------------- loading */

  /* Each book, the figure table and each question bank is one <script> that is
     added the first time a route needs it, then kept for the rest of the visit.
     No fetch, no build step: the files stay plain scripts that register
     themselves on window, so the site still works when opened from disk. */
  var pending = {};

  function loadScript(src) {
    if (pending[src]) return pending[src];
    pending[src] = new Promise(function (resolve, reject) {
      var s = document.createElement("script");
      s.src = src;
      s.async = false;
      s.onload = function () { resolve(); };
      s.onerror = function () {
        delete pending[src];
        reject(new Error("Could not load " + src));
      };
      document.head.appendChild(s);
    });
    return pending[src];
  }

  function loadBook(slug) {
    var meta = subjectMeta(slug);
    var figures = window.FIGURE_VARIANTS
      ? Promise.resolve()
      : loadScript("assets/figures.js").catch(function () {});
    /* which sets exist, so a contents page can list its questions and a lecture
       can show its count, without any question text */
    var sets = window.QUESTION_INDEX
      ? Promise.resolve()
      : loadScript("questions/index.js").catch(function () {});
    var ready = window.SUBJECTS && window.SUBJECTS[slug];
    if (ready && Array.isArray(ready.lectures)) {
      return Promise.all([figures, sets]).then(function () { return ready; });
    }
    if (!meta) return Promise.reject(new Error("Unknown subject: " + slug));
    return Promise.all([loadScript("content/" + meta.file), figures, sets]).then(function () {
      var s = window.SUBJECTS && window.SUBJECTS[slug];
      if (!s) throw new Error("content/" + meta.file + " did not register " + slug);
      return s;
    });
  }

  function loadQuestions(slug) {
    if (window.QUESTION_BANK && window.QUESTION_BANK[slug]) return Promise.resolve();
    return loadScript("questions/" + slug + ".js").catch(function () {});
  }

  /* Hovering or focusing a cover starts the download, so the click feels
     instant and a visitor who never opens the book pays nothing. */
  function prefetch(slug) {
    var meta = subjectMeta(slug);
    if (!meta || (window.SUBJECTS && window.SUBJECTS[slug])) return;
    if (pending["content/" + meta.file]) return;
    var link = document.createElement("link");
    link.rel = "prefetch";
    link.as = "script";
    link.href = "content/" + meta.file;
    document.head.appendChild(link);
  }

  /* ---------------------------------------------------------------- routing */

  var navToken = 0;

  function go() {
    var token = ++navToken;
    var r = parseHash();

    if (r.view === "home") {
      swap(buildHome(), { view: "home", accent: "#a9482a", title: "The Shelf · Computer Science, Mansoura" }, null);
      window.scrollTo(0, 0);
      return;
    }

    var meta = subjectMeta(r.slug);
    if (!meta) { window.location.replace("#/"); return; }

    var loaded = window.SUBJECTS && window.SUBJECTS[r.slug];
    if (loaded && Array.isArray(loaded.lectures)) { render(r, loaded, token); return; }

    /* First visit in this page load: draw the frame from the manifest, with the
       real title, while the book arrives. A slow connection never shows blank. */
    showPending(r, meta);
    loadBook(r.slug).then(function (subject) {
      if (token === navToken) render(r, subject, token);
    }).catch(function () {
      if (token === navToken) showFailed(r, meta);
    });
  }

  function render(r, subject, token) {
    if (r.view === "contents") {
      swap(buildContents(subject), {
        view: "contents",
        accent: accentFor(subject),
        title: (subject.title || subject.slug) + " · The Shelf"
      }, function (node) { mountContents(node); });
      window.scrollTo(0, 0);
      return;
    }

    if (r.view === "questions") {
      var sets = questionSetsFor(subject.slug).concat(practiceSetsFor(subject.slug));
      if (!r.setId && sets.length === 1) {
        window.location.replace("#/s/" + encodeURIComponent(subject.slug) + "/q/" + encodeURIComponent(sets[0].lectureId));
        return;
      }
      var set = r.setId ? questionSetById(subject.slug, r.setId) : null;
      if (r.setId && !set) { window.location.replace("#/s/" + encodeURIComponent(subject.slug)); return; }
      /* The question text lives in its own file: fetch it before drawing a set. */
      if (set && !(window.QUESTION_BANK && window.QUESTION_BANK[subject.slug])) {
        showPending(r, subjectMeta(subject.slug));
        loadQuestions(subject.slug).then(function () {
          if (token === navToken) render(r, subject, token);
        });
        return;
      }
      swap(buildQuestions(subject, set), {
        view: "questions",
        accent: accentFor(subject),
        title: (set ? (set.title || "Lecture " + ((set.index || 0) + 1)) : labelsFor(subject).questions) +
          " · " + (subject.title || subject.slug)
      }, null);
      window.scrollTo(0, 0);
      if (r.qid) jumpTo("q-" + r.qid);
      return;
    }

    if (r.view === "practice") {
      var paper = practiceFor(subject, r.paperId);
      if (!paper) { window.location.replace("#/s/" + encodeURIComponent(subject.slug)); return; }
      var practice = buildLecture(subject, null, r.paperId);
      swap(practice.el, {
        view: "practice",
        accent: accentFor(subject),
        title: paper.title + " · " + (subject.title || subject.slug)
      }, practice.mount);
      return;
    }

    var lec = subject.lectures[r.index];
    if (!lec && subject.practice) {
      var oldId = Object.keys(subject.practice).find(function (id) {
        return subject.practice[id].legacyLectureIndex === r.index;
      });
      if (oldId) { window.location.replace(practiceHref(subject.slug, oldId)); return; }
    }
    if (!lec) { window.location.replace("#/s/" + encodeURIComponent(subject.slug)); return; }
    var built = buildLecture(subject, r.index, null, r.anchor);
    swap(built.el, {
      view: "lecture",
      accent: accentFor(subject),
      title: (lec.title || "Lecture " + (r.index + 1)) + " · " + (subject.title || subject.slug)
    }, built.mount);
  }

  /* The frame of a page whose book is still on its way: the real title, the
     real breadcrumb, and a quiet note, so nothing jumps when the text lands. */
  function showPending(r, meta) {
    meta = meta || {};
    var onLecture = r.view === "lecture" || r.view === "practice";
    var title = meta.title || r.slug;
    var head = (r.view === "lecture" && meta.titles && meta.titles[r.index]) || title;
    var crumb = r.view === "practice"
      ? "Practice paper"
      : "Lecture " + pad((r.index || 0) + 1) + " / " + (meta.lectureCount || 0);
    var root = h("div", { class: "view view--pending" });
    var wrap = h("div", { class: "wrap" });
    wrap.appendChild(h("div", { class: "rail" }, [
      h("div", { class: "lec-top" }, [
        h("a", { class: "backlink", href: onLecture ? "#/s/" + encodeURIComponent(meta.slug) : "#/" }, [
          svgArrow("left"),
          h("span", { text: onLecture ? title : "Shelf" })
        ]),
        onLecture ? h("span", { class: "crumb", text: crumb }) : null
      ])
    ]));
    wrap.appendChild(h("article", { class: "prose pending", "aria-busy": "true" }, [
      h("p", { class: "lec-head__kicker", text: r.view === "lecture" ? "Lecture " + pad((r.index || 0) + 1) : (meta.kicker || "Subject") }),
      h("h1", { text: head }),
      h("p", { class: "pending__note", text: "Opening the book…" }),
      h("div", { class: "pending__bars", "aria-hidden": "true" }, [h("span"), h("span"), h("span"), h("span")])
    ]));
    root.appendChild(wrap);
    swap(root, { view: r.view, accent: meta.accent || "#a9482a", title: head + " · The Shelf" }, null);
    window.scrollTo(0, 0);
  }

  function showFailed(r, meta) {
    meta = meta || {};
    var root = h("div", { class: "view view--pending" });
    var wrap = h("div", { class: "wrap" });
    wrap.appendChild(h("article", { class: "prose pending" }, [
      h("p", { class: "lec-head__kicker", text: meta.kicker || "Subject" }),
      h("h1", { text: meta.title || meta.slug || "The Shelf" }),
      h("p", { class: "pending__note", text: "This book did not load. Check the connection, then try again." }),
      h("p", {}, [h("a", { class: "backlink", href: "#/" }, [svgArrow("left"), h("span", { text: "Back to the shelf" })])])
    ]));
    root.appendChild(wrap);
    swap(root, { view: r.view, accent: meta.accent || "#a9482a", title: (meta.title || "The Shelf") + " · The Shelf" }, null);
  }

  /* ------------------------------------------------------------------- home */

  function buildHome() {
    var subs = listSubjects();
    var root = h("div", { class: "view view--home" });

    root.appendChild(h("section", { class: "hero" }, [
      h("div", { class: "hero__glows", "aria-hidden": "true" }, [
        h("div", { class: "hero__glow hero__glow--a" }),
        h("div", { class: "hero__glow hero__glow--b" })
      ]),
      h("div", { class: "wrap" }, [
        h("div", { class: "hero__inner" }, [
          h("p", { class: "kicker", text: "Mansoura · Computer Science" }),
          h("h1", { text: "Every subject is a book." }),
          h("p", {
            class: "hero__lede",
            text: "Open one to see its lectures, then read them in order or jump to the chapter you need."
          }),
          h("div", { class: "hero__rule" })
        ])
      ])
    ]));

    var shelfSec = h("section", { class: "shelf-sec wrap" }, [
      h("div", { class: "shelf-head" }, [
        h("h2", { text: "Subjects" }),
        h("span", { text: subs.length + (subs.length === 1 ? " book" : " books") })
      ])
    ]);

    if (!subs.length) {
      shelfSec.appendChild(h("div", { class: "empty" }, [
        h("p", { html: "No subjects yet. Add a file in <code>content/</code> that registers itself on <code>window.SUBJECTS</code>, then load it with one <code>&lt;script&gt;</code> tag in <code>index.html</code>. The README has the template." })
      ]));
    } else {
      var grid = h("div", { class: "shelf" });
      subs.forEach(function (s, i) { grid.appendChild(buildCard(s, i)); });
      shelfSec.appendChild(grid);
    }

    root.appendChild(shelfSec);
    return root;
  }

  function buildCard(s, i) {
    var last = store.last[s.slug];
    var cover = h("span", { class: "card__cover" }, [
      s.demo ? h("span", { class: "card__badge", text: "Demo" }) : null,
      h("span", { class: "card__title", text: s.title || s.slug }),
      h("span", { class: "card__count", text: countLabel(s) })
    ]);
    var book = h("span", { class: "card__book" }, [cover]);
    var link = h("a", {
      class: "card__link",
      href: "#/s/" + encodeURIComponent(s.slug),
      "aria-label": (s.title || s.slug) + ", " + countLabel(s)
    }, [book]);

    var card = h("article", { class: "card", style: "--accent:" + accentFor(s) + ";--i:" + (i || 0) }, [link]);
    if (s.subtitle) card.appendChild(h("p", { class: "card__sub", text: s.subtitle }));
    /* A reader can see, before opening the book, that some lectures also carry
       an Arabic explanation. */
    var meta = subjectMeta(s.slug);
    var arCount = meta && meta.arabic ? meta.arabic.filter(Boolean).length : 0;
    if (arCount) {
      card.appendChild(h("p", { class: "card__ar" }, [
        h("span", { class: "tag-ar", title: "Arabic explanation available", text: "Arabic · " + arCount })
      ]));
    }
    Object.keys(s.practice || {}).forEach(function (id) {
      card.appendChild(h("a", { class: "qchip card__practice", href: practiceHref(s.slug, id) }, [
        h("span", { class: "qchip__dot", "aria-hidden": "true" }),
        h("span", { text: s.practice[id].title })
      ]));
    });
    var lecTotal = s.lectures ? s.lectures.length : (s.lectureCount || 0);
    if (last && typeof last.lecture === "number" && lecTotal && last.lecture < lecTotal) {
      card.appendChild(h("p", { class: "card__resume", text: "Continue · Lecture " + (last.lecture + 1) }));
    }

    /* The cover lifts on hover and focus — a CSS transform, no library. The
       same two events start the book's download. */
    var warm = function () { prefetch(s.slug); };
    link.addEventListener("pointerenter", warm, { once: true });
    link.addEventListener("focus", warm, { once: true });
    return card;
  }

  /* --------------------------------------------------------------- contents */

  function buildContents(s) {
    var L = labelsFor(s);
    var lectures = s.lectures;
    var last = store.last[s.slug];
    var root = h("div", { class: "view view--contents" });
    var wrap = h("div", { class: "wrap" });

    wrap.appendChild(h("div", { class: "rail" }, [
      h("a", { class: "backlink", href: "#/" }, [svgArrow("left"), h("span", { text: "Shelf" })])
    ]));

    var inside = h("div", { class: "book__inside" }, [
      h("p", { class: "book__kicker", text: s.kicker || "Subject" }),
      h("h1", { class: "book__title", text: s.title || s.slug }),
      s.description ? h("p", { class: "book__lede", text: s.description })
        : (s.subtitle ? h("p", { class: "book__lede", text: s.subtitle }) : null),
      h("p", { class: "book__meta", text: bookMeta(s, lectures, L) }),
      bookProgress(s, lectures, L),
      s.demo ? h("p", {
        class: "book__note",
        html: "Demo subject, kept short so you can judge the design. To remove it, delete <code>content/" + esc(s.slug) + ".js</code> and its one <code>&lt;script&gt;</code> line in <code>index.html</code>."
      }) : null
    ]);

    var toc = h("ol", { class: "toc" });
    if (!lectures.length) {
      toc.appendChild(h("li", { class: "toc__item" }, [
        h("p", { class: "toc__sum", text: L.noLectures })
      ]));
    }
    lectures.forEach(function (lec, i) {
      var isLast = last && last.lecture === i;
      toc.appendChild(h("li", { class: "toc__item" }, [
        h("a", { class: "toc__link" + (isRead(s.slug, i) ? " is-read" : ""), href: "#/s/" + encodeURIComponent(s.slug) + "/l/" + i }, [
          h("span", { class: "toc__num", text: pad(i + 1) }),
          h("span", { class: "toc__text" }, [
            h("span", { class: "toc__title", text: lec.title || "Lecture " + (i + 1) }),
            lec.summary ? h("span", { class: "toc__sum", text: lec.summary }) : null,
            h("span", { class: "toc__flags" }, [
              hasArabic(lec) ? h("span", { class: "tag-ar", title: L.arabicHint, text: L.arabicTag }) : null,
              isRead(s.slug, i) ? h("span", { class: "toc__done" }, [svgTick(), h("span", { class: "sr-only", text: "Read" })]) : null,
              isLast ? h("span", { class: "card__resume", text: L.lastRead }) : null
            ])
          ]),
          h("span", { class: "toc__arrow" }, [svgArrow("right")])
        ])
      ]));
    });

    var page = h("div", { class: "book__page" }, [
      h("h2", { class: "book__page-title", text: L.contents }),
      toc,
      buildPracticeSection(s),
      buildQuestionsSection(s)
    ]);

    var cover = h("div", { class: "book__cover", "aria-hidden": "true" }, [
      h("div", { class: "book__cover-face book__cover-face--front" }, [
        h("span", { class: "cover-kicker", text: s.kicker || "Subject" }),
        h("span", { class: "cover-title", text: s.title || s.slug })
      ]),
      h("div", { class: "book__cover-face book__cover-face--back" })
    ]);

    var spread = h("div", { class: "book__spread" }, [inside, page, cover]);
    if (s.dir === "rtl") { wrap.setAttribute("dir", "rtl"); }
    wrap.appendChild(h("div", { class: "book" }, [spread]));
    root.appendChild(wrap);
    return root;
  }

  function pad(n) { return n < 10 ? "0" + n : String(n); }

  /* What the reader has actually done in this book: lectures finished and how
     the question sets went. Nothing is drawn until there is something to
     report, so a book nobody has opened looks exactly as it always did. */
  function bookProgress(s, lectures, L) {
    var read = 0;
    lectures.forEach(function (l, i) { if (isRead(s.slug, i)) read++; });
    var answered = 0, correct = 0;
    questionSetsFor(s.slug).forEach(function (set) {
      var sum = scoreSummary(s.slug, set.lectureId);
      if (sum) { answered += sum.answered; correct += sum.correct; }
    });
    if (!read && !answered) return null;
    var pct = lectures.length ? Math.round((read / lectures.length) * 100) : 0;
    var bits = [];
    if (read) bits.push(L.readCount(read, lectures.length));
    if (answered) bits.push(L.scored(correct, answered));
    return h("div", { class: "book__progress" }, [
      h("span", { class: "book__bar", "aria-hidden": "true" }, [
        h("span", { class: "book__bar-fill", style: "width:" + pct + "%" })
      ]),
      h("span", { class: "book__progress-text", text: bits.join(" · ") })
    ]);
  }

  function totalMinutes(lectures) {
    var n = 0;
    lectures.forEach(function (l) { n += readMinutes(l); });
    return n;
  }

  function mountContents(root) {
    var cover = root.querySelector(".book__cover");
    var inside = root.querySelector(".book__inside");
    if (!cover) return;
    var flipped = false;
    try { flipped = window.sessionStorage.getItem(FLIP_KEY) === "1"; } catch (e) {}

    /* The cover opens once per session: the first book you open swings its
       cover, after that the contents are simply there. Reduced motion and
       narrow screens never see it. */
    if (!anim || narrowMQ.matches || flipped) {
      cover.style.display = "none";
      return;
    }
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      cover.style.display = "none";
      inside.style.opacity = "";
      inside.style.transition = "";
      cover.style.transform = "";
      cover.style.transition = "";
    };
    try { window.sessionStorage.setItem(FLIP_KEY, "1"); } catch (e) {}
    cover.style.display = "block";
    inside.style.opacity = "0";
    inside.style.transition = "opacity 0.45s ease 0.4s";
    cover.style.transition = "transform 1s cubic-bezier(0.4, 0, 0.2, 1)";
    cover.addEventListener("transitionend", finish, { once: true });
    window.requestAnimationFrame(function () {
      inside.style.opacity = "1";
      cover.style.transform = "rotateY(-172deg)";
    });
    /* safety: never leave the inside page hidden if the transition is cut */
    window.setTimeout(finish, 2200);
  }

  /* ---------------------------------------------------------------- arabic */

  /* A lecture can carry an Egyptian-Arabic explanation of itself: `arabic`
     holds the Big Picture and one entry per section, matched by section id.
     A lecture without it never shows the switch. */
  var AR = {
    switchLabel: "Lecture language: the original text, or the Arabic explanation (trial version)",
    announceEn: "Showing the original text.",
    announceAr: "Arabic explanation shown.",
    original: "Original",
    explanation: "الشرح (نسخة تجريبية)",
    extra: "شرح إضافي"
  };

  function arabicEntry(lec, i) {
    var a = lec && lec.arabic;
    if (!a || !Array.isArray(a.sections)) return null;
    var id = "s-" + (i + 1);
    for (var k = 0; k < a.sections.length; k++) {
      if (a.sections[k] && a.sections[k].id === id) return a.sections[k];
    }
    /* no ids given at all: the entries are taken in section order */
    var anyId = false;
    for (var j = 0; j < a.sections.length; j++) if (a.sections[j] && a.sections[j].id) anyId = true;
    return anyId ? null : (a.sections[i] || null);
  }
  function arabicParagraphs(entry) {
    if (!entry) return [];
    var t = entry.paragraphs != null ? entry.paragraphs : entry.text;
    if (typeof t === "string") {
      return t.split(/\n{2,}/).filter(function (s) { return s.trim(); });
    }
    if (Array.isArray(t)) {
      return t.filter(function (s) { return typeof s === "string" && s.trim(); });
    }
    return [];
  }
  function hasArabic(lec) {
    var secs = (lec && lec.sections) || [];
    if (!secs.length || !lec.arabic || typeof lec.arabic !== "object") return false;
    for (var i = 0; i < secs.length; i++) {
      if (!arabicParagraphs(arabicEntry(lec, i)).length) return false;
    }
    return true;
  }

  var LATIN_RUN = /[A-Za-z0-9][A-Za-z0-9 \t._:,\/+#@%^()&'-]*[A-Za-z0-9%]|[A-Za-z0-9]/g;
  /* Latin words inside Arabic text take the site's own sans stack, so a
     register name or an instruction does not look like a different typeface.
     A whole Latin phrase is wrapped together: word by word, a phrase like
     "machine language" would be laid out backwards inside Arabic. */
  function wrapLatin(node) {
    Array.prototype.slice.call(node.childNodes).forEach(function (c) {
      if (c.nodeType === 3) {
        var t = c.nodeValue || "";
        LATIN_RUN.lastIndex = 0;
        if (!LATIN_RUN.test(t)) return;
        LATIN_RUN.lastIndex = 0;
        var frag = document.createDocumentFragment();
        var last = 0, m;
        while ((m = LATIN_RUN.exec(t))) {
          if (m.index > last) frag.appendChild(document.createTextNode(t.slice(last, m.index)));
          frag.appendChild(h("span", { class: "ar-latin", text: m[0] }));
          last = m.index + m[0].length;
        }
        if (last < t.length) frag.appendChild(document.createTextNode(t.slice(last)));
        node.replaceChild(frag, c);
      } else if (c.nodeType === 1 && !/^(CODE|PRE|SCRIPT|STYLE)$/.test(c.tagName)) {
        wrapLatin(c);
      }
    });
  }

  /* One Arabic passage: right to left, paragraphs as written, and an optional
     note the writer added beyond the lecture, labelled so it is never mistaken
     for the professor's own words. */
  function arabicProse(entry) {
    var box = h("div", { class: "ar", dir: "rtl", lang: "ar" });
    arabicParagraphs(entry).forEach(function (p) {
      box.appendChild(h("p", { html: inline(p) }));
    });
    if (entry && typeof entry.extra === "string" && entry.extra.trim()) {
      box.appendChild(h("div", { class: "ar__extra" }, [
        h("span", { class: "ar__extra-label", text: AR.extra }),
        h("div", { class: "ar__extra-text", html: inline(entry.extra) })
      ]));
    }
    wrapLatin(box);
    return box;
  }

  /* The two-state control at the top of the lecture. Arrow keys move between
     the states and are kept away from the lecture pager. */
  function modeSwitch(initial, onChange) {
    var opts = [
      { mode: "en", label: AR.original, cls: "modesw__opt" },
      { mode: "ar", label: AR.explanation, cls: "modesw__opt modesw__opt--ar" }
    ];
    var btns = [];
    var box = h("div", { class: "modesw", role: "group", "aria-label": AR.switchLabel }, opts.map(function (o) {
      var b = h("button", {
        class: o.cls,
        type: "button",
        "aria-pressed": o.mode === initial ? "true" : "false",
        "data-mode": o.mode,
        lang: o.mode === "ar" ? "ar" : "en",
        dir: o.mode === "ar" ? "rtl" : "ltr"
      }, [h("span", { text: o.label })]);
      b.addEventListener("click", function () {
        if (b.getAttribute("aria-pressed") !== "true") onChange(o.mode);
      });
      btns.push(b);
      return b;
    }));
    box.addEventListener("keydown", function (e) {
      var k = e.key;
      if (k !== "ArrowLeft" && k !== "ArrowRight" && k !== "ArrowUp" && k !== "ArrowDown") return;
      e.preventDefault();
      var at = btns.indexOf(document.activeElement);
      if (at === -1) at = 0;
      var next = (k === "ArrowLeft" || k === "ArrowUp") ? Math.max(0, at - 1) : Math.min(btns.length - 1, at + 1);
      btns[next].focus();
    });
    return {
      el: box,
      set: function (mode) {
        btns.forEach(function (b, i) {
          b.setAttribute("aria-pressed", opts[i].mode === mode ? "true" : "false");
        });
      }
    };
  }

  /* ---------------------------------------------------------------- lecture */

  function buildLecture(s, index, paperId, anchor) {
    var isPaper = !!paperId;
    var lec = isPaper ? practiceFor(s, paperId) : s.lectures[index];
    var total = s.lectures.length;
    var root = h("div", { class: "view view--lecture" });
    var wrap = h("div", { class: "wrap" });

    /* the lecture is drawn in the language it was last read in, so a remembered
       Arabic lecture never paints the English text first */
    var hasAr = !isPaper && hasArabic(lec);
    var mode = hasAr ? readMode(s.slug, index) : "en";
    var L = labelsFor(s, lec);
    var switchCtl = null;
    var fills = [];

    /* Chrome that says something about the reading mode (Lecture 04, the
       crumb, the questions chip, the pager, "On this page") is built once and
       then re-labelled in place when the mode changes, so switching language
       never redraws the page under the reader. */
    var modeLabels = [];
    function label(el, get, attr) {
      modeLabels.push({ el: el, get: get, attr: attr || "textContent" });
      return el;
    }
    function refreshLabels(M) {
      modeLabels.forEach(function (n) {
        var v = n.get(M);
        if (typeof v !== "string") return;
        if (n.attr === "textContent") n.el.textContent = v;
        else n.el.setAttribute(n.attr, v);
      });
    }

    if (hasAr) switchCtl = modeSwitch(mode, function (m) { applyMode(m); });

    var qset = isPaper ? questionSetById(s.slug, paperId) : questionSetForIndex(s.slug, index);
    var crumbEl = label(h("span", { class: "crumb" }), function (M) {
      return (isPaper ? M.practicePaper : M.lectureOf(index + 1, total)) + " · " + M.minutes(readMinutes(lec));
    });
    var chipLabel = qset ? label(h("span"), function (M) { return M.questionsChip(qset.counts.total); }) : null;
    wrap.appendChild(h("div", { class: "rail" }, [h("div", { class: "lec-top" }, [
      h("a", { class: "backlink", href: "#/s/" + encodeURIComponent(s.slug) }, [svgArrow("left"), h("span", { text: s.title || s.slug })]),
      h("div", { class: "lec-top__right" }, [
        switchCtl ? switchCtl.el : null,
        crumbEl,
        qset ? h("a", { class: "qchip", href: qHref(s.slug, qset) }, [
          h("span", { class: "qchip__dot", "aria-hidden": "true" }),
          chipLabel
        ]) : null
      ])
    ])]));

    var article = h("article", { class: "prose" });
    var tocTargets = [];

    var bigpicEl = null;
    var bigpicLead = null;
    function fillBigpic(m) {
      if (!bigpicEl) return;
      var entry = m === "ar" && lec.arabic && lec.arabic.bigPicture ? { paragraphs: lec.arabic.bigPicture } : null;
      var node;
      if (entry) {
        node = arabicProse(entry);
        bigpicEl.setAttribute("dir", "rtl");
      } else {
        node = h("p", { html: inline(lec.bigPicture) });
        bigpicEl.removeAttribute("dir");
      }
      if (bigpicLead && bigpicLead.parentNode === bigpicEl) bigpicEl.removeChild(bigpicLead);
      bigpicLead = node;
      bigpicEl.appendChild(node);
    }

    if (lec.bigPicture) {
      bigpicEl = h("div", { class: "bigpic", id: "big-picture" }, [
        label(h("span", { class: "bigpic__label" }), function (M) { return M.bigPicture; })
      ]);
      fillBigpic(mode);
    }

    article.appendChild(h("header", { class: "lec-head" }, [
      label(h("p", { class: "lec-head__kicker" }), function (M) {
        return isPaper ? M.practicePaper : M.lectureTag(index + 1);
      }),
      h("h1", { text: lec.title || "Lecture " + (index + 1) }),
      bigpicEl
    ]));
    if (lec.bigPicture) tocTargets.push({ id: "big-picture", label: L.bigPicture });

    (lec.sections || []).forEach(function (sec, i) {
      var id = "s-" + (i + 1);
      var built = buildSection(sec, i, id, L, arabicEntry(lec, i), mode);
      article.appendChild(built.el);
      fills.push(built.fill);
      tocTargets.push({ id: id, label: sec.heading || "Section " + (i + 1) });
    });

    if (lec.keyTerms && lec.keyTerms.length) {
      article.appendChild(buildKeyTerms(lec.keyTerms, L));
      tocTargets.push({ id: "key-terms", label: L.keyTerms });
    }
    if (lec.oral && lec.oral.length) {
      article.appendChild(buildOral(lec.oral, L));
      tocTargets.push({ id: "oral", label: L.oral });
    }
    if (lec.doctorQuestions || lec.professorQuestions) {
      var profQs = lec.professorQuestions || lec.doctorQuestions;
      if (profQs && profQs.length) {
        article.appendChild(buildProfessor(profQs, lec.professorNote || lec.doctorNote, L));
        tocTargets.push({ id: "professor", label: L.professor });
      }
    }
    if (lec.recap && lec.recap.length) {
      article.appendChild(buildRecap(lec.recap, L));
      tocTargets.push({ id: "recap", label: L.recap });
    }

    /* The questions for this lecture, offered where the reading ends: the
       moment the student has just finished is the one where answering them
       costs least. Its score line fills in once the set has been tried. */
    if (!isPaper && qset) {
      var scored = scoreSummary(s.slug, qset.lectureId);
      article.appendChild(h("a", { class: "recall", href: qHref(s.slug, qset) }, [
        h("span", { class: "recall__body" }, [
          h("span", { class: "recall__label", text: L.checkYourself }),
          h("span", { class: "recall__title", text: L.questionsOn(qset.counts.total) }),
          h("span", {
            class: "recall__note",
            text: scored ? L.scoreLine(scored.answered, scored.correct, qset.counts.total) : L.checkYourselfNote
          })
        ]),
        h("span", { class: "recall__go", "aria-hidden": "true" }, [svgArrow("right")])
      ]));
    }

    /* A practice paper stays outside lecture navigation and reading history. */
    if (isPaper) {
      article.appendChild(h("nav", { class: "pager", "aria-label": "Practice paper navigation" }, [
        h("a", { class: "pager__btn", href: "#/s/" + encodeURIComponent(s.slug) }, [
          label(h("span", { class: "pager__dir" }), function (M) { return M.backToContents; }),
          h("span", { class: "pager__title", text: s.title || s.slug })
        ]),
        qset ? h("a", { class: "pager__btn pager__btn--next", href: qHref(s.slug, qset) }, [
          label(h("span", { class: "pager__dir" }), function (M) { return M.tryPaper; }),
          h("span", { class: "pager__title", text: L.questionsChip(qset.counts.total) })
        ]) : null
      ]));
    } else {
      /* Lecture pager */
      var prevHref = index > 0 ? "#/s/" + encodeURIComponent(s.slug) + "/l/" + (index - 1) : "#/s/" + encodeURIComponent(s.slug);
      var nextHref = index < total - 1 ? "#/s/" + encodeURIComponent(s.slug) + "/l/" + (index + 1) : "#/s/" + encodeURIComponent(s.slug);
      var pager = h("nav", { class: "pager", "aria-label": "Lecture navigation" }, [
        h("a", { class: "pager__btn", href: prevHref }, [
          label(h("span", { class: "pager__dir" }), function (M) { return index > 0 ? M.prevLecture : M.contentsLink; }),
          h("span", { class: "pager__title", text: index > 0 ? (s.lectures[index - 1].title || "Lecture " + index) : (s.title || "All lectures") })
        ]),
        h("a", { class: "pager__btn pager__btn--next", href: nextHref }, [
          label(h("span", { class: "pager__dir" }), function (M) { return index < total - 1 ? M.nextLecture : M.backToContents; }),
          h("span", { class: "pager__title", text: index < total - 1 ? (s.lectures[index + 1].title || "Lecture " + (index + 2)) : (s.title || "All lectures") })
        ])
      ]);
      article.appendChild(pager);
    }

    /* mini table of contents */
    var miniList = h("ol");
    var miniLinks = {};
    tocTargets.forEach(function (t) {
      var a = h("a", { href: "#" + t.id, "data-target": t.id, text: t.label });
      miniLinks[t.id] = a;
      miniList.appendChild(h("li", {}, [a]));
    });
    if (miniLinks["big-picture"]) {
      label(miniLinks["big-picture"], function (M) { return M.bigPicture; });
    }
    var minitocNav = h("nav", { class: "minitoc" }, [
      label(h("p", { class: "minitoc__label" }), function (M) { return M.onThisPage; }),
      miniList
    ]);
    label(minitocNav, function (M) { return M.onThisPage; }, "aria-label");
    var aside = h("aside", { class: "reader__aside" }, [minitocNav]);

    var dir = lec.dir || s.dir;
    if (dir === "rtl") {
      wrap.setAttribute("dir", "rtl");
      article.setAttribute("dir", "rtl");
    }

    wrap.appendChild(h("div", { class: "reader" }, [aside, article]));
    root.appendChild(wrap);
    var live = null;
    if (hasAr) {
      live = h("p", { class: "sr-only", role: "status", "aria-live": "polite" });
      root.appendChild(live);
    }
    refreshLabels(L);

    /* ---- switching between the original and the Arabic explanation ---- */
    /* The two versions of a lecture are different lengths, so the page cannot
       keep a raw scroll offset. The reader's place is held by the section at
       the top of the viewport, and that section is put back at the same offset
       once the text has been replaced. */
    function applyMode(next) {
      if (!hasAr || next === mode) return;
      var y0 = window.pageYOffset || document.documentElement.scrollTop || 0;
      var anchor = null;
      if (y0 > 1) {
        for (var i = 0; i < tocTargets.length; i++) {
          var el = document.getElementById(tocTargets[i].id);
          if (!el) continue;
          var r = el.getBoundingClientRect();
          if (r.top <= 8) anchor = { el: el, top: r.top, height: Math.max(1, r.height) };
          else break;
        }
      }

      mode = next;
      writeMode(s.slug, index, next);
      fillBigpic(mode);
      fills.forEach(function (fill) { fill(mode); });
      if (switchCtl) switchCtl.set(mode);
      /* Announced, so a screen reader hears that the text under it changed
         even though the page did not navigate. */
      if (live) live.textContent = mode === "ar" ? AR.announceAr : AR.announceEn;

      /* how far into that section the reader was, kept as a proportion */
      if (anchor) {
        var r2 = anchor.el.getBoundingClientRect();
        var into = Math.min(1, Math.max(0, -anchor.top / anchor.height));
        var shift = (r2.top - anchor.top) + into * (Math.max(1, r2.height) - anchor.height);
        if (Math.abs(shift) > 0.5) window.scrollTo(0, Math.max(0, y0 + shift));
      }
      syncReader();
    }

    /* ---- mounting: reveals, scroll memory, active section, keyboard ---- */
    function mount(node) {
      var targets = tocTargets.map(function (t) { return document.getElementById(t.id); }).filter(Boolean);
      var links = Array.prototype.slice.call(node.querySelectorAll(".minitoc a"));
      var io = null;

      reader = { slug: s.slug, index: index, targets: targets, links: links, article: article };

      /* restore the reading position first, so reveals are measured in place */
      var last = store.last[s.slug];
      var resume = !anchor && !isPaper && last && last.lecture === index && typeof last.scroll === "number" && last.scroll > 0.02;
      window.scrollTo(0, 0);
      if (resume) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (max > 0) window.scrollTo(0, Math.round(last.scroll * max));
      }
      if (anchor) jumpTo(anchor);
      syncReader();

      /* Scroll-triggered reveals: a class on approach, a CSS transition doing
         the work. Nothing is hidden unless this code runs, so a reader with no
         JavaScript still sees every word. */
      if (anim && window.IntersectionObserver) {
        var blocks = article.querySelectorAll(".sec, .keyterms, .oral, .prof, .recap, .figure");
        Array.prototype.forEach.call(blocks, function (b) { b.classList.add("reveal-wait"); });
        io = new IntersectionObserver(function (entries) {
          entries.forEach(function (en) {
            if (!en.isIntersecting) return;
            en.target.classList.remove("reveal-wait");
            en.target.classList.add("reveal-in");
            io.unobserve(en.target);
          });
        }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
        Array.prototype.forEach.call(blocks, function (b) { io.observe(b); });
      }

      /* keyboard: left/right between lectures */
      var onKey = function (e) {
        if (isPaper || e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
        var tag = (e.target && e.target.tagName) || "";
        if (tag === "INPUT" || tag === "TEXTAREA" || (e.target && e.target.isContentEditable)) return;
        if (e.key === "ArrowRight" && index < total - 1) { window.location.hash = "#/s/" + encodeURIComponent(s.slug) + "/l/" + (index + 1); }
        if (e.key === "ArrowLeft") { window.location.hash = prevHref; }
      };
      document.addEventListener("keydown", onKey);

      /* smooth scroll for the mini toc */
      links.forEach(function (a) {
        a.addEventListener("click", function (e) {
          var t = document.getElementById(a.getAttribute("data-target"));
          if (!t) return;
          e.preventDefault();
          if (t.tagName === "DETAILS") t.open = true;
          t.scrollIntoView({ behavior: reduceMQ.matches ? "auto" : "smooth", block: "start" });
          if (!t.hasAttribute("tabindex")) t.setAttribute("tabindex", "-1");
          try { t.focus({ preventScroll: true }); } catch (err) {}
        });
      });

      cleanup = function () {
        document.removeEventListener("keydown", onKey);
        if (io) io.disconnect();
        reader = null;
      };
    }

    return { el: root, mount: mount, cleanup: null };
  }

  function buildSection(sec, i, id, L, entry, mode) {
    L = L || labelsFor(null);
    var body = h("div", { class: "sec__body" });

    /* The four labelled fields, or one Arabic passage. The figures, tables,
       formulas and code under them belong to the lecture itself and stay in
       both versions, so only the leading text is ever replaced. */
    var lead = [];
    function fill(m) {
      lead.forEach(function (n) { if (n.parentNode === body) body.removeChild(n); });
      lead = (m === "ar" && entry)
        ? [arabicProse(entry)]
        : [
            sec.define ? field(L.define, sec.define) : null,
            sec.explain ? field(L.explain, sec.explain) : null,
            sec.example ? field(L.example, sec.example, "field--example") : null,
            sec.connect ? field(L.connect, sec.connect, "field--connect") : null
          ].filter(Boolean);
      var frag = document.createDocumentFragment();
      lead.forEach(function (n) { frag.appendChild(n); });
      body.insertBefore(frag, body.firstChild);
    }
    fill(mode);

    (sec.blocks || []).forEach(function (b) { body.appendChild(renderBlock(b, L)); });
    var el = h("section", { class: "sec", id: id }, [
      h("div", { class: "sec__head" }, [
        h("span", { class: "sec__num", text: pad(i + 1) }),
        h("h2", { text: sec.heading || "Section " + (i + 1) })
      ]),
      sec.source ? sourceChip(sec.source, sec.sourceNote, L) : null,
      body
    ]);
    return { el: el, fill: fill };
  }

  function field(label, text, extra) {
    return h("div", { class: "field " + (extra || "") }, [
      h("span", { class: "field__label", text: label }),
      h("div", { class: "field__text", html: inline(text) })
    ]);
  }

  function renderBlock(b, L) {
    if (!b) return h("div");
    var labels = L || labelsFor(null);
    var el = renderBlockInner(b, labels);
    if (b.source || b.sourceNote) {
      var chip = sourceChip(b.source, b.sourceNote, labels);
      if (chip) return h("div", { class: "blk" }, [chip, el]);
    }
    return el;
  }

  function renderBlockInner(b, L) {
    switch (b.type) {
      case "p":
        return h("p", { html: inline(b.text) });
      case "list": {
        var list = h(b.ordered ? "ol" : "ul");
        (b.items || []).forEach(function (it) { list.appendChild(h("li", { html: inline(it) })); });
        return list;
      }
      case "terms": {
        var dl = h("dl");
        (b.items || []).forEach(function (it) {
          dl.appendChild(h("dt", { html: inline(it.term) }));
          dl.appendChild(h("dd", { html: inline(it.definition) }));
        });
        return h("div", { class: "keyterms" }, [dl]);
      }
      case "figure": {
        var frame = h("div", { class: "figure__frame" });
        if (b.svg) frame.innerHTML = b.svg;
        else if (b.html) frame.innerHTML = b.html;
        upgradeFigures(frame);
        return h("figure", { class: "figure" }, [
          frame,
          b.caption ? h("figcaption", { html: inline(b.caption) }) : null
        ]);
      }
      case "table": {
        var table = h("table");
        if (b.head) {
          var tr = h("tr");
          b.head.forEach(function (c) { tr.appendChild(h("th", { html: inline(c) })); });
          table.appendChild(h("thead", {}, [tr]));
        }
        var tbody = h("tbody");
        (b.rows || []).forEach(function (row) {
          var r = h("tr");
          row.forEach(function (c) { r.appendChild(h("td", { html: inline(c) })); });
          tbody.appendChild(r);
        });
        table.appendChild(tbody);
        var wrapEl = h("div", { class: "table-wrap" }, [table]);
        return b.caption ? h("figure", { class: "figure" }, [wrapEl, h("figcaption", { html: inline(b.caption) })]) : wrapEl;
      }
      case "code":
        return buildCode(b, L);
      case "formula":
        return buildFormula(b, L);
      case "note":
        return h("aside", { class: "note" }, [
          b.title ? h("span", { class: "note__title", text: b.title }) : null,
          h("p", { html: inline(b.text) })
        ]);
      default:
        return h("p", { html: inline(b.text || "") });
    }
  }

  function buildKeyTerms(terms, L) {
    var dl = h("dl");
    terms.forEach(function (t) {
      dl.appendChild(h("dt", { html: inline(t.term) }));
      dl.appendChild(h("dd", { html: inline(t.definition) }));
    });
    return h("section", { class: "keyterms", id: "key-terms" }, [
      h("p", { class: "keyterms__title", text: (L || labelsFor(null)).keyTerms }),
      dl
    ]);
  }

  function buildOral(items, L) {
    L = L || labelsFor(null);
    var ol = h("ol");
    items.forEach(function (it) {
      ol.appendChild(h("li", {}, [
        h("p", { class: "oral__concept", html: inline(it.concept || it.question || "") }),
        h("p", { class: "oral__answer", html: inline(it.answer) })
      ]));
    });
    return h("section", { class: "oral", id: "oral" }, [
      h("h2", { class: "oral__title", text: L.oral }),
      h("p", { class: "oral__lede", text: L.oralLede }),
      ol
    ]);
  }

  /* ------------------------------------------------------- source fidelity */

  var SOURCE_MAP = {
    lecture: "lecture", "lecture content": "lecture", content: "lecture",
    interpretation: "interpretation", interp: "interpretation",
    extra: "extra", "extra note": "extra", note: "extra"
  };

  /* A small, quiet label above a block. Never decorative on its own: it only
     appears when the content file says where a claim came from. */
  function sourceChip(src, note, L) {
    var key = src ? SOURCE_MAP[String(src).toLowerCase()] : null;
    if (!key) return null;
    var label = key === "lecture" ? L.srcLecture : key === "interpretation" ? L.srcInterpretation : L.srcExtra;
    return h("p", { class: "src src--" + key }, [
      h("span", { class: "src__mark", "aria-hidden": "true" }),
      h("span", { class: "src__label", text: label }),
      note ? h("span", { class: "src__note", text: note }) : null
    ]);
  }

  /* ---------------------------------------------------------------- formula */

  function buildFormula(b, L) {
    var fig = h("figure", { class: "formula" });
    if (b.title) fig.appendChild(h("p", { class: "formula__head", text: b.title }));
    var display = h("div", { class: "formula__display" });
    if (b.html) display.innerHTML = b.html;
    else display.appendChild(h("span", { class: "formula__expr", text: b.formula || "" }));
    fig.appendChild(display);

    var body = h("div", { class: "formula__body" });

    if (b.symbols && b.symbols.length) {
      body.appendChild(h("p", { class: "formula__label", text: L.fSymbols }));
      var dl = h("dl", { class: "formula__symbols" });
      b.symbols.forEach(function (s) {
        dl.appendChild(h("div", { class: "sym" }, [
          h("dt", {}, [h("code", { text: s.symbol || "" })]),
          h("dd", { html: inline(s.meaning || "") })
        ]));
      });
      body.appendChild(dl);
    }

    [
      [L.fMeasures, b.measures],
      [L.fWhen, b.when]
    ].forEach(function (pair) {
      if (!pair[1]) return;
      body.appendChild(h("div", { class: "formula__field" }, [
        h("span", { class: "formula__label", text: pair[0] }),
        h("p", { html: inline(pair[1]) })
      ]));
    });

    var ex = b.example;
    if (ex && ((ex.steps && ex.steps.length) || ex.result)) {
      var worked = h("div", { class: "formula__worked" }, [
        h("span", { class: "formula__label", text: L.fWorked })
      ]);
      if (ex.steps && ex.steps.length) {
        var ol = h("ol");
        ex.steps.forEach(function (st) {
          var isStr = typeof st === "string";
          ol.appendChild(h("li", {}, [
            h("div", { class: "step__body" }, [
              h("span", { class: "step__text", html: inline(isStr ? st : (st.text || "")) }),
              !isStr && st.math ? h("span", { class: "step__math", text: st.math }) : null
            ])
          ]));
        });
        worked.appendChild(ol);
      }
      if (ex.result) {
        worked.appendChild(h("p", { class: "formula__result" }, [
          h("span", { class: "formula__result-label", text: L.fResult }),
          h("span", { class: "formula__result-value", text: ex.result })
        ]));
      }
      body.appendChild(worked);
    }

    if (body.childNodes.length) fig.appendChild(body);
    if (b.caption) fig.appendChild(h("figcaption", { html: inline(b.caption) }));
    return fig;
  }

  /* ------------------------------------------------------------------- code */

  function codePart(label, node) {
    return h("div", { class: "codecard__part" }, [
      h("span", { class: "formula__label", text: label }),
      node
    ]);
  }


  /* ------------------------------------------- assembly syntax highlighting */

  var ASM_REG = /^(AX|BX|CX|DX|SI|DI|SP|BP|CS|DS|ES|SS|IP|FLAGS|AH|AL|BH|BL|CH|CL|DH|DL)$/;
  var ASM_DIR = /^(SEGMENT|ENDS|PROC|ENDP|END|MODEL|TINY|SMALL|COMPACT|MEDIUM|LARGE|HUGE|STACK|STARTUP|EXIT|DATA|CODE|ASSUME|EQU|DUP|PTR|OFFSET|SHORT|TYPE|LENGTH|SIZE|BYTE|WORD|DWORD|QWORD|DB|DW|DD|DQ|ORG|PUBLIC|EXTRN|EXTERN|NEAR|FAR|PARA|PAGE|INCLUDE|INCLUDELIB|MACRO|ENDM|LOCAL|IF|IFE|IFDEF|IFNDEF|ELSE|ENDIF|REPT|IRP|IRPC|ALIGN|EVEN|RADIX)$/;
  var ASM_MNE = /^(MOV|MOVS|MOVSB|MOVSW|ADD|ADC|SUB|SBB|MUL|IMUL|DIV|IDIV|INC|DEC|NEG|CMP|CMPS|CMPSB|CMPSW|TEST|AND|OR|XOR|NOT|SHL|SAL|SHR|SAR|ROL|ROR|RCL|RCR|JMP|JE|JZ|JNE|JNZ|JG|JGE|JL|JLE|JA|JAE|JB|JBE|JC|JNC|JS|JNS|JO|JNO|JP|JNP|JCXZ|LOOP|LOOPE|LOOPNE|CALL|RET|RETN|RETF|INT|INTO|IRET|LEA|LDS|LES|PUSH|POP|PUSHA|POPA|PUSHF|POPF|NOP|HLT|WAIT|ESC|LOCK|IN|OUT|STI|CLI|STD|CLD|LAHF|SAHF|XCHG|XLAT|CBW|CWD|REP|REPE|REPZ|REPNE|REPNZ|STOS|STOSB|STOSW|LODS|LODSB|LODSW|SCAS|SCASB|SCASW|AAA|AAS|AAM|AAD|DAA|DAS)$/;

  var ASM_TOKEN = /(\[[^\]\n]*\])|(;[^\n]*)|('(?:[^']|'')*'|"(?:[^"]|"")*")|(\b[0-9][0-9A-Fa-f]*H\b|\b[01]+B\b|\b[0-9][0-9A-Fa-f]*[A-Fa-f]\b|\b[0-9]+\b)|([A-Za-z_.$?@][A-Za-z0-9_.$?@]*)|([ \t]+)|([\s\S])/g;

  function asmSpan(cls, text) {
    var el = document.createElement("span");
    el.className = "t-" + cls;
    el.textContent = text;
    return el;
  }

  function asmHighlightLine(line) {
    var frag = document.createDocumentFragment();
    var rest = line;
    var lead = /^([ \t]*)([0-9]+)(?=[ \t]|$)/.exec(rest);
    if (lead) {
      if (lead[1]) frag.appendChild(document.createTextNode(lead[1]));
      frag.appendChild(asmSpan("ln", lead[2]));
      rest = rest.slice(lead[0].length);
      if (/^[ \t]/.test(rest)) { var sp = /^[ \t]+/.exec(rest)[0]; frag.appendChild(document.createTextNode(sp)); rest = rest.slice(sp.length); }
    }
    ASM_TOKEN.lastIndex = 0;
    var m;
    while ((m = ASM_TOKEN.exec(rest)) !== null) {
      if (m[1]) { frag.appendChild(asmSpan("n", m[1])); continue; }
      if (m[2]) { frag.appendChild(asmSpan("c", m[2])); continue; }
      if (m[3]) { frag.appendChild(asmSpan("s", m[3])); continue; }
      if (m[4]) { frag.appendChild(asmSpan("n", m[4])); continue; }
      if (m[5]) {
        var w = m[5];
        var up = w.toUpperCase();
        var key = up.charAt(0) === "." ? up.slice(1) : up;
        var after = rest.slice(m.index + w.length);
        if (/^[ \t]*:/.test(after)) frag.appendChild(asmSpan("l", w));
        else if (ASM_REG.test(key)) frag.appendChild(asmSpan("r", w));
        else if (ASM_DIR.test(key)) frag.appendChild(asmSpan("d", w));
        else if (ASM_MNE.test(key)) frag.appendChild(asmSpan("k", w));
        else frag.appendChild(asmSpan("i", w));
        continue;
      }
      frag.appendChild(document.createTextNode(m[6] || m[7] || ""));
    }
    return frag;
  }

  function asmHighlight(code) {
    var frag = document.createDocumentFragment();
    var lines = String(code).split("\n");
    lines.forEach(function (line, i) {
      if (i) frag.appendChild(document.createTextNode("\n"));
      frag.appendChild(asmHighlightLine(line));
    });
    return frag;
  }

  function isAsmLang(lang) {
    return /^(asm|tasm|8086|masm)$/i.test(String(lang || ""));
  }

  function buildCode(b, L) {
    var extended = !!(b.purpose || b.keyPoints || b.trace || b.output || b.why || b.title);
    if (!extended) {
      var plain = document.createElement("code");
      if (b.lang) plain.setAttribute("data-lang", b.lang);
      if (isAsmLang(b.lang)) {
        plain.className = "asm";
        plain.appendChild(asmHighlight(b.code || ""));
        return h("pre", { class: "asm-panel" }, [plain]);
      }
      plain.textContent = b.code || "";
      return h("pre", {}, [plain]);
    }

    var card = h("figure", { class: "codecard" });
    card.appendChild(h("div", { class: "codecard__bar" }, [
      h("span", { class: "codecard__lang", text: b.lang || "code" }),
      b.title ? h("span", { class: "codecard__title", text: b.title }) : null
    ]));

    var asm = isAsmLang(b.lang);
    var pre = h("pre", { class: "codecard__pre" + (asm ? " asm-panel" : "") });
    if (asm) {
      var asmCode = document.createElement("code");
      asmCode.className = "asm";
      asmCode.appendChild(asmHighlight(b.code || ""));
      pre.appendChild(asmCode);
    } else {
      pre.appendChild(h("code", { text: b.code || "" }));
    }
    card.appendChild(pre);

    var body = h("div", { class: "codecard__body" });
    if (b.purpose) body.appendChild(codePart(L.cPurpose, h("p", { html: inline(b.purpose) })));

    if (b.keyPoints && b.keyPoints.length) {
      var ul = h("ul", { class: "codecard__keys" });
      b.keyPoints.forEach(function (k) {
        if (typeof k === "string") { ul.appendChild(h("li", { html: inline(k) })); return; }
        ul.appendChild(h("li", {}, [
          k.code ? h("code", { text: k.code }) : null,
          k.text ? h("span", { html: inline(k.text) }) : null
        ]));
      });
      body.appendChild(codePart(L.cKey, ul));
    }

    if (b.trace && b.trace.length) {
      var ol = h("ol", { class: "codecard__trace" });
      b.trace.forEach(function (t) {
        if (typeof t === "string") {
          ol.appendChild(h("li", {}, [h("div", { class: "trace__body" }, [h("span", { class: "trace__text", html: inline(t) })])]));
          return;
        }
        ol.appendChild(h("li", {}, [
          h("div", { class: "trace__body" }, [
            h("span", { class: "trace__text", html: inline(t.step || t.text || "") }),
            t.vars ? h("span", { class: "trace__vars", text: t.vars }) : null
          ])
        ]));
      });
      body.appendChild(codePart(L.cTrace, ol));
    }

    if (b.output) {
      var out = h("pre", { class: "codecard__output" });
      out.appendChild(h("code", { text: b.output }));
      body.appendChild(codePart(L.cOutput, out));
    }

    if (b.why) body.appendChild(codePart(L.cWhy, h("p", { html: inline(b.why) })));
    if (body.childNodes.length) card.appendChild(body);
    if (b.caption) card.appendChild(h("figcaption", { html: inline(b.caption) }));
    return card;
  }

  /* -------------------------------------------------- professor's questions */

  function buildProfessor(items, note, L) {
    var ol = h("ol", { class: "prof__list" });
    items.forEach(function (q) {
      var isStr = typeof q === "string" || q === null || q === undefined;
      var question = isStr ? (q || "") : (q.question || q.q || q.text || "");
      var answer = isStr ? null : (q.answer || q.a || null);
      ol.appendChild(h("li", {}, [
        h("div", { class: "prof__item" }, [
          h("p", { class: "prof__q", html: inline(question) }),
          h("p", { class: "prof__a", html: inline(answer || L.answerMissing) })
        ])
      ]));
    });
    return h("section", { class: "prof", id: "professor" }, [
      h("h2", { class: "prof__title", text: L.professor }),
      h("p", { class: "prof__lede", text: L.professorLede }),
      ol,
      note ? h("p", { class: "prof__note", text: note }) : null
    ]);
  }

  function buildRecap(items, L) {
    L = L || labelsFor(null);
    var ul = h("ul");
    items.forEach(function (t) { ul.appendChild(h("li", { html: inline(t) })); });
    return h("section", { class: "recap", id: "recap" }, [
      h("h2", { class: "recap__title", text: L.recap }),
      ul
    ]);
  }

  /* -------------------------------------------------------------- questions */
  /* Question content lives in questions/questions-data.js, which is generated
     from the Markdown files by tools/build-questions.mjs. Nothing below knows
     what any question says: this is rendering and interaction only. */

  /* The full bank for a subject, once its file has arrived. Until then the
     index answers the same questions about shape — which sets exist, what they
     are called, how many questions each holds — with no question text. */
  function bankFor(slug) {
    var full = (window.QUESTION_BANK || {})[slug];
    if (full && full.lectures) return full;
    var index = (window.QUESTION_INDEX || {})[slug];
    return index && index.lectures ? index : null;
  }

  /* Only lectures that actually have questions, in lecture order. */
  function questionSetsFor(slug) {
    var b = bankFor(slug);
    if (!b) return [];
    var out = [];
    Object.keys(b.lectures).forEach(function (id) {
      var set = b.lectures[id];
      if (set && set.counts && set.counts.total > 0) out.push(set);
    });
    out.sort(function (x, y) { return (x.index || 0) - (y.index || 0); });
    return out;
  }

  function practiceSetsFor(slug) {
    var b = bankFor(slug);
    var papers = b && b.practice ? b.practice : {};
    return Object.keys(papers).map(function (id) { return papers[id]; }).filter(function (set) {
      return set && set.counts && set.counts.total > 0;
    });
  }

  function questionSetById(slug, id) {
    var b = bankFor(slug);
    if (!b || !id) return null;
    var set = b.lectures[id] || (b.practice && b.practice[id]);
    return set && set.counts && set.counts.total > 0 ? set : null;
  }

  function questionSetForIndex(slug, index) {
    var sets = questionSetsFor(slug);
    for (var i = 0; i < sets.length; i++) if (sets[i].index === index) return sets[i];
    return null;
  }

  function hasText(v) {
    if (v === null || v === undefined) return false;
    var s = String(v).trim();
    if (!s) return false;
    return !/^n\/?a$/i.test(s);
  }

  /* Like inline(), but keeps blank lines as separate paragraphs. */
  function rich(text) {
    var s = String(text == null ? "" : text).trim();
    if (!s) return "";
    return s.split(/\n{2,}/).map(function (part) {
      return "<p>" + inline(part).replace(/\n/g, "<br>") + "</p>";
    }).join("");
  }

  function countsLine(set, L) {
    var c = set.counts || {};
    var parts = [];
    if (c.mcq) parts.push(L.countMcq(c.mcq));
    if (c.tf) parts.push(L.countTf(c.tf));
    if (c.oral) parts.push(L.countOral(c.oral));
    return parts.join(" · ");
  }

  function qHref(slug, set) {
    return "#/s/" + encodeURIComponent(slug) + "/q/" + encodeURIComponent(set.lectureId);
  }

  function buildQuestionList(s, sets, L) {
    var ol = h("ol", { class: "qlist" });
    sets.forEach(function (set) {
      ol.appendChild(h("li", { class: "qlist__item" }, [
        h("a", { class: "qlist__link", href: qHref(s.slug, set) }, [
          h("span", { class: "qlist__num", text: pad((set.index || 0) + 1) }),
          h("span", { class: "qlist__text" }, [
            h("span", { class: "qlist__title", text: set.title || "Lecture " + ((set.index || 0) + 1) }),
            h("span", { class: "qlist__counts", text: countsLine(set, L) + scoreSuffix(s.slug, set, L) })
          ]),
          h("span", { class: "qlist__arrow" }, [svgArrow("right")])
        ])
      ]));
    });
    return ol;
  }

  function buildPracticeSection(s, questionsOnly) {
    var ids = Object.keys(s.practice || {}).filter(function (id) {
      return !questionsOnly || !!questionSetById(s.slug, id);
    });
    if (!ids.length) return null;
    var L = labelsFor(s);
    var list = h("ul", { class: "qlist" }, ids.map(function (id) {
      var paper = practiceFor(s, id);
      var set = questionSetById(s.slug, id);
      return h("li", { class: "qlist__item" }, [
        h("a", { class: "qlist__link", href: questionsOnly ? qHref(s.slug, set) : practiceHref(s.slug, id) }, [
          h("span", { class: "qlist__num", text: L.paper }),
          h("span", { class: "qlist__text" }, [
            h("span", { class: "qlist__title", text: paper.title }),
            h("span", { class: "qlist__counts", text: questionsOnly ? countsLine(set, L) + scoreSuffix(s.slug, set, L) : L.scannedPaper })
          ]),
          h("span", { class: "qlist__arrow" }, [svgArrow("right")])
        ]),
        !questionsOnly && set ? h("a", { class: "qchip", href: qHref(s.slug, set), text: L.questionsChip(set.counts.total) }) : null
      ]);
    }));
    return h("section", { class: "qsec", id: "practice" }, [
      h("div", { class: "qsec__head" }, [
        h(questionsOnly ? "h2" : "h3", { class: "qsec__title", text: L.practicePapers })
      ]),
      list
    ]);
  }

  /* The Questions block on a subject's contents page. */
  function buildQuestionsSection(s) {
    var L = labelsFor(s);
    var sets = questionSetsFor(s.slug);
    var sec = h("section", { class: "qsec", id: "questions" });
    sec.appendChild(h("div", { class: "qsec__head" }, [
      h("h3", { class: "qsec__title", text: L.questions }),
      h("span", { class: "qsec__meta", text: L.questionSets(sets.length) })
    ]));
    if (!sets.length) {
      sec.appendChild(h("p", { class: "qsec__empty", text: L.noQuestions }));
      return sec;
    }
    sec.appendChild(buildQuestionList(s, sets, L));
    return sec;
  }

  function questionsBackTop(s, L, crumbText) {
    return h("div", { class: "rail" }, [
      h("div", { class: "lec-top" }, [
        h("a", { class: "backlink", href: "#/s/" + encodeURIComponent(s.slug) }, [
          svgArrow("left"),
          h("span", { text: s.title || s.slug })
        ]),
        h("span", { class: "crumb", text: crumbText })
      ])
    ]);
  }

  function buildQuestionsIndex(s) {
    var L = labelsFor(s);
    var sets = questionSetsFor(s.slug);
    var root = h("div", { class: "view view--questions" });
    var wrap = h("div", { class: "wrap" });
    wrap.appendChild(questionsBackTop(s, L, L.questions));

    var article = h("article", { class: "qpage" });
    article.appendChild(h("header", { class: "qpage__head" }, [
      h("p", { class: "lec-head__kicker", text: L.questions }),
      h("h1", { text: L.questions }),
      h("p", { class: "qpage__lede", text: L.questionsLede })
    ]));
    var papers = buildPracticeSection(s, true);
    if (sets.length) article.appendChild(buildQuestionList(s, sets, L));
    if (papers) article.appendChild(papers);
    if (!sets.length && !papers) article.appendChild(h("p", { class: "qsec__empty", text: L.noQuestions }));

    wrap.appendChild(article);
    if (s.dir === "rtl") wrap.setAttribute("dir", "rtl");
    root.appendChild(wrap);
    return root;
  }

  function buildQuestions(s, set) {
    if (!set) return buildQuestionsIndex(s);

    var L = labelsFor(s);
    var paper = typeof set.index !== "number" ? practiceFor(s, set.lectureId) : null;
    var lec = paper || s.lectures[set.index];
    var root = h("div", { class: "view view--questions" });
    var wrap = h("div", { class: "wrap" });
    var tag = paper ? L.practicePaper : L.lectureTag(set.index + 1);
    wrap.appendChild(questionsBackTop(s, L, tag + " · " + L.questions));

    /* The score line fills in as questions are checked, and is there on the
       next visit, so a set remembers how it went. */
    var scoreEl = h("p", { class: "qpage__score", hidden: true });
    var paintScore = function () {
      var sum = scoreSummary(s.slug, set.lectureId);
      scoreEl.hidden = !sum;
      scoreEl.textContent = sum ? L.scoreLine(sum.answered, sum.correct, set.counts.total) : "";
    };
    paintScore();
    var ctx = { slug: s.slug, setId: set.lectureId, paint: paintScore };

    var article = h("article", { class: "qpage" });
    article.appendChild(h("header", { class: "qpage__head" }, [
      h("p", { class: "lec-head__kicker", text: L.questions }),
      h("h1", { text: set.title || "Lecture " + ((set.index || 0) + 1) }),
      h("p", { class: "qpage__lede", text: paper ? L.paperLede : L.questionsLede }),
      h("p", { class: "qpage__counts", text: countsLine(set, L) }),
      scoreEl,
      paper ? h("a", { class: "qchip", href: practiceHref(s.slug, set.lectureId), text: L.paperAndKey }) : null,
      set.demo ? h("p", { class: "qpage__demo", text: L.demoNote }) : null
    ]));

    var cats = [
      { id: "cat-mcq", kind: "mcq", label: L.catMcq, items: set.mcq || [] },
      { id: "cat-tf", kind: "tf", label: L.catTf, items: set.tf || [] },
      { id: "cat-oral", kind: "oral", label: L.catOral, items: set.oral || [] }
    ].filter(function (c) { return c.items.length > 0; });

    if (cats.length > 1) {
      var nav = h("nav", { class: "qnav", "aria-label": L.questions });
      cats.forEach(function (c) {
        var a = h("a", { class: "qnav__chip", href: "#" + c.id, "data-target": c.id }, [
          h("span", { text: c.label }),
          h("span", { class: "qnav__n", text: String(c.items.length) })
        ]);
        a.addEventListener("click", function (e) {
          var t = document.getElementById(c.id);
          if (!t) return;
          e.preventDefault();
          t.scrollIntoView({ behavior: reduceMQ.matches ? "auto" : "smooth", block: "start" });
        });
        nav.appendChild(a);
      });
      article.appendChild(nav);
    }

    cats.forEach(function (c) {
      var sec = h("section", { class: "qcat", id: c.id }, [
        h("div", { class: "qcat__head" }, [
          h("h2", { class: "qcat__title", text: c.label }),
          h("span", { class: "qcat__n", text: String(c.items.length) })
        ])
      ]);
      c.items.forEach(function (q) {
        sec.appendChild(c.kind === "oral" ? buildOralItem(q, L) : buildChoiceItem(q, c.kind, L, ctx));
      });
      article.appendChild(sec);
    });

    /* previous / next lecture that has questions */
    var sets = questionSetsFor(s.slug);
    var pos = -1;
    for (var i = 0; i < sets.length; i++) if (sets[i].lectureId === set.lectureId) pos = i;
    var prev = pos > 0 ? sets[pos - 1] : null;
    var next = pos >= 0 && pos < sets.length - 1 ? sets[pos + 1] : null;

    if (prev || next) {
      var pager = h("nav", { class: "pager", "aria-label": L.questions });
      var left = prev || null;
      var right = next || null;
      pager.appendChild(left
        ? h("a", { class: "pager__btn", href: qHref(s.slug, left) }, [
          h("span", { class: "pager__dir", text: L.prevQuestions }),
          h("span", { class: "pager__title", text: left.title || "" })
        ])
        : h("a", { class: "pager__btn pager__btn--empty", href: "#/s/" + encodeURIComponent(s.slug), "aria-hidden": "true", tabindex: "-1" }, []));
      pager.appendChild(right
        ? h("a", { class: "pager__btn pager__btn--next", href: qHref(s.slug, right) }, [
          h("span", { class: "pager__dir", text: L.nextQuestions }),
          h("span", { class: "pager__title", text: right.title || "" })
        ])
        : h("a", { class: "pager__btn pager__btn--empty", href: "#/s/" + encodeURIComponent(s.slug), "aria-hidden": "true", tabindex: "-1" }, []));
      article.appendChild(pager);
    } else {
      article.appendChild(h("div", { class: "qpage__back" }, [
        h("a", { class: "backlink", href: "#/s/" + encodeURIComponent(s.slug) }, [
          svgArrow("left"),
          h("span", { text: L.qBack })
        ])
      ]));
    }

    wrap.appendChild(article);
    var dir = (lec && lec.dir) || s.dir;
    if (dir === "rtl") wrap.setAttribute("dir", "rtl");
    root.appendChild(wrap);
    return root;
  }

  function qTop(q) {
    return h("div", { class: "q__top" }, [
      h("span", { class: "q__id", text: q.id })
    ]);
  }

  function qMeta(q, L) {
    var bits = [];
    if (hasText(q.difficulty)) bits.push([L.difficulty, q.difficulty]);
    if (hasText(q.topic)) bits.push([L.topic, q.topic]);
    if (hasText(q.source)) bits.push([L.source, q.source]);
    if (!bits.length) return null;
    var p = h("p", { class: "qmeta" });
    bits.forEach(function (b) {
      p.appendChild(h("span", { class: "qmeta__item" }, [
        h("span", { class: "qmeta__k", text: b[0] + ": " }),
        h("span", { dir: "auto", text: b[1] })
      ]));
    });
    return p;
  }

  /* MCQ and True/False share one interaction: pick, check, then see the
     verdict, the correct answer and the explanation. Nothing about the answer
     is in the DOM before the check button is pressed. */
  function buildChoiceItem(q, kind, L, ctx) {
    var isTf = kind === "tf";
    var options = isTf
      ? [
        { label: "T", value: "true", text: L.trueLabel },
        { label: "F", value: "false", text: L.falseLabel }
      ]
      : (q.options || []).map(function (o) {
        return { label: o.label, value: o.label, text: o.text };
      });
    var correctValue = isTf ? (q.answer === true ? "true" : "false") : q.answer;
    var correctText = isTf
      ? (q.answer === true ? L.trueLabel : L.falseLabel)
      : (((q.options || []).filter(function (o) { return o.label === q.answer; })[0] || {}).text || "");

    var card = h("article", { class: "q", id: "q-" + q.id });
    card.appendChild(qTop(q));
    card.appendChild(h("div", { class: "q__prompt", dir: "auto", html: rich(isTf ? q.statement : q.question) }));

    var fs = h("fieldset", { class: "q__opts" });
    fs.appendChild(h("legend", { class: "q__legend", text: isTf ? L.chooseTf : L.chooseOne }));
    var name = "q-" + q.id + "-pick";
    var rows = [];
    options.forEach(function (o) {
      var inputId = name + "-" + o.value;
      var input = h("input", { class: "opt__input", type: "radio", name: name, id: inputId, value: o.value });
      var row = h("label", { class: "opt", for: inputId }, [
        input,
        h("span", { class: "opt__mark", "aria-hidden": "true", text: o.label }),
        h("span", { class: "opt__text", dir: "auto", html: rich(o.text) })
      ]);
      rows.push({ input: input, row: row, value: o.value });
      fs.appendChild(row);
    });
    card.appendChild(fs);

    var check = h("button", { class: "btn btn--primary", type: "button", text: L.check, disabled: true });
    var retry = h("button", { class: "btn btn--ghost", type: "button", text: L.retry, hidden: true });
    card.appendChild(h("div", { class: "q__foot" }, [check, retry]));

    var feedback = h("div", { class: "q__feedback", "aria-live": "polite" });
    card.appendChild(feedback);

    var picked = null;
    rows.forEach(function (r) {
      r.input.addEventListener("change", function () {
        picked = r.value;
        rows.forEach(function (o) { o.row.classList.toggle("is-picked", o === r); });
        check.disabled = false;
      });
    });

    check.addEventListener("click", function () {
      if (picked === null) return;
      var right = picked === correctValue;
      rows.forEach(function (r) {
        r.input.disabled = true;
        if (r.value === correctValue) r.row.classList.add("is-correct");
        if (r.value === picked && !right) r.row.classList.add("is-wrong");
      });
      /* The check button is about to be hidden, so focus moves to the control
         that replaces it: without this, focus falls to the body and the next
         Tab starts again at Skip to content. */
      retry.hidden = false;
      try { retry.focus(); } catch (e) {}
      check.hidden = true;
      card.classList.add(right ? "is-right" : "is-wrong");
      if (ctx) {
        recordAnswer(ctx.slug, ctx.setId, q.id, right);
        if (ctx.paint) ctx.paint();
      }

      feedback.innerHTML = "";
      feedback.appendChild(h("p", { class: "verdict " + (right ? "verdict--right" : "verdict--wrong") }, [
        h("span", { class: "verdict__mark", "aria-hidden": "true" }),
        h("span", { class: "verdict__text", text: right ? L.correct : L.incorrect })
      ]));
      feedback.appendChild(h("p", { class: "q__answer" }, [
        h("span", { class: "q__answer-label", text: L.answerLabel + ": " }),
        h("span", { class: "q__answer-value", dir: "auto", text: correctText })
      ]));
      if (isTf && q.answer === false && hasText(q.correction)) {
        feedback.appendChild(h("div", { class: "q__note q__note--correction" }, [
          h("span", { class: "q__sub-label", text: L.correction }),
          h("div", { dir: "auto", html: rich(q.correction) })
        ]));
      }
      if (hasText(q.explanation)) {
        feedback.appendChild(h("div", { class: "q__note" }, [
          h("span", { class: "q__sub-label", text: L.explanation }),
          h("div", { dir: "auto", html: rich(q.explanation) })
        ]));
      }
    });

    retry.addEventListener("click", function () {
      picked = null;
      rows.forEach(function (r) {
        r.input.disabled = false;
        r.input.checked = false;
        r.row.classList.remove("is-correct", "is-wrong", "is-picked");
      });
      feedback.innerHTML = "";
      card.classList.remove("is-right", "is-wrong");
      retry.hidden = true;
      check.hidden = false;
      check.disabled = true;
    });

    var meta = qMeta(q, L);
    if (meta) card.appendChild(meta);
    return card;
  }

  /* Oral / essay: the model answer is not built until the student reveals it. */
  function buildOralItem(q, L) {
    var card = h("article", { class: "q", id: "q-" + q.id });
    card.appendChild(qTop(q));
    card.appendChild(h("div", { class: "q__prompt", dir: "auto", html: rich(q.question) }));

    var hasAnswer = hasText(q.modelAnswer);
    var keys = (q.keyPoints || []).filter(hasText);

    if (hasAnswer || keys.length) {
      var regionId = "q-" + q.id + "-model";
      var btn = h("button", {
        class: "btn btn--primary", type: "button", text: L.reveal,
        "aria-expanded": "false", "aria-controls": regionId
      });
      var region = h("div", { class: "q__model", id: regionId, hidden: true });

      btn.addEventListener("click", function () {
        if (!region.hasAttribute("hidden")) {
          region.setAttribute("hidden", "");
          btn.textContent = L.reveal;
          btn.setAttribute("aria-expanded", "false");
          card.classList.remove("is-open");
          return;
        }
        if (!region.firstChild) {
          if (hasAnswer) {
            region.appendChild(h("span", { class: "q__sub-label", text: L.modelAnswer }));
            region.appendChild(h("div", { class: "q__answer-body", dir: "auto", html: rich(q.modelAnswer) }));
          }
          if (keys.length) {
            region.appendChild(h("span", { class: "q__sub-label", text: L.keyPoints }));
            var ul = h("ul", { class: "q__keys", dir: "auto" });
            keys.forEach(function (k) { ul.appendChild(h("li", { html: inline(k) })); });
            region.appendChild(ul);
          }
        }
        region.removeAttribute("hidden");
        btn.textContent = L.hide;
        btn.setAttribute("aria-expanded", "true");
        card.classList.add("is-open");
      });

      card.appendChild(h("div", { class: "q__foot" }, [btn]));
      card.appendChild(region);
    } else {
      card.appendChild(h("p", { class: "q__none", text: L.noModel }));
    }

    var meta = qMeta(q, L);
    if (meta) card.appendChild(meta);
    return card;
  }

  /* ----------------------------------------------------------------- scroll */

  var scrollQueued = false;

  /* Read position, the progress meter and the active section, in one place,
     so the first paint of a lecture is already in sync with where you are. */
  function syncReader() {
    if (!reader) return;
    var doc = document.documentElement;
    var max = doc.scrollHeight - window.innerHeight;
    var y = window.scrollY || doc.scrollTop || 0;
    var frac = max > 24 ? Math.min(1, Math.max(0, y / max)) : 0;

    var fill = document.getElementById("readmeter-fill");
    if (fill) fill.style.width = (frac * 100).toFixed(1) + "%";

    if (reader.index !== null) {
      var prev = store.last[reader.slug];
      if (!prev || prev.lecture !== reader.index || Math.abs((prev.scroll || 0) - frac) > 0.002) {
        store.last[reader.slug] = { lecture: reader.index, scroll: frac, at: Date.now() };
        persist(false);
      }
      if (frac > 0.9) markRead(reader.slug, reader.index);
    }

    var active = null;
    for (var i = 0; i < reader.targets.length; i++) {
      var t = reader.targets[i];
      if (!t) continue;
      if (t.getBoundingClientRect().top <= 160) active = t.id;
    }
    if (!active && reader.targets.length) active = reader.targets[0].id;
    reader.links.forEach(function (a) {
      a.classList.toggle("is-active", a.getAttribute("data-target") === active);
    });
  }

  function onScroll() {
    var head = document.querySelector(".site-head");
    if (head) head.classList.toggle("is-stuck", (window.scrollY || 0) > 8);
    if (!reader || scrollQueued) return;
    scrollQueued = true;
    window.requestAnimationFrame(function () {
      scrollQueued = false;
      syncReader();
    });
  }

  /* ----------------------------------------------------------------- search */

  /* A palette over the whole shelf: lecture titles, section headings and the
     wording of every question. The two index files it needs are fetched the
     first time it opens and never before, so a page you only read pays nothing
     for it. */

  var PAL = { open: false, root: null, input: null, list: null, back: null, entries: null };

  var PAL_TXT = {
    label: "Search the shelf",
    placeholder: "Search lectures, sections and questions",
    hint: "↑↓ to move · Enter to open · Esc to close",
    empty: "Nothing matches that yet.",
    loading: "Loading the index…",
    ready: function (l, s, q) {
      return "Search " + l + " lectures, " + s + " sections and " + q + " questions.";
    },
    lectures: "Lectures",
    sections: "Sections",
    questions: "Questions",
    kinds: { mcq: "MCQ", tf: "True / False", oral: "Oral" }
  };

  /* Folding both sides of the comparison: lower case, no Arabic diacritics, and
     the letter shapes people actually type. */
  function fold(text) {
    return String(text == null ? "" : text)
      .toLowerCase()
      .replace(/[\u064B-\u0652\u0670\u0640]/g, "")
      .replace(/[\u0623\u0625\u0622]/g, "\u0627")
      .replace(/\u0649/g, "\u064A")
      .replace(/\u0629/g, "\u0647")
      .replace(/\s+/g, " ")
      .trim();
  }

  function palLoad() {
    if (PAL.entries) return Promise.resolve(PAL.entries);
    var jobs = [];
    if (!window.SHELF_SEARCH) jobs.push(loadScript("content/search-index.js"));
    if (!window.QUESTION_SEARCH) jobs.push(loadScript("questions/search-index.js"));
    return Promise.all(jobs).then(function () {
      var out = [];
      (window.SHELF_SEARCH || []).forEach(function (x) {
        out.push({ kind: x.k, slug: x.s, lecture: x.l, anchor: x.h || null, text: x.x, key: fold(x.x) });
      });
      (window.QUESTION_SEARCH || []).forEach(function (x) {
        out.push({ kind: "question", slug: x.s, set: x.l, lecture: x.i, qid: x.q, qkind: x.k, text: x.x, key: fold(x.x) });
      });
      PAL.entries = out;
      return out;
    }).catch(function () {
      PAL.entries = [];
      return PAL.entries;
    });
  }

  function palHref(e) {
    var enc = encodeURIComponent;
    if (e.kind === "question") return "#/s/" + enc(e.slug) + "/q/" + enc(e.set) + "/q/" + enc(e.qid);
    if (e.kind === "section") return "#/s/" + enc(e.slug) + "/l/" + e.lecture + "/s/" + enc(e.anchor);
    return "#/s/" + enc(e.slug) + "/l/" + e.lecture;
  }

  function palFind(q) {
    var words = fold(q).split(" ").filter(Boolean);
    if (!words.length) return [];
    var out = [];
    (PAL.entries || []).forEach(function (e) {
      var score = 0;
      for (var i = 0; i < words.length; i++) {
        var at = e.key.indexOf(words[i]);
        if (at === -1) return;
        score += at === 0 ? 100 : (e.key.charAt(at - 1) === " " ? 70 : 40);
      }
      if (e.kind === "lecture") score += 30;
      out.push({ e: e, score: score });
    });
    out.sort(function (a, b) { return b.score - a.score; });
    return out;
  }

  function palMark(text, q) {
    var out = esc(text);
    var words = String(q || "").trim().split(/\s+/).filter(Boolean).slice(0, 3);
    words.forEach(function (w) {
      var safe = w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      var re = new RegExp("(" + safe + ")", "i");
      if (re.test(out)) out = out.replace(re, "<mark>$1</mark>");
    });
    return out;
  }

  function palMeta(e) {
    var meta = subjectMeta(e.slug);
    var name = meta ? meta.title : e.slug;
    var title = meta && meta.titles && meta.titles[e.lecture] ? meta.titles[e.lecture] : "";
    if (e.kind === "lecture") return name + " · Lecture " + pad(e.lecture + 1);
    if (e.kind === "section") return name + (title ? " · " + title : "");
    return name + (title ? " · " + title : "") + " · " + (PAL_TXT.kinds[e.qkind] || "");
  }

  function palItem(e, q) {
    return h("li", {}, [
      h("a", { class: "palette__item", href: palHref(e) }, [
        h("span", { class: "palette__title", html: palMark(e.text, q) }),
        h("span", { class: "palette__meta", text: palMeta(e) })
      ])
    ]);
  }

  function palRender(q) {
    var list = PAL.list;
    if (!list) return;
    list.innerHTML = "";
    if (!PAL.entries) {
      list.appendChild(h("p", { class: "palette__empty", text: PAL_TXT.loading }));
      return;
    }
    var sections = (window.SHELF_SEARCH || []).filter(function (x) { return x.k === "section"; }).length;
    if (!String(q).trim()) {
      list.appendChild(h("p", {
        class: "palette__empty",
        text: PAL_TXT.ready((window.SHELF_SEARCH || []).length - sections, sections, (window.QUESTION_SEARCH || []).length)
      }));
      return;
    }
    var hits = palFind(q);
    if (!hits.length) {
      list.appendChild(h("p", { class: "palette__empty", text: PAL_TXT.empty }));
      return;
    }
    var groups = { lecture: [], section: [], question: [] };
    hits.forEach(function (hit) {
      var bucket = groups[hit.e.kind];
      var cap = hit.e.kind === "question" ? 8 : 6;
      if (bucket.length < cap) bucket.push(hit.e);
    });
    [["lecture", PAL_TXT.lectures], ["section", PAL_TXT.sections], ["question", PAL_TXT.questions]].forEach(function (g) {
      var items = groups[g[0]];
      if (!items.length) return;
      var ul = h("ul", { class: "palette__list" });
      items.forEach(function (e) { ul.appendChild(palItem(e, q)); });
      list.appendChild(h("div", { class: "palette__group" }, [
        h("p", { class: "palette__group-label", text: g[1] }),
        ul
      ]));
    });
  }

  function palLinks() {
    return PAL.list ? Array.prototype.slice.call(PAL.list.querySelectorAll("a")) : [];
  }

  function palMove(delta) {
    var items = palLinks();
    if (!items.length) return;
    var at = items.indexOf(document.activeElement);
    var next = at === -1 ? (delta > 0 ? 0 : items.length - 1) : Math.min(items.length - 1, Math.max(0, at + delta));
    items[next].focus();
  }

  function palOpen() {
    if (PAL.open) return;
    PAL.open = true;
    PAL.back = document.activeElement;
    var input = h("input", {
      class: "palette__input", type: "search", autocomplete: "off", spellcheck: "false",
      placeholder: PAL_TXT.placeholder, "aria-label": PAL_TXT.label
    });
    var list = h("div", { class: "palette__results", "aria-live": "polite" });
    var box = h("div", { class: "palette__box", role: "dialog", "aria-modal": "true", "aria-label": PAL_TXT.label }, [
      h("div", { class: "palette__field" }, [
        h("span", { class: "palette__icon", "aria-hidden": "true", html: '<svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="8.5" cy="8.5" r="5.5"></circle><path d="M12.8 12.8 17 17"></path></svg>' }),
        input,
        h("kbd", { class: "palette__kbd", text: "Esc" })
      ]),
      list,
      h("p", { class: "palette__hint", text: PAL_TXT.hint })
    ]);
    var root = h("div", { class: "palette" }, [box]);

    root.addEventListener("mousedown", function (e) { if (e.target === root) palClose(); });
    list.addEventListener("click", function (e) {
      var a = e.target.closest ? e.target.closest("a") : null;
      if (a) palClose();
    });
    /* every key inside the palette stays inside it: the lecture's arrow-key
       pager listens on the document and must not see these */
    box.addEventListener("keydown", function (e) {
      e.stopPropagation();
      if (e.key === "Escape") { e.preventDefault(); palClose(); return; }
      if (e.key === "ArrowDown") { e.preventDefault(); palMove(1); return; }
      if (e.key === "ArrowUp") { e.preventDefault(); palMove(-1); return; }
      if (e.key === "Tab") {
        var items = palLinks();
        if (!items.length) { e.preventDefault(); input.focus(); return; }
        var at = items.indexOf(document.activeElement);
        if (e.shiftKey && (at === 0 || document.activeElement === input)) { e.preventDefault(); items[items.length - 1].focus(); }
        else if (!e.shiftKey && at === items.length - 1) { e.preventDefault(); input.focus(); }
      }
    });
    input.addEventListener("input", function () { palRender(input.value); });

    document.body.appendChild(root);
    document.documentElement.classList.add("palette-open");
    PAL.root = root;
    PAL.input = input;
    PAL.list = list;
    palRender("");
    input.focus();
    palLoad().then(function () { if (PAL.open) palRender(PAL.input.value); });
  }

  function palClose() {
    if (!PAL.open) return;
    PAL.open = false;
    if (PAL.root && PAL.root.parentNode) PAL.root.parentNode.removeChild(PAL.root);
    document.documentElement.classList.remove("palette-open");
    PAL.root = PAL.input = PAL.list = null;
    if (PAL.back && PAL.back.focus) {
      try { PAL.back.focus(); } catch (e) {}
    }
  }

  function initSearch() {
    var btn = document.getElementById("search-open");
    if (btn) {
      btn.addEventListener("click", function () { palOpen(); });
    }
    document.addEventListener("keydown", function (e) {
      if (PAL.open) return;
      var t = e.target || {};
      var tag = (t.tagName || "").toLowerCase();
      var typing = tag === "input" || tag === "textarea" || tag === "select" || t.isContentEditable;
      if ((e.key === "k" || e.key === "K") && (e.metaKey || e.ctrlKey)) {
        e.preventDefault();
        palOpen();
        return;
      }
      if (e.key === "/" && !typing && !e.metaKey && !e.ctrlKey && !e.altKey) {
        e.preventDefault();
        palOpen();
      }
    });
  }

  /* ------------------------------------------------------------------ theme */

  function initTheme() {
    var btn = document.getElementById("theme-toggle");
    if (!btn) return;
    var sync = function () {
      var dark = document.documentElement.getAttribute("data-theme") === "dark";
      btn.setAttribute("aria-pressed", dark ? "true" : "false");
      btn.setAttribute("aria-label", dark ? "Switch to light mode" : "Switch to dark mode");
    };
    sync();
    btn.addEventListener("click", function () {
      var next = document.documentElement.getAttribute("data-theme") === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      store.theme = next;
      persist(true);
      sync();
    });
  }

  /* ------------------------------------------------------------------- boot */

  function boot() {
    initTheme();
    initSearch();
    var skip = document.getElementById("skip-link");
    if (skip) {
      skip.addEventListener("click", function (e) {
        e.preventDefault();
        if (main) main.focus();
      });
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    window.addEventListener("hashchange", go);
    document.addEventListener("visibilitychange", function () {
      if (document.visibilityState === "hidden") persist(true);
    });
    if (!window.location.hash) {
      try { history.replaceState(null, "", "#/"); } catch (e) { window.location.hash = "#/"; }
    }
    go();
    if (!anim) document.documentElement.classList.add("no-anim");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
})();
