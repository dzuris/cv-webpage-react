# CLAUDE.md

Personal CV website (React 19 + Vite 7, i18next EN/SK, jsPDF export), deployed to GitHub Pages.

## Documentation — keep it current

The `docs/` folder is the source of truth for how this project works:

- `docs/architecture.md`: structure, data flow, i18n, PDF generation, deployment
- `docs/content.md`: how to add, change or remove CV content
- `docs/performance.md`: bundle budget and rules for images, fonts and dependencies

**With every change, update the affected docs in the same change.** If you add, rename or delete
a file, component, data key, dependency or script, fix every doc that mentions it. If a doc
describes something that no longer exists, delete or rewrite that part. Don't leave outdated
info behind. After a build that changes chunk sizes noticeably, update the table in
`docs/performance.md`.

## Remove deprecated code and content

- Delete unused code, CSS rules, translation keys, assets and dependencies. Don't comment them
  out, because git history keeps old versions.
- When content is removed from the CV, remove it from `src/data/cv.js` **and** from both
  `src/i18n/locales/en.json` and `sk.json`.
- Run `grep -rn "<name>" src docs` to make sure nothing still references a removed item.

## Conventions

- CV content lives in `src/data/cv.js` (structure/order) and the locale files (text). Components
  and `src/utils/generateCvPdf.js` both read from them, so never hard-code CV data in a
  component.
- `en.json` and `sk.json` must have identical key sets. Translation keys are built dynamically,
  so automatic extraction tools don't work. Edit the files by hand.
- Keep the PDF generator lazy-loaded (dynamic `import()` in `Header.jsx`). Follow the image and
  font rules in `docs/performance.md`.
- One CSS file per component in `src/styles/`, imported by that component.

## Commands

```bash
npm run dev       # dev server
npm run lint      # ESLint — must pass
npm run build     # production build, prints chunk sizes
npm run preview   # serve the build locally
npm run deploy    # build + publish dist/ to gh-pages
```
