# Esraa Khaled Khairalla — Android Engineering Portfolio

A responsive single-page portfolio for GitHub Pages. Each menu link scrolls so that its section starts at the top of the screen.

## Files
- `index.html` — the whole site (Home, Projects, Experience, Skills, About, Contact)
- `styles.css` — responsive styles
- `script.js` — mobile menu, case-study popups, active menu highlight, and a logo fallback
- `assets/adcb-logo.png`, `assets/yalla-merchant-logo.png` — project logos

If a logo file in `assets/` fails to load, `script.js` switches to an embedded copy automatically.

## Preview locally
Open `index.html` in a browser, or run `python3 -m http.server 8000` and visit `http://localhost:8000`.

## Publish with GitHub Pages
1. Create a public repository named `esraakhaled94.github.io`.
2. Upload the contents of this folder to the repository root (not the enclosing folder), including `assets/`.
3. Open **Settings → Pages**, choose **Deploy from a branch**, select `main` and `/ (root)`, then save.
4. The site will be live at `https://esraakhaled94.github.io/`.

## Before publishing
- Confirm you may display the ADCB and Yalla Merchant logos publicly.
- Review every project description and metric for accuracy.
- Remove the phone number from the contact section if you prefer not to show it.
- Do not add proprietary source code, internal diagrams, credentials, or customer data.
