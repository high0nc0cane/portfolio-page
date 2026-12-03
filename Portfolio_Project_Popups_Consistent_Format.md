# Portfolio project pop-ups — consistent four-section format

Prepared for Theresa Chua's SIT Information Security portfolio. Use these entries for project **detail pop-ups**, while keeping the website's existing design, animations and project titles unless a title is misleading.

All entries use the exact same headings as the Palo Alto example:

1. Overview
2. What I personally contributed
3. What I learned
4. Tools & Topics

The paragraphs distinguish individual responsibilities from team work. Where an individual task breakdown is not established by the supplied reports, the copy says so.

---

## 1. Digital Forensics & Evidence Analysis

### Overview
My Digital Forensics coursework involved separate simulated investigations and research into forensic examination tools. In a group presentation, we explored a fictional data-exfiltration case using Autopsy. In a separate group examiner report, we reviewed a forensic image using EnCase. My individual open-source tools assignment focused on The Sleuth Kit.

### What I personally contributed
I worked with a teammate on examining digital artefacts and documenting findings in the simulated investigation exercises. Our work considered recovered files, browsing and communication artefacts, timestamps and evidence integrity. Separately, I researched The Sleuth Kit and its functions for file-system examination, metadata analysis and deleted-file recovery. These were different pieces of coursework, not one combined investigation.

### What I learned
I learned that digital forensics involves more than finding an interesting file or event. Evidence needs to be preserved, interpreted in context and documented carefully. Comparing timestamps and artefacts can help reconstruct activity, but conclusions must stay within what the examined evidence actually supports.

### Tools & Topics
Autopsy, EnCase, The Sleuth Kit (TSK), forensic disk images, hash verification, file-system metadata, deleted files, evidence timelines.

**Evidence to add:** Sanitised Autopsy screenshot or timeline; cropped example of the TSK tool analysis; redacted forensic workflow.  
**Accuracy:** Do not describe Autopsy as my individual open-source tools assignment; that individual write-up focused on TSK.

---

## 2. AWS Cloud Monitoring & Notifications

### Overview
Our Cloud Architecture & Technologies team designed an AWS application environment that needed reliable monitoring. My focus was on making infrastructure health and operational events easier to observe through metrics, dashboards, alarms and email notifications.

### What I personally contributed
I worked mainly on Amazon CloudWatch and Amazon SNS. I helped configure CloudWatch monitoring for services such as EC2 Auto Scaling, an Application Load Balancer, RDS and Lambda, and presented selected metrics in a dashboard. I also worked on SNS email notifications and the testing of monitored events. The team report documents an Auto Scaling instance event that successfully generated a notification.

### What I learned
I learned that an AWS environment is not complete simply because its services are running. Monitoring provides visibility into performance and health, while alerts help identify changes that may need attention. I also became more aware of how important it is to test whether a notification workflow actually works.

### Tools & Topics
Amazon CloudWatch, CloudWatch Alarms, CloudWatch Dashboards, Amazon SNS, EC2 Auto Scaling, Application Load Balancer (ALB), Amazon RDS, AWS Lambda, cloud monitoring.

**Evidence to add:** Sanitised CloudWatch dashboard, alarm configuration, or notification screenshot.  
**Accuracy:** Do not claim to have personally configured every infrastructure component in the group assignment.

---

## 3. Cyberattack Simulation & Threat Detection (COTI)

### Overview
Our team built a controlled lab for a simulated e-commerce business and used Splunk to explore how different cyberattacks appear in application and Windows logs. The aim was to connect attack behaviour with indicators that security analysts could investigate.

### What I personally contributed
I was responsible for SQL injection simulations and for SMB enumeration and analysis, including unauthenticated and authenticated access scenarios. I examined relevant web and Windows events in the lab, considered indicators of compromise for both attack types, and contributed to the executive summary. Other attack scenarios in the team project were handled by my teammates.

### What I learned
I learned that demonstrating an attack and detecting it are two different challenges. An effective detection needs relevant log sources and observable signs, such as unusual web requests or failed and successful network logons. The project helped me think about attacks from both an offensive and a defensive perspective.

