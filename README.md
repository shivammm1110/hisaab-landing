# Hisaab Landing Page

Static, responsive product landing page for the **Hisaab** personal finance & group bill-splitting Android app, matching the app's color system (`#6741C8` Primary, `#E9DFFF` Secondary, `#FAF7FF` Background, `#29213D` Text).

## Structure

- `index.html` — Landing page markup (Hero, visual feature sections, animated GIF showcase, How It Works, Download App banner, FAQ)
- `styles.css` — Responsive stylesheet (`#6741C8` / `#E9DFFF` / `#FAF7FF` / `#29213D` palette)
- `app.js` — Interactive GIF demo tabs, Download App toast/handler, mobile nav, FAQ accordion, scroll reveal
- `config.js` — Central APK download URL, version, and size configuration
- `assets/images/` — App logo + promotional product illustrations
- `assets/gifs/` — Animated UI feature walkthrough GIFs (`split-modes-demo.gif`, `settlement-confirm.gif`, `cashflow-analytics.gif`)
- `downloads/hisaab.apk` — Android release APK (Shorebird `1.0.0+5`, `arm64-v8a`, `23.2 MB`) served directly when users click **Download App**

## Preview Locally

Run any static HTTP server inside `d:\all_flutter_projects\hisaab\landing`:

```powershell
python -m http.server 8080
```

Then open `http://localhost:8080` in your browser and click **Download App**.

## Deploy for Free

Deploy the `landing/` directory directly as a static site on **Vercel**, **Netlify**, **GitHub Pages**, or **Render Static Site** (no build command needed; publish directory is `.` / `landing`).

To update the APK later:
1. Rebuild the release APK in `../flutter` (`flutter build apk --release --split-per-abi`) and replace `downloads/hisaab.apk`, **or**
2. Upload the APK to GitHub Releases and point `downloadUrl` in `config.js` to the release asset URL.
