# Valentine Vite App

Run locally:

```bash
cd valentine-vite
npm install
npm run dev
# open http://localhost:5173
```

This folder contains a small Vite + React app with the same interactive UX as the demo.

Notes:
- The app plays a short chime when you click "Yes".
- The "No" button will move on hover/focus but stay within the button area for consistent UX.

Deploying to GitHub Pages
------------------------

1. Create a GitHub repo (on github.com) and note the SSH or HTTPS repo URL.
2. From this repository root, push to GitHub and trigger the workflow:

```bash
# set branch name to main (optional)
git branch -M main
# add remote (replace URL)
git remote add origin git@github.com:YOUR_USERNAME/YOUR_REPO.git
git push -u origin main
```

The added GitHub Actions workflow will build the Vite app and deploy the `dist` to GitHub Pages automatically on push to `main` (or `master`).

If you prefer manual deploy, you can run `npm run build` and push the contents of `valentine-vite/dist` to a `gh-pages` branch using a deploy tool.