### Tools & Topics
Splunk SIEM, OWASP Juice Shop, Kali Linux, SQL Injection (SQLi), SMB, Windows Security Event Logs, indicators of compromise (IoCs), security monitoring.

**Evidence to add:** Sanitised Splunk searches or dashboards and lab diagrams.  
**Accuracy:** Do not credit me with teammates' XSS, DoS, directory enumeration or other separate assignments.

---

## 4. Cybersecurity Governance, Risk & Compliance (CGRC)

### Overview
Our group completed a telecommunications-focused academic security assessment. We researched security risks, related them to important information assets and developed policy documents intended to show how an organisation could manage security responsibilities.

### What I personally contributed
I focused on threat identification and prioritisation, the Threats–Vulnerabilities–Assets (TVA) worksheet, and the Enterprise Information Security Policy (EISP) and Issue-Specific Security Policy (ISSP). I examined threat categories, mapped relevant threats and vulnerabilities to critical assets, and contributed to policy requirements covering organisational security and customer data protection.

### What I learned
This project taught me that cybersecurity is also about deciding what matters most and why. A risk assessment has to connect technical threats to the assets and operations they could affect. I also gained a clearer understanding of how security policies turn broad protection goals into requirements that people can follow.

### Tools & Topics
Threat identification, threat prioritisation, TVA mapping, risk assessment, Enterprise Information Security Policy (EISP), Issue-Specific Security Policy (ISSP), security governance.

**Evidence to add:** Sanitised TVA table, simplified risk-prioritisation example, or brief policy excerpt.  
**Accuracy:** Describe this as a school case study, not an assessment commissioned by the real organisation.

---

## 5. Kubernetes Monitoring & Observability

### Overview
For a cloud-native infrastructure project, our team used Kubernetes to run containerised workloads. I focused on monitoring the cluster and its applications so that node, pod and deployment information could be viewed through dashboards.

### What I personally contributed
I worked on the monitoring setup using Prometheus and Grafana, together with node-exporter and kube-state-metrics. I configured and presented dashboard panels for node resources, Kubernetes readiness, available PHP and MySQL deployment replicas, container restarts and persistent-volume status. I also checked monitoring targets and Kubernetes workloads when validating the setup.

### What I learned
I learned that different monitoring tools show different parts of the same environment. Node resource usage does not explain everything about pod or deployment health, and a useful dashboard needs both infrastructure and Kubernetes-specific metrics. This project strengthened my troubleshooting and monitoring skills.

### Tools & Topics
Kubernetes, Prometheus, Grafana, node-exporter, kube-state-metrics, Linux, PromQL, container monitoring, pod health, deployment availability.

**Evidence to add:** Sanitised Grafana dashboard, Prometheus target status, and selected Kubernetes monitoring panels.

---

## 6. Ngee Ann City — City-Building Game

### Overview
Our five-member team developed a city-building game with Python and Flask while applying Scrum practices across several sprints. The project combined software development with planning, testing, team coordination and changes to requirements.

### What I personally contributed
I served as Scrum Master, helping the team organise sprint activities, track work in Jira and carry out sprint reviews and retrospectives. I also worked on game features involving saved progress, user accounts and profiles, visual backgrounds and additional game-mode functionality. These were team-developed features, so I would not describe the entire game as my individual work.

### What I learned
I learned how quickly software requirements can change during development and why clear communication is important when several people are working on related features. The project gave me practical experience balancing implementation work with team coordination and making progress across sprints.

### Tools & Topics
Python, Flask, HTML/CSS, JavaScript, Git, GitHub, Jira, Scrum, Agile development, game state, user accounts.

**Evidence to add:** Game screenshots, Jira sprint board (remove personal data), or a short demonstration video.

---

## 7. Malware Analysis — Static & Dynamic Techniques

### Overview
In a paired coursework assignment, my teammate and I examined a suspicious Windows executable in an isolated lab. We used several analysis approaches to understand the file's characteristics, its observed behaviour and indicators of potentially malicious activity.

### What I personally contributed
I worked with my teammate on the investigation and report, which covered static indicators such as file information, imported functions and strings, as well as dynamic evidence including process, registry and file-system activity. The report also examined reverse-engineering findings. As our report does not divide every task between us, I present this as joint work rather than claiming every analysis step individually.

