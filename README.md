# Creative Studio Portfolio — Setup Guide

## Folder Structure
```
portfolio/
├── index.html          ← Homepage
├── css/
│   └── main.css        ← All styles
├── js/
│   ├── main.js         ← Cursor, nav, animations
│   └── gallery-loader.js ← Reads files from admin → shows on pages
├── pages/
│   ├── graphics.html   ← Graphics design portfolio
│   ├── webdev.html     ← Web development portfolio
│   └── film.html       ← Film & motion portfolio
└── admin/
    └── panel.html      ← Admin upload/organise panel
```

## How to Use

### 1. Open the site
Open `index.html` in a browser (works without a server).

### 2. Admin Panel
Go to `admin/panel.html` or click "Admin Panel" in the nav.

- **Upload Files** — choose category (Graphics / Web Dev / Film), add tags, then drag-drop or click to upload
- **All Files** — view/manage every uploaded file
- **Graphics / Web Dev / Film tabs** — category-specific file manager
- **Dashboard** — stats overview and recent uploads

### 3. Managing Files
- **Right-click** any file for: Preview, Rename, Move to Category, Delete
- **View toggle** — switch between list and thumbnail grid
- **Search** — filter files by name or tag
- **Sort** — newest, oldest, name, size

### 4. Files Auto-Appear on Portfolio Pages
Once uploaded in admin, files automatically show on the matching portfolio page:
- Graphics uploads → `pages/graphics.html` gallery & strip
- Web Dev uploads → `pages/webdev.html` screenshots & video demos
- Film uploads → `pages/film.html` film strip, video grid & showreel

**Tip:** Upload a film video tagged "showreel" — it will play as the main showreel on the Film page.

## Customization

### Your Name/Brand
Find and replace "STUDIO" in all HTML files with your studio name.

### Awards (film.html)
Edit the `.award-card` divs in `pages/film.html` with your real awards.

### Tech Stack (webdev.html)
Edit the `.tech-list` sections in `pages/webdev.html`.

### Colors
Edit CSS variables in `css/main.css`:
- `--gold`: accent color (default: #c9a84c)
- `--black`: background (default: #080808)

## Storage
Files are stored in **localStorage** in the browser. They persist across page refreshes but are local to the device/browser. For a live site, replace the localStorage logic in `admin/panel.html` and `js/gallery-loader.js` with a real backend (Supabase, Firebase, etc.).

## Browsers
Works in all modern browsers. Custom cursor only shows on desktop.
