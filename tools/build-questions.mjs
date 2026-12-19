#!/usr/bin/env node
/* ==========================================================================
   Study Shelf — questions bundle builder
   --------------------------------------------------------------------------
   The Markdown files under questions/<subject-slug>/<lecture-id>.md are the
   editable source of truth. This script reads every one of them and rewrites
   questions/questions-data.js, which is what the browser loads.

   Run it after adding, editing or deleting a Markdown file:

       node tools/build-questions.mjs

   Validate without writing anything:

       node tools/build-questions.mjs --check

   No dependencies. Node 18 or newer. The script never fetches anything and
   never touches the network.

   Rules it enforces (from AGENT_QUESTIONS_WORKFLOW.md):
     - subject_slug must exist in window.SUBJECTS (read from content/*.js)
     - lecture_id must exist in questions/manifest.json for that subject
     - question IDs are unique inside one file
     - an MCQ answer must be one of its option labels
     - a True/False answer must be True or False
     - AUTHOR NOTES are printed for the operator, never shipped to the page
   Any error stops the write, so a broken file can never silently drop the
   questions of another lecture.
   ========================================================================== */

import { readFileSync, writeFileSync, readdirSync, existsSync, statSync, unlinkSync } from "node:fs";
import { dirname, join, resolve, relative, basename } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const QUESTIONS_DIR = join(ROOT, "questions");
const MANIFEST_PATH = join(QUESTIONS_DIR, "manifest.json");
const OUT_PATH = join(QUESTIONS_DIR, "questions-data.js"); // retired: split per subject
const CHECK_ONLY = process.argv.includes("--check");

const rel = (p) => relative(ROOT, p).split("\\").join("/");

/* Documentation that lives next to the question files but is not a question file. */
const DOC_FILES = new Set(["questions_template.md", "readme.md", "agent_questions_workflow.md"]);

const warnings = [];
const errors = [];
const note = (list, where, message) => list.push({ where, message });

/* -------------------------------------------------------------- subjects */

/* Read content/*.js the same way the browser does: evaluate the file with a
   `window` object and look at what it registered on window.SUBJECTS. */
function loadSubjects() {
  const subjects = {};
  const dir = join(ROOT, "content");
  if (!existsSync(dir)) return subjects;
  for (const name of readdirSync(dir).sort()) {
    if (!name.endsWith(".js")) continue;
    const file = join(dir, name);
    const src = readFileSync(file, "utf8");
    const sandbox = { SUBJECTS: {} };
    try {
      new Function("window", src)(sandbox);
    } catch (err) {
      note(errors, rel(file), `could not be read as a subject file: ${err.message}`);
      continue;
    }
    const bag = sandbox.SUBJECTS || {};
    for (const key of Object.keys(bag)) {
      const s = bag[key] || {};
      subjects[key] = {
        slug: s.slug || key,
        title: s.title || key,
        code: s.code || "",
        lectures: (Array.isArray(s.lectures) ? s.lectures : []).map((l) => ({
          title: (l && l.title) || ""
        })),
        practice: s.practice || {},
        file: rel(file)
      };
    }
  }
  return subjects;
}

/* -------------------------------------------------------------- manifest */

function paperFor(subject, id) {
  return Object.hasOwn(subject.practice, id) ? subject.practice[id] : null;
}

function loadManifest() {
  if (!existsSync(MANIFEST_PATH)) {
    note(errors, "questions/manifest.json", "missing. It holds the stable lecture IDs.");
    return { subjects: {} };
  }
  let data;
  try {
    data = JSON.parse(readFileSync(MANIFEST_PATH, "utf8"));
  } catch (err) {
    note(errors, "questions/manifest.json", `not valid JSON: ${err.message}`);
    return { subjects: {} };
  }
  if (!data || typeof data !== "object" || typeof data.subjects !== "object" || data.subjects === null) {
    note(errors, "questions/manifest.json", 'needs a "subjects" object.');
    return { subjects: {} };
  }
  return data;
}

