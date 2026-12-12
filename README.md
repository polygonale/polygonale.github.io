# Polygonale Website

Corporate site for [Polygonale Inc.](https://polygonale.com), published with GitHub Pages and Jekyll.

## Pages

- **Home** (`index.html`) — company overview, the EvoluFit section and contact
- **Privacy Policy** (`privacy.html`, served at `/privacy/`) — required for app store submissions
- **Terms of Service** (`terms.html`, served at `/terms/`) — standard app terms
- **Page not found** (`404.html`)

The app and the store listings link to `/privacy/` and `/terms/`: never rename or move them.

## Structure

- `_layouts/default.html` — page shell; `_layouts/legal.html` — privacy and terms (adds the "On this page" list, leaves the text untouched)
- `_includes/` — head, header, footer, contact
- `assets/css/main.css` — one stylesheet, system fonts only, light and dark (follows the device)
- `assets/js/email.js` — builds the contact address on click

## Local preview

From this folder:

```bash
bundle install
bundle exec jekyll serve
```

Open **http://localhost:4000** in your browser. Jekyll watches for file changes and reloads automatically.

To stop the server, press `Ctrl+C` in the terminal.

> **Note:** The `Gemfile` uses modern Jekyll for local preview on your machine. GitHub Pages builds the site on its own servers when you push — you do not need the old `github-pages` gem locally.

## Deploy to GitHub Pages

1. Create a new repository on GitHub under the `polygonale` account:
   - Recommended name: `polygonale.github.io` (user site), or any repo with Pages enabled
2. Push this folder to that repository:

```bash
git init
git add .
git commit -m "Initial Polygonale website"
git branch -M main
git remote add origin git@github.com:polygonale/polygonale.github.io.git
git push -u origin main
```

3. In the repo on GitHub: **Settings → Pages**
   - Source: deploy from branch `main`, folder `/ (root)`
   - Custom domain: `polygonale.com`
   - Enable **Enforce HTTPS** once DNS is verified

4. Configure DNS at your domain registrar for `polygonale.com`:

| Type  | Name | Value                    |
|-------|------|--------------------------|
| A     | @    | 185.199.108.153          |
| A     | @    | 185.199.109.153          |
| A     | @    | 185.199.110.153          |
| A     | @    | 185.199.111.153          |
| CNAME | www  | polygonale.github.io     |

GitHub may show slightly different IPs in the Pages settings UI — use whatever GitHub displays there.

5. Wait for DNS propagation (often 15–60 minutes, sometimes longer).

## Contact email

The site does not expose `contact@polygonale.com` as plain text. Email links are assembled in JavaScript on click to reduce scraping. This is not foolproof, but it avoids the most common harvesters.

## App store URLs

When EvoluFit launches, add store links to the EvoluFit section in `index.html`.
