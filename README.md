# Pedro Amaral | Developer Portfolio

This single-page portfolio presents my work as a full-stack developer, with an overview of my professional experience, technical skills, certifications, and selected projects.

**[View the live portfolio](https://portifolio-pedro-amaral.vercel.app/)**

## Features

- Responsive layout with section navigation and a collapsible menu on smaller screens.
- Brazilian Portuguese and English versions with the selected language saved in the browser.
- Light and dark themes with the selected theme saved in the browser.
- Skills grouped by category and usage context, plus an interactive project carousel.
- Downloadable résumé and contact links.

## Technologies

- HTML for page structure and content.
- CSS for responsive layouts, themes, and animations.
- Vanilla JavaScript for translation, browser preferences, navigation, and the carousel.
- Google Fonts for typography and Vercel for hosting.

## Project structure

```text
portfolio/
├── index.html       # Single-page portfolio
├── css/
│   └── style.css    # Layout, themes, and responsive styles
├── js/
│   ├── i18n.js      # Translations and data for skills and projects
│   └── main.js      # Rendering and browser interactions
└── assets/          # Profile photo and downloadable résumé
```

## Run locally

The site requires a modern browser. There is no package installation or build step.

You can open `index.html` directly in your browser. If you already have Python 3 installed, run this command from the project directory to serve the site over HTTP.

```sh
python -m http.server 5500 --bind 127.0.0.1
```

Then open [http://127.0.0.1:5500](http://127.0.0.1:5500). Stop the server with `Ctrl+C`.
