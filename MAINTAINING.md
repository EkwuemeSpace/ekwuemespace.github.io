# Innocent Ekwueme — Portfolio

Personal portfolio website for Innocent Ekwueme, AI Engineer.
Plain HTML, CSS and JavaScript, so there's no build step. It is hosted on GitHub Pages.

Live site: https://ekwuemespace.github.io

## Folder structure

```
ekwuemespace.github.io/
├── index.html                  ← the whole page (all sections)
├── .nojekyll                   ← tells GitHub Pages to serve files as they are
├── README.md
├── css/
│   └── styles.css              ← all styling; colours are at the top
├── js/
│   └── main.js                 ← menu, animations, projects list, contact form
└── assets/
    ├── Innocent_Ekwueme_AI_Engineer_CV.pdf
    └── img/
        ├── favicon.svg
        ├── portrait.jpg        ← add your photo here
        ├── certificate-itf.jpg ← add your certificate scan here (optional)
        └── projects/           ← project screenshots go here
```

## Common updates

| I want to…              | Do this |
|-------------------------|---------|
| Add my photo            | Save a square photo (at least 800×800) as `assets/img/portrait.jpg`. Until then, an "IE" monogram shows. |
| Update my CV            | Replace `assets/Innocent_Ekwueme_AI_Engineer_CV.pdf` with a file of the **same name**. |
| Add a project           | Open `js/main.js` and add an entry to `PROJECTS` (an example is in the comment above it). Put the screenshot in `assets/img/projects/`. |
| Add a job or internship | In `index.html`, find the `<ol class="timeline">` and copy one `<li class="tl-item">` block. |
| Add a certificate       | In `index.html`, copy one `<article class="cert-card">` block inside the Education section. |
| Show my ITF certificate | Save the scan as `assets/img/certificate-itf.jpg`. |
| Turn on the contact form| Create a free form at formspree.io and paste its ID into `FORMSPREE_ID` in `js/main.js`. Until then, the form opens the visitor's email app. |
| Change the accent colour| Edit `--emerald` values at the top of `css/styles.css`. |

After any change: commit and push, and the live site updates in about a minute.
