# Performance

Goal: the page should load fast on a cold visit. The production build looks like this:

| Asset                              | Raw     | Gzip   | When loaded                 |
| ---------------------------------- | ------- | ------ | --------------------------- |
| `index-*.js` (app code + texts)    | ~20 KB  | ~7 KB  | initial                     |
| `react-*.js` (React, i18next)      | ~240 KB | ~76 KB | initial, long-term cacheable |
| `index-*.css`                      | ~8 KB   | ~2 KB  | initial                     |
| `me-*.avif` (profile photo)        | ~6 KB   | –      | initial                     |
| `generateCvPdf-*.js` + jsPDF deps  | ~740 KB | ~225 KB | only when downloading the CV |
| `fonts/NotoSans-Regular.ttf`       | ~139 KB | –      | only when downloading the CV |

Before this optimisation the initial bundle was about 785 KB of JS, because jsPDF and
react-markdown were bundled eagerly.

## Rules to keep it that way

**Lazy-load anything that is not needed for first paint.** `generateCvPdf` (jsPDF,
html2canvas, DOMPurify) is loaded with a dynamic `import()` in `Header.jsx`. Loading starts on
hover or focus of the download button, so the click feels instant. Never import it statically.

**Avoid heavy dependencies for small jobs.** Experience bullets only need `**bold**`, which a
three-line `renderBold` helper handles instead of a markdown library. Check the size of a
package before adding it (`npx vite build` prints chunk sizes).

**Vendor chunk.** `vite.config.js` puts React and i18next in a separate `react` chunk. Content
edits change only the small `index` chunk, so returning visitors keep the vendor chunk cached.

**Images**

- Use AVIF (supported by all current browsers). WebP is the fallback if a format with wider
  support is ever needed.
- Size images for their display size at 2× density, not larger. The avatar is displayed at
  96 px and stored at 192 px.
- Always set `width` and `height` on `<img>` to prevent layout shift.
- Above-the-fold images get `fetchPriority="high"`; below-the-fold images get
  `loading="lazy"`.
- Import images from `src/assets` (hashed file names, cached forever) rather than placing them
  in `public/`.

**Fonts**

- The page uses the system font stack, so no web fonts are downloaded.
- The PDF font is a subset of Noto Sans covering Basic Latin, Latin-1, Latin Extended-A/B,
  combining marks, Cyrillic, general punctuation, € and arrows. If you add text with
  characters outside these ranges (for example Greek, or ligatures such as `ﬃ`), they will be
  missing from the PDF. Regenerate the subset from the full font with:

  ```bash
  pyftsubset NotoSans-Regular.ttf \
    --unicodes="U+0020-007E,U+00A0-024F,U+0300-036F,U+0400-04FF,U+2000-206F,U+20AC,U+2122,U+2190-21FF" \
    --layout-features='*' --no-hinting --desubroutinize \
    --output-file=public/fonts/NotoSans-Regular.ttf
  ```

**CSS**

- Keep one stylesheet per component and delete rules when their markup is removed.
- Smooth scrolling is turned off for users who prefer reduced motion.

## Checking

```bash
npm run build      # prints chunk sizes; compare against the table above
npm run preview    # serve the production build locally
```

For a full audit, run Lighthouse in Chrome DevTools against `npm run preview`.
