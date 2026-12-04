# FORMA Architects — Portfolio Website

A responsive, dark-charcoal architectural studio portfolio built with React, TypeScript, Vite, and Tailwind CSS, configured for static deployment on **GitHub Pages**.

## Features

- **Full-Bleed Architectural Hero** with interactive slide switcher (`01 / 03`), contrast scrims, and condensed `Oswald` display typography.
- **Selected Work Showcase** with typology filtering (`All`, `Residential`, `Urban`, `Cultural`), expandable project archive, and fullscreen case study lightbox modal (`ESC` and arrow-key navigation).
- **About & Studio Disciplines** featuring practice metrics and core architectural services.
- **Studio Journal** with interactive essay reader modal.
- **Project Inquiry Modal** & direct studio email integration (`info@forma.studio`).
- **GitHub Pages Ready** via relative Vite `base: './'` configuration and included GitHub Actions deployment workflow.

## Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

The production-ready static bundle is output to `dist/`.

## Deploying to GitHub Pages

1. Push this repository to GitHub on the `main` branch.
2. In your GitHub repository, go to **Settings → Pages**.
3. Under **Build and deployment → Source**, select **GitHub Actions**.
4. The included `.github/workflows/deploy.yml` workflow will automatically build `dist/` and publish your site to `https://<your-username>.github.io/<repo-name>/`.
