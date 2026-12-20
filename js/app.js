/* ==========================================================================
   Study Shelf — app
   Plain JS, no build step, no fetch(). Subjects come from window.SUBJECTS,
   registered by the files in content/ that index.html loads with <script>.
   ========================================================================== */
(function () {
  "use strict";

  var STORE_KEY = "study-shelf:v1";
  var gsap = window.gsap || null;
  var reduceMQ = window.matchMedia("(prefers-reduced-motion: reduce)");
  var narrowMQ = window.matchMedia("(max-width: 860px)");
  var anim = !!(gsap && !reduceMQ.matches);

  var app = document.getElementById("app");
  var main = document.getElementById("main");

  /* ---------------------------------------------------------------- storage */

  var store = (function () {
    var d = { theme: null, last: {}, read: {}, notice: {} };
    try {
      var raw = window.localStorage.getItem(STORE_KEY);
      if (raw) {
        var v = JSON.parse(raw);
        if (v && typeof v === "object") {
          if (v.theme === "light" || v.theme === "dark") d.theme = v.theme;
          if (v.last && typeof v.last === "object") d.last = v.last;
          if (v.read && typeof v.read === "object") d.read = v.read;
          if (v.notice && typeof v.notice === "object") d.notice = v.notice;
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
  function markRead(slug, i) {
    if (!Array.isArray(store.read[slug])) store.read[slug] = [];
    if (store.read[slug].indexOf(i) === -1) {
      store.read[slug].push(i);
      persist(true);
    }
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
  /* Images in a figure carry their real pixel size, so the page reserves the
     space before the file arrives and nothing jumps while you read.
     The sizes come from assets/figures.js, built by tools/build-figures.mjs. */
  function fitFigures(root) {
    var sizes = window.FIGURE_SIZES || null;
    var imgs = root.querySelectorAll("img");
    Array.prototype.forEach.call(imgs, function (img) {
      if (!img.getAttribute("decoding")) img.setAttribute("decoding", "async");
      if (!img.getAttribute("loading")) img.setAttribute("loading", "lazy");
      if (!sizes) return;
      var s = sizes[img.getAttribute("src")];
      if (s && s.length === 2 && !img.getAttribute("width")) {
        img.setAttribute("width", s[0]);
        img.setAttribute("height", s[1]);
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
    if (typeof lec.needsChecking === "string") n += words(lec.needsChecking);
    (Array.isArray(lec.needsChecking) ? lec.needsChecking : []).forEach(function (t) {
      n += typeof t === "string" ? words(t) : words(t.text) + words(t.where);
    });
    (lec.recap || []).forEach(function (t) { n += words(t); });
    return n;
  }
  function readMinutes(lec) {
    return Math.max(2, Math.round(lectureWords(lec) / 190));
  }

  /* --------------------------------------------------------------- subjects */

  function listSubjects() {
    var bag = window.SUBJECTS || {};
    return Object.keys(bag)
      .map(function (k) {
        var s = bag[k] || {};
        s.slug = s.slug || k;
        if (!Array.isArray(s.lectures)) s.lectures = [];
        return s;
      })
      .sort(function (a, b) {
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
    var n = (subject && subject.lectures ? subject.lectures : []).length;
    var L = labelsFor(subject);
    return n === 0 ? L.noLectures : L.lectures(n);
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
      needs: "Needs Checking",
      noIssues: "No issues identified.",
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

      practice: "Practice",
      practiceTag: "Practice paper",
      lectures: function (n) { return n + (n === 1 ? " lecture" : " lectures"); },
      minutes: function (n) { return n + " min"; },
      lectureOf: function (i, n) { return "Lecture " + i + " / " + n; },
      lectureTag: function (i) { return "Lecture " + pad(i); },
      noLectures: "No lectures in this subject yet."
    },
    ar: {
      bigPicture: "الصورة الكبيرة",
      define: "تعريف دقيق", explain: "بكلام أبسط", example: "مثال صغير", connect: "الصلة بما قبله",
      keyTerms: "مصطلحات أساسية", oral: "قولها في الشفوي",
      oralLede: "إجابات كاملة يمكنك قولها بصوتك كما هي.",
      professor: "أسئلة الدكتور والإجابات",
      professorLede: "أسئلة الدكتور بنصها كما وردت، وإجاباتها من المحاضرة فقط.",
      answerMissing: "الإجابة غير متوفرة في مواد المحاضرة المقدمة.",
      needs: "تحتاج مراجعة",
      noIssues: "لا توجد مشاكل.",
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

      practice: "تدريب",
      practiceTag: "ورقة تدريب",
      lectures: function (n) { return n === 1 ? "محاضرة واحدة" : n + " محاضرات"; },
      minutes: function (n) { return n + " دقيقة"; },
      lectureOf: function (i, n) { return "المحاضرة " + i + " من " + n; },
      lectureTag: function (i) { return "المحاضرة " + pad(i); },
      lecNav: "التنقل بين المحاضرات",
      noLectures: "لا توجد محاضرات في هذه المادة بعد."
    }
  };
  /* The Arabic explanation of a lecture is shown inside the English site, so it
     needs its own label set even though the subject has no dir of its own. */
  function arLabels() {
    var out = {};
    Object.keys(LABELS.ar).forEach(function (k) { out[k] = LABELS.ar[k]; });
    return out;
  }

  /* Chrome labels follow the switch. Every label node carries the key it
     renders, so the same node can be re-labelled in place when the reader
     moves between Original and the Arabic explanation, without rebuilding
     the page. */
  function applyChrome(root, L) {
    if (!root || !L || !root.querySelectorAll) return;
    Array.prototype.forEach.call(root.querySelectorAll("[data-lk]"), function (el) {
      var key = el.getAttribute("data-lk");
      var val = L[key];
      if (typeof val === "function") {
        var args = [];
        var raw = el.getAttribute("data-la");
        if (raw) { try { args = JSON.parse(raw); } catch (e) { args = []; } }
        val = val.apply(null, args);
      }
      if (typeof val !== "string") return;
      el.textContent = val + (el.getAttribute("data-sfx") || "");
      if (/[\u0600-\u06FF]/.test(val)) el.setAttribute("dir", "auto");
      else el.removeAttribute("dir");
    });
    Array.prototype.forEach.call(root.querySelectorAll("[data-lka]"), function (el) {
      var val = L[el.getAttribute("data-lka")];
      if (typeof val === "string") el.setAttribute("aria-label", val);
    });
  }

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


  /* ------------------------------------------------------------------ bidi */
  /* Arabic prose carries English technical terms inline. Left alone, the
     browser's bidi algorithm does two wrong things with them: two Latin runs
     separated by an Arabic comma are absorbed into one left-to-right run, so a
     list of terms comes out in the wrong order, and the punctuation that wraps
     or ends a Latin run (a closing bracket, a full stop) resolves to the Arabic
     direction and lands on the wrong side of it.

     So every Latin or numeric run inside Arabic text is wrapped in its own
     directional isolate, together with the brackets and stops that belong to
     it; a short run is kept on one line; and a word joiner binds any Arabic
     punctuation that follows, so a comma can never start a line. A text node
     with no Arabic at all is isolated whole, which is what keeps an English
     figure caption from opening with its own full stop. */
  var BIDI_RUN = /[A-Za-z0-9][A-Za-z0-9%+.'’&\/-]*(?:[ \u00a0][A-Za-z0-9%+.'’&\/-]+)*/g;
  var ARABIC = /[\u0600-\u06FF]/;
  var LATIN = /[A-Za-z]/;
  var OPEN_LEAD = "([{\"'«“";
  var CLOSE_TRAIL = ")]}\"'»”’.,:;!?";
  var GLUE_AFTER = "،؛؟";
  var SKIP = "pre, code, svg, .codecard__pre, .codecard__output, .trace__vars, .formula__display";

  function bidiSpan(text) {
    var span = document.createElement("span");
    span.className = text.length <= 28 ? "ltr ltr--nw" : "ltr";
    span.setAttribute("dir", "ltr");
    span.textContent = text;
    return span;
  }

  function isolateBidi(root) {
    if (!root || !document.createTreeWalker || !root.querySelectorAll) return;
    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    nodes.forEach(function (node) {
      var text = node.nodeValue;
      if (!text) return;
      var parent = node.parentNode;
      if (!parent) return;
      if (parent.closest && parent.closest(SKIP)) return;

      /* no Arabic in this node: the whole node is a Latin island in an
         Arabic page, so it is isolated as one piece */
      if (!ARABIC.test(text)) {
        if (!LATIN.test(text) || parent.closest(".ltr")) return;
        parent.replaceChild(bidiSpan(text), node);
        return;
      }

      BIDI_RUN.lastIndex = 0;
      var frag = document.createDocumentFragment();
      var last = 0, m, touched = false;
      while ((m = BIDI_RUN.exec(text))) {
        var run = m[0].replace(/\s+$/, "");
        if (!run) continue;
        touched = true;
        var from = m.index;
        var to = m.index + run.length;
        /* pull in the bracket or stop that belongs to the run */
        while (from > last && OPEN_LEAD.indexOf(text.charAt(from - 1)) !== -1) from--;
        while (to < text.length && CLOSE_TRAIL.indexOf(text.charAt(to)) !== -1) to++;
        if (from > last) frag.appendChild(document.createTextNode(text.slice(last, from)));
        frag.appendChild(bidiSpan(text.slice(from, to)));
        last = to;
        var next = text.charAt(last);
        if (next && GLUE_AFTER.indexOf(next) !== -1) frag.appendChild(document.createTextNode("\u2060"));
      }
      if (!touched) return;
      if (last < text.length) frag.appendChild(document.createTextNode(text.slice(last)));
      parent.replaceChild(frag, node);
    });
  }

  /* ---------------------------------------------------------------- routing */

  function parseHash() {
    var raw = (window.location.hash || "").replace(/^#/, "");
    var m = /^\/s\/([^/]+)(?:\/l\/(\d+))?\/?$/.exec(raw);
    if (m) {
      var idx = m[2] ? parseInt(m[2], 10) : 0;
      return { view: m[2] === undefined ? "contents" : "lecture", slug: decodeURIComponent(m[1]), index: isNaN(idx) ? 0 : idx };
    }
    /* #/s/<slug>/p/<id>       → a practice paper kept beside the lectures */
    m = /^\/s\/([^/]+)\/p\/([^/]+)\/?$/.exec(raw);
    if (m) {
      return { view: "practice", slug: decodeURIComponent(m[1]), practiceId: decodeURIComponent(m[2]) };
    }
    /* #/s/<slug>/q            → every lecture of the subject that has questions
       #/s/<slug>/q/<lecture>  → that lecture's questions */
    m = /^\/s\/([^/]+)\/q(?:\/([^/]+))?\/?$/.exec(raw);
    if (m) {
      return { view: "questions", slug: decodeURIComponent(m[1]), setId: m[2] ? decodeURIComponent(m[2]) : null };
    }
    return { view: "home" };
  }

  var cleanup = null;
  var reader = null;          // active lecture state
  var lastKey = null;

  function swap(node, meta, onMount) {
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

  function go() {
    var r = parseHash();

    if (r.view === "home") {
      swap(buildHome(), { view: "home", accent: "#a9482a", title: "The Shelf · Computer Science, Mansoura" }, mountHome);
      window.scrollTo(0, 0);
      return;
    }

    var subject = findSubject(r.slug);
    if (!subject) { window.location.replace("#/"); return; }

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
      var sets = questionSetsFor(subject.slug);
      if (!r.setId && sets.length === 1) {
        window.location.replace("#/s/" + encodeURIComponent(subject.slug) + "/q/" + encodeURIComponent(sets[0].lectureId));
        return;
      }
      var set = r.setId ? questionSetById(subject.slug, r.setId) : null;
      if (r.setId && !set) { window.location.replace("#/s/" + encodeURIComponent(subject.slug)); return; }
      swap(buildQuestions(subject, set), {
        view: "questions",
        accent: accentFor(subject),
        title: (set ? (set.title || "Lecture " + ((set.index || 0) + 1)) : labelsFor(subject).questions) +
          " · " + (subject.title || subject.slug)
      }, null);
      window.scrollTo(0, 0);
      return;
    }

    if (r.view === "practice") {
      var paper = (subject.practice || {})[r.practiceId];
      if (!paper) { window.location.replace("#/s/" + encodeURIComponent(subject.slug)); return; }
      swap(buildPractice(subject, r.practiceId, paper), {
        view: "practice",
        accent: accentFor(subject),
        title: (paper.title || labelsFor(subject).practice) + " · " + (subject.title || subject.slug)
      }, null);
      window.scrollTo(0, 0);
      return;
    }

    var lec = subject.lectures[r.index];
    if (!lec) { window.location.replace("#/s/" + encodeURIComponent(subject.slug)); return; }
    var built = buildLecture(subject, r.index);
    swap(built.el, {
      view: "lecture",
      accent: accentFor(subject),
      title: (lec.title || "Lecture " + (r.index + 1)) + " · " + (subject.title || subject.slug)
    }, built.mount);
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
      subs.forEach(function (s) { grid.appendChild(buildCard(s)); });
      shelfSec.appendChild(grid);
    }

    root.appendChild(shelfSec);
    return root;
  }

  function buildCard(s) {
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

    var card = h("article", { class: "card", style: "--accent:" + accentFor(s) }, [link]);
    if (s.subtitle) card.appendChild(h("p", { class: "card__sub", text: s.subtitle }));
    if (last && typeof last.lecture === "number" && s.lectures.length && last.lecture < s.lectures.length) {
      card.appendChild(h("p", { class: "card__resume", text: "Continue · Lecture " + (last.lecture + 1) }));
    }

    if (anim) {
      var enter = function () {
        gsap.to(book, { rotationY: -7, rotationX: 4, y: -10, scale: 1.015, duration: 0.5, ease: "power3.out", overwrite: "auto" });
      };
      var leave = function () {
        gsap.to(book, { rotationY: 0, rotationX: 0, y: 0, scale: 1, duration: 0.6, ease: "power3.out", overwrite: "auto" });
      };
      link.addEventListener("pointerenter", enter);
      link.addEventListener("pointerleave", leave);
      link.addEventListener("focus", enter);
      link.addEventListener("blur", leave);
    }
    return card;
  }

  function mountHome(root) {
    if (!anim) return;
    var cards = root.querySelectorAll(".card__book");
    var heroBits = root.querySelectorAll(".hero .kicker, .hero h1, .hero__lede, .hero__rule");
    gsap.from(heroBits, { y: 14, opacity: 0, duration: 0.65, stagger: 0.06, ease: "power3.out" });
    if (cards.length) {
      gsap.from(cards, { y: 26, opacity: 0, rotationX: 7, duration: 0.7, stagger: 0.06, delay: 0.1, ease: "power3.out" });
    }
    var glows = root.querySelectorAll(".hero__glow");
    Array.prototype.forEach.call(glows, function (g, i) {
      gsap.to(g, {
        x: i ? 26 : -22, y: i ? -18 : 16, scale: 1.08,
        duration: 16 + i * 4, ease: "sine.inOut", yoyo: true, repeat: -1
      });
    });
  }

  /* --------------------------------------------------------------- contents */

  function buildContents(s) {
    var L = labelsFor(s);
    var lectures = s.lectures;
    var last = store.last[s.slug];
    var root = h("div", { class: "view view--contents" });
    var wrap = h("div", { class: "wrap" });
    mountNotice(s, wrap);

    wrap.appendChild(h("div", { class: "rail" }, [
      h("a", { class: "backlink", href: "#/" }, [svgArrow("left"), h("span", { text: "Shelf" })])
    ]));

    var inside = h("div", { class: "book__inside" }, [
      h("p", { class: "book__kicker", text: s.kicker || "Subject" }),
      h("h1", { class: "book__title", text: s.title || s.slug }),
      s.description ? h("p", { class: "book__lede", text: s.description })
        : (s.subtitle ? h("p", { class: "book__lede", text: s.subtitle }) : null),
      h("p", { class: "book__meta", text: countLabel(s) + (lectures.length ? " · " + L.minutes(totalMinutes(lectures)) : "") }),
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
        h("a", { class: "toc__link", href: "#/s/" + encodeURIComponent(s.slug) + "/l/" + i }, [
          h("span", { class: "toc__num", text: pad(i + 1) }),
          h("span", { class: "toc__text" }, [
            h("span", { class: "toc__title", text: lec.title || "Lecture " + (i + 1) }),
            lec.summary ? h("span", { class: "toc__sum", text: lec.summary }) : null,
            isLast ? h("span", { class: "card__resume", text: "Last read" }) : null
          ]),
          h("span", { class: "toc__arrow" }, [svgArrow("right")])
        ])
      ]));
    });

    var practice = s.practice || {};
    var practiceIds = Object.keys(practice).filter(function (id) {
      return practice[id] && (practice[id].title || practice[id].summary);
    });
    var practiceBlock = null;
    if (practiceIds.length) {
      var pList = h("ol", { class: "toc toc--practice" });
      practiceIds.forEach(function (id) {
        var paper = practice[id];
        pList.appendChild(h("li", { class: "toc__item" }, [
          h("a", { class: "toc__link", href: "#/s/" + encodeURIComponent(s.slug) + "/p/" + encodeURIComponent(id) }, [
            h("span", { class: "toc__num", text: "P" }),
            h("span", { class: "toc__text" }, [
              h("span", { class: "toc__title", text: paper.title || id }),
              paper.summary ? h("span", { class: "toc__sum", text: paper.summary }) : null
            ]),
            h("span", { class: "toc__arrow" }, [svgArrow("right")])
          ])
        ]));
      });
      practiceBlock = h("section", { class: "practice-block", id: "practice" }, [
        h("h3", { class: "book__page-title", text: L.practice }),
        pList
      ]);
    }

    var page = h("div", { class: "book__page" }, [
      h("h2", { class: "book__page-title", text: L.contents }),
      toc,
      practiceBlock,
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
    if (s.dir === "rtl") { wrap.setAttribute("dir", "rtl"); isolateBidi(wrap); }
    wrap.appendChild(h("div", { class: "book" }, [spread]));
    root.appendChild(wrap);
    return root;
  }

  function pad(n) { return n < 10 ? "0" + n : String(n); }
  function totalMinutes(lectures) {
    var n = 0;
    lectures.forEach(function (l) { n += readMinutes(l); });
    return n;
  }

  function mountContents(root) {
    var cover = root.querySelector(".book__cover");
    var inside = root.querySelector(".book__inside");
    var spread = root.querySelector(".book__spread");
    var items = root.querySelectorAll(".toc__item");
    var itemsReveal = null;

    if (!anim || narrowMQ.matches || !cover) {
      if (cover) cover.style.display = "none";
      if (anim) {
        gsap.from(spread, { y: 14, opacity: 0, duration: 0.45, ease: "power2.out" });
        if (items.length) gsap.from(items, { y: 8, opacity: 0, duration: 0.35, stagger: 0.05, delay: 0.1, ease: "power2.out" });
      }
      return;
    }

    cover.style.display = "block";
    gsap.set(cover, { rotationY: 0 });
    gsap.set(inside, { opacity: 0 });
    itemsReveal = items;

    var hideCover = function () { cover.style.display = "none"; };
    var tl = gsap.timeline({
      defaults: { ease: "power3.out" },
      onComplete: function () {
        hideCover();
        gsap.set(inside, { clearProps: "opacity" });
      }
    });
    tl.from(spread, { y: 26, scale: 0.97, opacity: 0, duration: 0.5 })
      .to(cover, { rotationY: -172, duration: 1.0, ease: "power3.inOut", onComplete: hideCover }, "-=0.22")
      .to(inside, { opacity: 1, duration: 0.5, ease: "power1.out" }, "-=0.72");
    if (itemsReveal.length) {
      tl.from(itemsReveal, { y: 9, opacity: 0, duration: 0.32, stagger: 0.05 }, "-=0.62");
    }
    /* safety: never leave the inside page hidden if something interrupts the timeline */
    window.setTimeout(function () {
      if (inside && getComputedStyle(inside).opacity === "0") {
        gsap.set(inside, { clearProps: "opacity" });
        cover.style.display = "none";
      }
    }, 2200);
  }

  /* ---------------------------------------------------------------- lecture */

  function buildLecture(s, index) {
    var lec = s.lectures[index];
    var L = labelsFor(s, lec);
    var total = s.lectures.length;
    var root = h("div", { class: "view view--lecture" });
    var wrap = h("div", { class: "wrap" });
    mountNotice(s, wrap);

    var qset = questionSetForIndex(s.slug, index);
    wrap.appendChild(h("div", { class: "rail" }, [h("div", { class: "lec-top" }, [
      h("a", { class: "backlink", href: "#/s/" + encodeURIComponent(s.slug) }, [svgArrow("left"), h("span", { text: s.title || s.slug })]),
      h("div", { class: "lec-top__right" }, [
        h("span", { class: "crumb" }, [
          h("span", { "data-lk": "lectureOf", "data-la": JSON.stringify([index + 1, total]), text: L.lectureOf(index + 1, total) }),
          h("span", { text: " · " }),
          h("span", { "data-lk": "minutes", "data-la": JSON.stringify([readMinutes(lec)]), text: L.minutes(readMinutes(lec)) })
        ]),
        qset ? h("a", {
          class: "qchip",
          href: "#/s/" + encodeURIComponent(s.slug) + "/q/" + encodeURIComponent(qset.lectureId)
        }, [
          h("span", { class: "qchip__dot", "aria-hidden": "true" }),
          h("span", { "data-lk": "questionsChip", "data-la": JSON.stringify([qset.counts.total]), text: L.questionsChip(qset.counts.total) })
        ]) : null
      ])
    ])]));

    var article = h("article", { class: "prose" });
    var tocTargets = [];

    article.appendChild(h("header", { class: "lec-head" }, [
      h("p", { class: "lec-head__kicker", "data-lk": "lectureTag", "data-la": JSON.stringify([index + 1]), text: L.lectureTag(index + 1) }),
      h("h1", { text: lec.title || "Lecture " + (index + 1) })
    ]));

    var ar = lec.arabic || null;
    var arL = ar ? arLabels() : null;

    /* ---- the original lecture, exactly as it is on its own ---- */
    var bodyEn = h("div", { class: "lec-body lec-body--en" });
    if (lec.bigPicture) {
      bodyEn.appendChild(h("div", { class: "bigpic", id: "big-picture" }, [
        h("span", { class: "bigpic__label", text: L.bigPicture }),
        h("p", { html: inline(lec.bigPicture) })
      ]));
      tocTargets.push({ id: "big-picture", label: L.bigPicture });
    }

    (lec.sections || []).forEach(function (sec, i) {
      var id = "s-" + (i + 1);
      bodyEn.appendChild(buildSection(sec, i, id, L));
      tocTargets.push({ id: id, label: sec.heading || "Section " + (i + 1) });
    });

    if (lec.keyTerms && lec.keyTerms.length) {
      bodyEn.appendChild(buildKeyTerms(lec.keyTerms, L));
      tocTargets.push({ id: "key-terms", label: L.keyTerms });
    }
    if (lec.oral && lec.oral.length) {
      bodyEn.appendChild(buildOral(lec.oral, L));
      tocTargets.push({ id: "oral", label: L.oral });
    }
    if (lec.doctorQuestions || lec.professorQuestions) {
      var profQs = lec.professorQuestions || lec.doctorQuestions;
      if (profQs && profQs.length) {
        bodyEn.appendChild(buildProfessor(profQs, lec.professorNote || lec.doctorNote, L));
        tocTargets.push({ id: "professor", label: L.professor });
      }
    }
    if (hasNeeds(lec.needsChecking)) {
      bodyEn.appendChild(buildNeeds(lec.needsChecking, L));
      tocTargets.push({ id: "needs-checking", label: L.needs });
    }
    if (lec.recap && lec.recap.length) {
      bodyEn.appendChild(buildRecap(lec.recap, L));
      tocTargets.push({ id: "recap", label: L.recap });
    }
    var enTargets = tocTargets.slice();

    /* ---- the Arabic explanation of the same lecture ----
       Same order, same section count. The slide figures are taken from the
       original lecture and re-used as they are: the Arabic side never draws or
       replaces an image, it only carries the explanation. */
    var bodyAr = null;
    var arTargets = [];
    if (ar) {
      bodyAr = h("div", { class: "lec-body lec-body--ar", dir: "rtl", hidden: true });
      if (ar.bigPicture) {
        bodyAr.appendChild(h("div", { class: "bigpic", id: "ar-big-picture" }, [
          h("span", { class: "bigpic__label", text: arL.bigPicture }),
          h("p", { html: inline(ar.bigPicture) })
        ]));
        arTargets.push({ id: "ar-big-picture", label: arL.bigPicture });
      }
      (ar.sections || []).forEach(function (sec, i) {
        var id = "ar-s-" + (i + 1);
        var enSec = (lec.sections || [])[i] || {};
        var merged = {};
        Object.keys(sec).forEach(function (k) { merged[k] = sec[k]; });
        /* Figures and code cards come from the original lecture as they are:
           the same card, the same listing, the same title, in the same place.
           Only the explanation around them is Arabic, and it comes from the
           section's own codeAr list, one entry per code card. */
        var codeNotes = sec.codeAr || [];
        var codeSeen = 0;
        var carried = (enSec.blocks || []).filter(function (b) {
          return b && (b.type === "figure" || b.type === "code");
        }).map(function (b) {
          if (b.type !== "code") return b;
          var note = codeNotes[codeSeen++] || null;
          if (!note) return b;
          var copy = {};
          Object.keys(b).forEach(function (k) { copy[k] = b[k]; });
          if (note.purpose) copy.purpose = note.purpose;
          if (note.caption) copy.caption = note.caption;
          if (note.keyPoints && b.keyPoints) {
            copy.keyPoints = b.keyPoints.map(function (kp, i) {
              var ar = note.keyPoints[i];
              return ar ? { code: kp.code, text: ar } : kp;
            });
          }
          return copy;
        });
        merged.blocks = (sec.blocks || []).filter(function (b) {
          return b && b.type !== "figure" && b.type !== "code";
        }).concat(carried);
        bodyAr.appendChild(buildSection(merged, i, id, arL));
        arTargets.push({ id: id, label: sec.heading || arL.lectures(1) });
      });
      if (ar.keyTerms && ar.keyTerms.length) {
        var ktAr = buildKeyTerms(ar.keyTerms, arL);
        ktAr.id = "ar-key-terms";
        bodyAr.appendChild(ktAr);
        arTargets.push({ id: "ar-key-terms", label: arL.keyTerms });
      }
      if (ar.oral && ar.oral.length) {
        var orAr = buildOral(ar.oral, arL);
        orAr.id = "ar-oral";
        bodyAr.appendChild(orAr);
        arTargets.push({ id: "ar-oral", label: arL.oral });
      }
      if (lec.professorQuestions && lec.professorQuestions.length) {
        var pqAr = buildProfessor(lec.professorQuestions, ar.professorNote || lec.professorNote, arL);
        pqAr.id = "ar-professor";
        bodyAr.appendChild(pqAr);
        arTargets.push({ id: "ar-professor", label: arL.professor });
      }
      if (hasNeeds(ar.needsChecking)) {
        var ndAr = buildNeeds(ar.needsChecking, arL);
        ndAr.id = "ar-needs-checking";
        bodyAr.appendChild(ndAr);
        arTargets.push({ id: "ar-needs-checking", label: arL.needs });
      }
      if (ar.recap && ar.recap.length) {
        var rcAr = buildRecap(ar.recap, arL);
        rcAr.id = "ar-recap";
        bodyAr.appendChild(rcAr);
        arTargets.push({ id: "ar-recap", label: arL.recap });
      }
      isolateBidi(bodyAr);
    }

    /* ---- the switch: Original / شرح عربي ---- */
    var switchEl = null;
    if (ar) {
      switchEl = h("div", { class: "langsw", role: "group", "aria-label": "Explanation language" }, [
        h("button", { class: "langsw__btn", type: "button", "data-mode": "en", "aria-pressed": "true", text: "Original" }),
        h("button", { class: "langsw__btn", type: "button", "data-mode": "ar", "aria-pressed": "false", text: "شرح عربي" })
      ]);
      article.appendChild(switchEl);
    }
    article.appendChild(bodyEn);
    if (bodyAr) article.appendChild(bodyAr);

    /* pager */
    var prevHref = index > 0 ? "#/s/" + encodeURIComponent(s.slug) + "/l/" + (index - 1) : "#/s/" + encodeURIComponent(s.slug);
    var nextHref = index < total - 1 ? "#/s/" + encodeURIComponent(s.slug) + "/l/" + (index + 1) : "#/s/" + encodeURIComponent(s.slug);
    var prevDirKey = index > 0 ? "prevLecture" : "contentsLink";
    var nextDirKey = index < total - 1 ? "nextLecture" : "backToContents";
    var pager = h("nav", { class: "pager", "aria-label": "Lecture navigation", "data-lka": "lecNav" }, [
      h("a", { class: "pager__btn", href: prevHref }, [
        h("span", { class: "pager__dir", "data-lk": prevDirKey, text: L[prevDirKey] }),
        h("span", { class: "pager__title", text: index > 0 ? (s.lectures[index - 1].title || "Lecture " + index) : (s.title || "All lectures") })
      ]),
      h("a", { class: "pager__btn pager__btn--next", href: nextHref }, [
        h("span", { class: "pager__dir", "data-lk": nextDirKey, text: L[nextDirKey] }),
        h("span", { class: "pager__title", text: index < total - 1 ? (s.lectures[index + 1].title || "Lecture " + (index + 2)) : (s.title || "All lectures") })
      ])
    ]);
    article.appendChild(pager);

    /* mini table of contents */
    var miniList = h("ol");
    function fillMini(list) {
      miniList.innerHTML = "";
      list.forEach(function (t) {
        miniList.appendChild(h("li", {}, [
          h("a", { href: "#" + t.id, "data-target": t.id, text: t.label })
        ]));
      });
      return Array.prototype.slice.call(miniList.querySelectorAll("a"));
    }
    fillMini(tocTargets);

    /* Switching keeps the reader on the same lecture and in the same place in
       it: the mini table of contents and the scroll spy follow the new body. */
    function applyMode(mode, remember) {
      if (!ar || !switchEl) return;
      var isAr = mode === "ar";
      bodyEn.hidden = isAr;
      bodyAr.hidden = !isAr;
      Array.prototype.forEach.call(switchEl.querySelectorAll("button"), function (b) {
        b.setAttribute("aria-pressed", b.getAttribute("data-mode") === mode ? "true" : "false");
      });
      var list = isAr ? arTargets : enTargets;
      var links = fillMini(list);
      if (reader && reader.rebind) {
        var nodes = list.map(function (t) { return document.getElementById(t.id); }).filter(Boolean);
        reader.rebind(nodes, links);
      }
      applyChrome(wrap, isAr ? arL : L);
      try { window.scrollTo(0, 0); } catch (e) {}
    }
    if (switchEl) {
      Array.prototype.forEach.call(switchEl.querySelectorAll("button"), function (b) {
        b.addEventListener("click", function () { applyMode(b.getAttribute("data-mode"), true); });
      });
    }
    var aside = h("aside", { class: "reader__aside" }, [
      h("nav", { class: "minitoc", "aria-label": L.onThisPage, "data-lka": "onThisPage" }, [
        h("p", { class: "minitoc__label", "data-lk": "onThisPage", text: L.onThisPage }),
        miniList
      ])
    ]);

    var dir = lec.dir || s.dir;
    if (dir === "rtl") {
      wrap.setAttribute("dir", "rtl");
      article.setAttribute("dir", "rtl");
      isolateBidi(article);
    }

    wrap.appendChild(h("div", { class: "reader" }, [aside, article]));
    root.appendChild(wrap);

    /* ---- mounting: reveals, scroll memory, active section, keyboard ---- */
    function mount(node) {
      var targets = tocTargets.map(function (t) { return document.getElementById(t.id); }).filter(Boolean);
      var links = Array.prototype.slice.call(node.querySelectorAll(".minitoc a"));
      var io = null;

      reader = { slug: s.slug, index: index, targets: targets, links: links, article: article };

      /* restore the reading position first, so reveals are measured in place */
      var last = store.last[s.slug];
      var resume = last && last.lecture === index && typeof last.scroll === "number" && last.scroll > 0.02;
      window.scrollTo(0, 0);
      if (resume) {
        var max = document.documentElement.scrollHeight - window.innerHeight;
        if (max > 0) window.scrollTo(0, Math.round(last.scroll * max));
      }
      syncReader();

      /* scroll-triggered reveals, only when animation is available */
      function spy(nodes) {
        if (io) { io.disconnect(); io = null; }
        if (!anim || !window.IntersectionObserver || !nodes || !nodes.length) return;
        gsap.set(nodes, { opacity: 0, y: 14 });
        io = new IntersectionObserver(function (entries) {
          var show = [];
          entries.forEach(function (en) {
            if (en.isIntersecting) { show.push(en.target); io.unobserve(en.target); }
          });
          if (show.length) {
            gsap.to(show, { opacity: 1, y: 0, duration: 0.5, stagger: 0.05, ease: "power2.out", overwrite: true });
          }
        }, { rootMargin: "0px 0px -6% 0px", threshold: 0 });
        Array.prototype.forEach.call(nodes, function (b) { io.observe(b); });
      }
      var revealSel = ".sec, .keyterms, .oral, .prof, .needs, .recap, .figure";
      spy(Array.prototype.slice.call(article.querySelectorAll(revealSel)));

      /* the switch can hand the reader a different body; the spy follows it */
      reader.rebind = function (newTargets, newLinks) {
        targets = newTargets;
        links = newLinks;
        reader.targets = targets;
        reader.links = links;
        spy(Array.prototype.slice.call(article.querySelectorAll(revealSel)));
        syncReader();
      };

      /* keyboard: left/right between lectures */
      var onKey = function (e) {
        if (e.defaultPrevented || e.metaKey || e.ctrlKey || e.altKey) return;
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

  function buildSection(sec, i, id, L) {
    L = L || labelsFor(null);
    var body = h("div", { class: "sec__body" });
    if (sec.define) body.appendChild(field(L.define, sec.define));
    if (sec.explain) body.appendChild(field(L.explain, sec.explain));
    if (sec.example) body.appendChild(field(L.example, sec.example, "field--example"));
    if (sec.connect) body.appendChild(field(L.connect, sec.connect, "field--connect"));
    (sec.blocks || []).forEach(function (b) { body.appendChild(renderBlock(b, L)); });
    return h("section", { class: "sec", id: id }, [
      h("div", { class: "sec__head" }, [
        h("span", { class: "sec__num", text: pad(i + 1) }),
        h("h2", { text: sec.heading || "Section " + (i + 1) })
      ]),
      sec.source ? sourceChip(sec.source, sec.sourceNote, L) : null,
      body
    ]);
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
        fitFigures(frame);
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

  /* ------------------------------------------------------------ needs check */

  function hasNeeds(v) {
    if (v === null || v === undefined || v === false) return false;
    if (typeof v === "string") return v.trim() !== "";
    return true;
  }

  function buildNeeds(v, L) {
    var items = typeof v === "string" ? [v] : (Array.isArray(v) ? v : []);
    var ul = h("ul", { class: "needs__list" });
    var flat = function (t) { return String(t).trim().toLowerCase().replace(/[.!\u061F]+$/, ""); };
    var saysNone = items.length === 1 && typeof items[0] === "string" &&
      flat(items[0]) === flat(L.noIssues);
    if (!items.length || saysNone) {
      ul.appendChild(h("li", { class: "needs__none", text: L.noIssues }));
      items = [];
    }
    items.forEach(function (it) {
      if (typeof it === "string") { ul.appendChild(h("li", { html: inline(it) })); return; }
      ul.appendChild(h("li", {}, [
        h("span", { html: inline(it.text || "") }),
        it.where ? h("span", { class: "needs__where", text: it.where }) : null
      ]));
    });
    /* Collapsed by default: the notes are for later, not part of the reading. */
    var box = h("details", { class: "needs", id: "needs-checking" });
    var sum = h("summary", { class: "needs__title" }, [
      h("span", { class: "needs__chev", "aria-hidden": "true" }, [svgArrow("right")]),
      h("span", { text: L.needs }),
      h("span", { class: "needs__n", text: String(items.length) })
    ]);
    box.appendChild(sum);
    box.appendChild(ul);
    return box;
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

  function bankFor(slug) {
    var bank = window.QUESTION_BANK || {};
    var b = bank[slug];
    return b && b.lectures ? b : null;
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
    /* practice papers are sets too, kept after the lectures */
    Object.keys(b.practice || {}).forEach(function (id) {
      var set = b.practice[id];
      if (set && set.counts && set.counts.total > 0) out.push(set);
    });
    return out;
  }

  function questionSetById(slug, id) {
    var b = bankFor(slug);
    if (!b || !id) return null;
    var set = b.lectures[id] || (b.practice || {})[id];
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
          h("span", { class: "qlist__num", text: set.index === undefined ? "P" : pad((set.index || 0) + 1) }),
          h("span", { class: "qlist__text" }, [
            h("span", { class: "qlist__title", text: set.title || "Lecture " + ((set.index || 0) + 1) }),
            h("span", { class: "qlist__counts", text: countsLine(set, L) })
          ]),
          h("span", { class: "qlist__arrow" }, [svgArrow("right")])
        ])
      ]));
    });
    return ol;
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
    mountNotice(s, wrap);
    wrap.appendChild(questionsBackTop(s, L, L.questions));

    var article = h("article", { class: "qpage" });
    article.appendChild(h("header", { class: "qpage__head" }, [
      h("p", { class: "lec-head__kicker", "data-lk": "questions", text: L.questions }),
      h("h1", { "data-lk": "questions", text: L.questions }),
      h("p", { class: "qpage__lede", "data-lk": "questionsLede", text: L.questionsLede })
    ]));
    if (!sets.length) article.appendChild(h("p", { class: "qsec__empty", text: L.noQuestions }));
    else article.appendChild(buildQuestionList(s, sets, L));

    wrap.appendChild(article);
    if (s.dir === "rtl") wrap.setAttribute("dir", "rtl");
    root.appendChild(wrap);
    return root;
  }

  function buildQuestions(s, set) {
    if (!set) return buildQuestionsIndex(s);

    var L = labelsFor(s);
    var lec = s.lectures[set.index];
    var root = h("div", { class: "view view--questions" });
    var wrap = h("div", { class: "wrap" });
    mountNotice(s, wrap);
    var setCrumb = set.crumb || (set.index === undefined ? (set.title || L.practiceTag) : L.lectureTag((set.index || 0) + 1));
    wrap.appendChild(questionsBackTop(s, L, setCrumb + " · " + L.questions));

    var article = h("article", { class: "qpage" });
    article.appendChild(h("header", { class: "qpage__head" }, [
      h("p", { class: "lec-head__kicker", "data-lk": "questions", text: L.questions }),
      h("h1", { text: set.title || "Lecture " + ((set.index || 0) + 1) }),
      set.lede
        ? h("p", { class: "qpage__lede", text: set.lede })
        : h("p", { class: "qpage__lede", "data-lk": "questionsLede", text: L.questionsLede }),
      h("p", { class: "qpage__counts", text: countsLine(set, L) }),
      set.demo ? h("p", { class: "qpage__demo", "data-lk": "demoNote", text: L.demoNote }) : null
    ]));

    var catKey = { mcq: "catMcq", tf: "catTf", oral: "catOral" };
    var Ls = { cur: L };
    var Lp = new Proxy({}, { get: function (t, k) { return Ls.cur[k]; } });
    var cats = [
      { id: "cat-mcq", kind: "mcq", label: L.catMcq, items: set.mcq || [] },
      { id: "cat-tf", kind: "tf", label: L.catTf, items: set.tf || [] },
      { id: "cat-oral", kind: "oral", label: L.catOral, items: set.oral || [] }
    ].filter(function (c) { return c.items.length > 0; });

    if (cats.length > 1) {
      var nav = h("nav", { class: "qnav", "aria-label": L.questions });
      cats.forEach(function (c) {
        var a = h("a", { class: "qnav__chip", href: "#" + c.id, "data-target": c.id }, [
          h("span", { "data-lk": catKey[c.kind], text: c.label }),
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
          h("h2", { class: "qcat__title", "data-lk": catKey[c.kind], text: c.label }),
          h("span", { class: "qcat__n", text: String(c.items.length) })
        ])
      ]);
      var lastGroup = null;
      c.items.forEach(function (q) {
        /* a paper that prints several models keeps them apart, with the
           model's own name above its questions */
        if (c.kind === "oral" && hasText(q.group) && q.group !== lastGroup) {
          sec.appendChild(h("h3", { class: "qgroup", text: q.group }));
          lastGroup = q.group;
        }
        sec.appendChild(c.kind === "oral" ? buildOralItem(q, Lp) : buildChoiceItem(q, c.kind, Lp));
      });
      article.appendChild(sec);
    });

    /* Arabic explanation layer: the questions stay exactly as the paper has
       them, in English. Choosing شرح عربي only adds the Arabic explanation
       under each original question. */
    var arItems = (set.mcq || []).concat(set.tf || []).concat(set.oral || []).filter(function (q) {
      return hasText(q.explanationAr);
    });
    if (arItems.length) {
      arItems.forEach(function (q) {
        var card = article.querySelector('[id="q-' + q.id + '"]');
        if (!card) return;
        var box = h("div", { class: "q__ar", dir: "rtl", hidden: true }, [
          h("span", { class: "q__sub-label", text: "شرح عربي" }),
          h("div", { class: "q__answer-body", html: rich(q.explanationAr) })
        ]);
        isolateBidi(box);
        card.appendChild(box);
      });
      var arSwitch = h("div", { class: "langsw", role: "group", "aria-label": "Explanation language" }, [
        h("button", { class: "langsw__btn", type: "button", "data-mode": "en", "aria-pressed": "true", text: "Original" }),
        h("button", { class: "langsw__btn", type: "button", "data-mode": "ar", "aria-pressed": "false", text: "شرح عربي" })
      ]);
      var qHead = article.querySelector(".qpage__head");
      if (qHead) qHead.appendChild(arSwitch);
      var arQ = arLabels();
      var countsEl = article.querySelector(".qpage__counts");
      var setArMode = function (mode, remember) {
        var isAr = mode === "ar";
        Array.prototype.forEach.call(article.querySelectorAll(".q__ar"), function (n) { n.hidden = !isAr; });
        Array.prototype.forEach.call(arSwitch.querySelectorAll("button"), function (b) {
          b.setAttribute("aria-pressed", b.getAttribute("data-mode") === mode ? "true" : "false");
        });
        Ls.cur = isAr ? arQ : L;
        applyChrome(wrap, isAr ? arQ : L);
        if (countsEl) countsEl.textContent = countsLine(set, isAr ? arQ : L);
      };
      Array.prototype.forEach.call(arSwitch.querySelectorAll("button"), function (b) {
        b.addEventListener("click", function () { setArMode(b.getAttribute("data-mode"), true); });
      });
    }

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
          h("span", { class: "pager__dir", "data-lk": "prevQuestions", text: L.prevQuestions }),
          h("span", { class: "pager__title", text: left.title || "" })
        ])
        : h("a", { class: "pager__btn pager__btn--empty", href: "#/s/" + encodeURIComponent(s.slug), "aria-hidden": "true", tabindex: "-1" }, []));
      pager.appendChild(right
        ? h("a", { class: "pager__btn pager__btn--next", href: qHref(s.slug, right) }, [
          h("span", { class: "pager__dir", "data-lk": "nextQuestions", text: L.nextQuestions }),
          h("span", { class: "pager__title", text: right.title || "" })
        ])
        : h("a", { class: "pager__btn pager__btn--empty", href: "#/s/" + encodeURIComponent(s.slug), "aria-hidden": "true", tabindex: "-1" }, []));
      article.appendChild(pager);
    } else {
      article.appendChild(h("div", { class: "qpage__back" }, [
        h("a", { class: "backlink", href: "#/s/" + encodeURIComponent(s.slug) }, [
          svgArrow("left"),
          h("span", { "data-lk": "qBack", text: L.qBack })
        ])
      ]));
    }

    wrap.appendChild(article);
    var dir = (lec && lec.dir) || s.dir;
    if (dir === "rtl") { wrap.setAttribute("dir", "rtl"); isolateBidi(wrap); }
    root.appendChild(wrap);
    return root;
  }

  /* A practice paper is a page kept beside the lectures: it is written in the
     same shape as a lecture (sections, key terms, oral answers, recap) but it
     is not one, so it has its own route and no lecture numbering. */
  function buildPractice(s, id, paper) {
    var L = labelsFor(s);
    var root = h("div", { class: "view view--lecture" });
    var wrap = h("div", { class: "wrap" });
    mountNotice(s, wrap);

    var qset = questionSetById(s.slug, id);
    wrap.appendChild(h("div", { class: "rail" }, [
      h("div", { class: "lec-top" }, [
        h("a", { class: "backlink", href: "#/s/" + encodeURIComponent(s.slug) }, [
          svgArrow("left"), h("span", { text: s.title || s.slug })
        ]),
        h("div", { class: "lec-top__right" }, [
          h("span", { class: "crumb", text: L.practiceTag }),
          qset ? h("a", {
            class: "qchip",
            href: "#/s/" + encodeURIComponent(s.slug) + "/q/" + encodeURIComponent(qset.lectureId)
          }, [
            h("span", { class: "qchip__dot", "aria-hidden": "true" }),
            h("span", { text: L.questionsChip(qset.counts.total) })
          ]) : null
        ])
      ])
    ]));

    var article = h("article", { class: "prose" });
    var tocTargets = [];

    article.appendChild(h("header", { class: "lec-head" }, [
      h("p", { class: "lec-head__kicker", text: L.practiceTag }),
      h("h1", { text: paper.title || L.practice })
    ]));
    if (paper.summary) {
      article.appendChild(h("p", { class: "book__lede", text: paper.summary }));
    }
    if (paper.bigPicture) {
      article.appendChild(h("div", { class: "bigpic", id: "p-big-picture" }, [
        h("span", { class: "bigpic__label", text: L.bigPicture }),
        h("p", { html: inline(paper.bigPicture) })
      ]));
      tocTargets.push({ id: "p-big-picture", label: L.bigPicture });
    }

    (paper.sections || []).forEach(function (sec, i) {
      var secId = "p-s-" + (i + 1);
      article.appendChild(buildSection(sec, i, secId, L));
      tocTargets.push({ id: secId, label: sec.heading || "Section " + (i + 1) });
    });
    if (paper.keyTerms && paper.keyTerms.length) {
      var kt = buildKeyTerms(paper.keyTerms, L);
      kt.id = "p-key-terms";
      article.appendChild(kt);
      tocTargets.push({ id: "p-key-terms", label: L.keyTerms });
    }
    if (paper.oral && paper.oral.length) {
      var or = buildOral(paper.oral, L);
      or.id = "p-oral";
      article.appendChild(or);
      tocTargets.push({ id: "p-oral", label: L.oral });
    }
    if (paper.professorQuestions && paper.professorQuestions.length) {
      var pq = buildProfessor(paper.professorQuestions, paper.professorNote, L);
      pq.id = "p-professor";
      article.appendChild(pq);
      tocTargets.push({ id: "p-professor", label: L.professor });
    }
    if (hasNeeds(paper.needsChecking)) {
      var nd = buildNeeds(paper.needsChecking, L);
      nd.id = "p-needs-checking";
      article.appendChild(nd);
      tocTargets.push({ id: "p-needs-checking", label: L.needs });
    }
    if (paper.recap && paper.recap.length) {
      var rc = buildRecap(paper.recap, L);
      rc.id = "p-recap";
      article.appendChild(rc);
      tocTargets.push({ id: "p-recap", label: L.recap });
    }

    article.appendChild(h("nav", { class: "pager", "aria-label": L.practice }, [
      h("a", { class: "pager__btn", href: "#/s/" + encodeURIComponent(s.slug) }, [
        h("span", { class: "pager__dir", text: L.backToContents }),
        h("span", { class: "pager__title", text: s.title || "All lectures" })
      ]),
      qset ? h("a", { class: "pager__btn pager__btn--next", href: "#/s/" + encodeURIComponent(s.slug) + "/q/" + encodeURIComponent(qset.lectureId) }, [
        h("span", { class: "pager__dir", text: L.questions }),
        h("span", { class: "pager__title", text: paper.title || L.practice })
      ]) : h("a", { class: "pager__btn pager__btn--empty", href: "#/s/" + encodeURIComponent(s.slug), "aria-hidden": "true", tabindex: "-1" }, [])
    ]));

    var miniList = h("ol");
    tocTargets.forEach(function (t) {
      miniList.appendChild(h("li", {}, [h("a", { href: "#" + t.id, text: t.label })]));
    });
    Array.prototype.forEach.call(miniList.querySelectorAll("a"), function (a) {
      a.addEventListener("click", function (e) {
        var t = document.getElementById(a.getAttribute("href").slice(1));
        if (!t) return;
        e.preventDefault();
        t.scrollIntoView({ behavior: reduceMQ.matches ? "auto" : "smooth", block: "start" });
      });
    });

    var aside = h("aside", { class: "reader__aside" }, [
      h("nav", { class: "minitoc", "aria-label": L.onThisPage }, [
        h("p", { class: "minitoc__label", text: L.onThisPage }),
        miniList
      ])
    ]);

    var dir = s.dir;
    if (dir === "rtl") { wrap.setAttribute("dir", "rtl"); article.setAttribute("dir", "rtl"); isolateBidi(article); }

    wrap.appendChild(h("div", { class: "reader" }, [aside, article]));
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
    if (hasText(q.difficulty)) bits.push([L.difficulty, q.difficulty, "difficulty"]);
    if (hasText(q.topic)) bits.push([L.topic, q.topic, "topic"]);
    if (hasText(q.source)) bits.push([L.source, q.source, "source"]);
    if (!bits.length) return null;
    var p = h("p", { class: "qmeta" });
    bits.forEach(function (b) {
      p.appendChild(h("span", { class: "qmeta__item" }, [
        h("span", { class: "qmeta__k", "data-lk": b[2], "data-sfx": ": ", text: b[0] + ": " }),
        h("span", { dir: "auto", text: b[1] })
      ]));
    });
    return p;
  }

  /* MCQ and True/False share one interaction: pick, check, then see the
     verdict, the correct answer and the explanation. Nothing about the answer
     is in the DOM before the check button is pressed. */
  function buildChoiceItem(q, kind, L) {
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
    fs.appendChild(h("legend", { class: "q__legend", "data-lk": isTf ? "chooseTf" : "chooseOne", text: isTf ? L.chooseTf : L.chooseOne }));
    var name = "q-" + q.id + "-pick";
    var rows = [];
    options.forEach(function (o) {
      var inputId = name + "-" + o.value;
      var input = h("input", { class: "opt__input", type: "radio", name: name, id: inputId, value: o.value });
      var row = h("label", { class: "opt", for: inputId }, [
        input,
        h("span", { class: "opt__mark", "aria-hidden": "true", text: o.label }),
        isTf
          ? h("span", { class: "opt__text", "data-lk": o.value === "true" ? "trueLabel" : "falseLabel", dir: "auto", text: o.text })
          : h("span", { class: "opt__text", dir: "auto", html: rich(o.text) })
      ]);
      rows.push({ input: input, row: row, value: o.value });
      fs.appendChild(row);
    });
    card.appendChild(fs);

    var check = h("button", { class: "btn btn--primary", type: "button", "data-lk": "check", text: L.check, disabled: true });
    var retry = h("button", { class: "btn btn--ghost", type: "button", "data-lk": "retry", text: L.retry, hidden: true });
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
      check.hidden = true;
      retry.hidden = false;
      card.classList.add(right ? "is-right" : "is-wrong");

      feedback.innerHTML = "";
      feedback.appendChild(h("p", { class: "verdict " + (right ? "verdict--right" : "verdict--wrong") }, [
        h("span", { class: "verdict__mark", "aria-hidden": "true" }),
        h("span", { class: "verdict__text", text: right ? L.correct : L.incorrect })
      ]));
      feedback.appendChild(h("p", { class: "q__answer" }, [
        h("span", { class: "q__answer-label", "data-lk": "answerLabel", "data-sfx": ": ", text: L.answerLabel + ": " }),
        h("span", { class: "q__answer-value", dir: "auto", text: correctText })
      ]));
      if (isTf && q.answer === false && hasText(q.correction)) {
        feedback.appendChild(h("div", { class: "q__note q__note--correction" }, [
          h("span", { class: "q__sub-label", "data-lk": "correction", text: L.correction }),
          h("div", { dir: "auto", html: rich(q.correction) })
        ]));
      }
      if (hasText(q.explanation)) {
        feedback.appendChild(h("div", { class: "q__note" }, [
          h("span", { class: "q__sub-label", "data-lk": "explanation", text: L.explanation }),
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
        class: "btn btn--primary", type: "button", "data-lk": "reveal", text: L.reveal,
        "aria-expanded": "false", "aria-controls": regionId
      });
      var region = h("div", { class: "q__model", id: regionId, hidden: true });

      btn.addEventListener("click", function () {
        if (!region.hasAttribute("hidden")) {
          region.setAttribute("hidden", "");
          btn.textContent = L.reveal;
          btn.setAttribute("data-lk", "reveal");
          btn.setAttribute("aria-expanded", "false");
          card.classList.remove("is-open");
          return;
        }
        if (!region.firstChild) {
          if (hasAnswer) {
            region.appendChild(h("span", { class: "q__sub-label", "data-lk": "modelAnswer", text: L.modelAnswer }));
            region.appendChild(h("div", { class: "q__answer-body", dir: "auto", html: rich(q.modelAnswer) }));
          }
          if (keys.length) {
            region.appendChild(h("span", { class: "q__sub-label", "data-lk": "keyPoints", text: L.keyPoints }));
            var ul = h("ul", { class: "q__keys", dir: "auto" });
            keys.forEach(function (k) { ul.appendChild(h("li", { html: inline(k) })); });
            region.appendChild(ul);
          }
        }
        region.removeAttribute("hidden");
        btn.textContent = L.hide;
        btn.setAttribute("data-lk", "hide");
        btn.setAttribute("aria-expanded", "true");
        card.classList.add("is-open");
      });

      card.appendChild(h("div", { class: "q__foot" }, [btn]));
      card.appendChild(region);
    } else {
      card.appendChild(h("p", { class: "q__none", "data-lk": "noModel", text: L.noModel }));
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

    var prev = store.last[reader.slug];
    if (!prev || prev.lecture !== reader.index || Math.abs((prev.scroll || 0) - frac) > 0.002) {
      store.last[reader.slug] = { lecture: reader.index, scroll: frac, at: Date.now() };
      persist(false);
    }
    if (frac > 0.9) markRead(reader.slug, reader.index);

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

  /* ------------------------------------------------------- one-time notice */

  /* A slim strip above the page content. It shows once per visitor across a
     subject, fades out after a few seconds or on the close control, and keeps
     its own space once it has gone so nothing under it ever moves. */
  var NOTICE_MS = 6000;
  var noticeTimer = null;

  function svgCross() {
    var svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 20 20");
    svg.setAttribute("width", "12");
    svg.setAttribute("height", "12");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("fill", "none");
    svg.setAttribute("stroke", "currentColor");
    svg.setAttribute("stroke-width", "1.7");
    svg.setAttribute("stroke-linecap", "round");
    ["M5 5l10 10", "M15 5L5 15"].forEach(function (d) {
      var p = document.createElementNS("http://www.w3.org/2000/svg", "path");
      p.setAttribute("d", d);
      svg.appendChild(p);
    });
    return svg;
  }

  function hideNotice(box) {
    if (noticeTimer) { window.clearTimeout(noticeTimer); noticeTimer = null; }
    if (!box || box.getAttribute("data-gone") === "1") return;
    box.setAttribute("data-gone", "1");
    box.setAttribute("aria-hidden", "true");
    box.className += " is-gone";

    /* The strip fades and its own box collapses on the same beat, so the page
       settles up smoothly instead of leaving a gap behind. Reduced motion
       turns both into an instant change through the stylesheet's motion rule. */
    var rail = box.parentNode;
    if (!rail) return;
    var h = rail.offsetHeight;
    var m = parseFloat(window.getComputedStyle(rail).marginTop) || 0;
    rail.style.overflow = "hidden";
    rail.style.height = h + "px";
    rail.style.marginTop = m + "px";
    rail.style.transition = "height 0.45s ease, margin-top 0.45s ease";
    rail.offsetHeight; /* flush, so the collapse animates from the full height */
    rail.style.height = "0px";
    rail.style.marginTop = "0px";
    window.setTimeout(function () {
      if (rail.parentNode) rail.parentNode.removeChild(rail);
    }, 520);
  }

  function mountNotice(s, wrap) {
    var n = s && s.notice;
    if (!n || !n.text) return;
    var id = n.id || "notice";
    if (!store.notice) store.notice = {};
    if (store.notice[id]) return;
    if (noticeTimer) { window.clearTimeout(noticeTimer); noticeTimer = null; }

    /* remembered from the moment it is shown, so a reload inside the six
       seconds does not bring it back */
    store.notice[id] = Date.now();
    persist(true);

    var text = h("p", { class: "noticebar__text", text: n.text });
    text.setAttribute("role", "status");
    var close = h("button", { class: "noticebar__close", type: "button", "aria-label": "Dismiss notice" }, [svgCross()]);
    close.addEventListener("click", function () { hideNotice(box); });
    var box = h("div", { class: "noticebar" }, [text, close]);

    wrap.appendChild(h("div", { class: "rail noticebar__rail" }, [box]));
    noticeTimer = window.setTimeout(function () { hideNotice(box); }, NOTICE_MS);
  }

  /* ------------------------------------------------------------------- boot */

  function boot() {
    initTheme();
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