/* ---------------------------------------------------------- file finding */

/* Canonical layout is questions/<subject-slug>/<lecture-id>.md.
   The flat form questions/<subject-slug>__<lecture-id>.md is also accepted,
   because that is the filename the template suggests. */
function collectSources() {
  const out = [];
  if (!existsSync(QUESTIONS_DIR)) return out;
  for (const entry of readdirSync(QUESTIONS_DIR).sort()) {
    const full = join(QUESTIONS_DIR, entry);
    const st = statSync(full);
    if (st.isDirectory()) {
      for (const f of readdirSync(full).sort()) {
        if (!f.toLowerCase().endsWith(".md")) continue;
        if (f.toLowerCase() === "readme.md") continue;
        out.push({ path: full === "" ? f : join(full, f), dir: entry, name: f });
      }
      continue;
    }
    if (!entry.toLowerCase().endsWith(".md")) continue;
    if (DOC_FILES.has(entry.toLowerCase())) continue;
    if (!entry.includes("__")) {
      note(warnings, `questions/${entry}`, "ignored: a questions file must live in questions/<subject-slug>/ or be named <subject-slug>__<lecture-id>.md");
      continue;
    }
    out.push({ path: full, dir: null, name: entry });
  }
  return out;
}

/* --------------------------------------------------------------- parsing */

const SECTION_ALIASES = {
  metadata: "metadata",
  mcq: "mcq",
  true_false: "tf",
  "true/false": "tf",
  "true false": "tf",
  "true_false (true/false)": "tf",
  oral_essay: "oral",
  "oral/essay": "oral",
  "oral essay": "oral",
  oral: "oral",
  essay: "oral",
  "author notes": "notes",
  notes: "notes"
};

const normHeading = (s) =>
  s.trim().toLowerCase().replace(/\s+/g, " ").replace(/\s*\(optional\)\s*$/, "").trim();

const normField = (s) =>
  s.trim().toLowerCase().replace(/[:：]\s*$/, "").replace(/\s+/g, " ").trim();

function parseMetadata(lines) {
  const out = {};
  for (const line of lines) {
    const m = /^\s*[-*]\s*([A-Za-z_ ]+?)\s*:\s*(.+?)\s*$/.exec(line);
    if (!m) continue;
    let value = m[2].trim();
    const tick = /^`(.*)`$/.exec(value);
    if (tick) value = tick[1];
    out[m[1].trim().toLowerCase().replace(/\s+/g, "_")] = value;
  }
  return out;
}

function splitBlocks(lines) {
  const blocks = [];
  let cur = null;
  for (const line of lines) {
    const h3 = /^###\s+(.+?)\s*$/.exec(line);
    if (h3) {
      cur = { heading: h3[1].trim(), lines: [] };
      blocks.push(cur);
      continue;
    }
    if (cur) cur.lines.push(line);
  }
  return blocks;
}

function parseFields(lines) {
  const raw = {};
  let key = null;
  for (const line of lines) {
    if (/^\s*---\s*$/.test(line)) { key = null; continue; }
    const m = /^\s*\*\*([^*]+)\*\*\s*(.*)$/.exec(line);
    if (m) {
      key = normField(m[1]);
      if (!raw[key]) raw[key] = [];
      const rest = m[2].trim();
      if (rest) raw[key].push(rest);
      continue;
    }
    if (key) raw[key].push(line);
  }
  const out = {};
  for (const k of Object.keys(raw)) {
    const joined = raw[k].join("\n").trim();
    if (joined) out[k] = joined;
  }
  return out;
}

function listItems(text) {
  const out = [];
  for (const line of String(text || "").split("\n")) {
    const t = line.trim();
    if (!t) continue;
    const m = /^[-*+]\s+(.*)$/.exec(t);
    if (m) out.push(m[1].trim());
    else if (out.length) out[out.length - 1] = out[out.length - 1] + " " + t;
    else out.push(t);
  }
  return out;
}

