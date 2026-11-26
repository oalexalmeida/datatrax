# Datatrax — Fox Canada E&I Operations Suite

Single-file web application for Fox Canada E&I production scheduling (**Prowl**), Shop TV (**Blaster**), Work Orders (**Metroplex**), BOMs (**Perceptor / Vector Sigma**), Quality/NCR (**Ratchet**), and Google Apps Script cloud sync.

## Quick Deploy to GitHub Pages

1. Create a new repository on [GitHub](https://github.com/new) (e.g. `datatrax`).
2. Upload the contents of this folder (`index.html`, `README.md`, `.gitignore`, `gas/Code.gs`) via **Add file → Upload files** (or push via `git`).
3. Go to **Settings → Pages**:
   - **Source:** `Deploy from a branch`
   - **Branch:** `main` / `/ (root)` → **Save**
4. Your live app will be available at `https://<your-username>.github.io/datatrax/`.
5. *(Optional)* In Google Sites, use **Embed → By URL** once with your GitHub Pages URL. Future updates only require replacing `index.html` in GitHub.

## Cloud Sync & Emergency Kill Switch (`gas/Code.gs`)

- Your deployed Google Apps Script `/exec` URL is already pre-configured in `index.html`.
- In [script.google.com](https://script.google.com), deploy `gas/Code.gs` as a **Web app** (**Execute as:** `Me`, **Who has access:** `Anyone`).
- Remote Kill / Restore URLs: append `?kill=1&key=FOX2026` or `?restore=1&key=FOX2026` to your `/exec` URL.
