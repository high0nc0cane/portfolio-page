# Codex task — populate my existing university portfolio (no interview)

**Work in the existing folder open in VS Code, `portfolio/portfolio-page/`. Do not scaffold a new site.** The existing site uses `index.html`, `style.css`, `script.js`, `assets/`, `README.md`, and `.nojekyll`. Inspect them before editing. I am providing `portfolio_content.md`, `PORTFOLIO_READY_COPY.md`, and certificate images in `assets/certificates/`.

**Do NOT interview me section by section.** I have already provided my education history, projects, internship context, certificates, and LinkedIn URL. Fill everything that is supported now. Leave only truly unknown information as source-code TODO comments or an end-of-task checklist. Do not interrupt for questions.

## Preserve the existing site
- Keep the current black/charcoal and neon-red design, futuristic fonts, rounded navigation, image panels, responsive styling and working interactions.
- Maintain existing project-card click-through/modal behavior, certificate previews, smooth scrolling, hover effects, skill-grid highlighting, navigation and mobile layout.
- Keep the current GitHub URL if it is real; retain existing image/icon assets and functional paths.
- Do not overwrite my site with an entirely new template or unnecessarily change its framework.
- Remove freelancer sections/buttons: Services, Hire Me, Download CV, Happy Clients, fake years of professional experience, WhatsApp and personal address.

## Content to populate
Read `PORTFOLIO_READY_COPY.md` for polished **first-person copy for every section**, and `portfolio_content.md` for underlying credential metadata, project attribution, evidence limitations and detailed notes. Use the ready copy as the default public-facing text, editing for length to fit card designs without changing claims.

**Navigation order:** Home, About, Education, Projects, Experience, Skills, Achievements, Contact.

**Name:** Theresa Chua; formal name when relevant: Chua Xiang Qi Theresa.

**Education (three items):** CHIJ St. Theresa's Convent, 2018–2021; ITE College West, Higher Nitec in Cyber & Network Security, Apr 2022–Mar 2024, GPA 3.762, Certificate of Merit, four Distinction modules; Ngee Ann Polytechnic, Diploma in Cybersecurity & Digital Forensics, Apr 2024–Present, NP Year 1 Sem 1 Director's List, Minor in Global Readiness. NP diploma not yet conferred. Do not show an outdated NP GPA as current.

**Projects (at least four):** AWS Cloud Infrastructure & Security; Kubernetes Monitoring & Observability; Ngee Ann City 2D game; Digital Forensics with Autopsy. For **each**, update the short card AND its detailed modal with Overview, My Contribution, Tools, What I Learned. Build from supplied first-person copy. There is no confirmed project screenshot/link for each in this pack: do not invent them or make nonfunctional clickable elements. Existing genuine links/screenshots in site may be reused. You may show optional verified projects only if current project data supports them.

**Internships:** Accenture Security Analyst Intern, 7 Sep 2026–Present (scheduled end 22 Jan 2027); PSA International IT Infrastructure Intern, Apr–Aug 2023. Use general, public-safe first-person descriptions from the copy file. No confidential client data, internal reports or vulnerability details.

**Skills:** Use actual technologies in ready copy, grouped by cloud, monitoring, security, development and collaboration. No fabricated percentages or 'expert' labels.

**Certificates and achievements:** Use the EXACT existing image paths in `PORTFOLIO_READY_COPY.md` and corresponding titles/categories. In particular add the two new ITE images if absent from current source tree: `ite-certificate-of-merit-2024.webp` and `ite-higher-nitec-cyber-network-security.webp`. Keep NP Director's List prominent. Badge/award/course participation categories must be correct. Clicking entries should show readable large images and any verified link. Credentials with verification URLs should use only the URLs explicitly given in source.

**Contact:** LinkedIn URL is `https://www.linkedin.com/in/xiang-qi-theresa/`. Make it work in hero and Contact (new tab with rel noopener noreferrer). Preserve actual existing GitHub link. Email is unknown unless an authentic address is already in source; don't invent. No pretend form or nonworking links.

## Quality/safety rules
1. Do not infer diploma graduation, AWS professional certification or completed Accenture internship.
2. Do not claim the user personally built entire team projects. Preserve personal-vs-team attribution.
3. Some project and additional award details are from the owner's publicly indexed LinkedIn profile; preserve them cautiously and do not invent additional results.
4. Do not include NRIC/FIN, school student numbers, academic transcripts, N/O-Level result slips, personal address, phone number or confidential employer info. Check public assets and metadata for identifying information before committing.
5. Some certificate images include names/credential numbers; use only the owner-provided approved assets, and identify any image requiring manual privacy review before publishing.
6. Keep internal navigation anchors and file paths relative and compatible with GitHub Pages, including if the site is deployed from a subfolder.
7. Preserve responsive hover/focus states and prefers-reduced-motion support.
8. If an asset exists with a different exact filename, match it to the existing file; do not break references by guessing filename or casing. Inspect files on disk.

## Execute, do not only advise
- Edit the existing `index.html`, `style.css`, and `script.js` as required.
- Ensure project details and achievements are populated (not TODO placeholders where provided data is sufficient).
- Verify all asset paths, event handlers, modal buttons, navigation links and responsive behavior.
- If available, run any existing tests/build checks; otherwise do a local static-file check.
- Summarise files changed, what you added, and a **short list only of missing user-provided items** (e.g. approved project screenshots, actual GitHub URL if absent, professional email, profile photo, unverified dates).
- **Don't ask me to repeat information present in the supplied content files.**
