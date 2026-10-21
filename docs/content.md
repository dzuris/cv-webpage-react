# Editing CV content

Every change to the CV goes through two files: the structure in `src/data/cv.js` and the text in
**both** `src/i18n/locales/en.json` and `src/i18n/locales/sk.json`. The website and the PDF
update together.

## Add or change a job

1. Add an entry under `experience` in both locale files:

   ```json
   "jobAdastra": {
     "position": "AI Engineer",
     "company": "Adastra",
     "duration": "2026 - Present",
     "description": ["**Bold lead-in** followed by plain text."],
     "location": "Prague, Czech Republic"
   }
   ```

   `description` is a list of bullets and may be empty (`[]`). Only `**bold**` markup is
   supported. It renders as `<strong>` on the page and is stripped in the PDF.

2. Add the key to `experienceKeys` in `src/data/cv.js`. The array order is the display order
   (newest first).

## Add or change education

Same pattern: an entry under `education.<key>` (`link`, `faculty`, `school`, `location`,
`duration`) in both locales, plus the key in `educationKeys`. Leave `link` empty (`""`) to
render the entry without a link.

## Add or change a project

1. Text: `projects.<key>.name` and `projects.<key>.description` in both locales.
2. Structure: an object in `projects` in `src/data/cv.js` with `key`, `technologies` and an
   optional `link`.

## Skills, languages, contact

- Skills: `skillCategories` in `src/data/cv.js`. Category titles are `skills.<key>` in the
  locales.
- Spoken languages: `src/data/languages.js`. Levels map to bar widths in `levelToPercent`.
- Contact links: `contact` in `src/data/cv.js`. The displayed email/location/role come from
  `basicInfo` in the locales.

## Removing content

Delete it outright: the key in `cv.js` **and** its text in both locale files. Don't comment
entries out, because git history keeps old versions. Then check that nothing references the
key anymore:

```bash
grep -rn "<key>" src
```

## Profile photo

Replace `src/assets/images/me.avif`. The page and the PDF both use it, shown as a circle.

1. Crop the original to a **square** around the head and shoulders. The avatar is only 96 px
   on screen, so a full-body shot becomes unrecognisable.
2. Resize to **192×192 px** (2× the avatar size, sharp on retina phones).
3. Encode as AVIF, for example `avifenc -q 70 -s 0 cropped.png me.avif`. The result should be
   under about 15 KB.

Don't commit the original photo (phone photos are several MB) and don't put it in `dist/`,
which is overwritten on every build. Re-encoding also strips EXIF metadata such as GPS
location.