function parseOptions(text) {
  const options = [];
  const items = listItems(text);
  items.forEach((raw, i) => {
    let m = /^\(?([A-Za-z])\)?\s*[).:\-–]\s*(.+)$/.exec(raw);
    if (!m) m = /^\(([A-Za-z])\)\s*(.+)$/.exec(raw);
    if (m) options.push({ label: m[1].toUpperCase(), text: m[2].trim() });
    else options.push({ label: String.fromCharCode(65 + i), text: raw, generatedLabel: true });
  });
  return options;
}

function parseBool(value) {
  const t = String(value || "").trim().toLowerCase().replace(/[.!]+$/, "").trim();
  if (["true", "t", "yes", "صح", "صحيح"].includes(t)) return true;
  if (["false", "f", "no", "خطأ", "خطا", "غلط"].includes(t)) return false;
  return null;
}

const ANSWER_LETTER = /^\(?([A-Za-z])\)?/;

function canonId(heading, prefix) {
  const m = /^([A-Za-z]+)[\s\-_]*(\d+)$/.exec(heading.trim());
  if (!m) return null;
  const kind = m[1].toUpperCase();
  if (kind !== prefix) return null;
  return `${prefix}-${String(Number(m[2])).padStart(3, "0")}`;
}

/* -------------------------------------------------------------- one file */

