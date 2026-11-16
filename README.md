# Cybersecurity portfolio

A responsive, build-free portfolio for Theresa Chua. Uses plain HTML, CSS, and an original SVG illustration. No dependencies, external fonts, or JavaScript required.

## Preview

Open `index.html` in a browser, or use VS Code's Live Server extension.

## Make it yours

- Edit the introduction and About section in `index.html`.
- Replace the three clearly marked example projects with your own work, evidence, and repository or write-up links. Remove their example labels only when the real content is in place.
- Update the areas of interest to reflect your actual interests. These are not proficiency claims.
- The GitHub links use this repository's owner, `high0nc0cane`. Add your email, LinkedIn, and resume links when ready.
- Change colors and spacing in `style.css`.

## Publish on GitHub Pages

From a terminal inside this `portfolio-page` repository:

```powershell
git add index.html style.css favicon.svg .nojekyll README.md
git commit -m "Add cybersecurity portfolio"
git push origin main
```

If your branch has a different name, use that name instead of `main`.

1. Open https://github.com/high0nc0cane/portfolio-page/settings/pages
2. Under **Build and deployment**, choose **Deploy from a branch**.
3. Select **main** (or the branch you pushed) and **/ (root)**, then **Save**.
4. Wait for the Pages deployment to complete. GitHub will show the published link.

Expected URL after successful deployment: https://high0nc0cane.github.io/portfolio-page/

Assets use relative paths so they work under the repository's `/portfolio-page/` URL. `.nojekyll` disables unnecessary Jekyll processing.

Publishing guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
