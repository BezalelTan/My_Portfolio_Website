# Deploying Your Portfolio to Google Sites

This folder contains two ready-to-use versions of your **Polytechnic & ITE Portfolio**:

- **`google-sites-embed.html`** — 100% self-contained single HTML file (inlined CSS, JS, hash-routed multi-page views, all 24 Google Drive document links, and all 10 cloud-hosted certificate/project images). Ready to paste directly into Google Sites.
- **`index.html` + `css/` + `js/` + `assets/`** — Standard multi-file website for GitHub Pages, Netlify, or Vercel hosting (supports direct PDF previews and PPTX slide downloads out of the box).

---

## Option A — Fastest (1 Minute): Paste Directly into Google Sites

Best if you want your portfolio live on Google Sites right away with zero external hosting.

1. Open your site in **Google Sites** (`sites.google.com`).
2. In the right sidebar, click **Insert** → **Embed**.
3. Switch to the **Embed code** tab.
4. Open `portfolio/google-sites-embed.html` in Notepad / VS Code, press **Ctrl+A** then **Ctrl+C** to copy the entire file, and paste it into the Embed code box.
5. Click **Next** → **Insert**.
6. Drag the embed container's left and right handles to span the **full page width**, and drag the bottom handle down so the page displays comfortably.
7. Click **Publish** to make your portfolio live.

**What works immediately in Option A:**
- Full responsive layout (desktop & mobile), navigation dropdowns, Polytechnic & ITE tabs, and Dark/Light theme toggle.
- All 10 project & certificate images (8 PNGs + 2 JPEGs: Chengdu Exchange & Higher National ITE Graduation Cert) with click-to-zoom lightbox modals.
- Live external links (Unity Play 3D game, Coursera credential verification links, and IBM SkillsBuild Credly badge verification links).
- All 24 Google Drive links are already wired in so PDFs preview directly inside the modal and PPTX slides/documents open cleanly on Google Drive.

---

## Option B — Best for Full PDF Previews & Slide Downloads

Choose **either** GitHub Pages (recommended) **or** Google Drive links inside the embed file.

### B1. Host on GitHub Pages (Free) & Embed by URL (Recommended)

Hosting the `portfolio/` folder on GitHub Pages enables native in-modal PDF previews and one-click PPTX slide downloads with no manual file linking.

1. Create a new public GitHub repository (e.g., `portfolio`).
2. Upload the **contents** of the `portfolio/` folder (`index.html`, `css/`, `js/`, `assets/`) to the root of the repository.
3. In the repository, go to **Settings** → **Pages**.
4. Under **Build and deployment**, set **Source** to **Deploy from a branch**, choose `main` and `/ (root)`, and click **Save**.
5. Wait ~1–2 minutes for your live URL: `https://<your-username>.github.io/portfolio/`.
6. In **Google Sites**, click **Insert** → **Embed** → **By URL**, paste your GitHub Pages URL, choose **Whole page**, click **Insert**, and resize to full width.

### B2. Keep Single-File Embed + Attach Google Drive Links for PDFs & PPTXs

If you prefer **Option A** (`google-sites-embed.html`) without GitHub Pages:

1. Upload the PDF and PPTX files from `portfolio/assets/poly/` and `portfolio/assets/ite/` to a folder in your **Google Drive**.
2. For each file, right-click → **Share** → **General access** → change to **Anyone with the link (Viewer)** → click **Copy link**.
3. Open `portfolio/google-sites-embed.html` (and `portfolio/js/portfolio-data.js` to keep both in sync), find the matching item inside `window.PORTFOLIO_DATA`, and paste the link into `driveUrl`:
   ```js
   driveUrl: "https://drive.google.com/file/d/YOUR_FILE_ID/view?usp=sharing"
   ```
4. Re-paste the updated `google-sites-embed.html` into Google Sites. PDFs will automatically render inside the preview modal using Google Drive's viewer, and PPTXs will show a direct download/view button.

---

## Before Publishing: Update Your Contact Links

In `portfolio/js/portfolio-data.js` (and inside `window.PORTFOLIO_DATA` in `portfolio/google-sites-embed.html`), replace the placeholder contact details under `profile.contact`:

```js
contact: {
  email: "your.real.email@example.com",
  linkedin: "https://linkedin.com/in/your-real-handle",
  github: "https://github.com/your-real-username"
}
```

---

## Adding New Polytechnic Items in Future Semesters

Your Polytechnic section already has a clean placeholder in **Projects** and active tabs for **Certifications**, **Contributions**, and **Director's List & Honors**.

1. **Add your file** (image `.png`/`.jpg`, `.pdf`, or `.pptx`) to `portfolio/assets/poly/` using a lowercase kebab-case name (e.g. `nyp-web-app-project.png`).
2. **Add an entry** in `portfolio/js/portfolio-data.js` under `sections.poly.tabs` in the matching tab's `items` array (`projects`, `certifications`, `contributions`, or `honors`):

   ```js
   {
     id: "poly-my-new-project",
     title: "Smart Campus Web App",
     issuer: "Nanyang Polytechnic · Web Application Development",
     date: "Oct 2026",
     description: "Full-stack web application built with Python Flask and SQLite for student scheduling.",
     tags: ["Python", "Flask", "HTML/CSS", "SQL"],
     type: "image", // "image" | "pdf" | "pptx" | "link" | "award"
     filePath: "assets/poly/nyp-web-app-project.png",
     externalUrl: "https://github.com/your-username/smart-campus",
     driveUrl: "" // Optional Google Drive share link for PDFs/PPTXs
   }
   ```

3. **Keep `google-sites-embed.html` updated**:
   - For **GitHub Pages (Option B1)**, just commit and push your changes—Google Sites updates automatically!
   - For **Single-file Embed (Option A)**, add the same item object inside `window.PORTFOLIO_DATA` in `google-sites-embed.html` (using a `driveUrl` or external image/demo URL) and re-paste the code into Google Sites.
