# CyberKawach Website

Static website for CyberKawach: VAPT and cyber security audit services.

Plain HTML, CSS and JavaScript. No build step and no dependencies.

## Run locally

```bash
python3 -m http.server 8080
# open http://127.0.0.1:8080
```

## Structure

```
index.html      page content (services, process, why us, Virtual Plumber, standards, FAQ, contact)
css/style.css   styles (colour tokens at the top)
js/main.js      mobile menu, active nav link, contact form (opens a pre-filled email)
assets/         logo, favicon and the Virtual Plumber screenshot
```

## Deploy

Works on any static host. For GitHub Pages: Settings → Pages → Deploy from branch → `main` / root.
