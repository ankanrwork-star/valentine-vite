# Be My Valentine — small React page

Open `index.html` in a browser (or serve the folder) to run the playful Valentine page.

Quick local serve (from this folder):

```bash
python3 -m http.server 8000
# then open http://localhost:8000/index.html
```

Notes:
- The "No" button avoids clicks by moving away on hover/touch and stays inside the button area.
- Clicking "Yes" plays a short chime and spawns hearts.

To publish to GitHub Pages from this repo root (deploys the Vite app):

```bash
# from repo root
git branch -M main
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

After pushing, the workflow in `valentine-vite/.github/workflows/deploy-pages.yml` will run and publish the built site to GitHub Pages.
