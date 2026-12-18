# Study Shelf — Questions File Workflow for the AI Agent

## Purpose

This document defines how to handle every new or updated `.md` questions file sent by the user.

The user will provide question files after the initial implementation. The user should not need to edit application code, register files manually, or understand the internal data structure.

Treat each Markdown file as the editable source of truth for one lecture's questions.

## 1. Inspect the project before implementation

Before changing anything, inspect the current project and preserve its architecture and visual language.

Current project characteristics:
- Static website.
- Vanilla JavaScript, HTML, and CSS.
- Subjects are registered in `window.SUBJECTS`.
- Subject files are loaded as script files from `index.html`.
- No backend, build system, or framework.
- The project is expected to keep working by opening `index.html` directly (`file://`).

Do not assume arbitrary Markdown files can be discovered or fetched by browser JavaScript under `file://`. Do not add a backend or a build step just to load question files.

## 2. Required architecture

Use this separation:

- `questions/<subject-slug>/<lecture-id>.md`
  - Human-editable source file supplied by the user.
  - Exactly one file per lecture.
- `questions/questions-data.js`
  - Generated runtime data bundle consumed by the website.
  - Contains parsed question data from all Markdown source files.
  - Must be regenerated whenever a source Markdown file is added, updated, or removed.
- `index.html`
  - Load `questions/questions-data.js` exactly once, before `js/app.js`.
- `js/app.js`
  - Generic rendering and interaction logic only.
  - Must not contain individual questions or subject-specific question content.

If the existing project has a better compatible registration pattern, use it only if it meets all requirements below. Keep the Markdown files as the editable source of truth and retain a generated JavaScript bundle (or an equally reliable static mechanism) so the site works offline and with `file://`.

The generated bundle should register data in a dedicated global namespace, for example:

`window.QUESTION_BANK = window.QUESTION_BANK || {};`

Do not mix question data into `window.SUBJECTS` or alter lecture content objects unnecessarily.

## 3. How to process a Markdown file sent by the user

Whenever the user sends a new `.md` questions file:

1. Read the entire file.
2. Parse the `METADATA` fields:
   - `subject_slug`
   - `subject_code`
   - `subject_name`
   - `lecture_id`
   - `lecture_title`
3. Validate that `subject_slug` matches an existing subject registered in `window.SUBJECTS`.
4. Validate that `lecture_id` maps to a real lecture in that subject.
5. If the project does not yet have stable lecture IDs, establish a stable mapping once in a manifest. Do not rely only on lecture array position or a title that may later change.
6. If metadata is missing, inconsistent, or ambiguous, stop and ask the user one focused clarification. Do not guess the target subject or lecture.
7. Validate the question sections and required fields.
8. Save the source Markdown file to:
   `questions/<subject_slug>/<lecture_id>.md`
9. If that exact file already exists, treat the incoming file as an update to that lecture's question bank. Do not create a duplicate file.
10. Regenerate `questions/questions-data.js` from all current Markdown source files, not just the newly received file. This prevents other lectures' questions from being lost.
11. Verify the generated data and test the UI.
12. Report which file was added or updated, how many questions were imported by type, and any validation problems.

Do not tell the user that a file has been integrated until the file has actually been saved, the bundle regenerated, and the relevant checks passed.

## 4. File and question identity

- One Markdown file represents one lecture within one subject.
- The combination `subject_slug + lecture_id` is the unique file identity.
- Question IDs must be unique within their lecture file.
- Use prefixes:
  - `MCQ-001`, `MCQ-002`, ...
  - `TF-001`, `TF-002`, ...
  - `ORAL-001`, `ORAL-002`, ...
- Preserve IDs when updating an existing question.
- Never silently merge two questions with different IDs.
- Never silently overwrite a different lecture's file.
- When the same question ID appears more than once in one file, report the error and ask for correction or resolve only if the intended correction is unambiguous.

## 5. Supported Markdown structure

Use the accompanying `QUESTIONS_TEMPLATE.md` as the canonical format.

Recognized top-level sections:
- `## METADATA`
- `## MCQ`
- `## TRUE_FALSE`
- `## ORAL_ESSAY`
- `## AUTHOR NOTES (OPTIONAL)`

