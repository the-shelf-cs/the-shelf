# The Shelf

A static study site for Computer Science students. Every subject is a book on a shelf; opening a book shows its lectures, and each lecture reads like a chapter with diagrams, key terms, revision points, and practice questions.

Five subjects are included:

- **Software Engineering** — 8 lectures
- **Assembly Language** — 8 lectures
- **Logic Programming** — 11 lectures
- **Computer Networks** — 8 lectures
- **Algorithms** — 10 lectures, plus the 2025 midterm paper kept as a practice page

45 lecture chapters, 1 separate practice paper, and 974 practice questions in total. The 2025 midterm is linked from the Algorithms card on the home page and from the Algorithms contents.

## Open it locally

Double-click `index.html`, or open it in a browser. There is no build step, server, or framework needed to read the site. Everything is loaded from `<script>` files, so it works straight from `file://`.

The home page loads only the shelf itself (about 171 KB compressed, most of it fonts). A subject's book, its figures and its questions arrive as separate files the first time you open them, then stay cached for the rest of the visit. Fonts are self-hosted in `assets/fonts/`; nothing on the page is fetched from a CDN.

## Add a lecture

Lectures live in `content/<subject-slug>.js`. Read `AUTHORING.md` for the full lecture format, then:

1. Add a lecture object to the subject's `lectures` array, then run `node tools/build-index.mjs`. It rewrites `content/index.js` (the shelf) and `content/search-index.js` (lecture titles and section headings, used by the search palette), so both stay current.
2. If the lecture has questions, add its entry to `questions/manifest.json` (use the next `lecture_id`, set `index` to its position in the array, and add the title). Create `questions/<subject-slug>/<lecture-id>.md` from `questions/QUESTIONS_TEMPLATE.md`, then run:

   ```bash
   node tools/build-questions.mjs
   ```

3. If the lecture adds figures, run `node tools/build-figures.mjs`, then reload the page. It writes the WebP and AVIF renditions at three widths beside each PNG, measures every image for `assets/figures.js`, and marks the paper (white-backed) figures the dark theme has to plate. It is incremental: only new or changed images are re-encoded, and `--limit N` stops after N images.

   The manifest only ever names a rendition that is on disk, so a tree that has not run the script still shows every figure, from its PNG. The paper/plain judgement is made in-process from the pixels (no ImageMagick needed for it): a light page carrying dark ink is paper and the dark theme inverts it; a figure listed in `NO_PLATE` at the top of the script keeps its own rendering on a light plate instead. Changing that judgement means bumping `CLASSIFY` in the same file, or the cached verdicts in `assets/figures.js` are kept.

   Two additions since this file was written: clicking a figure opens it enlarged (`Fit`, `1:1`, `+`, `−`, Esc to close, keeping the dark-theme treatment), and every lecture ends with a "Check yourself" link to its question set. The contents page reports how much of the book is read and how the question sets went.

## Search

Press `/` (or the Search button in the header, or Ctrl/Cmd+K) to open the palette. It searches lecture titles, section headings and the wording of every question, and opens the matched lecture, section or question directly. The three index files it reads — `content/search-index.js`, `questions/index.js` and `questions/search-index.js` — are fetched the first time the palette opens and never with the page itself, so reading costs nothing for them. Both build scripts above regenerate them.

## Add a practice paper

Add it under the subject's `practice` object, keyed by a stable ID. Use the same content fields as for a lecture. If it has questions, put the ID and title in the subject's `practice` list in `questions/manifest.json` without an `index`, then add the Markdown file and rebuild the question bundle as above. The Markdown format still uses `lecture_id` for the stable ID.

## Add a new subject

1. Create `content/<subject-slug>.js` following an existing subject file and `AUTHORING.md`. The file name must match the subject's `slug`.
2. Run `node tools/build-index.mjs`. It reads every `content/*.js` and rewrites `content/index.js`, the shelf's list of subjects; that is the only content file `index.html` loads. Nothing else needs editing: `js/app.js` fetches `content/<slug>.js` when the subject is opened.
3. Reload. The subject card appears on the shelf automatically.
4. To add questions for the subject, register it in `questions/manifest.json`, add its Markdown files, and run `node tools/build-questions.mjs`.

## Folder layout

```
the-shelf/
├── index.html                 page shell, footer credits, the two entry scripts
├── AUTHORING.md               lecture authoring rules
├── vercel.json                static-site settings for Vercel
├── css/
│   ├── style.css              all styling and theme tokens
│   └── fonts.css              @font-face for the self-hosted fonts
├── js/
│   └── app.js                 routing, rendering, animation, reading memory
├── content/
│   ├── index.js               generated by tools/build-index.mjs (the shelf)
│   ├── search-index.js        generated: lecture titles and section headings
│   ├── software-engineering.js
│   ├── assembly.js
│   ├── logic-programming.js
│   ├── computer-networks.js
│   └── algorithms.js
├── questions/
│   ├── manifest.json          stable IDs for lecture and practice question sets
│   ├── QUESTIONS_TEMPLATE.md  question file format
│   ├── AGENT_QUESTIONS_WORKFLOW.md
│   ├── <subject-slug>/        one Markdown file per question set
│   ├── index.js               generated: which sets exist and their counts
│   ├── search-index.js        generated: the wording of every question
│   └── <subject-slug>.js      generated: the questions themselves, per subject
├── assets/
│   ├── figures.js             generated by tools/build-figures.mjs
│   ├── fonts/                 self-hosted Inter, Newsreader, IBM Plex Sans Arabic
│   └── <subject-slug>/        lecture figures, with .w480/.w960/.w1440 WebP and AVIF renditions
└── tools/
    ├── build-index.mjs        writes content/index.js from content/*.js
    ├── build-questions.mjs    builds questions/index.js and questions/<slug>.js
    └── build-figures.mjs      figure renditions, sizes and dark-mode classes
```

## Contributors

- Mohamed El-Damrawy — https://github.com/MohamedEl-Damrawy — https://www.linkedin.com/in/mohamed-eldamrawy/
- Mai Mostafa — https://github.com/maimostafaa246-create — https://www.linkedin.com/in/mai-mostafa-/
