# Ananthu S — Cloud & DevOps Engineer

A static, responsive portfolio built with HTML, CSS, and vanilla JavaScript. It is designed for GitHub Pages and requires no build step, backend, database, or paid service.

## Local preview

Open `index.html` in a browser, or use any static file server you already have installed. No package installation is needed.

## Publish with GitHub Pages

1. Add the repository content to the `main` branch of `ananthu-sunil/ananthu-sunil.github.io`.
2. In the repository settings, open **Pages** and set the source to **GitHub Actions**.
3. Push to `main` (or start the workflow manually). The included workflow uploads the static site and deploys it with the official GitHub Pages artifact and deployment actions.

## Personalize before publishing

The supplied bio, certification, work history, achievements, and impact numbers are demonstration content from the portfolio brief. Review and confirm each detail before publishing. LinkedIn and email links use `js/site-config.js` (`linkedinUrl` and `emailAddress`). The AWS certification link remains disabled until `awsCredentialUrl` is set to the actual verification page.

Place the real resume at `assets/resume.pdf`; both download links use the filename `Ananthu-S-Resume.pdf`. No placeholder PDF is included. The Sitepulse repository link points to `https://github.com/ananthu-sunil/sitepulse` as supplied. The four SitePulse screenshot panels are optional placeholders; replace their markup with real images when verified screenshots are available.

## Structure

```text
.
├── index.html
├── css/style.css
├── js/main.js
├── js/site-config.js
├── assets/favicon.svg
├── assets/og-card.svg
└── .github/workflows/deploy.yml
```

The site uses Google Fonts (Manrope and DM Mono) when available and falls back to system fonts. All page content and core styling remain local.
