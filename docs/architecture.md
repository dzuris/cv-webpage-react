# Architecture

A single-page CV built with React 19 and Vite 7, deployed as static files to GitHub Pages at
<https://dzuris.github.io/cv-webpage-react/>. There is no backend and no client-side router.

## Directory layout

```
index.html                 HTML shell: meta tags, favicon, mounts #root
vite.config.js             base path for GitHub Pages, vendor chunk split
public/
  person.svg               favicon
  fonts/NotoSans-Regular.ttf  font embedded into the PDF (subset, see performance.md)
src/
  main.jsx                 entry: loads i18n, global CSS, renders <App>
  App.jsx                  page layout: Header, sections, footer
  index.css, App.css       global styles and shared section/heading styles
  components/              one component per page section
  styles/                  one stylesheet per component, imported by that component
  data/
    cv.js                  CV structure: which entries exist, their order, links, skills, contact
    languages.js           spoken languages and level → percentage mapping
  i18n/
    config.js              i18next setup, language persistence
    locales/en.json, sk.json  all user-visible text
  utils/generateCvPdf.js   builds the downloadable PDF CV (lazy-loaded)
  assets/images/me.avif    profile photo (used by the page and the PDF)
docs/                      this documentation
```

## Page structure

`App` renders, in order:

| Component    | Anchor        | Notes                                                       |
| ------------ | ------------- | ----------------------------------------------------------- |
| `Header`     | –             | Name, role, EN/SK switcher, "Download CV" button, nav links |
| `About`      | `#about`      | Photo, basic info, strengths; embeds `Education` and `Skills` as cards |
| `Experience` | `#experience` | Jobs with bullet points (`**bold**` supported)              |
| `Projects`   | `#projects`   | Project cards with tech tags and optional link              |
| `Contact`    | `#contact`    | Email, LinkedIn, GitHub buttons                             |
| `Languages`  | `#languages`  | Language cards with greeting and level bar                  |

## Data flow

Content is split between two places, and both the page and the PDF read from them:

1. **`src/data/cv.js`** defines *what* is shown and in which order: `educationKeys`,
   `experienceKeys`, `projects` (key, technologies, link), `skillCategories`, `contact`,
   `BIRTH_DATE`.
2. **`src/i18n/locales/*.json`** holds the *text* for each entry, looked up by key, for example
   `experience.<key>.position` and `projects.<key>.description`.

Because components and `generateCvPdf.js` share these modules, the page and the PDF cannot drift
apart. See [content.md](content.md) for how to edit them.

## Internationalisation

- i18next with two locales, `en` (default and fallback) and `sk`, both bundled (a few KB each).
- The chosen language is stored in `localStorage` under `language` and read **before the first
  render** in `i18n/config.js`, so the page never flashes the wrong language. Storage access
  is wrapped in `try/catch`, so a private window with storage blocked still works.
- `<html lang>` is kept in sync with the active language.
- Translation keys are built dynamically (`` t(`education.${key}.school`) ``), so automatic key
  extraction tools don't work here. Edit the JSON files by hand and keep `en` and `sk`
  key-for-key identical.

## PDF generation

`src/utils/generateCvPdf.js` draws an A4 CV with jsPDF directly, without HTML-to-canvas:

- a navy header band with name, role, tagline and a round photo
- a contact line with clickable links
- sections for Experience, Education, Projects, Skills and Languages (with level bars)
- automatic page breaks and a footer with page numbers

Implementation notes:

- jsPDF's built-in fonts lack Slovak/Czech/Cyrillic glyphs, so `NotoSans-Regular.ttf` is
  fetched from `public/fonts` and embedded. Only the regular weight is available, so hierarchy
  comes from size and colour.
- jsPDF cannot embed AVIF. The photo is decoded by the browser, drawn on a canvas clipped to a
  circle, and embedded as JPEG.
- The module is imported dynamically from `Header` (see [performance.md](performance.md)).

## Deployment

```bash
npm run deploy   # runs `npm run build` (predeploy), then pushes dist/ to the gh-pages branch
```

`base: '/cv-webpage-react/'` in `vite.config.js` and `homepage` in `package.json` must match
the repository name. Runtime URLs to files in `public/` use `import.meta.env.BASE_URL`, which
ends with `/`.
