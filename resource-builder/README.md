# Mr Sam's Cambridge AI Resource Builder

A zero-backend, GitHub Pages-ready static web app that helps Cambridge Primary Stage 5 & Stage 6 parents generate tailored study resources (worksheets, bilingual revision sheets, interactive web apps/mini-games, slides/flashcards, reading passages, and parent coaching guides) and send them directly to their own **Gemini**, **ChatGPT**, or **Claude** account.

## Features
- **3-way Interface Language Switcher** (`EN` / `VI` / `EN + VI` bilingual side-by-side), starting on English.
- **Smart Resource Language Defaults**: Children's worksheets, reading tasks, and interactive mini-games stay strictly in Cambridge British English, while revision sheets and parent coaching guides include clear Vietnamese support.
- **Pre-loaded Stage 5 & Stage 6 Curriculum** aligned with [Mr Sam's Cambridge Primary Learning Portal](https://uksamjordan.github.io/cambridge-lessons/) across **English (ESL)**, **Mathematics**, and **Science** — plus a custom topic input and optional tricky-area note.
- **Direct AI Launch Pad**:
  - **ChatGPT & Claude**: Pre-fills the generated prompt via URL (and copies to clipboard as backup).
  - **Google Gemini**: Copies the prompt to clipboard and opens Gemini with a clear Paste instruction.
  - **Collapsible Prompt Preview / Editor**: Tucked neatly out of the way by default, expandable for live editing.

## Deploying on GitHub Pages (Two Easy Options)

Because this app is pure HTML/CSS/JS with no build step, you can deploy it either way:

### Option A — Add onto your existing `cambridge-lessons` site (Recommended for 1 single bookmark)
1. Copy this folder into your `cambridge-lessons` repository as `resource-builder/` (e.g. `cambridge-lessons/resource-builder/index.html`).
2. Commit and push to GitHub. It will go live at:
   `https://uksamjordan.github.io/cambridge-lessons/resource-builder/`
3. Add a button/link in your main `cambridge-lessons/index.html` header pointing to `./resource-builder/`.

### Option B — Standalone GitHub Pages repository
1. Create a new repo (e.g. `cambridge-resource-builder`) and push `index.html`, `styles.css`, `data.js`, `app.js`.
2. In GitHub → **Settings → Pages**, set Source to **Deploy from a branch (`main` / root)**.
3. Your site will go live at `https://uksamjordan.github.io/cambridge-resource-builder/` and already links back to `cambridge-lessons` via the **Mr Sam's Tools** header menu.

## Customising Tools & Topics
- **Add more tools to the top menu**: Edit the `RELATED_TOOLS` array at the top of `data.js`.
- **Add/update curriculum units**: Edit the `CURRICULUM` object in `data.js`.