### What I learned
I learned that a suspicious file cannot be assessed reliably from a filename or one indicator alone. Combining static analysis with observed behaviour provides a more complete picture, while documenting uncertainty matters when interpreting possible downloader or keylogging behaviour.

### Tools & Topics
VirusTotal, PEiD, PEview, Process Monitor, Process Explorer, Regshot, IDA Pro, OllyDbg, static analysis, dynamic analysis, reverse engineering.

**Evidence to add:** Redacted static-analysis view, behaviour summary, or non-operational finding diagram.  
**Safety:** Never publish the sample executable, malicious URLs or instructions for running it.

---

## 8. Web Application Security — Cross-Site Scripting Lab

### Overview
In an individual web application security assignment, I explored stored cross-site scripting (XSS) in a controlled lab. The exercises demonstrated how unsafe handling of user input can affect browser sessions and how application protections can reduce these risks.

### What I personally contributed
I completed exercises involving stored XSS, session-related risks and mitigation concepts. I documented what happened in the lab and examined the protective roles of mechanisms such as CSRF tokens and Content Security Policy (CSP) headers.

### What I learned
I learned how seemingly small input-handling weaknesses can affect user sessions and application behaviour. The exercises also showed me why understanding a vulnerability should lead to learning about defensive design, rather than stopping at a successful demonstration.

### Tools & Topics
Web application penetration testing, Cross-Site Scripting (XSS), session security, CSRF protections, Content Security Policy (CSP), JavaScript, browser developer tools.

**Evidence to add:** Safe, cropped lab screenshots and an XSS-versus-mitigation diagram.  
**Safety:** Do not publish session cookies, working takeover payloads or other people's credentials.

---

## 9. Web Application Security Assessment — Group Coursework

### Overview
In a separate group assignment, we assessed web application security concepts through reconnaissance, authentication and authorisation checks, input-validation testing and review of security configurations. The group documented observations and assigned risk ratings as part of the coursework.

### What I personally contributed
I participated in the group assessment and documentation of test methods and observations. The submitted report covers tools and approaches including Burp Suite, Nmap, Kali Linux and subdomain enumeration. However, it does not clearly allocate every test to me individually, so I would present this as team work until specific tasks are confirmed.

### What I learned
I learned that responsible security testing also involves recording negative results. If a test does not demonstrate an exploitable vulnerability, it should not be reported as a successful compromise. Clear scope, reproducible evidence and careful risk ratings are important to credible findings.

### Tools & Topics
Burp Suite, Nmap, Kali Linux, reconnaissance, authentication and authorisation, input validation, OWASP testing concepts, vulnerability reporting, risk rating.

**Evidence to add:** Sanitised methodology diagram or neutral findings summary.  
**Accuracy:** Do not claim a successful breach or describe this coursework as a commissioned penetration test of a real organisation.

---

## 10. Ethical Hacking — Simulated Internal Network Assessment

### Overview
Our team explored a simulated internal-network penetration-testing scenario in a controlled educational environment. The work examined how an initial workstation compromise can create risks for other networked systems when access controls are weak.

### What I personally contributed
I participated in the team investigation and report covering internal security weaknesses and possible defensive controls. The report includes reconnaissance, lateral movement, privilege escalation and identity-system security topics, but does not provide a reliable breakdown of my individual tasks. I would therefore describe the technical scope as the team's work rather than claiming every step as my own.

### What I learned
This exercise helped me appreciate the importance of defence in depth. Endpoint protection, least privilege, network segmentation and monitoring need to work together because weaknesses in one area can affect the security of the wider environment.

### Tools & Topics
Ethical hacking, simulated internal networks, Active Directory security, lateral movement concepts, privilege management, endpoint protection, defence in depth.

**Evidence to add:** Anonymous lab network diagram or summary of defensive recommendations.  
**Safety:** Do not publish active attack payloads, recovered passwords or persistence scripts.

---

## 11. Weather-Responsive Website

### Overview
Our team developed a weather-themed website using React and Next.js. The project combined frontend design, live weather data and interactive interface components.