function parseFile(source, subjects, manifest) {
  const where = rel(source.path);
  const raw = readFileSync(source.path, "utf8").replace(/\r\n/g, "\n");

  /* sections */
  const buckets = { metadata: [], mcq: [], tf: [], oral: [], notes: [] };
  let current = null;
  for (const line of raw.replace(/<!--[\s\S]*?-->/g, "").split("\n")) {
    const h2 = /^##\s+(.+?)\s*$/.exec(line);
    if (h2) {
      const key = SECTION_ALIASES[normHeading(h2[1])] || null;
      current = key;
      if (!key) note(warnings, where, `unknown section "## ${h2[1]}", ignored`);
      continue;
    }
    if (current) buckets[current].push(line);
  }

  /* metadata */
  const meta = parseMetadata(buckets.metadata);
  const required = ["subject_slug", "lecture_id"];
  for (const key of required) {
    if (!meta[key]) note(errors, where, `METADATA is missing "${key}".`);
  }
  if (meta.subject_slug && source.dir && source.dir !== meta.subject_slug) {
    note(errors, where, `folder is "${source.dir}" but subject_slug is "${meta.subject_slug}".`);
  }
  if (source.dir === null) {
    const flatSlug = basename(source.name, ".md").split("__")[0];
    if (meta.subject_slug && flatSlug !== meta.subject_slug) {
      note(errors, where, `file name starts with "${flatSlug}" but subject_slug is "${meta.subject_slug}".`);
    }
  }
  const slug = meta.subject_slug;
  const lectureId = meta.lecture_id;

  const subject = slug ? subjects[slug] : null;
  if (slug && !subject) {
    note(errors, where, `subject_slug "${slug}" is not registered in window.SUBJECTS (no content/${slug}.js entry).`);
  }

  let entry = null;
  if (subject && lectureId) {
    const subjManifest = manifest.subjects[slug];
    if (!subjManifest) {
      note(errors, where, `subject "${slug}" has no entry in questions/manifest.json. Add its lectures there first.`);
    } else {
      const lectureEntry = (subjManifest.lectures || []).find((l) => l.lecture_id === lectureId);
      const paperEntry = (subjManifest.practice || []).find((l) => l.lecture_id === lectureId);
      entry = lectureEntry || paperEntry || null;
      const target = lectureEntry ? subject.lectures[lectureEntry.index] : paperFor(subject, lectureId);
      if (!entry) {
        note(errors, where, `lecture_id "${lectureId}" is not in the manifest for "${slug}".`);
      } else if (!target) {
        note(errors, where, `manifest entry "${lectureId}" points at no ${lectureEntry ? "lecture" : "practice paper"} in ${subject.file}.`);
        entry = null;
      } else {
        const realTitle = target.title || "";
        if (entry.title && realTitle && entry.title !== realTitle) {
          note(warnings, where, `manifest title "${entry.title}" differs from the lecture title "${realTitle}". Update the manifest to match the content.`);
        }
        if (meta.lecture_title && realTitle && meta.lecture_title !== realTitle) {
          note(warnings, where, `lecture_title "${meta.lecture_title}" differs from the lecture title "${realTitle}".`);
        }
      }
    }
  }

  /* questions */
  const out = { mcq: [], tf: [], oral: [] };
  const seen = new Set();

  const addId = (id) => {
    if (seen.has(id)) {
      note(errors, where, `question ID ${id} appears more than once in this file.`);
      return false;
    }
    seen.add(id);
    return true;
  };

  for (const block of splitBlocks(buckets.mcq)) {
    const id = canonId(block.heading, "MCQ");
    if (!id) {
      note(errors, where, `heading "### ${block.heading}" is not an MCQ ID like "### MCQ-001".`);
      continue;
    }
    if (!addId(id)) continue;
    const f = parseFields(block.lines);
    const q = {
      id,
      question: f.question || f.q || "",
      options: parseOptions(f.options || f.choices || ""),
      answer: "",
      explanation: f.explanation || "",
      difficulty: f.difficulty || "",
      topic: f.topic || "",
      source: f.source || ""
    };
    const answerRaw = f["correct answer"] || f.answer || "";
    const letter = ANSWER_LETTER.exec(answerRaw.trim());
    q.answer = letter ? letter[1].toUpperCase() : "";
    if (!q.question) note(errors, where, `${id}: "**Question:**" is empty.`);
    if (!q.options.length) note(errors, where, `${id}: no options found.`);
    if (!q.answer) note(errors, where, `${id}: "**Correct answer:**" is missing or not a letter.`);
    else if (!q.options.some((o) => o.label === q.answer)) {
      note(errors, where, `${id}: correct answer "${q.answer}" is not one of the option labels (${q.options.map((o) => o.label).join(", ")}).`);
    }
    if (q.options.some((o) => o.generatedLabel)) {
      note(warnings, where, `${id}: some options had no "A)" style label, so labels were assigned in order.`);
    }
    out.mcq.push(q);
  }

  for (const block of splitBlocks(buckets.tf)) {
    const id = canonId(block.heading, "TF");
    if (!id) {
      note(errors, where, `heading "### ${block.heading}" is not a True/False ID like "### TF-001".`);
      continue;
    }
    if (!addId(id)) continue;
    const f = parseFields(block.lines);
    const answer = parseBool(f["correct answer"] || f.answer || "");
    const q = {
      id,
      statement: f.statement || "",
      answer: answer === null ? null : answer,
      correction: f.correction || "",
      explanation: f.explanation || "",
      difficulty: f.difficulty || "",
      topic: f.topic || "",
      source: f.source || ""
    };
    if (!q.statement) note(errors, where, `${id}: "**Statement:**" is empty.`);
    if (answer === null) note(errors, where, `${id}: "**Correct answer:**" must be True or False.`);
    if (answer === false && !q.correction) {
      note(warnings, where, `${id}: answer is False but there is no correction.`);
    }
    out.tf.push(q);
  }

  for (const block of splitBlocks(buckets.oral)) {
    const id = canonId(block.heading, "ORAL");
    if (!id) {
      note(errors, where, `heading "### ${block.heading}" is not an Oral ID like "### ORAL-001".`);
      continue;
    }
    if (!addId(id)) continue;
    const f = parseFields(block.lines);
    const modelRaw = f["model answer"] || f.answer || "";
    const modelAnswer = /^n\/?a$/i.test(modelRaw.trim()) ? "" : modelRaw;
    const q = {
      id,
      question: f.question || f.q || "",
      modelAnswer,
      keyPoints: listItems(f["key points"] || f.keypoints || ""),
      difficulty: f.difficulty || "",
      topic: f.topic || "",
      source: f.source || ""
    };
    if (!q.question) note(errors, where, `${id}: "**Question:**" is empty.`);
    if (!q.modelAnswer) {
      note(warnings, where, `${id}: no model answer. The page will say it is not available instead of inventing one.`);
    }
    out.oral.push(q);
  }

  const counts = {
    mcq: out.mcq.length,
    tf: out.tf.length,
    oral: out.oral.length,
    total: out.mcq.length + out.tf.length + out.oral.length
  };
  if (counts.total === 0) note(warnings, where, "no questions found; nothing will be added for this lecture.");

  const notes = listItems(buckets.notes.join("\n"));

  return { where, meta, slug, lectureId, entry, counts, questions: out, notes };
}

