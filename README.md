# The Shelf

Four subjects are live: **Software Engineering** (4 lectures), **Assembly Language** (8 lectures),
**Logic Programming** (11 lectures) and **Computer Networks** (8 lectures). 31 lectures in total,
with 469 practice questions.

A static study site. Every subject is a book on a shelf; opening a book shows its lectures, and each lecture reads like a chapter.

No build step, no backend, no framework. Open `index.html` and it runs.

Made by **Mohamed El-Damrawy** · [GitHub](https://github.com/MohamedEl-Damrawy) · [LinkedIn](https://www.linkedin.com/in/mohamed-eldamrawy/)

---

## Run it

Double-click `index.html`.

That is the whole setup. The site reads content from `<script>` files, never with `fetch()`, so it works straight from the file system.

---

## Files

```
study-site/
├── index.html              page shell, CDN links, footer credits, list of content files
├── README.md
├── AUTHORING.md            the rules every lecture follows, in Mohamed's own words
├── vercel.json             static-site settings for Vercel (caching, clean URLs)
├── .gitignore
├── css/
│   └── style.css           all styling, the type scale and the theme tokens
├── js/
│   └── app.js              routing, rendering, animation, reading memory
├── content/
│   ├── software-engineering.js
│   ├── assembly.js
│   ├── logic-programming.js
│   └── computer-networks.js
├── questions/
│   ├── manifest.json       stable lecture IDs (which lecture is which)
│   ├── QUESTIONS_TEMPLATE.md       the format every question file follows
│   ├── AGENT_QUESTIONS_WORKFLOW.md how a question file is handled
│   ├── software-engineering/
│   ├── assembly/
│   ├── logic-programming/
│   ├── computer-networks/  one Markdown file per lecture
│   └── questions-data.js   GENERATED from the Markdown. Never edited by hand.
├── assets/
│   ├── figures.js          GENERATED: pixel size of every figure, so nothing jumps while loading
│   └── <subject>/<lecture>/fig-NN.png   figures cropped from the source PDFs
└── tools/
    ├── build-questions.mjs reads the Markdown and writes questions-data.js
    └── build-figures.mjs   measures every figure and writes assets/figures.js
```

---

## Add a subject

Read `AUTHORING.md` first. It is the spec for how a lecture is written. This section is only about where the text goes.

1. Copy one of the three existing `content/<subject-slug>.js` files to a new name and rewrite it. The slug must match the file name.
2. Add one line to `index.html`, next to the other content script, **before** `js/app.js`:

```html
<script src="content/<subject-slug>.js"></script>
```

3. Reload. The card appears on the shelf automatically, with its own accent colour and lecture count.

Nothing else needs editing. The home page is built from whatever is registered on `window.SUBJECTS`.

### Subject shape

```js
window.SUBJECTS = window.SUBJECTS || {};

window.SUBJECTS["operating-systems"] = {
  slug: "operating-systems",
  title: "Operating Systems",
  subtitle: "One line for the shelf card.",
  kicker: "Third year · CS",          // small label on the cover
  accent: "#2b6b64",                  // one deep colour; pick a different one per subject
  description: "Two or three lines shown inside the front cover.",
  order: 2,                           // optional; lower comes first on the shelf
  dir: "rtl",                         // optional, for Arabic lectures: sets right-to-left layout

  lectures: [
    {
      title: "Processes",
      summary: "One line shown in the table of contents.",
      dir: "rtl",                     // optional; overrides the subject's direction for this lecture
      bigPicture: "2-3 sentences: what this lecture is about and why it matters.",

      sections: [
        {
          heading: "What a process is",
          define:    "The precise definition. `code` and **bold** work here.",
          explain:   "The same idea in plain words, step by step.",
          example:   "A small concrete example or analogy.",
          connect:   "How this ties to the previous concept.",
          blocks: [ /* optional extras, see below */ ]
        }
      ],

      keyTerms: [
        { term: "Process", definition: "A program in execution." }
      ],

      oral: [
        { concept: "What is a process?", answer: "A model answer you can say out loud." }
      ],

      professorQuestions: [
        { question: "The professor's question, verbatim.", answer: "Answered from this lecture only." },
        { question: "A question the lecture does not answer.", answer: null }
      ],
      professorNote: "Optional line under the questions.",

      needsChecking: [
        { text: "What is unclear, and why.", where: "Slide 12" }
      ],

      recap: [
        "5 to 8 points.",
        "One idea each."
      ]
    }
  ]
};
```

`recap` is shown as **Quick Revision**, and `professorQuestions` as **Professor's Questions & Answers**. A question with `answer: null` prints the sentence the spec asks for: "The answer is not available in the provided lecture materials."

`needsChecking` can also be the plain string `"No issues identified."`. Leave the field out and the section does not appear at all.

### Optional blocks inside a section

Put these in a section's `blocks` array, in the order you want them to appear after the four fields.

```js
{ type: "p", text: "A paragraph." }
{ type: "list", ordered: true, items: ["First", "Second"] }
{ type: "figure", svg: "<svg viewBox='0 0 400 200'>…</svg>", caption: "Caption." }
{ type: "figure", html: "<div>Any HTML instead of SVG</div>", caption: "Caption." }
{ type: "table", head: ["A", "B"], rows: [["1", "2"]], caption: "Caption." }
{ type: "note", title: "Careful", text: "A boxed remark." }
{ type: "code", lang: "c", code: "int main(void) { return 0; }" }
```

Any block above can also carry `source: "lecture"`, `source: "interpretation"` or `source: "extra"`, plus an optional `sourceNote`, to show where the content came from. A whole section can carry the same two fields, and the label then sits under its heading.

### A formula

```js
{
  type: "formula",
  formula: "T = L / R",              // shown exactly as written
  title: "Transmission delay",       // optional caption
  symbols: [                          // one entry per symbol
    { symbol: "T", meaning: "Time the link is busy, in seconds." },
    { symbol: "L", meaning: "Packet length in bits." },
    { symbol: "R", meaning: "Link rate in bits per second." }
  ],
  measures: "What the formula calculates.",
  when: "When and why it is used.",
  example: {
    steps: [
      { text: "Convert the length to bits.", math: "L = 1500 × 8 = 12 000 bit" },
      { text: "Divide by the rate.", math: "T = 12 000 / 100 000 000 = 0.00012 s" }
    ],
    result: "T = 120 µs"
  },
  source: "lecture"
}
```

If a formula needs superscripts, use `html: "E = mc<sup>2</sup>"` instead of `formula`. Everything except `formula` (or `html`) is optional.

### A code example

```js
{
  type: "code",
  lang: "python",
  code: "bits = size * 8\nrate = 100_000_000\nprint(bits / rate)",  // the code, verbatim
  title: "Serialisation delay",
  purpose: "What the program is for.",
  keyPoints: [
    { code: "bits = size * 8", text: "Bytes become bits." },
    "A plain string works too."
  ],
  trace: [
    { step: "The first line runs.", vars: "bits = 12000" },
    { step: "Then the second line runs.", vars: "rate = 100000000" }
  ],
  output: "0.00012",
  why: "Why that output appears.",
  caption: "Optional note under the card."
}
```

A `code` block with only `code` and `lang` renders as a plain code block, as before. Add any of the other fields and it becomes the full card.

Diagrams: use an `svg` with a `viewBox` and no fixed width or height. It scales to the column and stays readable on a phone. Colours that follow the theme: `style="fill:var(--ink)"`, `style="stroke:var(--accent)"`, `style="fill:var(--surface-2)"`.

Inline formatting inside any text field: `` `code` ``, `**bold**`, `*italic*`.

Arabic lectures: set `dir: "rtl"` on the subject or on a single lecture. The reading column, the section labels and the contents bar switch to Arabic and right-to-left. Any label can be overridden per subject with a `labels` object, for example `labels: { bigPicture: "الفكرة العامة" }`; the full set of keys is the `LABELS` object near the top of `js/app.js`.

---

## Questions

Every subject can carry practice questions, one set per lecture, on the same page as the lectures. Open a subject and the Questions block sits under its contents; each lecture that has questions also gets a small "Questions · N" link at the top of its own page.

### How it is put together

```
questions/
├── manifest.json                 stable lecture IDs: which lecture is which
├── QUESTIONS_TEMPLATE.md         the format every question file follows
├── AGENT_QUESTIONS_WORKFLOW.md   the rules for handling a question file
├── computer-networks/
│   ├── lecture-01.md             one file per lecture
│   ├── lecture-02.md
│   └── …                         eight files, one per lecture
└── questions-data.js             GENERATED, loaded by index.html
tools/
└── build-questions.mjs           reads the Markdown, writes the bundle
```

- The Markdown files are the source of truth. Edit them by hand whenever you like.
- `questions/questions-data.js` is generated from them. Never edit it: every build overwrites it.
- `js/app.js` only renders questions. No question text lives in it.
- The bundle is a plain script that registers `window.QUESTION_BANK`. `index.html` loads it once, before `js/app.js`, so the site still opens by double-clicking `index.html` with no server and no `fetch()`.
- Rebuilding needs Node 18 or newer. Reading the site needs nothing.

### Add or change questions

1. Check the lecture has a `lecture_id` in `questions/manifest.json` (see below).
2. Copy `questions/QUESTIONS_TEMPLATE.md` to `questions/<subject-slug>/<lecture-id>.md` and fill it in.
3. Run `node tools/build-questions.mjs`.
4. Reload the page.

To change existing questions, edit the same file and run the build again. The build reads every file each time, so nothing else is lost or regenerated from scratch.

### The manifest: stable lecture IDs

`questions/manifest.json` connects a lecture to its question file. Neither array position nor the lecture title is used as the identity.

```json
"computer-networks": {
  "lectures": [
    { "lecture_id": "lecture-01", "index": 0, "title": "What the Internet Is: Nuts and Bolts, Protocols, Delay and Layering" }
  ]
}
```

- `lecture_id` is permanent. It is the name of the Markdown file and the key in the bundle. Never reuse a retired id for a different lecture.
- `index` is where that lecture sits in `content/<slug>.js`, counting from 0. If you insert or reorder lectures, update the indexes and rebuild.
- `title` is for humans. The build warns when it no longer matches the lecture title, and the index still wins.
- A new subject needs an entry here before its first question file is accepted.

### What the build checks

`node tools/build-questions.mjs` validates every file and rewrites the bundle in one pass. It stops without writing anything if:

- `subject_slug` is not registered in `window.SUBJECTS`
- `lecture_id` is not in the manifest for that subject, or its index points at no lecture
- a question ID is repeated inside one file
- an MCQ correct answer is not one of its option labels
- a True/False answer is not `True` or `False`
- two files claim the same subject and lecture

It warns, and still builds, when a manifest title has drifted, a `False` answer has no correction, an Oral question has no model answer, or a lecture file contains no questions. `AUTHOR NOTES` are printed for whoever runs the build and never reach the page.

`node tools/build-questions.mjs --check` runs the same validation and writes nothing.

### What the page shows

Subject → Questions → lecture → MCQ / True or False / Oral.

- Only lectures that have at least one question appear, and inside a lecture only the categories that have questions.
- Counts are shown per lecture and per category.
- A subject with no questions shows one quiet line where the list would be, never a broken link.

Answer behaviour:

- **MCQ**: pick an option, press *Check answer*, and only then see whether you were right, which option was right, and the explanation.
- **True / False**: the same, plus the corrected statement when the statement is false.
- **Oral / Essay**: the model answer stays hidden until you press *Reveal model answer*; key points follow it when the file has them. If the source has no model answer, the page says so instead of inventing one.
- Nothing is in the page before you submit or reveal: the answer block is built when you press the button, not hidden with CSS.
- *Try again* clears a question so it can be answered again. There is no score, no streak, and nothing is stored between visits.

### Sending a lecture and getting questions back

This is the part you never have to do yourself.

**You send:** the lecture material (a ZIP, slides, notes, or photos of the pages) and which subject it belongs to.

**What happens:**

1. The material is read, and the subject and lecture are identified from `content/` and `questions/manifest.json`. A new lecture gets a `lecture_id` first.
2. Questions are written from that material only. Nothing is invented, nothing is corrected from outside knowledge, and the professor's wording and language are kept, Arabic or English or mixed. Anything unclear in the source is listed rather than guessed.
3. One Markdown file per lecture is written to `questions/<subject-slug>/<lecture-id>.md`.
4. `node tools/build-questions.mjs` rebuilds the bundle from every file, old and new.
5. You get the updated project back with a short report: file path, added or updated, how many of each type, and any field that was missing.

Nothing is deleted. A new lecture adds one file. Re-sending a lecture replaces only that lecture's file. Every other lecture keeps its questions.



## Put it online (GitHub, then Vercel)

The folder is ready to push as it is. `vercel.json` tells Vercel how to serve it, and `.gitignore` keeps the clutter out.

### 1. Push it to GitHub

Create an empty repository on GitHub first: no README, no `.gitignore`, no licence. Then, from inside this folder:

```bash
git init -b main
git add .
git commit -m "Study site: four subjects, 31 lectures, 469 questions"
git remote add origin https://github.com/MohamedEl-Damrawy/REPO-NAME.git
git push -u origin main
```

Use the URL GitHub shows you after you create the repository.

### 2. Deploy on Vercel

1. [vercel.com](https://vercel.com) → **Add New… → Project** → **Import Git Repository** → pick the repository.
2. Framework Preset: **Other**. Leave Build Command and Output Directory empty; there is nothing to build.
3. **Deploy**. The site is live at `https://REPO-NAME.vercel.app`.

Every later `git push` to `main` redeploys it automatically. For your own domain: Project → **Settings → Domains**.

### GitHub Pages instead

Repository **Settings → Pages → Source: Deploy from a branch → `main` / `/(root)`**. The site is then live at `https://MohamedEl-Damrawy.github.io/REPO-NAME/`.

Either way the site stays static: no server code, nothing to maintain.

---

## Notes

- **Authoring rules**: `AUTHORING.md` holds the spec every lecture follows. It is the reference for what to write; this README is the reference for where it goes.
- **Questions**: the Markdown files in `questions/` are the source of truth; `questions/questions-data.js` is generated from them by `tools/build-questions.mjs`. Question content never lives in `js/app.js`, and the page never shows an answer before you ask for it.
- **Animation** comes from GSAP, loaded from a CDN in `index.html`. Without an internet connection the site still works: the animation calls are skipped and every view appears in its final state. The fonts fall back to system serif and sans.
- **Scripts are deferred**, so the page paints before the content files load.
- **Figures** carry their real width and height, taken from `assets/figures.js`, so a long lecture never jumps while images arrive. Re-run `node tools/build-figures.mjs` after adding or replacing a figure.
- **Printing** a lecture drops the header, the contents rail and the pager, and keeps figures and formulas whole.
- **Credits** live in the footer of every page: `index.html`, the `.credits` block. The GitHub and LinkedIn marks are inline SVG, so they work offline.
- **Reading position** is saved per subject and lecture in `localStorage` under `study-shelf:v1`, wrapped in `try/catch` so a browser that blocks storage still works. The shelf card shows "Continue · Lecture N", and reopening the same lecture returns to where you stopped.
- **Keyboard**: `←` and `→` move between lectures.
- **Theme**: the toggle stores light or dark. First visit follows the system setting.
- **Reduced motion**: with *prefers-reduced-motion* on, the book opens without the flip and content appears without scroll animation.
- **Changing the base look**: the palette lives at the top of `css/style.css` (`:root` and `[data-theme="dark"]`). Per-subject accent colours come from the content files, never from the CSS.
- **Adding a second subject with the same accent** is fine, but two different accents read better on the shelf.
