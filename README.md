# Esraa Khaled Khairalla — Android Engineering Portfolio

A responsive, multi-page static portfolio for GitHub Pages.

## Pages
- `index.html` — home: name, title, featured projects (ADCB and Yalla Merchant), contact
- `projects.html` — all projects with case-study popups
- `experience.html` — career timeline and engineering toolkit
- `about.html` — about, education, and contact

## Other files
- `styles.css` — shared responsive styles
- `script.js` — mobile menu and case-study popups
- `assets/` — original logo files (the logos are also embedded directly in the HTML, so the site still shows them if this folder is missing)

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a public repository named `esraakhaled94.github.io`.
2. Upload the contents of this folder to the repository root (not the enclosing folder).
3. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site will be live at `https://esraakhaled94.github.io/`.

## Before publishing
- Confirm you may display the ADCB and Yalla Merchant logos publicly.
- Review every project description and metric for accuracy.
- Remove the phone number from `about.html` and `index.html` if you prefer not to show it.
- Do not add proprietary source code, internal diagrams, credentials, or customer data.
