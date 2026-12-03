# Additional Portfolio Copy — Networking, Cybersecurity & Coding

**For:** Theresa Chua — application portfolio for SIT Information Security  
**Purpose:** Add these entries to the existing website; preserve the existing design and interactive project pop-ups.  
**Source basis:** The user's uploaded 2024/25 and 2025/26 coursework, project reports, a coding reflection and Python source file.  
**Scope:** These are educational projects. Do not describe academic exercises as commercial security engagements or claim personal ownership of every team contribution.

## 1. Palo Alto Network Security & Firewall Policies

**Module:** Network Security | **Period:** Year 2, 2025/26 (Semester 3) | **Type:** Team lab / my responsibilities identified in the report's contribution appendix

**Short project card**

In a team network security project, I configured Palo Alto firewall features for a simulated Singapore–Kuala Lumpur office network. My work focused on application identification, traffic decryption, DoS protection and threat-prevention profiles.

**Detailed pop-up — Overview**

Our team worked on securing a simulated organisation with offices in Singapore and Kuala Lumpur. The project explored how next-generation firewalls can control applications, inspect traffic and enforce different security requirements across a network.

**What I personally contributed**

I configured App-ID policies to identify and manage application traffic at both offices. I also worked on traffic-decryption policies, including exceptions for banking websites, configured DoS protection, and set up antivirus and anti-spyware profiles. The team report distinguishes these responsibilities from another teammate's site-to-site VPN configuration.

**What I learned**

This project helped me understand that firewall rules are not only about opening and closing ports. Application visibility, appropriate decryption exceptions and threat-prevention controls all affect how security policies balance protection with legitimate access.

**Tools / tags:** Palo Alto Networks NGFW, App-ID, Security Policies, Traffic Decryption, DoS Protection, Threat Prevention  
**Evidence to add:** Redacted App-ID policy screenshot, redacted decryption-policy settings, redacted DoS/antivirus profile screenshots.  
**Do not include:** Internal IPs, live credentials, actual employer network information, or a claim that I personally configured the VPN.

---

## 2. Malware Analysis — Static and Dynamic Techniques

**Module:** Malware Analysis Tools & Techniques (MATT) | **Period:** Year 2, 2025 | **Type:** Paired academic analysis (individual responsibilities not itemised in the submitted report)

**Short project card**

I worked with a teammate on analysing a suspicious Windows executable through static and dynamic techniques in an isolated lab. We examined its structure and behaviour to understand potential downloader, keylogging and evasion characteristics.

**Detailed pop-up — Overview**

For our malware analysis assignment, my teammate and I investigated a suspicious executable in a controlled virtual laboratory. The report covered file metadata and imports, strings, runtime process activity, registry and file-system changes, and the use of reverse-engineering tools.

**What the team investigated**

We used static-analysis and behavioural-analysis approaches to assess the sample, including tools such as VirusTotal, PEiD/PEview, Process Monitor, Process Explorer, Regshot and IDA Pro. Our report discussed a likely downloader with keylogging-related indicators and how dynamic API resolution and obfuscation complicate analysis. I would present this as joint investigative work because the submitted report does not divide every task between us.

**What I learned**

I learned why static indicators and observed runtime behaviour need to be considered together. One clue on its own does not establish what a suspicious program does; analysts need to compare evidence and describe uncertainty carefully.

**Tools / tags:** Static Analysis, Dynamic Analysis, Virtual Machines, Process Monitor, VirusTotal, IDA Pro  
**Evidence to add:** Sanitised screenshots of static-analysis metadata, process activity or a non-operational findings summary.  
**Do not include:** The malicious executable, sample download links, execution instructions, or live malicious infrastructure.

---

## 3. Web Application Security — XSS and Secure Browser Controls

**Module:** Web Application Pen-testing | **Period:** Year 2, 2025/26 | **Type:** Individual coursework exercises in a provided lab

**Short project card**

I explored stored cross-site scripting, session-security risks and browser-side mitigations through web application security lab exercises, improving my understanding of how insecure input handling can affect users.

**Detailed pop-up — Overview**

In a web application security assignment, I investigated stored cross-site scripting (XSS) and its effects in a controlled lab. The coursework explored how scripts placed in user-controlled content can affect other visitors, and why browser and application defences matter.

**What I worked on**

