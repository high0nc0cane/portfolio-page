# Codex task — separate Work and School Tools, with application icons

Work in my existing `portfolio-page` folder. First inspect `index.html`, `style.css`, `script.js`, and existing `assets/icons/` before editing. **Do not rebuild the website.**

## Goal
Replace the existing "Tools & Technologies" / "Technical Skills" grid with a section containing two clearly differentiated, accessible tabs:

1. **Work Experience** — subdivided into Accenture and PSA International.
2. **School Projects** — subdivided into Cloud & Monitoring, Security Testing & Network Security, Development & Collaboration, Digital Forensics & Malware Analysis.

Use the exact entry names, company groupings, labels, and evidence qualifiers in `tools-data.json` as the content source. `tools-section-preview.html` demonstrates the desired structure and behavior, but **integrate it into the existing site** instead of copying it as a new standalone homepage.

## Critical accuracy requirements
- **Do not credit my Accenture internship with Splunk, Burp Suite, Kali, Palo Alto, AWS, Grafana, or any named security platform unless I explicitly confirm I used it there.** These are supported as school/project tools, not professional internship tools.
- Under Accenture, the existing evidence supports *vulnerability assessment / VAPT-related processes, reporting and remediation follow-up*. Those are workflows, not app brands: display clear neutral SVG icons (shield, file search, checklist) without pretending they are vendor logos.
- PSA includes Windows endpoint support, BitLocker support, DCIM systems, patching, troubleshooting and general endpoint security. The vendor of PSA's DCIM and endpoint-security products is **unknown**: use neutral symbols, not made-up app logos.
- Under School Projects, show the verified named technologies from the JSON registry. The Sleuth Kit/BelkImager were covered in an individual write-up; do not present them as hands-on tools until confirmed.
- The Palo Alto firewall features personally configured in coursework were App-ID, traffic decryption, DoS protection and antivirus/anti-spyware profiles. Do not claim I configured the team VPN.
- Do not overstate proficiency with progress bars or fake experience years.

## Visual requirements
- Keep the site's existing futuristic black + neon-red design and typography.
- Preserve existing navigation, project modals, animation styles, hover effects and responsive behaviour.
- Each software card should have the **real application/logo SVG** centered above a clearly readable name. Where possible source official SVG assets or reputable icon libraries (Devicon / Simple Icons); save verified icons under `assets/icons/tech/` so GitHub Pages works reliably without depending on the CDN at runtime. Follow applicable brand-use requirements.
- The JSON `iconUrl` fields are **candidate** URLs, not proof the asset exists; test every one. Where an icon is absent, use a neutral monochrome Lucide-style SVG matching the section instead of an invented brand logo. Do not show broken images or empty icon boxes.
- On card hover, softly glow red and slightly lift the card; optionally dim sibling cards like the site's existing Skills interaction. Keep keyboard focus visible and respect reduced-motion preferences.
- Work tab should clearly label Accenture and PSA. School tab should group tools by subject areas rather than one unstructured grid.
- Preserve the actual semantic difference between *applications/platforms* and *security practices*.

## Function and accessibility
- Implement as true accessible tabs or two separate sections; if using tabs, maintain `aria-selected`, `aria-controls`, keyboard navigation (Left/Right/Home/End), and hide inactive panels.
- All icons require either accompanying text labels or meaningful alt text; do not rely on color alone.
- Use relative local icon paths for production after downloading and verifying assets.
- Ensure mobile works with two columns and no horizontal overflow.
- Do not change existing content outside the skills/tools section except links necessary for navigation.
- Verify the final site works on GitHub Pages and does not display broken logo images. Report which icons have no official/reliable match and where a neutral SVG was substituted.

## Test
Confirm that the correct entries appear under the correct tab, icon assets load, tab switching works via mouse and keyboard, and no school project technologies are accidentally described as work tools.