Recognized question headings:
- `### MCQ-###`
- `### TF-###`
- `### ORAL-###`

Do not require the user to write JavaScript or JSON.

### MCQ required fields
- Question
- Options (A, B, C, D; allow a different option count only if the source explicitly requires it)
- Correct answer

Optional:
- Explanation
- Difficulty
- Topic
- Source

Validate that the correct answer matches one of the listed option labels.

### True / False required fields
- Statement
- Correct answer (`True` or `False`)

Optional:
- Correction
- Explanation
- Difficulty
- Topic
- Source

If the answer is `False`, a correction is strongly recommended. If `True`, correction should normally be `N/A`.

### Oral / Essay required fields
- Question

Optional:
- Model answer
- Key points
- Difficulty
- Topic
- Source

If the model answer is unavailable in the supplied material, do not invent one. Keep it absent or mark it as unavailable, as appropriate.

## 6. Content integrity

- Preserve the question's wording and meaning.
- Preserve the language used in the file; support Arabic and English, including mixed technical terminology.
- Do not translate, paraphrase, simplify, or correct academic content unless the user asks.
- Do not invent correct answers, explanations, corrections, or model answers.
- If a field is unsupported by the provided source, leave it empty/mark unavailable and report it instead of guessing.
- Treat `AUTHOR NOTES` as instructions/context for processing, not as student-visible question content.
- Escape content safely when generating JavaScript. Never inject raw Markdown or user-provided text as executable code.

## 7. Runtime behavior and UI

Add a Questions entry to each subject page, while preserving the existing Lectures section.

Navigation:
Subject → Questions → Lecture → Question type.

Within a lecture, show only question categories that contain at least one valid question:
- MCQ
- True / False
- Oral / Essay

Within the Questions area:
- List only lectures that have at least one question.
- Show counts per category when available.
- Do not show empty categories or broken links.
- If a subject has no questions at all, hide the Questions entry or show a deliberate empty state consistent with the existing UI. Do not show a broken destination.

Question interaction:
- MCQ: select an option, submit/check, then reveal correctness, correct answer, and explanation.
- True / False: select True or False, submit/check, then reveal correctness, correction, and explanation.
- Oral / Essay: keep the model answer hidden until the student chooses to reveal it.
- Do not reveal answers before submission/reveal.
- Provide a way to retry or reset a question if consistent with the current application.
- Avoid adding scoring, persistence, or progress tracking unless requested.

Design:
- Follow existing Study Shelf components, colors, typography, spacing, and navigation patterns.
- Support current light/dark themes.
- Support Arabic RTL and English LTR content.
- Keep responsive behavior.
- Do not redesign unrelated pages.

## 8. Generated bundle rules

The generated `questions-data.js` must:
- Be valid plain JavaScript compatible with the current project.
- Register all question data in one predictable global namespace.
- Include all current Markdown files.
- Avoid duplicate lecture entries.
- Preserve question order from the Markdown file.
- Store question IDs, type, prompt/statement, options, correct answer, explanation/correction/model answer, difficulty, topic, and source where provided.
- Be reproducible from the Markdown files.
- Never become the only copy of question content; Markdown remains the editable source of truth.

Do not hand-edit the generated bundle as the primary way to add or update questions.

## 9. Initial implementation and future updates

For the initial implementation:
1. Create the folder structure and stable lecture-ID mapping.
2. Implement the question data registry and generic UI.
3. Add the single generated bundle script to `index.html`.
4. Create the initial empty bundle if there are no question files.
5. Document the workflow in README.md.
6. Test the site by opening `index.html` directly.

For every later Markdown file:
1. Validate metadata and structure.
2. Save or replace the matching Markdown file.
3. Rebuild the entire generated bundle from all Markdown files.
4. Test the target subject and lecture.
5. Confirm existing question banks still appear.
6. Report the result.

## 10. Required final report

After each integration, report:
- Source Markdown path.
- Whether it was added or updated.
- Subject and lecture matched.
- Imported count: MCQ / True-False / Oral-Essay.
- Any missing or invalid fields.
- Confirmation that the generated bundle was rebuilt.
- Confirmation that local `file://` execution and existing lecture pages still work, only if actually tested.