I documented XSS behaviour and investigated security concepts involving session cookies, cross-site request forgery (CSRF) tokens and Content Security Policy (CSP) headers. I used the lab exercises to relate vulnerabilities to protective measures rather than treating a proof of concept as the final goal.

**What I learned**

This helped me see how small application-design decisions, such as treating untrusted input safely and protecting session data, can affect an entire web application. It also highlighted why secure development and testing need to work together.

**Tools / tags:** Web Application Security, XSS, CSRF, Content Security Policy, Browser Security  
**Evidence to add:** Redacted lab screenshot, a safe high-level input-to-output diagram or a table explaining the mitigations.  
**Do not include:** Session cookies, account-takeover payloads, stolen tokens or copy-paste exploitation instructions.

**Related team assessment (optional, separate):** A separate web application penetration-testing group report describes reconnaissance, authentication checks, input-validation tests and risk-rating concepts. It reported no exploitable high/medium findings and one low-severity information-disclosure observation. Do not present the team report as a real commissioned engagement or imply that a third-party public service authorised testing without evidence.

---

## 4. Ethical Hacking — Simulated Internal Network Assessment

**Module:** Ethical Hacking | **Period:** Year 2, 2025/26 | **Type:** Group assignment in a controlled school lab; personal task allocation not confirmed in the available report

**Short project card**

In a group ethical-hacking lab, we studied how a compromised endpoint can expose weaknesses across an internal network and explored defensive recommendations such as least privilege, segmentation and endpoint protection.

**Detailed pop-up — Overview**

Our group documented a simulated internal-network penetration-testing scenario in an isolated educational environment. The exercise followed a multi-stage compromise scenario to examine how weaknesses in endpoints, file-sharing and identity infrastructure could create wider risk.

**What the team covered**

The report examined reconnaissance, lateral movement, privilege escalation, Active Directory-related risks, and recommended countermeasures. Because the document does not establish my individual task allocation, I describe this accurately as team work rather than claiming every technical step as my own.

**What I learned**

The exercise helped me appreciate the importance of defence in depth. A single compromised endpoint can have wider consequences when identity, access and network controls are weak.

**Tools / tags:** Ethical Hacking, Internal Network Security, Active Directory, Least Privilege, Network Segmentation  
**Evidence to add:** High-level anonymised lab network diagram and a summary of the defensive recommendations.  
**Do not include:** Payloads, credential dumps, persistence recipes, live endpoints or scripts that would enable replication of the attack chain.

---

## 5. Weather-Responsive Website

**Module:** Client-Side Scripting | **Period:** Year 1, 2024/25 Semester 2 | **Type:** Team website; specific personal contributions documented in an individual reflection

**Short project card**

I developed the homepage, its CSS styling and a weather-responsive visual theme for a group website built with React and Next.js. The project gave me hands-on experience with frontend development, animations and API-driven interfaces.

**Detailed pop-up — Overview**

Our team created a weather-themed website using React and Next.js. The site included navigation and weather-related interface components, with live weather information retrieved from a Singapore public-data API.

**What I personally contributed**

I worked individually on the homepage, its CSS styling and a weather-based background component. I used React/Next.js concepts and a Fetch API integration to adapt the homepage's appearance to weather conditions. I also helped with the shared navigation bar, page layout and music-player features.

**What I learned**

This project taught me how CSS and component-based frontend code work together. It also introduced me to handling external data, managing UI state and coordinating shared components with teammates. Building software helped me appreciate why understanding application behaviour is valuable even when my long-term interest is cybersecurity.

**Tools / tags:** React, Next.js, CSS, JavaScript, Fetch API, Framer Motion, Frontend Development  
**Evidence to add:** Homepage screenshot, weather-based theme states, mobile view, GitHub repository if available.  
**Accuracy note:** This was not only a static CSS webpage; the reflection documents a React/Next.js project with API integration. Do not claim that I alone built the entire site.

---

## 6. Python Farming Game

**Module:** Programming coursework | **Period:** Date to confirm if displayed | **Type:** Individual Python source file provided

**Short project card**

I programmed a text-based farming game in Python with a grid-based farm, crop growth, an in-game economy, and save/load functionality. It helped me practise program structure, functions and state management.

**Detailed pop-up — Overview**

I built a command-line farming game where the player manages energy and money, purchases seeds, plants and harvests crops, and tries to meet a financial goal over a fixed number of in-game days.