/* ----------------------------------------------------------------- write */

function escapeForScript(json) {
  return json
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}

function main() {
  const subjects = loadSubjects();
  const manifest = loadManifest();
  const sources = collectSources();

  /* manifest sanity: every manifest subject must exist, every lecture index must exist */
  for (const slug of Object.keys(manifest.subjects)) {
    const subj = manifest.subjects[slug];
    if (!subjects[slug]) {
      note(warnings, "questions/manifest.json", `subject "${slug}" is in the manifest but not in window.SUBJECTS.`);
      continue;
    }
    (subj.lectures || []).forEach((l) => {
      if (typeof l.index !== "number" || !subjects[slug].lectures[l.index]) {
        note(errors, "questions/manifest.json", `${slug} / ${l.lecture_id}: index ${l.index} points at no lecture.`);
      }
    });
    (subj.practice || []).forEach((paper) => {
      if (Object.hasOwn(paper, "index") || !paperFor(subjects[slug], paper.lecture_id)) {
        note(errors, "questions/manifest.json", `${slug} / ${paper.lecture_id}: practice entry must point at a practice paper and have no lecture index.`);
      }
    });
    const ids = [...(subj.lectures || []), ...(subj.practice || [])].map((l) => l.lecture_id);
    if (new Set(ids).size !== ids.length) {
      note(errors, "questions/manifest.json", `${slug}: a lecture_id is used twice.`);
    }
    const indexes = (subj.lectures || []).map((l) => l.index);
    if (new Set(indexes).size !== indexes.length) {
      note(errors, "questions/manifest.json", `${slug}: two lectures share the same index.`);
    }
  }

  const parsed = sources.map((s) => parseFile(s, subjects, manifest));

  /* duplicates across files: same subject + lecture_id twice */
  const byKey = new Map();
  for (const p of parsed) {
    if (!p.slug || !p.lectureId) continue;
    const key = `${p.slug}/${p.lectureId}`;
    if (byKey.has(key)) {
      note(errors, p.where, `another file already provides ${key} (${byKey.get(key)}). One file per lecture.`);
    } else {
      byKey.set(key, p.where);
    }
  }

  /* bundle */
  const bank = {};
  const slugs = Object.keys(manifest.subjects).sort();
  for (const slug of slugs) {
    const subjManifest = manifest.subjects[slug];
    const sets = parsed.filter((p) => p.slug === slug && p.lectureId && p.entry && p.counts.total > 0);
    if (!sets.length) continue;
    const subject = subjects[slug] || { title: slug };
    const lectures = {};
    const practice = {};
    sets
      .slice()
      .sort((a, b) => (a.entry.index || 0) - (b.entry.index || 0))
      .forEach((p) => {
        const isLecture = typeof p.entry.index === "number";
        const group = isLecture ? lectures : practice;
        group[p.lectureId] = {
          lectureId: p.lectureId,
          ...(isLecture ? { index: p.entry.index } : {}),
          title: (p.entry && p.entry.title) || p.meta.lecture_title || "",
          demo: !!(subjManifest.demo || (p.entry && p.entry.demo)),
          source: p.where,
          counts: p.counts,
          mcq: p.questions.mcq,
          tf: p.questions.tf,
          oral: p.questions.oral
        };
      });
    bank[slug] = {
      slug,
      code: (sets[0] && sets[0].meta.subject_code) || subject.code || "",
      name: (sets[0] && sets[0].meta.subject_name) || subject.title || slug,
      demo: !!subjManifest.demo,
      lectures,
      ...(Object.keys(practice).length ? { practice } : {})
    };
  }

  /* report */
  const lines = [];
  lines.push("Study Shelf · questions build");
  lines.push(`sources: ${sources.length} file(s) under questions/`);
  lines.push("");
  for (const p of parsed) {
    lines.push(`  ${p.where}`);
    if (p.slug && p.lectureId && p.entry) {
      lines.push(`    ${p.slug} / ${p.lectureId} ${typeof p.entry.index === "number" ? `(index ${p.entry.index})` : "(practice)"} · "${p.entry.title || ""}"`);
      lines.push(`    ${p.counts.mcq} MCQ · ${p.counts.tf} True/False · ${p.counts.oral} Oral  (${p.counts.total} total)`);
    }
    if (p.notes.length) {
      lines.push("    author notes:");
      p.notes.forEach((n) => lines.push(`      · ${n}`));
    }
  }
  if (warnings.length) {
    lines.push("", "warnings:");
    warnings.forEach((w) => lines.push(`  ${w.where}: ${w.message}`));
  }
  if (errors.length) {
    lines.push("", "errors:");
    errors.forEach((e) => lines.push(`  ${e.where}: ${e.message}`));
  }

  const subjectCount = Object.keys(bank).length;
  const lectureCount = Object.keys(bank).reduce((n, s) => n + Object.keys(bank[s].lectures).length, 0);
  const practiceCount = Object.values(bank).reduce((n, s) => n + Object.keys(s.practice || {}).length, 0);
  const questionCount = Object.values(bank).reduce(
    (n, s) => n + [...Object.values(s.lectures), ...Object.values(s.practice || {})]
      .reduce((m, set) => m + set.counts.total, 0),
    0
  );
  const totals = `${subjectCount} subject(s), ${lectureCount} lecture set(s), ${practiceCount} practice set(s), ${questionCount} question(s)`;

  if (errors.length) {
    lines.push("", `not written: ${errors.length} error(s). Fix them and run again.`);
    process.stdout.write(lines.join("\n") + "\n");
    process.exitCode = 1;
    return;
  }

  /* Two outputs, both generated:
       questions/index.js    — which sets exist, their titles and counts. Small,
                               loaded on every page so a contents page can list
                               its question sets without the question text.
       questions/<slug>.js   — the questions themselves, one file per subject,
                               loaded only when a questions page is opened. */
  const indexHeader =
    "/* ==========================================================================\n" +
    "   questions/index.js\n" +
    "   GENERATED FILE. Do not edit by hand: your changes will be lost.\n" +
    "\n" +
    "   Source of truth: questions/<subject-slug>/<lecture-id>.md\n" +
    "   Rebuild with:    node tools/build-questions.mjs\n" +
    "\n" +
    "   What question sets exist, per subject: the lecture_id, where the set sits\n" +
    "   in the subject, its title and its counts. No question text lives here, so\n" +
    "   this file stays small and every page can load it. The questions\n" +
    "   themselves are in questions/<slug>.js, loaded when a set is opened.\n" +
    "   ========================================================================== */\n\n";

  const index = {};
  for (const slug of Object.keys(bank)) {
    const b = bank[slug];
    const sets = (group) => {
      const out = {};
      for (const [id, set] of Object.entries(group)) {
        out[id] = {
          lectureId: set.lectureId,
          ...(typeof set.index === "number" ? { index: set.index } : {}),
          title: set.title,
          demo: set.demo,
          counts: set.counts
        };
      }
      return out;
    };
    index[slug] = {
      slug,
      code: b.code,
      name: b.name,
      demo: b.demo,
      lectures: sets(b.lectures),
      ...(b.practice ? { practice: sets(b.practice) } : {})
    };
  }

  const indexBody =
    "window.QUESTION_INDEX = " + escapeForScript(JSON.stringify(index, null, 1)) + ";\n";

  /* The search index: the wording of every question, trimmed, with the route
     that opens it. It is its own file so the palette can search all 974
     questions without pulling any question bank into the page. */
  const searchIndex = [];
  const flat = (text) => String(text || "").replace(/\s+/g, " ").trim().slice(0, 180);
  for (const slug of Object.keys(bank)) {
    for (const group of [bank[slug].lectures, bank[slug].practice || {}]) {
      for (const [setId, set] of Object.entries(group)) {
        for (const kind of ["mcq", "tf", "oral"]) {
          for (const q of set[kind] || []) {
            const text = flat(kind === "tf" ? q.statement : q.question);
            if (!text) continue;
            searchIndex.push({ s: slug, l: setId, i: typeof set.index === "number" ? set.index : -1, q: q.id, k: kind, x: text });
          }
        }
      }
    }
  }
  const searchBody =
    "/* Generated by tools/build-questions.mjs. Do not edit by hand.\n" +
    "   The wording of every question, trimmed, with the route that opens it.\n" +
    "   js/app.js fetches this only when the search palette is opened.\n" +
    "   Rebuild with: node tools/build-questions.mjs */\n" +
    "window.QUESTION_SEARCH = " + escapeForScript(JSON.stringify(searchIndex)) + ";\n";

  const written = [];
  if (CHECK_ONLY) {
    lines.push("", `check passed: ${totals}. Nothing written (--check).`);
  } else {
    writeFileSync(join(QUESTIONS_DIR, "index.js"), indexHeader + indexBody, "utf8");
    writeFileSync(join(QUESTIONS_DIR, "search-index.js"), searchBody, "utf8");
    written.push("questions/index.js", "questions/search-index.js");
    for (const slug of Object.keys(bank)) {
      const one = {};
      one[slug] = bank[slug];
      const head =
        "/* ==========================================================================\n" +
        `   questions/${slug}.js\n` +
        "   GENERATED FILE. Do not edit by hand: your changes will be lost.\n" +
        "\n" +
        "   Source of truth: questions/" + slug + "/<lecture-id>.md\n" +
        "   Rebuild with:    node tools/build-questions.mjs\n" +
        "\n" +
        "   The questions for one subject, registered on window.QUESTION_BANK.\n" +
        "   Loaded by js/app.js when a questions page for this subject is opened,\n" +
        "   never with the rest of the site. Every string is JSON.\n" +
        "   ========================================================================== */\n\n";
      const body =
        "window.QUESTION_BANK = window.QUESTION_BANK || {};\n" +
        "(function (bank) {\n" +
        "  for (var slug in bank) {\n" +
        "    if (Object.prototype.hasOwnProperty.call(bank, slug)) window.QUESTION_BANK[slug] = bank[slug];\n" +
        "  }\n" +
        "})(" + escapeForScript(JSON.stringify(one, null, 2)) + ");\n";
      writeFileSync(join(QUESTIONS_DIR, slug + ".js"), head + body, "utf8");
      written.push("questions/" + slug + ".js");
    }
    /* the old single bundle is gone; remove it so nothing stale is served */
    if (existsSync(OUT_PATH)) {
      unlinkSync(OUT_PATH);
      written.push("removed questions/questions-data.js");
    }
    lines.push("", `wrote ${written.join(", ")} · ${totals}.`);
  }
  process.stdout.write(lines.join("\n") + "\n");
}

main();
