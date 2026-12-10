# Theresa Chua — University Application Portfolio

A responsive academic portfolio built with HTML, CSS and vanilla JavaScript. Its warm orange-and-rose palette, bold dark outlines and card-based layouts are adapted from the visual reference while keeping the content and assets specific to Theresa. No build, backend, API keys or paid services required. Designed for GitHub Pages.

## Run in VS Code

1. Open this `portfolio-page` folder in VS Code.
2. Install the **Live Server** extension by Ritwick Dey.
3. Right-click `index.html` and choose **Open with Live Server**.
4. Check desktop and mobile widths. Test menu links, project and credential dialogs, Escape to close, Tab navigation, skill highlighting, and the back-to-top link.

You can also open `index.html` directly in a modern browser. Google Fonts is optional; local fallback fonts work offline.

## Files

- `index.html`: sections, navigation, project/skill/credential cards and contact links.
- `style.css`: colours, responsive layouts, hover effects, animations and reduced-motion support.
- `script.js`: project and credential details, active navigation, mobile menu, scroll reveals and dialogs.
- `assets/images/`: original SVG illustrations and your future project/profile images.
- `assets/icons/`: original initials favicon.
- `assets/certificates/`: place sanitised credential images here.

The design follows the supplied portfolio reference and uses original styling, illustrations and personal content.

## Customise content

Search `index.html` for square brackets, `to be added`, `to confirm`, `placeholder`, `editable`, and `Not yet verified`. Replace these with accurate information before submitting to universities. Internship dates, responsibilities, reflections and academic history require your input. Keep company and client information confidential.

Project summaries, skill entries and credential suggestions come from the brief; they do not independently verify experience or awards. Remove any entry you cannot support. No proficiency percentages or invented outcomes are included.

Edit the `projects` and `credentials` arrays at the top of `script.js` as well as the corresponding cards in `index.html`. The array order matches the `data-project` and `data-credential` indices. The project modal currently provides a structured write-up template: replace each bracketed prompt with your actual objective, contribution, implementation, challenges and lessons learned. Static modal markup in this file is trusted author content; do not insert untrusted visitor content using `innerHTML`.

Confirm the official credential type. Course completion certificates and training badges must not be presented as professional certifications. Update the visible card and modal status together.

### Profile photo

Place a photo at `assets/images/profile.webp`. Replace the contents of `.portrait` with an image:

```html
<img src="./assets/images/profile.webp" alt="Portrait of Theresa Chua" width="600" height="800" loading="lazy">
```

Add `.portrait img { width:100%; height:100%; object-fit:cover; border-radius:12px; }` to `style.css`. Adjust the container height to suit your photo.

### Project screenshots and repository links

1. Export sanitised screenshots as WebP or JPG, ideally under 250 KB each and around 1200 pixels wide.
2. Save them in `assets/images/` using simple names such as `aws-network.webp`.
3. Replace the relevant project thumbnail `src` in `index.html`, update its dimensions and descriptive `alt`, and remove its `ILLUSTRATIVE VISUAL` label only when it shows actual work.
4. Update the corresponding modal image path in `script.js`. Add more screenshot `<img>` elements with meaningful alt text as needed.
5. Add a real repository anchor beside the View Details button or in the modal. Example:

```html
<a href="https://github.com/YOUR-USERNAME/YOUR-REPOSITORY" target="_blank" rel="noopener noreferrer">GitHub Repository ↗</a>
```

The supplied thumbnails are original illustrative SVGs, not screenshots or evidence of completed work.

### Credential images and verification

Place sanitised images in `assets/certificates/`. In the credential modal markup in `script.js`, replace `.certificate-placeholder` with an image, for example:

```html
<img class="dialog-image" src="./assets/certificates/networking.webp" alt="Networking Essentials course completion certificate" loading="lazy">
<a href="YOUR-OFFICIAL-VERIFICATION-URL" target="_blank" rel="noopener noreferrer">Verify credential ↗</a>
```

Add an image or badge to the corresponding card in `index.html` if desired. Never include identity numbers, private access tokens or restricted information.

### Contact details

The GitHub profile is linked. Email and LinkedIn are intentionally unlinked placeholders. Replace their `.contact-link` divs with anchors using your actual `mailto:your-professional-address` and LinkedIn URL. Do not publish a made-up address. There is no contact form and no simulated message delivery.

## GitHub Pages deployment

From PowerShell in this folder:

```powershell
git status
git add index.html style.css script.js assets README.md .nojekyll
git commit -m "Build interactive university application portfolio"
git push origin main
```

If there are no changes to commit, continue with the push. Use your actual branch name if different from `main`. If no remote exists, create a GitHub repository first, then use `git remote add origin https://github.com/YOUR-USERNAME/YOUR-REPOSITORY.git`.

1. Open your repository on GitHub.
2. Go to **Settings → Pages**.
3. Under **Build and deployment**, set **Source** to **Deploy from a branch**.
4. Choose **main** and **/ (root)**, then **Save**.
5. Check the **Actions** tab for a successful Pages deployment.
6. Open the URL displayed on the Pages settings screen.

For `high0nc0cane/portfolio-page`, the expected address is `https://high0nc0cane.github.io/portfolio-page/`. Relative asset paths support this subdirectory. Keep `.nojekyll` in the repository. Future pushes to the selected branch update the website.

Official guide: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Accessibility and browser checks

Uses semantic sections, a skip link, visible keyboard focus, native modal dialogs with focus containment, Escape and close buttons, focus restoration, a labelled mobile menu and reduced-motion CSS. Skill cards support hover, keyboard focus, and tap selection. Use current Chrome, Edge, Safari or Firefox. Test across browsers before your admissions submission.
