# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

## Reload i18n translations

Run the pallete: `Cmd` + `Shift` + `P`.

```bash
Developer: Reload Window
```

## Deploying to GH pages

1. Edit:
`vite.config.js` - added `base: "/cv-webpage-react"` after plugins

2. Edit:
`package.json` - added `"homepage": "https://dzuris.github.io/cv-webpage-react/",` after name

3. Install gh pages
`npm install gh-pages`

4. Edit `package.json`
Add `"predeploy": "npm run build"` into scripts.
Add `"deploy": "gh-pages -d dist"` into scripts.

5. Deploying
Run `npm run deploy`
