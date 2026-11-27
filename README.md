# Sabuj Computer Training Center (SCTC)

Static Bengali admission landing page. No build step, no backend.

## Structure
- `index.html` - page
- `assets/css/style.css`, `assets/js/main.js`
- `assets/images/` - logo, favicon, teacher photos (replace files, keep names)

## Deploy on GitHub Pages
1. Create a repo and push all files in this folder to the `main` branch root.
2. Repo > Settings > Pages > Source: Deploy from a branch > `main` / `(root)`.
3. Custom domain: `sctc.asf.run` (see `CNAME`). DNS: four A records to GitHub Pages IPs (185.199.108-111.153).

## Edit
WhatsApp number is set in `assets/js/main.js` (`N`) and in the `href` fallbacks in `index.html`.