**What I coded**

The source file includes a five-by-five farm grid, movement and planting functions, crop-growth timers, changing crop prices, seed purchases, energy tracking and game-over rules. I also implemented save/load functionality so game progress can be written to a file and restored.

**What I learned**

This project strengthened my fundamentals in Python, including breaking a program into functions, tracking shared game state and handling different user choices. It was also a practical introduction to debugging logic across features that depend on one another.

**Tools / tags:** Python, Functions, Data Structures, File I/O, Program Logic, State Management  
**Evidence to add:** Redacted terminal gameplay screenshot and a public repository containing only safe project files.  
**Accuracy note:** This is a text-based program, not a graphical game or web application. Its dates and assessment result are not established by the source file.

---

## 7. Networking Infrastructure — Labs and Practical Skills

**Module:** Networking Infrastructure | **Period:** Year 1, 2024/25 Semester 2 | **Type:** Individual and team activities plus practical submissions

**Use as a Skills/Practical Coursework panel rather than a major featured project.**

**Short description**

Through networking coursework, I explored home and enterprise network fundamentals, analysed TCP/IP traffic with Wireshark, practised subnetting, and used Cisco Packet Tracer for routing and VLAN exercises.

**Detailed optional description**

My Year 1 practical activities covered home-network layouts, fibre broadband connections, TCP/IP, Wireshark analysis, IP subnetting, static and dynamic routing, and basic VLAN configuration using Cisco Packet Tracer. In a team report, we also studied IP addressing, router settings and how remote server access could be designed. These exercises strengthened the networking foundations I later applied in network security and cloud projects.

**Tools / tags:** TCP/IP, Wireshark, IP Subnetting, Cisco Packet Tracer, Static Routing, Dynamic Routing, VLANs, Network Design  
**Evidence to add:** Generic or sanitised Packet Tracer topology screenshot, anonymised Wireshark packet view, short lab summary.  
**Do not include:** Your real household network diagram, router model, home/WAN addresses, Wi-Fi settings, family devices, or ISP account details.

---

## Suggested addition to the About Me paragraph

Alongside cybersecurity, I have also worked on programming and frontend development projects. Building a Python game and contributing to a weather-responsive website helped me become more comfortable with the way software is structured and how different components interact. I see this as useful preparation for Information Security because understanding how systems and applications are built is important when learning how to protect them.

## Skills page — specific additions or corrections

- **Network security:** Palo Alto NGFW, App-ID, traffic decryption concepts, DoS protection, antivirus/anti-spyware policies (supported by personal contribution appendix).
- **Networking:** TCP/IP, subnetting, packet analysis with Wireshark, Cisco Packet Tracer, static/dynamic routing exercises, introductory VLAN configuration.
- **Security analysis:** Static/dynamic malware analysis in a group lab; XSS/CSRF/CSP security concepts in coursework; internal-network security assessment in a group lab.
- **Frontend:** HTML/CSS/JavaScript concepts, React, Next.js, Framer Motion, Fetch API (based on your individual reflection and group project).
- **Programming:** Python functions, dictionaries/lists, loops, file I/O, text-based application state handling (verified in the supplied `.py` source).

Describe these as **tools used or topics studied**, not professional expertise. Do not invent skill percentages.

## How to prioritise these on the site

**Featured:** COTI/Splunk; AWS CloudWatch/SNS; Palo Alto network security; CGRC risk/policy; malware analysis; digital forensics.  
**More Projects / Other Technical Work:** Kubernetes monitoring; Ethical Hacking; Web Application Security; Ngee Ann City; weather-responsive website; Python farming game.  
**Skills and coursework rather than a separate card:** home-network research, Wireshark, Packet Tracer routing and VLAN practicals.

## Public GitHub Pages checklist

1. These sources include student numbers, teammate information, possible home-network details, malicious sample links and detailed attack procedures. **Do not copy the original reports into the public site or repository.**
2. Avoid publishing exploitable details, passwords, session tokens, sensitive infrastructure information or unverified vulnerabilities involving real services.
3. Only include **sanitised screenshots that you have permission to share**; a report being marked "non-sensitive" does not automatically mean it is authorised for public distribution.
4. Clearly distinguish team projects from independently developed components.
5. Do not fabricate grades, personal responsibilities, repo URLs, performance numbers or deployment claims.
