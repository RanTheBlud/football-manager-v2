# How to run this on GitHub Pages

1. Create a new GitHub repository.
2. Upload the files inside this `fizerr-football-manager` folder. Make sure `package.json`, `src`, `index.html`, and `.github/workflows/deploy.yml` are at the top level of the repository.
3. Go to Settings → Pages.
4. Under Build and deployment, set Source to **GitHub Actions**.
5. Go to the Actions tab and wait for **Deploy Football Manager to GitHub Pages** to finish.
6. Open the Pages link that GitHub gives you.

If the site is blank, check that the repo uses the `main` branch and that all files are at the repo root, not inside an extra nested folder.