### What I personally contributed
I developed the homepage, its CSS styling and a weather-responsive background component. I integrated Singapore weather data using the Fetch API so the visual theme could change according to conditions. I also collaborated on the shared layout, navigation bar and music-player features.

### What I learned
I learned how reusable components, styling and data from an API work together to create an interactive website. Working with shared code also helped me understand the importance of coordinating changes and keeping the interface consistent across pages.

### Tools & Topics
React, Next.js, HTML, CSS, JavaScript, Fetch API, React Hooks, Framer Motion, frontend development, responsive interfaces.

**Evidence to add:** Homepage screenshot, two different weather themes, or an application demo.

---

## 12. Python Farming Game

### Overview
I built a text-based farming game as a programming assignment. The game uses a grid-based farm, crops that take time to grow, an energy system and an in-game economy.

### What I personally contributed
I wrote Python functions to manage player actions and game state, including crop growth, seed purchasing, selling and changing prices. I also implemented file-based save and load functionality so the game could restore progress across sessions.

### What I learned
This assignment helped me improve my confidence with programming logic, functions, loops, dictionaries and file handling. Managing different game states taught me why it is important to organise code clearly and consider how features affect one another.

### Tools & Topics
Python, functions, loops, dictionaries, lists, file I/O, game logic, state management.

**Evidence to add:** A short screen recording or screenshots showing game actions and save/load.

---

## 13. Networking Infrastructure — Practical Coursework

### Overview
My Networking Infrastructure coursework introduced me to how devices communicate across local networks and the internet. It included home-network research and practical exercises involving addressing, routing and traffic analysis.

### What I personally contributed
I completed coursework on home-network devices, fibre broadband and network connectivity, and participated in a group home-network analysis. I also worked through practical exercises on TCP/IP, subnetting, Wireshark traffic analysis, and static and dynamic routing and VLANs in Packet Tracer.

### What I learned
These exercises helped me connect network theory to practical configurations. Understanding addressing, traffic flow and segmentation provides a foundation for recognising where security controls can be placed and how misconfigurations may affect connectivity.

### Tools & Topics
Cisco Packet Tracer, Wireshark, TCP/IP, subnetting, static routing, dynamic routing, VLANs, home networking.

**Evidence to add:** Simplified Packet Tracer diagrams or anonymised Wireshark packet views.  
**Privacy:** Do not publish the real home-network device information or network configuration from the assignment.

---

## 14. AWS Cloud Infrastructure — Individual Coursework (optional separate card)

### Overview
For an individual cloud architecture assignment, I worked on an AWS-hosted application environment using compute, networking, storage and database services. The exercise gave me an early opportunity to understand how different cloud components fit together.

### What I personally contributed
I documented a design using EC2 instances and an Auto Scaling Group, with a Flask application deployed across availability zones. I also worked with S3 storage, DynamoDB and security group settings, recording configuration and scaling evidence as part of the assignment.

### What I learned
I learned that cloud infrastructure design requires thinking about availability, network access, deployment and data storage together. This assignment gave me a foundation that I later built on in AWS security monitoring projects.

### Tools & Topics
AWS EC2, Auto Scaling, VPC, security groups, Amazon S3, DynamoDB, Flask, cloud architecture, availability.

**Evidence to add:** Sanitised architecture diagram and simplified proof of scaling.  
**Accuracy:** Keep this individual assignment separate from the later team AWS CloudWatch/SNS project if both have cards.

---

## Existing Palo Alto Network Security project

Your Palo Alto pop-up already follows the intended format and contains a verified individual contribution statement. **Keep its existing wording** and use it as the styling/format reference for all the entries above.

---

## Requirements for website integration

- Keep the existing modal design, illustration placement, close button, scroll behaviour, animations and responsive layout.
- Render the same headings for each project: **Overview**, **What I personally contributed**, **What I learned**, **Tools & Topics**.
- Use the first-person paragraphs above. Do not replace them with broad generic AI writing.
- For projects lacking individual allocation evidence, use the accurate "I participated in the team..." wording.
- Avoid duplicate project cards when an earlier project has been renamed.
- Do not upload original assignment reports, personal details, hard-coded passwords or unredacted screenshots.
- Preserve existing working project IDs and links.
