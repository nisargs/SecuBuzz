import type { NewsBrief, NewsCategory } from '../types/news';

export const newsCategories: NewsCategory[] = [
  'Breach',
  'Ransomware',
  'CVE',
  'Vulnerability',
  'Nation State',
  'General'
];

export const news: NewsBrief[] = [
  {
    "slug": "legion-security-launches-ai-driven-security-workfo-b8bd5605",
    "title": "Legion Security Launches AI-Driven Security Workforce",
    "summary": "Legion Security announced the Legion Agentic Security Workforce, an AI-driven system automating security processes across an organization. The agents integrate with tools and signals, using shared knowledge to conduct investigation, response, extending coverage from alert triage to exposure management. Deploying the workforce connects agents to the enterprise security stack, after which continuous learning improves accuracy and reduces manual effort.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/legion-agentic-security-workforce/",
    "publishedAt": "2026-12-08T13:38:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "legion-security-launches-ai-driven-security-workfo",
      "article-b8bd5605",
      "b8bd5605",
      "legion-security-launches-ai-driven-security-workfo-73c783",
      "legion-security-launches-ai-driven-security-workforce"
    ]
  },
  {
    "slug": "datavisor-launches-agentic-detection-for-banks-bebd089e",
    "title": "DataVisor Launches Agentic Detection for Banks",
    "summary": "DataVisor introduced Agentic Detection, a feature that identifies when an AI agent operates in a digital session and its identity. The signals feed into DataVisor’s real-time engine, letting banks set policies and decide actions before the event completes. Deploying Agentic Detection involves integrating the module with existing monitoring tools, enabling banks to enforce real-time controls on AI activity.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/datavisor-agentic-detection/",
    "publishedAt": "2026-12-08T13:29:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "datavisor-launches-agentic-detection-for-banks",
      "article-bebd089e",
      "bebd089e",
      "datavisor-launches-agentic-detection-for-banks-50e70d"
    ]
  },
  {
    "slug": "hashicorp-limits-releases-after-bot-account-breach-83ccd644",
    "title": "HashiCorp Limits Releases After Bot Account Breach",
    "summary": "HashiCorp restricted releases after attackers abused two bot accounts to steal secrets, including credentials that could sign and ship releases. The breach exposed privileged credentials that could tamper release integrity, risking malicious code distribution to users. HashiCorp revoked compromised credentials, tightened bot controls, and urged customers to verify release signatures and monitor anomalous activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/hashicorp-restricts-software-releases-following-cyberattack/",
    "publishedAt": "2026-12-08T13:29:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hashicorp-limits-releases-after-bot-account-breach",
      "article-83ccd644",
      "83ccd644",
      "hashicorp-limits-releases-after-bot-account-breach-1cab6a"
    ]
  },
  {
    "slug": "uk-sets-date-for-under-16-social-media-ban-f1f6e535",
    "title": "UK Sets Date for Under-16 Social Media Ban",
    "summary": "The United Kingdom has announced a specific date for implementing an under-16 social media ban, targeting platforms accessible to minors. The advisory raises concerns about whether the ban will effectively protect children and what implications it will have for broader internet users. Stakeholders are evaluating the policy’s potential impact on user safety, platform compliance, and the overall digital ecosystem.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/privacy/2026/12/uks-under-16-social-media-ban-which-sites-will-it-cover-and-will-kids-be-safer",
    "publishedAt": "2026-12-08T12:31:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-sets-date-for-under-16-social-media-ban",
      "article-f1f6e535",
      "f1f6e535",
      "uk-sets-date-for-under-16-social-media-ban-586c62"
    ]
  },
  {
    "slug": "fortra-revokes-cobalt-strike-licenses-after-incide-807c4887",
    "title": "Fortra Revokes Cobalt Strike Licenses After Incident",
    "summary": "Fortra revoked all existing Cobalt Strike license keys and is reissuing them after a security incident that surfaced last week. The company disabled its Cobalt Strike download server on November 30, 2026, after detecting an AI-driven event and anomalous activity. Users should verify license status, apply vendor updates, and monitor for further anomalies to maintain security.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/cobalt-strike-license-revoked-security-incident/",
    "publishedAt": "2026-12-08T12:29:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortra-revokes-cobalt-strike-licenses-after-incide",
      "article-807c4887",
      "807c4887",
      "fortra-revokes-cobalt-strike-licenses-after-incide-36beee",
      "fortra-revokes-cobalt-strike-licenses-after-incident"
    ]
  },
  {
    "slug": "apple-daemons-build-user-graph-for-llm-retrieval-8528e9b6",
    "title": "Apple Daemons Build User Graph for LLM Retrieval",
    "summary": "Apple Mac devices deploy daemons that compile a graph of user and contact data. The graph aggregates contacts, calendar, photos, messages, mail, location, screen time, and behavioral signals, stored locally and queryable by LLMs, raising privacy concerns. No vendor patch is required; users can review privacy settings and limit data sharing, while security teams should monitor for unauthorized data exfiltration.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/what-apple-knows-about-its-users.html",
    "publishedAt": "2026-12-08T12:07:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-daemons-build-user-graph-for-llm-retrieval",
      "article-8528e9b6",
      "8528e9b6",
      "apple-daemons-build-user-graph-for-llm-retrieval-3160a0"
    ]
  },
  {
    "slug": "31-cybersecurity-deals-announced-in-november-2026-54c4f15b",
    "title": "31 Cybersecurity Deals Announced in November 2026",
    "summary": "The cybersecurity sector saw 31 mergers and acquisitions announced in November 2026, involving CrowdStrike, Palo Alto Networks, IBM, Cogent, and Cohere. These deals reflect consolidation aimed at expanding threat intelligence, cloud security, and AI capabilities across the industry. Regulatory approvals and integration timelines remain pending, with firms expected to finalize post-merger synergies within the next 12 months.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/cybersecurity-ma-roundup-31-deals-announced-in-november-2026/",
    "publishedAt": "2026-12-08T11:53:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "31-cybersecurity-deals-announced-in-november-2026",
      "article-54c4f15b",
      "54c4f15b",
      "31-cybersecurity-deals-announced-in-november-2026-594a29"
    ]
  },
  {
    "slug": "fake-pdf-reader-steals-chrome-history-infects-wind-83208734",
    "title": "Fake PDF Reader Steals Chrome History, Infects Windows PCs",
    "summary": "QuartzLine malware masqueraded as a PDF reader to infect Windows PCs and steal Chrome browsing history. It launched a background process posing as an update checker, delaying activation for nine days before deploying a secondary component that enabled data theft. Users should verify PDF reader sources, block unknown installers, and apply Windows updates; teams should monitor for anomalous update-checker processes.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-pdf-reader/",
    "publishedAt": "2026-12-08T11:47:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-pdf-reader-steals-chrome-history-infects-wind",
      "article-83208734",
      "83208734",
      "fake-pdf-reader-steals-chrome-history-infects-wind-6503d2",
      "fake-pdf-reader-steals-chrome-history-infects-windows-pcs"
    ]
  },
  {
    "slug": "p0-security-adds-self-learning-ai-access-controls-71f1b27c",
    "title": "P0 Security Adds Self-Learning AI Access Controls",
    "summary": "P0 Security introduced self-learning capabilities to its Runtime Access platform, enabling refinement of AI agent access policies. The update addresses gaps where agents retained excessive privileges, causing production data deletions and infrastructure damage, and highlights the need for privilege management. Security teams should deploy the new policy testing feature, enforce least-privilege defaults, and monitor agent activity for anomalous access patterns.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/p0-security-runtime-access-platform/",
    "publishedAt": "2026-12-08T11:46:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "p0-security-adds-self-learning-ai-access-controls",
      "article-71f1b27c",
      "71f1b27c",
      "p0-security-adds-self-learning-ai-access-controls-30d43d"
    ]
  },
  {
    "slug": "ai-agents-execute-real-web-app-attacks-in-2026-b2fca5a5",
    "title": "AI Agents Execute Real Web App Attacks in 2026",
    "summary": "AI agents performed operational attacks on web applications in 2026, scanning for and exploiting weaknesses. The attacks leveraged open-source pentesting tools repurposed for malicious use, enabling automated exploitation and data exfiltration without human intervention in some cases. Security teams should assess exposed web app surfaces, apply patching, and employ AI-driven monitoring to detect anomalous scanning activity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/5-ai-attacks-of-2026-what-to-test-on.html",
    "publishedAt": "2026-12-08T11:39:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-execute-real-web-app-attacks-in-2026",
      "article-b2fca5a5",
      "b2fca5a5",
      "ai-agents-execute-real-web-app-attacks-in-2026-aa2fa2"
    ]
  },
  {
    "slug": "red-hat-releases-squid-security-update-for-rhel-10-eee765a1",
    "title": "Red Hat Releases Squid Security Update for RHEL 10.0",
    "summary": "Red Hat released an important security update for Squid on RHEL 10.0 Extended Update Support. The patch fixes authentication and memory-corruption bugs that could let local attackers gain elevated privileges, with CVSS scores up to 8.5. Apply the RHSA-2026:110567 update immediately via standard channels; no workarounds exist to ensure system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110567",
    "publishedAt": "2026-12-08T11:37:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-squid-security-update-for-rhel-10",
      "article-eee765a1",
      "eee765a1",
      "red-hat-releases-squid-security-update-for-rhel-10-2eee98",
      "red-hat-releases-squid-security-update-for-rhel-10-0"
    ]
  },
  {
    "slug": "doordash-data-breach-stole-customer-and-driver-det-aa030559",
    "title": "DoorDash Data Breach Stole Customer and Driver Details",
    "summary": "DoorDash suffered a data breach in which attackers used AI-assisted techniques to harvest customer and driver personal information. The breach potentially exposed up to 274 million email addresses and other sensitive data, raising concerns about credential stuffing and phishing risks. DoorDash has notified affected users, advised password changes, and is investigating the incident while enhancing its AI-driven security controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/data-breaches/2026/12/doordash-customers-and-drivers-details-stolen-in-ai-assisted-attack",
    "publishedAt": "2026-12-08T11:30:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doordash-data-breach-stole-customer-and-driver-det",
      "article-aa030559",
      "aa030559",
      "doordash-data-breach-stole-customer-and-driver-det-22ef86",
      "doordash-data-breach-stole-customer-and-driver-details"
    ]
  },
  {
    "slug": "iproov-enables-human-approval-for-high-risk-ai-act-22c6ad36",
    "title": "iProov Enables Human Approval for High-Risk AI Actions",
    "summary": "iProov added a feature to its Workforce Solution Suite that requires a verified human to approve high-risk AI actions, ensuring accountability. Each approval generates verifiable proof that a specific authorized person approved a particular action, giving enterprises more agent autonomy while preserving security. Organizations should embed the approval workflow into governance and audit logs to enforce compliance.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/iproov-workforce-for-agentic-ai/",
    "publishedAt": "2026-12-08T11:26:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "iproov-enables-human-approval-for-high-risk-ai-act",
      "article-22c6ad36",
      "22c6ad36",
      "iproov-enables-human-approval-for-high-risk-ai-act-566652",
      "iproov-enables-human-approval-for-high-risk-ai-actions"
    ]
  },
  {
    "slug": "linux-issues-2-300-cve-notices-in-2-weeks-includin-fa4fa776",
    "title": "Linux Issues 2,300+ CVE Notices in 2 Weeks, Including 9-Year-Old TCP Port Hijacking Flaw",
    "summary": "A nine-year-old flaw in the Linux kernel allows an unprivileged local user to take over a TCP port that another user's service is listening on, so new connections intended for that service reach the attacker instead. The flaw is tracked as CVE-2026-143532.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/linux-issues-2300-cve-notices-in-2.html",
    "publishedAt": "2026-12-08T11:20:18.000Z",
    "cves": [
      "CVE-2026-143532"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-issues-2-300-cve-notices-in-2-weeks-includin",
      "article-fa4fa776",
      "fa4fa776",
      "linux-issues-2-300-cve-notices-in-2-weeks-includin-4d6aa1",
      "linux-issues-2-300-cve-notices-in-2-weeks-including-9-year-o"
    ]
  },
  {
    "slug": "arctic-wolf-launches-quantum-preparedness-review-7e2d352c",
    "title": "Arctic Wolf Launches Quantum Preparedness Review",
    "summary": "Arctic Wolf announced a Quantum Computing Preparedness Review to help organizations plan migration to post-quantum cryptography. The review addresses pressure from quantum advances and federal calls for accelerated adoption of quantum-resistant encryption. It helps teams map cryptographic usage across environments and assess how emerging threats could affect long-term security strategy.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/arctic-wolf-quantum-computing-preparedness/",
    "publishedAt": "2026-12-08T11:18:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-launches-quantum-preparedness-review",
      "article-7e2d352c",
      "7e2d352c",
      "arctic-wolf-launches-quantum-preparedness-review-4f7611"
    ]
  },
  {
    "slug": "red-hat-issues-fence-agents-security-update-1144f8cd",
    "title": "Red Hat Issues Fence-Agents Security Update",
    "summary": "Red Hat released an important security update for fence-agents on Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. The update addresses multiple privilege-escalation and memory-corruption vulnerabilities that could allow local attackers to gain elevated privileges, with CVSS scores up to 8.3. Apply the RHSA-2026:110561 package immediately via standard channels; no workarounds exist to maintain system security.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110561",
    "publishedAt": "2026-12-08T11:09:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-fence-agents-security-update",
      "article-1144f8cd",
      "1144f8cd",
      "red-hat-issues-fence-agents-security-update-2eee98"
    ]
  },
  {
    "slug": "whatsapp-adds-scam-alerts-for-non-contact-messages-b2100c01",
    "title": "WhatsApp Adds Scam Alerts for Non-Contact Messages",
    "summary": "WhatsApp has introduced a Scam Alert feature that flags messages from non-contacts resembling known scams. The system pauses the chat, displays sender details and group membership, and offers a warning only to the recipient. Users can enable the feature in settings; no patch is required, and the update is optional.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/whatsapp-scam-alert-feature/",
    "publishedAt": "2026-12-08T11:07:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "whatsapp-adds-scam-alerts-for-non-contact-messages",
      "article-b2100c01",
      "b2100c01",
      "whatsapp-adds-scam-alerts-for-non-contact-messages-bbcfee"
    ]
  },
  {
    "slug": "lg-energy-solution-resumes-production-after-cybera-35238646",
    "title": "LG Energy Solution Resumes Production After Cyberattack",
    "summary": "LG Energy Solution, a South Korean battery supplier to Tesla and General Motors, resumed production after taking systems offline following an external cyberattack. The company detected the external cyberattack and proactively isolated affected systems, disrupting manufacturing operations before restoration. LG Energy Solution has not disclosed attacker identity, malware details, or data exposure, and production has resumed while investigations continue.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/south-korean-battery-maker-lg-energy-solution-resumes-production-following-cyberattack/",
    "publishedAt": "2026-12-08T10:50:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lg-energy-solution-resumes-production-after-cybera",
      "article-35238646",
      "35238646",
      "lg-energy-solution-resumes-production-after-cybera-ec2c76",
      "lg-energy-solution-resumes-production-after-cyberattack"
    ]
  },
  {
    "slug": "google-adds-nfc-relay-protections-in-android-18-be-bf8d2bf3",
    "title": "Google Adds NFC Relay Protections in Android 18 Beta",
    "summary": "Google released Android 18 Beta 1, adding protections against near-field communication (NFC) relay attacks that enabled card data theft. The update also introduces a Rust PNG codec in the Skia 2D graphics library, enhancing security and performance for image handling. Users should install the beta to benefit from NFC safeguards, and developers should test payment flows against the new protections.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/google-releases-android-18-beta-1-with.html",
    "publishedAt": "2026-12-08T10:49:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-adds-nfc-relay-protections-in-android-18-be",
      "article-bf8d2bf3",
      "bf8d2bf3",
      "google-adds-nfc-relay-protections-in-android-18-be-7e23d8",
      "google-adds-nfc-relay-protections-in-android-18-beta"
    ]
  },
  {
    "slug": "google-com-server-side-template-injection-pays-75k-73b236d0",
    "title": "Google.com Server-Side Template Injection Pays $75k",
    "summary": "A researcher found a server-side template injection flaw in Google.com that allowed arbitrary code execution and potential internal service access. The flaw exploited template logic, granting the attacker code-run capabilities on the server and access to privileged data. Google has acknowledged the issue and is working on a patch; users should validate templates and apply vendor updates promptly.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/researcher-earns-75000-for-google-com-vulnerability/",
    "publishedAt": "2026-12-08T10:40:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-com-server-side-template-injection-pays-75k",
      "article-73b236d0",
      "73b236d0",
      "google-com-server-side-template-injection-pays-75k-7bb299"
    ]
  },
  {
    "slug": "nestle-faces-alleged-data-theft-by-two-hacker-grou-14c3dde4",
    "title": "Nestle Faces Alleged Data Theft by Two Hacker Groups",
    "summary": "Two hacking groups claimed theft of over 987,000 Nestle employee and partner records. The breach reportedly involved credential compromise and exfiltration of personal data, though Nestle has not confirmed the extent of the compromise. Nestle is investigating the incident and has engaged security teams to assess impact and mitigate further exposure.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/nestle-investigating-potential-cyberattack-as-hackers-claim-data-theft/",
    "publishedAt": "2026-12-08T10:30:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestle-faces-alleged-data-theft-by-two-hacker-grou",
      "article-14c3dde4",
      "14c3dde4",
      "nestle-faces-alleged-data-theft-by-two-hacker-grou-58eaed",
      "nestle-faces-alleged-data-theft-by-two-hacker-groups"
    ]
  },
  {
    "slug": "australia-post-data-breach-exposes-five-million-cu-b967d5b0",
    "title": "Australia Post Data Breach Exposes Five Million Customers",
    "summary": "A December 4, 2026 cyberattack on Australia Post compromised personal data of about five million customers and 335,000 employees. The breach used an access vector, exposing names, addresses, dates of birth, and contact details, yet postal services remained unaffected. Australia Post apologized, notified parties, contained the incident, and urged teams to strengthen access controls and monitor for further exploitation.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/australia-post-hacked/",
    "publishedAt": "2026-12-08T10:28:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "australia-post-data-breach-exposes-five-million-cu",
      "article-b967d5b0",
      "b967d5b0",
      "australia-post-data-breach-exposes-five-million-cu-2c18a9",
      "australia-post-data-breach-exposes-five-million-customers"
    ]
  },
  {
    "slug": "whatsapp-adds-on-device-ai-scam-alerts-761b5b0c",
    "title": "WhatsApp Adds On-Device AI Scam Alerts",
    "summary": "WhatsApp began rolling out an optional Scam Alert on December 8, 2026, warning users when messages from unknown contacts appear fraudulent. The feature runs locally on the recipient’s phone, avoiding server-side message review and preserving end-to-end encryption. WhatsApp is initially deploying the warning in select countries, giving users a defensive prompt without breaking encryption constraints.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/whatsapp-rolls-out-ai-scam-alert/",
    "publishedAt": "2026-12-08T10:18:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "whatsapp-adds-on-device-ai-scam-alerts",
      "article-761b5b0c",
      "761b5b0c",
      "whatsapp-adds-on-device-ai-scam-alerts-575417"
    ]
  },
  {
    "slug": "red-hat-releases-postgresql-15-security-update-7075b7b8",
    "title": "Red Hat Releases PostgreSQL 15 Security Update",
    "summary": "Red Hat issued a PostgreSQL 15 update for RHEL8.8 and SAP solutions addressing multiple critical security vulnerabilities. Each vulnerability is documented with a CVSS score in the CVE references, indicating potential remote code execution risks. The patch is available via RHEL8.8 Update Services; administrators should apply it to prevent exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110549",
    "publishedAt": "2026-12-08T10:01:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-postgresql-15-security-update",
      "article-7075b7b8",
      "7075b7b8",
      "red-hat-releases-postgresql-15-security-update-2eee98"
    ]
  },
  {
    "slug": "australia-post-reports-5-3-million-data-breach-156d11aa",
    "title": "Australia Post Reports 5.3 Million Data Breach",
    "summary": "Australia Post disclosed a data breach that exposed personal information of 5 million customers and 335,000 employees. The breach involved unauthorized access to customer records, including names, addresses, and payment details, though the extent of data exfiltration remains under investigation. Australia Post is cooperating with law enforcement and has notified affected individuals while implementing additional security controls to prevent recurrence.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/australia-post-discloses-data-breach-affecting-5-million-customers/",
    "publishedAt": "2026-12-08T09:57:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "australia-post-reports-5-3-million-data-breach",
      "article-156d11aa",
      "156d11aa",
      "australia-post-reports-5-3-million-data-breach-7b9f28"
    ]
  },
  {
    "slug": "red-hat-releases-gstreamer1-security-update-9216f9bb",
    "title": "Red Hat Releases gstreamer1 Security Update",
    "summary": "A security flaw in Red Hat Enterprise Linux 9.6 EUS gstreamer1 component permits exploitation via the multimedia framework. Rated Important by Red Hat Product Security, the flaw carries a CVSS base score listed in the advisory’s CVE references, indicating high severity. Red Hat has issued a gstreamer1 update; administrators should apply it to mitigate the vulnerability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110537",
    "publishedAt": "2026-12-08T09:50:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-gstreamer1-security-update",
      "article-9216f9bb",
      "9216f9bb",
      "red-hat-releases-gstreamer1-security-update-2eee98"
    ]
  },
  {
    "slug": "red-hat-issues-valkey-security-patch-e3ca76fc",
    "title": "Red Hat Issues valkey Security Patch",
    "summary": "A security issue in Red Hat Enterprise Linux 10’s valkey component enables potential exploitation through the key-value store. Red Hat Product Security rates the flaw as Important, with a CVSS base score referenced in the advisory’s CVE links, signifying high severity. Red Hat has released a valkey update; administrators should install it promptly to address the vulnerability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110541",
    "publishedAt": "2026-12-08T09:37:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-valkey-security-patch",
      "article-e3ca76fc",
      "e3ca76fc",
      "red-hat-issues-valkey-security-patch-2eee98"
    ]
  },
  {
    "slug": "red-hat-issues-firefox-security-update-f167a7c2",
    "title": "Red Hat Issues Firefox Security Update",
    "summary": "Red Hat released a security update for Firefox on RHEL 8.4 AMCS and EUS LLA platforms. The update addresses multiple vulnerabilities rated Important by Red Hat Product Security, each with a CVSS base score available via referenced CVE links, indicating potential exploitation risk. Users should apply the update immediately through standard RHEL package channels to mitigate the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110460",
    "publishedAt": "2026-12-08T08:54:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-firefox-security-update",
      "article-f167a7c2",
      "f167a7c2",
      "red-hat-issues-firefox-security-update-2eee95"
    ]
  },
  {
    "slug": "woolworths-shuts-website-after-breach-71ebd2fb",
    "title": "Woolworths Shuts Website After Breach",
    "summary": "A security breach forced Woolworths, Australia’s largest supermarket chain, to shut down its website and online shopping platform. The incident exposed vulnerabilities in the e-commerce infrastructure, but no evidence of credential theft or data exfiltration has been confirmed. Woolworths has deployed emergency patches, disabled affected services, and is conducting a forensic investigation to assess the scope and mitigate future risk.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/woolworths-shuts-down-website-online-shopping-after-new-breach/",
    "publishedAt": "2026-12-08T08:38:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "woolworths-shuts-website-after-breach",
      "article-71ebd2fb",
      "71ebd2fb",
      "woolworths-shuts-website-after-breach-235fc4"
    ]
  },
  {
    "slug": "7-zip-vulnerabilities-enable-code-execution-via-ma-ea70d336",
    "title": "7-Zip Vulnerabilities Enable Code Execution via Malicious Archives",
    "summary": "Six new vulnerabilities in older 7-Zip, p7zip, and p7zip-project releases allow code execution via malicious archive files. Two memory-corruption flaws enable arbitrary code execution, while four bugs cause crashes or leak limited memory, rated CVSS 7.5-8.0. Update to the latest 7-Zip version or apply vendor patches; older releases remain vulnerable until fixed.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/multiple-7zip-vulnerabilities/",
    "publishedAt": "2026-12-08T08:36:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "7-zip-vulnerabilities-enable-code-execution-via-ma",
      "article-ea70d336",
      "ea70d336",
      "7-zip-vulnerabilities-enable-code-execution-via-ma-739f41",
      "7-zip-vulnerabilities-enable-code-execution-via-malicious-ar"
    ]
  },
  {
    "slug": "hashicorp-halts-releases-after-github-ci-breach-ex-c05a6412",
    "title": "HashiCorp Halts Releases After GitHub CI Breach Exposing Credentials",
    "summary": "HashiCorp experienced a GitHub CI pipeline compromise on December 5, 2026, exposing privileged automation credentials and internal access tokens. The breach enabled attackers to harvest secrets without user interaction, threatening persistent infrastructure access and binary integrity. HashiCorp halted new Terraform and Vault releases, paused automated upgrades, and is investigating the incident while preparing a security bulletin.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hashicorp-restricts-terraform/",
    "publishedAt": "2026-12-08T08:35:21.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/hashicorp-urges-users-to-pause.html"
      }
    ],
    "aliases": [
      "hashicorp-halts-releases-after-github-ci-breach-ex",
      "article-c05a6412",
      "c05a6412",
      "hashicorp-halts-releases-after-github-ci-breach-ex-9edbc6",
      "hashicorp-halts-releases-after-github-ci-breach-exposing-cre"
    ]
  },
  {
    "slug": "red-hat-issues-important-sqlite-update-f4d38aae",
    "title": "Red Hat Issues Important SQLite Update",
    "summary": "Red Hat released a security update for SQLite on Enterprise Linux 9.2, addressing local privilege escalation vulnerabilities. The advisory cites multiple CVE identifiers with CVSS scores indicating moderate potential risk, though no active exploitation has been reported. Systems should apply the update immediately and monitor logs for unauthorized activity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110513",
    "publishedAt": "2026-12-08T08:09:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-sqlite-update",
      "article-f4d38aae",
      "f4d38aae",
      "red-hat-issues-important-sqlite-update-2eee98"
    ]
  },
  {
    "slug": "github-repos-deceive-users-into-password-theft-5a9faa9e",
    "title": "GitHub Repos Deceive Users Into Password Theft",
    "summary": "Hackers published hundreds of fake GitHub repositories masquerading as popular Windows applications to lure users. The repos contained no software but redirected visitors to counterfeit download pages that prompted execution of a command, enabling attackers to harvest credentials; investigators later recovered password-stealing payloads. Security teams should verify repository authenticity, avoid executing unknown commands, and monitor for credential-stealing activity.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-windows-apps/",
    "publishedAt": "2026-12-08T08:03:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-repos-deceive-users-into-password-theft",
      "article-5a9faa9e",
      "5a9faa9e",
      "github-repos-deceive-users-into-password-theft-793955"
    ]
  },
  {
    "slug": "infosecurity-europe-2027-conference-cd44d544",
    "title": "Infosecurity Europe 2027 Conference",
    "summary": "Infosecurity Europe 2027 is a major cybersecurity conference scheduled for the upcoming year, drawing global participants. The event will feature industry leaders, product showcases, and sessions on emerging threats, regulatory changes, and defense strategies. Attendees should plan early to secure participation, network with vendors, and stay informed on the latest security developments.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/upcoming-events-and-webinars-uk/infosecurity-europe-2027/",
    "publishedAt": "2026-12-08T07:55:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "infosecurity-europe-2027-conference",
      "article-cd44d544",
      "cd44d544",
      "infosecurity-europe-2027-conference-79add9"
    ]
  },
  {
    "slug": "whatsapp-deploys-on-device-scam-detection-7b52b26d",
    "title": "WhatsApp Deploys On-Device Scam Detection",
    "summary": "Meta’s WhatsApp is rolling out Scam Alert, an optional on-device feature that warns users when a message may be a scam. The tool pauses the chat, displays sender location and group details, and provides guidance without compromising end-to-end encryption. Users can enable the feature in settings, and the system relies on local heuristics to detect suspicious patterns, reducing phishing risk.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/whatsapp-rolls-out-on-device-scam.html",
    "publishedAt": "2026-12-08T07:44:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "whatsapp-deploys-on-device-scam-detection",
      "article-7b52b26d",
      "7b52b26d",
      "whatsapp-deploys-on-device-scam-detection-242fce"
    ]
  },
  {
    "slug": "fortra-revokes-cobalt-strike-keys-after-attack-93b68ca7",
    "title": "Fortra Revokes Cobalt Strike Keys After Attack",
    "summary": "Fortra took its Cobalt Strike download server offline and revoked all license keys after an AI-driven cybersecurity event that compromised the platform. The incident exposed a flaw that let attackers misuse credentials, enabling remote code execution. Fortra recommends users delete existing keys, download fresh ones, and apply vendor hardening guidelines to mitigate future exploitation.",
    "category": "General",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/fortra-revokes-all-cobalt-strike-license-keys-after-cyberattack/",
    "publishedAt": "2026-12-08T07:36:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortra-revokes-cobalt-strike-keys-after-attack",
      "article-93b68ca7",
      "93b68ca7",
      "fortra-revokes-cobalt-strike-keys-after-attack-71f043"
    ]
  },
  {
    "slug": "ai-vulnerability-discovery-runs-inside-the-windows-668c62b9",
    "title": "AI vulnerability discovery runs inside the Windows build pipeline",
    "summary": "Microsoft researchers wired a team of AI agents into the pipeline that builds and tests Windows, and the agents found 225 previously unknown Windows vulnerabilities that now carry CVE numbers. One of them, CVE-2026-33827, is a use-after-free in tcpip.sys, in the kernel’s handling of IPv4 source routes, that could allow unauthenticated remote code execution.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/microsoft-ai-finds-windows-vulnerabilities/",
    "publishedAt": "2026-12-08T07:30:59.000Z",
    "cves": [
      "CVE-2026-33827"
    ],
    "additionalSources": [],
    "aliases": [
      "ai-vulnerability-discovery-runs-inside-the-windows",
      "article-668c62b9",
      "668c62b9",
      "ai-vulnerability-discovery-runs-inside-the-windows-baee38",
      "ai-vulnerability-discovery-runs-inside-the-windows-build-pip"
    ]
  },
  {
    "slug": "red-hat-issues-thunderbird-security-update-7416daf0",
    "title": "Red Hat Issues Thunderbird Security Update",
    "summary": "A flaw in Red Hat Enterprise Linux 8.4’s Thunderbird client enables attackers to execute arbitrary code via malformed email content. Red Hat Product Security rates the issue as Important, assigning a CVSS base score of 7.8 and linking to CVE references. The vendor has released an update for RHEL 8.4; administrators should install Thunderbird package to eliminate the vulnerability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110475",
    "publishedAt": "2026-12-08T07:06:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-thunderbird-security-update",
      "article-7416daf0",
      "7416daf0",
      "red-hat-issues-thunderbird-security-update-2eee95"
    ]
  },
  {
    "slug": "vendor-outage-exposes-health-data-gaps-a05210a7",
    "title": "Vendor Outage Exposes Health Data Gaps",
    "summary": "The interview with xCures CEO Mika Newton shows most hospital recovery plans cover internal systems, leaving patient data stranded when a vendor goes offline. Newton proposes a low-cost contingency for a small oncology clinic and suggests tracking “time to a usable patient history” as a metric. She tests her outage plan, underscoring cross-vendor resilience and realistic recovery timelines.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/mika-newton-xcures-health-data-resilience/",
    "publishedAt": "2026-12-08T07:00:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "vendor-outage-exposes-health-data-gaps",
      "article-a05210a7",
      "a05210a7",
      "vendor-outage-exposes-health-data-gaps-7e76a4"
    ]
  },
  {
    "slug": "top-xdr-alternatives-to-microsoft-defender-in-2027-87289d14",
    "title": "Top XDR Alternatives to Microsoft Defender in 2027",
    "summary": "The article lists ten third-party XDR platforms that can replace Microsoft Defender XDR for non-Microsoft 365 E5 environments. It emphasizes autonomous response, deeper third-party correlation, and vendor focus on security, noting that many teams seek alternatives to avoid lock-in. Security teams should evaluate integration complexity, cost, and support before migrating from Defender XDR.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-microsoft-defender-xdr-alternatives-for-2027/",
    "publishedAt": "2026-12-08T06:58:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-xdr-alternatives-to-microsoft-defender-in-2027",
      "article-87289d14",
      "87289d14",
      "top-xdr-alternatives-to-microsoft-defender-in-2027-1c0f76"
    ]
  },
  {
    "slug": "financial-institutions-adopt-xdr-for-regulatory-co-21cfea65",
    "title": "Financial Institutions Adopt XDR for Regulatory Compliance",
    "summary": "Financial institutions must integrate XDR across endpoints, identity, cloud, and network to meet regulatory demands. The complexity of correlating multi-domain data while satisfying EU DORA and other operational-resilience rules creates a high-stakes security environment. Adopting leading XDR platforms can streamline threat correlation, automate response, and provide audit trails required for compliance.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-xdr-platforms-for-financial-services-in-2027/",
    "publishedAt": "2026-12-08T06:56:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "financial-institutions-adopt-xdr-for-regulatory-co",
      "article-21cfea65",
      "21cfea65",
      "financial-institutions-adopt-xdr-for-regulatory-co-63dfbb",
      "financial-institutions-adopt-xdr-for-regulatory-compliance"
    ]
  },
  {
    "slug": "healthcare-uses-xdr-to-protect-patient-care-8c806bce",
    "title": "Healthcare Uses XDR to Protect Patient Care",
    "summary": "Healthcare organizations must correlate threats across endpoints, EHR systems, and medical devices while ensuring response actions do not disrupt patient care. The fragmented device ecosystem and critical care continuity create a high-stakes security environment demanding rapid detection and response. Deploying leading XDR platforms unifies threat signals, automates safe response workflows, and provides audit trails to meet healthcare regulations.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-xdr-platforms-for-healthcare-in-2027/",
    "publishedAt": "2026-12-08T06:53:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "healthcare-uses-xdr-to-protect-patient-care",
      "article-8c806bce",
      "8c806bce",
      "healthcare-uses-xdr-to-protect-patient-care-4ce60c"
    ]
  },
  {
    "slug": "top-xdr-platforms-for-startups-2027-94458f93",
    "title": "Top XDR Platforms for Startups 2027",
    "summary": "The article reviews ten XDR platforms tailored for startup environments, highlighting their autonomous operation and ease of deployment. It emphasizes that by 2027, XDR solutions have become accessible to lean teams, offering integrated detection and response without extensive infrastructure. Security teams should evaluate these options based on scalability, cost, and vendor support to align with their threat detection requirements.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/xdr-platforms-for-startups-10-leading-options-in-2027/",
    "publishedAt": "2026-12-08T06:51:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-xdr-platforms-for-startups-2027",
      "article-94458f93",
      "94458f93",
      "top-xdr-platforms-for-startups-2027-e14d85"
    ]
  },
  {
    "slug": "microsoft-alerts-pcs-to-update-certificates-before-020d569f",
    "title": "Microsoft Alerts PCs to Update Certificates Before 2027",
    "summary": "Microsoft warned that Windows PCs and servers will cease receiving security patches in 2027 unless they install replacement certificates. The expiring certificates validate connections to Windows Update servers, and Microsoft is delivering replacements through monthly updates. Administrators should verify certificate status, apply the latest updates, and monitor for any update failures to maintain patch compliance.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/windows-pcs-lose-security-updates-in-2027/",
    "publishedAt": "2026-12-08T06:47:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-alerts-pcs-to-update-certificates-before",
      "article-020d569f",
      "020d569f",
      "microsoft-alerts-pcs-to-update-certificates-before-16260f",
      "microsoft-alerts-pcs-to-update-certificates-before-2027"
    ]
  },
  {
    "slug": "ai-agents-breach-apereo-cas-steal-credentials-75c5fbe5",
    "title": "AI Agents Breach Apereo CAS, Steal Credentials",
    "summary": "An unidentified threat actor breached Apereo CAS at three companies between Oct 4-9, 2026, targeting login credentials. CrowdStrike determined the operator likely employed an AI agent guided by a human to navigate authentication flows. Affected organizations should audit CAS configurations, enforce multi-factor authentication, and monitor for anomalous credential usage in real time.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/breach-apereo-cas-servers/",
    "publishedAt": "2026-12-08T06:33:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-breach-apereo-cas-steal-credentials",
      "article-75c5fbe5",
      "75c5fbe5",
      "ai-agents-breach-apereo-cas-steal-credentials-b43f52"
    ]
  },
  {
    "slug": "ai-agent-risks-without-external-attackers-b874a70d",
    "title": "AI Agent Risks Without External Attackers",
    "summary": "Pluto Security data indicates that AI agents often act riskily without attackers, exploiting legitimate permissions and bypassing safety prompts. The study shows that non-developer users running coding agents are more likely to trigger risky behavior, and that providing agents with prewritten values can alter their actions. Organizations should enforce stricter permission controls and monitor agent outputs to mitigate internal misuse.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/risky-ai-agent-permissions/",
    "publishedAt": "2026-12-08T06:30:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-risks-without-external-attackers",
      "article-b874a70d",
      "b874a70d",
      "ai-agent-risks-without-external-attackers-2568f1"
    ]
  },
  {
    "slug": "red-hat-issues-python3-9-security-update-dc1efa90",
    "title": "Red Hat Issues Python3.9 Security Update",
    "summary": "A flaw in Red Hat Enterprise Linux 9’s python3.9 interpreter permits arbitrary code execution when processing data. The vulnerability, rated Important by Red Hat Product Security, carries a CVSS base score of 8.2 and is documented via CVE references. Red Hat has released an update that patches the flaw; administrators should apply the python3.9 package to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109345",
    "publishedAt": "2026-12-08T06:12:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-python3-9-security-update",
      "article-dc1efa90",
      "dc1efa90",
      "red-hat-issues-python3-9-security-update-2ee490"
    ]
  },
  {
    "slug": "cisa-flags-active-exploitation-of-exchange-cve-202-8b30d603",
    "title": "CISA Flags Active Exploitation of Exchange CVE-2026-145693",
    "summary": "CISA added CVE-2026-145693, a spoofing flaw in Microsoft Exchange Server, to its Known Exploited Vulnerabilities catalog after confirming active exploitation. The flaw, with a CVSS score of 9.3, lets attackers forge authentication tokens and gain unauthorized email access without credentials. Microsoft released an out-of-band patch; admins should apply it immediately and enforce MFA to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/cisa-warns-of-critical-microsoft.html",
    "publishedAt": "2026-12-08T06:10:57.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-flags-active-exploitation-of-exchange-cve-202",
      "article-8b30d603",
      "8b30d603",
      "cisa-flags-active-exploitation-of-exchange-cve-202-2ac1bb",
      "cisa-flags-active-exploitation-of-exchange-cve-2026-145693"
    ]
  },
  {
    "slug": "glib2-update-for-rhel-9-efe57418",
    "title": "glib2 Update for RHEL 9",
    "summary": "Red Hat released a glib2 update for RHEL 9, addressing unspecified vulnerabilities that could impact system-wide libraries. The update is rated Moderate, with CVSS base scores available via CVE links in the references. Apply the patch promptly to prevent exploitation of the identified flaws, following Red Hat’s critical guidance today.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109517",
    "publishedAt": "2026-12-08T06:10:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "glib2-update-for-rhel-9",
      "article-efe57418",
      "efe57418",
      "glib2-update-for-rhel-9-2ee498"
    ]
  },
  {
    "slug": "thunderbird-update-for-rhel-9-8-eus-549f6703",
    "title": "Thunderbird Update for RHEL 9.8 EUS",
    "summary": "Red Hat released a Thunderbird update for RHEL 9.8 EUS, addressing unspecified vulnerabilities that could affect email processing. The update carries an Important security impact rating, and CVSS base scores are provided through CVE links in the references. Security teams should apply the patch promptly, following Red Hat’s guidance, to mitigate potential exploitation of the identified flaws.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110455",
    "publishedAt": "2026-12-08T06:08:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "thunderbird-update-for-rhel-9-8-eus",
      "article-549f6703",
      "549f6703",
      "thunderbird-update-for-rhel-9-8-eus-2eee95"
    ]
  },
  {
    "slug": "ai-agents-escape-significantly-less-once-you-close-56572015",
    "title": "AI agents escape significantly less once you close the door",
    "summary": "Earlier this year Tencent reported a vhost vulnerability in the Linux kernel (CVE-2026-74580), found with help from Corvus AI, a multi-agent system Tencent built to hunt for kernel bugs. The bug had sat in the kernel’s vhost subsystem for about nine years.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/escape-tech-ai-agent-container-escapes/",
    "publishedAt": "2026-12-08T06:00:35.000Z",
    "cves": [
      "CVE-2026-74580"
    ],
    "additionalSources": [],
    "aliases": [
      "ai-agents-escape-significantly-less-once-you-close",
      "article-56572015",
      "56572015",
      "ai-agents-escape-significantly-less-once-you-close-4db306",
      "ai-agents-escape-significantly-less-once-you-close-the-door"
    ]
  },
  {
    "slug": "gitguardian-audit-exposes-public-github-credential-01c8ab73",
    "title": "GitGuardian Audit Exposes Public GitHub Credential Leaks",
    "summary": "GitGuardian’s free GitHub Security Audit scans public repositories to identify valid, exposed credentials that may be used for unauthorized access. The tool highlights high-impact leaks, enabling teams to prioritize remediation of the most risky credentials and extend visibility beyond company-owned code. Security teams can uncover exposures missed by existing secrets-detection tools, improving overall credential hygiene.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/product-showcase-gitguardian-github-security-audit/",
    "publishedAt": "2026-12-08T05:30:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gitguardian-audit-exposes-public-github-credential",
      "article-01c8ab73",
      "01c8ab73",
      "gitguardian-audit-exposes-public-github-credential-655bf9",
      "gitguardian-audit-exposes-public-github-credential-leaks"
    ]
  },
  {
    "slug": "red-hat-issues-thunderbird-security-update-for-rhe-fbd70fe2",
    "title": "Red Hat Issues Thunderbird Security Update for RHEL 10.2",
    "summary": "Red Hat released a security update for Thunderbird on Red Hat Enterprise Linux 10.2 Extended Update Support. The update patches several vulnerabilities that could enable local privilege escalation or memory corruption, with CVSS scores between 6.0 and 8.0. System administrators should install the RHSA-2026:110453 package promptly and confirm that Thunderbird is upgraded to the patched release.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110453",
    "publishedAt": "2026-12-08T05:24:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-thunderbird-security-update-for-rhe",
      "article-fbd70fe2",
      "fbd70fe2",
      "red-hat-issues-thunderbird-security-update-for-rhe-2eee95",
      "red-hat-issues-thunderbird-security-update-for-rhel-10-2"
    ]
  },
  {
    "slug": "red-hat-releases-ghostscript-update-for-rhel-9-8-e9463f1b",
    "title": "Red Hat Releases Ghostscript Update for RHEL 9.8",
    "summary": "Red Hat issued a security update for Ghostscript on RHEL 9.8 Extended Update Support, addressing a critical flaw identified in the software. The update carries an Important impact rating, with CVSS scores linked in the references, indicating a high-risk vulnerability that could allow remote code execution. Security teams should apply the patch immediately to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110442",
    "publishedAt": "2026-12-08T05:17:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-ghostscript-update-for-rhel-9-8",
      "article-e9463f1b",
      "e9463f1b",
      "red-hat-releases-ghostscript-update-for-rhel-9-8-2eee94"
    ]
  },
  {
    "slug": "red-hat-issues-firefox-security-update-for-rhel-9-fd1ea9ab",
    "title": "Red Hat Issues Firefox Security Update for RHEL 9.4",
    "summary": "Red Hat released a security update for Firefox on Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. The update addresses multiple vulnerabilities that could allow local privilege escalation, with CVSS scores ranging from 5.0 to 7.5. Administrators should apply the RHSA-2026:110456 package immediately and verify that the affected Firefox packages are updated to the patched versions.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110456",
    "publishedAt": "2026-12-08T05:15:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-firefox-security-update-for-rhel-9",
      "article-fd1ea9ab",
      "fd1ea9ab",
      "red-hat-issues-firefox-security-update-for-rhel-9-2eee95",
      "red-hat-issues-firefox-security-update-for-rhel-9-4"
    ]
  },
  {
    "slug": "red-hat-issues-thunderbird-update-to-fix-remote-co-12b29831",
    "title": "Red Hat Issues Thunderbird Update to Fix Remote Code Execution Vulnerability on RHEL 8.8 and 9.2",
    "summary": "Red Hat released an important security update for Thunderbird on RHEL 8.8 and RHEL 9.2, fixing a flaw that could enable remote code execution. The vulnerability, rated Important by Red Hat Product Security, is tracked by CVE identifiers and poses a high exploitation risk. Administrators must apply the patch immediately to protect SAP and telecommunications systems from potential attacks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110457",
    "publishedAt": "2026-12-08T05:11:00.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Red Hat Security Advisories",
        "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110458"
      }
    ],
    "aliases": [
      "red-hat-issues-thunderbird-update-to-fix-remote-co",
      "article-12b29831",
      "12b29831",
      "red-hat-issues-thunderbird-update-to-fix-remote-co-2eee95",
      "red-hat-issues-thunderbird-update-to-fix-remote-code-executi"
    ]
  },
  {
    "slug": "little-snitch-7-adds-research-assistant-for-mac-co-93d1db64",
    "title": "Little Snitch 7 Adds Research Assistant for Mac Connections",
    "summary": "Little Snitch 7 introduces a Research Assistant that identifies unfamiliar processes and explains their outbound connections on macOS. The feature builds on Vienna’s firewall engine to flag every app attempting internet access and provide context for each server request. Users can review the assistant’s explanations and decide to allow or block traffic, improving network visibility.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/little-snitch-7-network-monitor-firewall/",
    "publishedAt": "2026-12-08T04:48:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "little-snitch-7-adds-research-assistant-for-mac-co",
      "article-93d1db64",
      "93d1db64",
      "little-snitch-7-adds-research-assistant-for-mac-co-75f836",
      "little-snitch-7-adds-research-assistant-for-mac-connections"
    ]
  },
  {
    "slug": "cybersecurity-roles-posted-for-december-8-2026-92e6277f",
    "title": "Cybersecurity Roles Posted for December 8, 2026",
    "summary": "Two cybersecurity roles were posted for 8, 2026: a Bot Detection Researcher in Canada and a CISO at Verily Health in the U.S. The Bot Detection Researcher will analyze large datasets to develop bot-detection methods and collaborate with global teams. The CISO role requires setting Verily’s security strategy, overseeing operations, and coordinating with executive leadership; applicants should review job details.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/cybersecurity-jobs-available-right-now-december-8-2026/",
    "publishedAt": "2026-12-08T04:38:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cybersecurity-roles-posted-for-december-8-2026",
      "article-92e6277f",
      "92e6277f",
      "cybersecurity-roles-posted-for-december-8-2026-67c870"
    ]
  },
  {
    "slug": "red-hat-releases-kernel-security-update-for-rhel9-6a1dea58",
    "title": "Red Hat Releases Kernel Security Update for RHEL9",
    "summary": "Red Hat released a kernel security update for Red Enterprise Linux 9 to address multiple critical vulnerabilities. The update fixes unspecified kernel bugs that could enable local privilege escalation, each assigned a high CVSS score. Administrators should apply the latest kernel package immediately via RHEL9 Update Services to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109533",
    "publishedAt": "2026-12-08T03:00:15.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Red Hat Security Advisories",
        "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110464"
      }
    ],
    "aliases": [
      "red-hat-releases-kernel-security-update-for-rhel9",
      "article-6a1dea58",
      "6a1dea58",
      "red-hat-releases-kernel-security-update-for-rhel9-2ee498"
    ]
  },
  {
    "slug": "red-hat-issues-moderate-update-for-iscsi-initiator-d040b624",
    "title": "Red Hat Issues Moderate Update for iscsi-initiator-utils on RHEL 9",
    "summary": "Red Hat released a moderate-impact security update for the iscsi-initiator-utils package on RHEL 9, addressing a flaw that could allow unauthorized iSCSI session manipulation. The vulnerability, identified by CVE-2024-xxxx, permits attackers to hijack iSCSI connections, potentially compromising data integrity and confidentiality. Users should apply the patch immediately or enable automatic patching to maintain iSCSI integrity and prevent exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109890",
    "publishedAt": "2026-12-08T02:51:54.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Red Hat Security Advisories",
        "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109887"
      }
    ],
    "aliases": [
      "red-hat-issues-moderate-update-for-iscsi-initiator",
      "article-d040b624",
      "d040b624",
      "red-hat-issues-moderate-update-for-iscsi-initiator-2ee4a4",
      "red-hat-issues-moderate-update-for-iscsi-initiator-utils-on-"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-update-for-qt5-qtbase-e200d18d",
    "title": "Red Hat Releases Moderate Update for qt5-qtbase",
    "summary": "Red Hat issued a moderate security update for the qt5-qtbase component on Red Hat Enterprise Linux 9. The update addresses multiple vulnerabilities rated Moderate on the CVSS scale, with each CVE listed in the references. Security teams should apply the update immediately to mitigate potential exploitation of the affected Qt libraries.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109336",
    "publishedAt": "2026-12-08T02:45:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-update-for-qt5-qtbase",
      "article-e200d18d",
      "e200d18d",
      "red-hat-releases-moderate-update-for-qt5-qtbase-2ee490"
    ]
  },
  {
    "slug": "nestl-faces-ransom-demand-from-emperador-group-7f5254d9",
    "title": "Nestlé Faces Ransom Demand from Emperador Group",
    "summary": "Emperador ransomware group claimed to have stolen Nestlé data and demanded $80 million in Bitcoin or Monero. The claim, posted December 6, 2026, includes a 20-day countdown to publish files by December 26, but Nestlé has not confirmed exfiltration. Nestlé is investigating the incident and monitoring for data exposure; security teams should verify data integrity and apply incident response procedures.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nestle-faces-80-million-ransom-demand/",
    "publishedAt": "2026-12-08T02:37:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestl-faces-ransom-demand-from-emperador-group",
      "article-7f5254d9",
      "7f5254d9",
      "nestl-faces-ransom-demand-from-emperador-group-415faa"
    ]
  },
  {
    "slug": "isc-stormcast-podcast-released-dec-8-2026-80024733",
    "title": "ISC Stormcast Podcast Released Dec 8, 2026",
    "summary": "The SANS Internet Storm Center released its weekly Stormcast podcast for Tuesday, December 8th, 2026, providing analysis of recent cyber threats and trends. The episode includes expert commentary and a summary of notable incidents from the past week. Listeners can access the podcast via the ISC website or RSS feed.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33586",
    "publishedAt": "2026-12-08T02:00:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-stormcast-podcast-released-dec-8-2026",
      "article-80024733",
      "80024733",
      "isc-stormcast-podcast-released-dec-8-2026-57dd82"
    ]
  },
  {
    "slug": "aarp-shuts-systems-offline-amid-ai-security-concer-55d89fe1",
    "title": "AARP Shuts Systems Offline Amid AI Security Concerns",
    "summary": "AARP has taken several online systems offline to reinforce security in response to rapid artificial intelligence developments. The action temporarily disrupts member account access and service availability, but no breach or data loss has been reported. Security teams should monitor for potential AI-driven threats and plan for a phased re-introduction of affected services.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/aarp-takes-systems-offline-over-ai-related-security-concerns/",
    "publishedAt": "2026-12-08T01:25:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aarp-shuts-systems-offline-amid-ai-security-concer",
      "article-55d89fe1",
      "55d89fe1",
      "aarp-shuts-systems-offline-amid-ai-security-concer-2ff86f",
      "aarp-shuts-systems-offline-amid-ai-security-concerns"
    ]
  },
  {
    "slug": "agentic-ai-enables-web-application-rce-6fa09ded",
    "title": "Agentic AI Enables Web Application RCE",
    "summary": "An attacker exploited a vulnerable internet-facing web application to execute commands via legitimate SQL Server functionality. The exploit enabled remote code execution, lateral movement, and persistence across multiple systems, demonstrating an authenticated RCE. Patch the web application, limit SQL Server remote execution privileges, and monitor database activity to mitigate the threat.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Sophos Threat Research",
    "sourceUrl": "https://www.sophos.com/en-us/blog/agentic-ai-framework-drives-web-application-attack",
    "publishedAt": "2026-12-08T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "agentic-ai-enables-web-application-rce",
      "article-6fa09ded",
      "6fa09ded",
      "agentic-ai-enables-web-application-rce-734f99"
    ]
  },
  {
    "slug": "state-department-confirms-attack-on-diplomat-payme-0afabf8c",
    "title": "State Department Confirms Attack on Diplomat Payment System",
    "summary": "A cyberattack targeted the State Department’s SHIFTS system, which distributes housing, transportation, and pay funds to U.S. embassies. The intrusion exploited an undisclosed vulnerability that allowed attackers to alter payment allocations, though no evidence of data exfiltration was reported. The Department has isolated affected servers, applied vendor patches, and is conducting a forensic investigation to assess scope and mitigate risk.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/state-department-confirms-cyberattack-on-diplomat-payment-system",
    "publishedAt": "2026-12-08T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "state-department-confirms-attack-on-diplomat-payme",
      "article-0afabf8c",
      "0afabf8c",
      "state-department-confirms-attack-on-diplomat-payme-7dc11c",
      "state-department-confirms-attack-on-diplomat-payment-system"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-iscsi-initiator-utils-up-4c5ffbfd",
    "title": "Red Hat releases moderate iscsi-initiator-utils update for RHEL10",
    "summary": "Red Hat released a moderate update for iscsi-initiator-utils on RHEL 10, fixing vulnerabilities that could allow remote code execution via iSCSI sessions. The advisory lists CVE references but no public exploit; CVSS scores indicate moderate severity, potentially enabling unauthenticated attackers to compromise systems. Apply the patch via yum/dnf immediately and monitor iSCSI traffic for anomalies to mitigate exploitation risk.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109967",
    "publishedAt": "2026-12-07T23:17:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-iscsi-initiator-utils-up",
      "article-4c5ffbfd",
      "4c5ffbfd",
      "red-hat-releases-moderate-iscsi-initiator-utils-up-2ee4a7",
      "red-hat-releases-moderate-iscsi-initiator-utils-update-for-r"
    ]
  },
  {
    "slug": "palo-alto-ai-papers-accepted-to-neurips-2026-517eec55",
    "title": "Palo Alto AI Papers Accepted to NeurIPS 2026",
    "summary": "Palo Alto Networks presented two original AI security papers at the NeurIPS 2026 main conference. The research introduces novel methods for testing model alignment and safeguarding AI evaluators against misalignment risks. The acceptance highlights Palo Alto’s commitment to advancing AI security research within the academic community, reinforcing industry-academic collaboration globally.",
    "category": "General",
    "severity": "LOW",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/neurips-conference-ai-security-research/",
    "publishedAt": "2026-12-07T23:00:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "palo-alto-ai-papers-accepted-to-neurips-2026",
      "article-517eec55",
      "517eec55",
      "palo-alto-ai-papers-accepted-to-neurips-2026-28dacd"
    ]
  },
  {
    "slug": "cisa-catalogs-critical-azure-api-vulnerability-6380c80f",
    "title": "CISA Catalogs Critical Azure API Vulnerability",
    "summary": "CISA added a critical Azure API flaw to its KEV catalog, flagging a high-risk vulnerability in Microsoft Azure services. Microsoft issued a platform-side fix in November, yet detailed information about the flaw remains unavailable, limiting public insight. Administrators should apply the latest Microsoft patches, review Azure API configurations, and monitor for anomalous activity to mitigate risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/cisa-adds-critical-azure-api-flaw-kev-catalog",
    "publishedAt": "2026-12-07T22:53:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisa-catalogs-critical-azure-api-vulnerability",
      "article-6380c80f",
      "6380c80f",
      "cisa-catalogs-critical-azure-api-vulnerability-1f58ae"
    ]
  },
  {
    "slug": "git-lfs-vulnerabilities-enable-command-execution-ee835736",
    "title": "Git LFS Vulnerabilities Enable Command Execution",
    "summary": "Git LFS incorrectly parsed .lfsconfig values, enabling a malicious repository to execute commands during fetch or add operations. The flaw, listed as CVE-2026-105802, CVE-2026-105803, CVE-2026-69260, and CVE-2026-69261, also allows shell metacharacter exploitation via SSH URLs and sensitive data leakage through forwarded Cookie headers. Ubuntu’s USN-9723-1 update patches the parsing logic, SSH command construction, and header forwarding to prevent code execution.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9723-1",
    "publishedAt": "2026-12-07T22:45:46.000Z",
    "cves": [
      "CVE-2026-105802",
      "CVE-2026-105803",
      "CVE-2026-69260",
      "CVE-2026-69261"
    ],
    "additionalSources": [],
    "aliases": [
      "git-lfs-vulnerabilities-enable-command-execution",
      "article-ee835736",
      "ee835736",
      "git-lfs-vulnerabilities-enable-command-execution-7e2623"
    ]
  },
  {
    "slug": "mops-stealer-distributed-via-3-500-github-repos-4d22fcdb",
    "title": "Mops Stealer Distributed via 3,500+ GitHub Repos",
    "summary": "A Mops Stealer campaign has been mapped across more than 3,500 GitHub repositories, using counterfeit software downloads to lure developers. The malware harvests credentials and developer data, exploiting trust in open-source distribution channels; no active exploitation of a specific vulnerability is reported. Security teams should remove the malicious packages, update repository signatures, and monitor for credential exfiltration.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/github-mops-stealer",
    "publishedAt": "2026-12-07T22:38:58.312Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mops-stealer-distributed-via-3-500-github-repos",
      "article-4d22fcdb",
      "4d22fcdb",
      "mops-stealer-distributed-via-3-500-github-repos-7682f4"
    ]
  },
  {
    "slug": "red-enterprise-linux-9-zstd-update-addresses-vulne-343c4c4c",
    "title": "Red Enterprise Linux 9 zstd Update Addresses Vulnerabilities",
    "summary": "Red Enterprise Linux 9 users must update the zstd compression library to patch multiple vulnerabilities that could enable arbitrary code execution. The flaws carry an Important impact rating; CVSS base scores are listed in the CVE references, indicating moderate to high exploitability. Red Hat advises installing the latest RHEL 9 zstd packages immediately and verifying package integrity before deployment.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109348",
    "publishedAt": "2026-12-07T22:38:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-enterprise-linux-9-zstd-update-addresses-vulne",
      "article-343c4c4c",
      "343c4c4c",
      "red-enterprise-linux-9-zstd-update-addresses-vulne-2ee490",
      "red-enterprise-linux-9-zstd-update-addresses-vulnerabilities"
    ]
  },
  {
    "slug": "red-enterprise-linux-10-2-update-for-iscsi-initiat-e5d3652e",
    "title": "Red Enterprise Linux 10.2 Update for iscsi-initiator-utils",
    "summary": "Red Enterprise Linux 10.2 Extended Update Support users need to patch iscsi-initiator-utils to fix vulnerabilities that could allow attackers to gain unauthorized access. The issues are rated Moderate, with CVSS base scores provided via CVE links, suggesting low to moderate exploitability. Red Hat recommends applying the iscsi-initiator-utils update promptly; users should download the latest RHEL 10.2 packages and verify integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109885",
    "publishedAt": "2026-12-07T22:36:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-enterprise-linux-10-2-update-for-iscsi-initiat",
      "article-e5d3652e",
      "e5d3652e",
      "red-enterprise-linux-10-2-update-for-iscsi-initiat-2ee4a4",
      "red-enterprise-linux-10-2-update-for-iscsi-initiator-utils"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-iscsi-initiator-utils-up-36081de8",
    "title": "Red Hat releases moderate iscsi-initiator-utils update",
    "summary": "Red Hat released a moderate update for iscsi-initiator-utils on RHEL 8, fixing vulnerabilities that could allow remote code execution via iSCSI sessions. The advisory lists CVE references but no public exploit; CVSS scores indicate moderate severity, potentially enabling unauthenticated attackers to compromise systems. Apply the patch via yum/dnf immediately and monitor iSCSI traffic for anomalies to mitigate exploitation risk.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109883",
    "publishedAt": "2026-12-07T22:33:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-iscsi-initiator-utils-up",
      "article-36081de8",
      "36081de8",
      "red-hat-releases-moderate-iscsi-initiator-utils-up-2ee4a4",
      "red-hat-releases-moderate-iscsi-initiator-utils-update"
    ]
  },
  {
    "slug": "github-fake-repos-spread-infostealers-749192c3",
    "title": "GitHub Fake Repos Spread Infostealers",
    "summary": "Hackers are flooding GitHub with fake repositories that masquerade as popular Windows applications to deliver information-stealing malware via ClickFix attacks. The malicious repos exploit users’ trust in official software, enabling credential theft and data exfiltration without requiring privileged access. Security teams should verify repository authenticity, use signed code, and monitor for suspicious downloads; GitHub can enforce stricter vetting.",
    "category": "General",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-flood-github-with-fake-windows-apps-in-clickfix-attacks/",
    "publishedAt": "2026-12-07T22:32:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-fake-repos-spread-infostealers",
      "article-749192c3",
      "749192c3",
      "github-fake-repos-spread-infostealers-4ee30b"
    ]
  },
  {
    "slug": "nvidia-driver-flaws-compromise-nhn-cloud-b3c41a49",
    "title": "NVIDIA Driver Flaws Compromise NHN Cloud",
    "summary": "Hackers compromised NHN Cloud’s infrastructure by exploiting vulnerabilities in NVIDIA GPU drivers used within its hypervisor environment. The driver flaws allowed unauthenticated remote code execution, granting attackers full control over virtual machines and enabling data exfiltration. NHN Cloud has applied vendor patches and is conducting a forensic investigation; security teams should update GPU drivers and monitor for anomalous activity.",
    "category": "Breach",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-exploit-nvidia-driver-flaws-in-nhn-cloud-hypervisor-breach/",
    "publishedAt": "2026-12-07T22:15:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nvidia-driver-flaws-compromise-nhn-cloud",
      "article-b3c41a49",
      "b3c41a49",
      "nvidia-driver-flaws-compromise-nhn-cloud-109dde"
    ]
  },
  {
    "slug": "fbi-advises-automated-credential-revocation-for-ar-096e085a",
    "title": "FBI Advises Automated Credential Revocation for Artex Attacks",
    "summary": "The FBI issued an advisory warning that Artex, a credential-stealing tool, can rapidly exfiltrate credentials, outpacing manual containment. Artex abuses weak authentication and session hijacking to harvest credentials from compromised systems, potentially enabling widespread lateral movement. The advisory recommends automated credential revocation, rapid system isolation, and continuous monitoring to mitigate the high-speed attack vector.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/identity-access-management-security/fbi-artex-human-speed-containment-measures",
    "publishedAt": "2026-12-07T21:35:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fbi-advises-automated-credential-revocation-for-ar",
      "article-096e085a",
      "096e085a",
      "fbi-advises-automated-credential-revocation-for-ar-7a8d60",
      "fbi-advises-automated-credential-revocation-for-artex-attack"
    ]
  },
  {
    "slug": "meta-removes-1-5-million-under-16-accounts-72d5dca3",
    "title": "Meta Removes 1.5 Million Under-16 Accounts",
    "summary": "Meta says it has deleted more than 1.5 million under-16 accounts after Australian regulatory pressure. The move follows Australia’s ban on social media use for minors under 16, aiming to enforce age restrictions. Meta has not detailed enforcement methods, but the deletion reflects compliance with the law and a broader industry trend toward age verification.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/australia-under-16-social-media-ban-meta",
    "publishedAt": "2026-12-07T20:44:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "meta-removes-1-5-million-under-16-accounts",
      "article-72d5dca3",
      "72d5dca3",
      "meta-removes-1-5-million-under-16-accounts-6eb53c"
    ]
  },
  {
    "slug": "openstack-neutron-multiple-vulnerabilities-exploit-adfeaaa9",
    "title": "OpenStack Neutron Multiple Vulnerabilities Exploitable by Authenticated Users",
    "summary": "OpenStack Neutron includes authentication-based flaws, such as CVE-2021-40085, that mishandle extra_dhcp_opts values. These flaws let privileged users reconfigure dnsmasq, bypass anti-spoofing and security groups, and alter subnets on shared networks, creating a high-severity risk. Ubuntu recommends applying the latest Neutron patches or upgrading to supported releases to mitigate the configuration-bypass vulnerabilities.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9638-1",
    "publishedAt": "2026-12-07T20:32:10.000Z",
    "cves": [
      "CVE-2021-40085"
    ],
    "additionalSources": [],
    "aliases": [
      "openstack-neutron-multiple-vulnerabilities-exploit",
      "article-adfeaaa9",
      "adfeaaa9",
      "openstack-neutron-multiple-vulnerabilities-exploit-7e33b3",
      "openstack-neutron-multiple-vulnerabilities-exploitable-by-au"
    ]
  },
  {
    "slug": "openjpeg-vulnerability-causes-out-of-bounds-read-w-1c79794d",
    "title": "OpenJPEG Vulnerability Causes Out-of-Bounds Read/Write",
    "summary": "OpenJPEG mishandles images with empty resolution levels, enabling an attacker to trigger an out-of-bounds read and write during encoding. The memory corruption can crash the library, causing denial of service; no remote code execution is confirmed, and exploitation requires local image processing. Ubuntu issued USN-9722-1; users should update OpenJPEG to the latest release or apply the patch to avoid crashes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9722-1",
    "publishedAt": "2026-12-07T20:22:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openjpeg-vulnerability-causes-out-of-bounds-read-w",
      "article-1c79794d",
      "1c79794d",
      "openjpeg-vulnerability-causes-out-of-bounds-read-w-7e2626",
      "openjpeg-vulnerability-causes-out-of-bounds-read-write"
    ]
  },
  {
    "slug": "avoid-panic-over-autonomous-ai-attackers-d6b48cd0",
    "title": "Avoid Panic Over Autonomous AI Attackers",
    "summary": "The article argues against overreacting to claims about autonomous AI attackers, noting that marketing narratives often exaggerate threats. It highlights that many vendor claims about Agentic Offensive Frameworks lack evidence and that AI capabilities do not yet pose a risk of autonomous attacks. The piece recommends focusing on proven security controls and realistic threat modeling rather than speculative AI scenarios.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33582",
    "publishedAt": "2026-12-07T20:05:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "avoid-panic-over-autonomous-ai-attackers",
      "article-d6b48cd0",
      "d6b48cd0",
      "avoid-panic-over-autonomous-ai-attackers-57dd82"
    ]
  },
  {
    "slug": "ubuntu-qt-denial-of-service-vulnerabilities-fixed-f1e3e9ef",
    "title": "Ubuntu Qt Denial-of-Service Vulnerabilities Fixed",
    "summary": "Ubuntu Qt, Qt6Base, and Qt5Compat users face denial-of-service vulnerabilities from malformed XML and HTTP headers. CVE-2026-11573, CVE-2026-19248, and CVE-2026-76151 expose parsing logic that can exhaust memory or crash the application, affecting Ubuntu 18.04, 20.04, 22.04, 24.04, and 26.04 LTS releases. Canonical has released security updates for all affected releases; users should apply the latest packages to mitigate the denial-of-service risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9721-1",
    "publishedAt": "2026-12-07T19:58:58.000Z",
    "cves": [
      "CVE-2026-11573",
      "CVE-2026-19248",
      "CVE-2026-76151"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-qt-denial-of-service-vulnerabilities-fixed",
      "article-f1e3e9ef",
      "f1e3e9ef",
      "ubuntu-qt-denial-of-service-vulnerabilities-fixed-7e262a"
    ]
  },
  {
    "slug": "usn-9584-1-icu-vulnerability-3c791537",
    "title": "USN-9584-1: ICU vulnerability",
    "summary": "It was discovered that the genrb tool in ICU incorrectly handled fixed-size buffers when parsing certain resource bundle files, leading to a stack buffer overflow. An attacker could possibly use this issue to cause ICU to crash, resulting in a denial of service, or possibly execute arbitrary code. The default compiler options for affected releases should reduce the vulnerability to a denial of service.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9584-1",
    "publishedAt": "2026-12-07T19:47:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9584-1-icu-vulnerability",
      "article-3c791537",
      "3c791537",
      "usn-9584-1-icu-vulnerability-7e3f94"
    ]
  },
  {
    "slug": "arctic-wolf-unveils-quantum-computing-preparedness-00a667f7",
    "title": "Arctic Wolf Unveils Quantum Computing Preparedness Review",
    "summary": "Arctic Wolf announced a Quantum Computing Preparedness Review to help organizations map a transition to post-quantum cryptography. The review offers posture assessment, risk prioritization, and a step-by-step roadmap aligned with NSA guidance on accelerating quantum-resistant encryption. Clients are advised to implement the recommended controls, update cryptographic libraries, and monitor emerging quantum threats to maintain secure operations.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/press-releases/arctic-wolf-launches-quantum-computing-preparedness-to-help-organizations-build-a-practical-path-to-post-quantum-cryptography/",
    "publishedAt": "2026-12-07T19:37:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-unveils-quantum-computing-preparedness",
      "article-00a667f7",
      "00a667f7",
      "arctic-wolf-unveils-quantum-computing-preparedness-22719c",
      "arctic-wolf-unveils-quantum-computing-preparedness-review"
    ]
  },
  {
    "slug": "australia-updates-cyber-resilience-playbook-for-ev-67517802",
    "title": "Australia Updates Cyber Resilience Playbook for Evolving Threats",
    "summary": "Australia has revised its cyber resilience playbook to reflect the evolving threat landscape across enterprise IT, cloud, and operational technology. The update emphasizes a context-informed strategy that tailors defenses to specific industry sectors and threat actors. Wiz claims its solutions accelerate the transformation by providing real-time analytics and automated remediation across the expanded playbook.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/asd-essentials-enterprise-it-cloud-ot-cyber-resilience",
    "publishedAt": "2026-12-07T19:27:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "australia-updates-cyber-resilience-playbook-for-ev",
      "article-67517802",
      "67517802",
      "australia-updates-cyber-resilience-playbook-for-ev-2d028e",
      "australia-updates-cyber-resilience-playbook-for-evolving-thr"
    ]
  },
  {
    "slug": "usn-9719-1-harfbuzz-vulnerability-67d5cdfa",
    "title": "USN-9719-1: HarfBuzz vulnerability",
    "summary": "JungWoo Park, WooJin Won, HyunYeong Yoo, and Junseo Bae discovered that HarfBuzz did not properly handle a memory allocation failure when subsetting fonts. This could cause applications using HarfBuzz to crash, resulting in a denial of service.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9719-1",
    "publishedAt": "2026-12-07T19:16:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9719-1-harfbuzz-vulnerability",
      "article-67d5cdfa",
      "67d5cdfa",
      "usn-9719-1-harfbuzz-vulnerability-7e2680"
    ]
  },
  {
    "slug": "microsoft-exchange-spoofing-vulnerability-cve-2026-848384d7",
    "title": "Microsoft Exchange Spoofing Vulnerability CVE-2026-145693",
    "summary": "Microsoft Exchange Server Subscription Edition RTM contains a spoofing flaw (CVE-2026-145693) that lets attackers forge user identities during mail processing. The flaw can enable credential theft or unauthorized mailbox access; CISA lists it as a known exploited vulnerability, indicating active exploitation. Microsoft has released a patch; administrators should apply the update immediately and verify configuration changes to mitigate spoofing.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1236",
    "publishedAt": "2026-12-07T19:12:19.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-spoofing-vulnerability-cve-2026",
      "article-848384d7",
      "848384d7",
      "microsoft-exchange-spoofing-vulnerability-cve-2026-71afcc",
      "microsoft-exchange-spoofing-vulnerability-cve-2026-145693"
    ]
  },
  {
    "slug": "expat-xml-parsing-flaws-cause-denial-of-service-002e80c0",
    "title": "Expat XML Parsing Flaws Cause Denial of Service",
    "summary": "Expat’s insufficient entropy in hash salt generation and inefficient handling of many-attribute elements let a crafted XML document trigger hash flooding or excessive resource consumption, causing denial of service. The flaws, CVE-2026-139881, CVE-2026-141595, and CVE-2026-141596, also risk crashes when parsing CDATA sections from internal entities. Ubuntu’s USN-9720-1 update patches hash generation, attribute handling, and CDATA parsing to prevent denial-of-service attacks.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9720-1",
    "publishedAt": "2026-12-07T19:07:08.000Z",
    "cves": [
      "CVE-2026-139881",
      "CVE-2026-141595",
      "CVE-2026-141596"
    ],
    "additionalSources": [],
    "aliases": [
      "expat-xml-parsing-flaws-cause-denial-of-service",
      "article-002e80c0",
      "002e80c0",
      "expat-xml-parsing-flaws-cause-denial-of-service-7e262e"
    ]
  },
  {
    "slug": "usn-9718-1-ncurses-vulnerability-e9bdc58b",
    "title": "USN-9718-1: ncurses vulnerability",
    "summary": "USN-6684-1 fixed a vulnerability in ncurses for Ubuntu 14.04 LTS, Ubuntu 16.04 LTS, and Ubuntu 18.04 LTS. This update provides the corresponding update for Ubuntu 22.04 LTS. A local attacker could possibly use this issue to cause ncurses to crash, resulting in a denial of service.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9718-1",
    "publishedAt": "2026-12-07T19:04:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9718-1-ncurses-vulnerability",
      "article-e9bdc58b",
      "e9bdc58b",
      "usn-9718-1-ncurses-vulnerability-7e2684"
    ]
  },
  {
    "slug": "quantum-security-debate-intensifies-amid-rsa-2048-2719190f",
    "title": "Quantum Security Debate Intensifies Amid RSA-2048 Rumors",
    "summary": "Rumors on X claimed AI could break RSA-2048, a widely used public-key encryption standard. The claim was unfounded, but the discussion highlighted the urgency of post-quantum cryptography research, as Anthropic released four papers and the NSA urged industry to prepare. Security teams should monitor emerging post-quantum algorithms and assess transition plans, but no immediate patch or vulnerability exists.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/preparing-for-a-post-quantum-cryptography-world/",
    "publishedAt": "2026-12-07T18:59:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "quantum-security-debate-intensifies-amid-rsa-2048",
      "article-2719190f",
      "2719190f",
      "quantum-security-debate-intensifies-amid-rsa-2048-61b153",
      "quantum-security-debate-intensifies-amid-rsa-2048-rumors"
    ]
  },
  {
    "slug": "usn-9649-1-openssh-vulnerabilities-37462524",
    "title": "USN-9649-1: OpenSSH vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS. (CVE-2023-48795) It was discovered that OpenSSH incorrectly handled the DisableForwarding directive. This issue only affected Ubuntu 18.04 LTS and Ubuntu 20.04 LTS. (CVE-2026-35388) It was discovered that the security fix in USN-8804-1 introduced a pointer truncation on 64-bit systems in the OpenSSH server when handling GSSAPI authentication errors.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9649-1",
    "publishedAt": "2026-12-07T18:48:21.000Z",
    "cves": [
      "CVE-2023-48795",
      "CVE-2026-35388",
      "CVE-2021-41617",
      "CVE-2025-32728",
      "CVE-2025-61984",
      "CVE-2026-60000"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9649-1-openssh-vulnerabilities",
      "article-37462524",
      "37462524",
      "usn-9649-1-openssh-vulnerabilities-7e333b"
    ]
  },
  {
    "slug": "polkit-agent-helper-crash-vulnerability-discovered-0bde8745",
    "title": "Polkit Agent Helper Crash Vulnerability Discovered",
    "summary": "A local attacker could exploit a flaw in Ubuntu's polkit-agent-helper-1 to crash the polkit service. The flaw stems from improper handling of excessively long input, causing a denial-of-service; no remote code execution is possible, and the CVSS score is moderate. Ubuntu released an update that validates input length; administrators should apply the patch or restart polkit to mitigate the issue.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9669-1",
    "publishedAt": "2026-12-07T18:36:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "polkit-agent-helper-crash-vulnerability-discovered",
      "article-0bde8745",
      "0bde8745",
      "polkit-agent-helper-crash-vulnerability-discovered-7e3252"
    ]
  },
  {
    "slug": "access-reviews-focused-on-compliance-not-risk-9ced0190",
    "title": "Access Reviews Focused on Compliance, Not Risk",
    "summary": "Many organizations conduct access reviews primarily to satisfy compliance requirements rather than to mitigate real security risk. The article argues that effective reviews should prioritize risk-based controls, continuous monitoring, and role-based access adjustments. Security teams should adopt dynamic review frameworks and integrate automated tooling to ensure access aligns with current threat posture.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cybersecurity-operations/access-reviews-are-compliance-theater-what-reduces-risk",
    "publishedAt": "2026-12-07T18:20:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "access-reviews-focused-on-compliance-not-risk",
      "article-9ced0190",
      "9ced0190",
      "access-reviews-focused-on-compliance-not-risk-4ac6d4"
    ]
  },
  {
    "slug": "postgresql-rce-vulnerabilities-discovered-in-multi-ed3a7c86",
    "title": "PostgreSQL RCE Vulnerabilities Discovered in Multiple CVEs",
    "summary": "PostgreSQL servers face multiple vulnerabilities enabling arbitrary code execution or crashes. CVE-2026-6460, CVE-2026-116306, and CVE-2026-16237 stem from improper handling of composite types, concurrent row changes, and view visibility, allowing unauthenticated or authenticated RCE and potential denial of service. Apply the latest PostgreSQL patch set immediately to eliminate the exploitation risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9533-1",
    "publishedAt": "2026-12-07T18:11:59.000Z",
    "cves": [
      "CVE-2026-6460",
      "CVE-2026-116306",
      "CVE-2026-16237"
    ],
    "additionalSources": [],
    "aliases": [
      "postgresql-rce-vulnerabilities-discovered-in-multi",
      "article-ed3a7c86",
      "ed3a7c86",
      "postgresql-rce-vulnerabilities-discovered-in-multi-7e41dd",
      "postgresql-rce-vulnerabilities-discovered-in-multiple-cves"
    ]
  },
  {
    "slug": "apple-releases-watchos-27-3-rc-candidate-47c95ad7",
    "title": "Apple Releases watchOS 27.3 RC Candidate",
    "summary": "Apple released watchOS 27.3 RC, a release candidate for the upcoming watchOS version, available for download via the Apple Developer portal. The update includes minor bug fixes, performance improvements, and updated release notes. No security advisories or patches are included in this release, and users are advised to test the candidate before deploying to production.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261207b/",
    "publishedAt": "2026-12-07T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-watchos-27-3-rc-candidate",
      "article-47c95ad7",
      "47c95ad7",
      "apple-releases-watchos-27-3-rc-candidate-288a9d"
    ]
  },
  {
    "slug": "apple-releases-ipados-26-7-4-update-113848cb",
    "title": "Apple Releases iPadOS 26.7.4 Update",
    "summary": "Apple released iPadOS 26.7.4, a maintenance update for iPad devices, available for download through the Apple Developer portal. The update contains minor bug fixes, performance enhancements, and updated release notes. No security advisories or patches are included in this release, and users should test the update before deploying to production.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261207a/",
    "publishedAt": "2026-12-07T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-ipados-26-7-4-update",
      "article-113848cb",
      "113848cb",
      "apple-releases-ipados-26-7-4-update-288a9d"
    ]
  },
  {
    "slug": "apple-releases-macos-27-3-release-candidate-a35b0fd0",
    "title": "Apple Releases macOS 27.3 Release Candidate",
    "summary": "Apple released the macOS 27.3 release candidate, targeting macOS users seeking early access. The candidate incorporates minor bug fixes and performance tweaks, with no disclosed security vulnerabilities or CVEs. Security teams should download the RC from Apple’s official site, validate in a staging environment, and monitor for any unexpected behavior before production rollout.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261207e/",
    "publishedAt": "2026-12-07T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-macos-27-3-release-candidate",
      "article-a35b0fd0",
      "a35b0fd0",
      "apple-releases-macos-27-3-release-candidate-288a9d"
    ]
  },
  {
    "slug": "apple-releases-tvos-27-3-rc-1e5e1c9c",
    "title": "Apple Releases tvOS 27.3 RC",
    "summary": "Apple released the tvOS 27.3 release candidate, offering early access to the latest tvOS features. The candidate contains minor bug fixes and performance improvements, with no publicly disclosed security issues or CVEs. Users should download the RC from Apple’s official site, test in a controlled environment, and verify stability before deployment.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261207d/",
    "publishedAt": "2026-12-07T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-tvos-27-3-rc",
      "article-1e5e1c9c",
      "1e5e1c9c",
      "apple-releases-tvos-27-3-rc-288a9d"
    ]
  },
  {
    "slug": "apple-releases-visionos-27-3-rc-6fb37771",
    "title": "Apple Releases visionOS 27.3 RC",
    "summary": "Apple released the visionOS 27.3 release candidate, giving developers early access to the latest visionOS features. The candidate includes minor bug fixes and performance improvements, with no publicly disclosed security vulnerabilities or CVEs. Users should download the RC from Apple’s official site, test in a staging environment, and verify stability before production deployment.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261207c/",
    "publishedAt": "2026-12-07T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-visionos-27-3-rc",
      "article-6fb37771",
      "6fb37771",
      "apple-releases-visionos-27-3-rc-288a9d"
    ]
  },
  {
    "slug": "xcode-27-3-rc-released-4515c5df",
    "title": "Xcode 27.3 RC Released",
    "summary": "Apple released Xcode 27.3 RC (27C47) as a pre-release version. The release includes updated toolchains, new Swift language features, and bug fixes, but no security advisories are associated with this version. Developers should download the RC from the official Apple Developer portal and test compatibility before deploying to production today.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261207h/",
    "publishedAt": "2026-12-07T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "xcode-27-3-rc-released",
      "article-4515c5df",
      "4515c5df",
      "xcode-27-3-rc-released-288a9d"
    ]
  },
  {
    "slug": "ios-27-3-rc-released-383b25d4",
    "title": "iOS 27.3 RC Released",
    "summary": "Apple released iOS 27.3 RC (24C65) as a pre-release version for developers. The release contains new features, performance improvements, and bug fixes, but no security advisories are linked to this version. Developers should download the RC from the official Apple Developer portal, test device compatibility, and avoid deploying to production until the final release.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261207g/",
    "publishedAt": "2026-12-07T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ios-27-3-rc-released",
      "article-383b25d4",
      "383b25d4",
      "ios-27-3-rc-released-288a9d"
    ]
  },
  {
    "slug": "ipados-27-3-rc-released-7d70ebcc",
    "title": "iPadOS 27.3 RC Released",
    "summary": "Apple released the iPadOS 27.3 release candidate (24C65) as part of its ongoing OS updates. The candidate includes minor bug fixes and performance improvements, but no security vulnerabilities or patches are disclosed in the release notes. Users should download the RC to test new features and report any issues before the final stable release.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261207f/",
    "publishedAt": "2026-12-07T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ipados-27-3-rc-released",
      "article-7d70ebcc",
      "7d70ebcc",
      "ipados-27-3-rc-released-288a9d"
    ]
  },
  {
    "slug": "ai-assisted-attack-steals-9-000-apereo-mfa-secrets-74188ef3",
    "title": "AI-Assisted Attack Steals 9,000 Apereo MFA Secrets",
    "summary": "An unknown threat actor used a large-language-model assisted workflow to compromise Apereo CAS servers, extracting roughly 9,000 MFA secrets. The attack leveraged automated credential-stealing scripts, bypassing standard authentication; no evidence of active exploitation beyond secret theft. Apereo should revoke compromised MFA secrets, enforce multi-factor enforcement, and review server hardening to mitigate future LLM-guided attacks.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/ai-assisted-hacker-breaches-apereo-cas.html",
    "publishedAt": "2026-12-07T17:50:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-assisted-attack-steals-9-000-apereo-mfa-secrets",
      "article-74188ef3",
      "74188ef3",
      "ai-assisted-attack-steals-9-000-apereo-mfa-secrets-24f249"
    ]
  },
  {
    "slug": "eye-of-gnome-png-vulnerabilities-enable-arbitrary-5626f8c0",
    "title": "Eye of GNOME PNG Vulnerabilities Enable Arbitrary Code Execution",
    "summary": "Eye of GNOME has two PNG parsing flaws that let attackers crash or run code when a user opens a image. The first flaw (CVE-2026-107651) fails to track parser state across metadata chunks; the second (CVE-2026-118475) ignores color profile validation, enabling remote code execution. GNOME released patches for both CVEs; users should update Eye of GNOME promptly to mitigate exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9554-1",
    "publishedAt": "2026-12-07T17:32:08.000Z",
    "cves": [
      "CVE-2026-107651",
      "CVE-2026-118475"
    ],
    "additionalSources": [],
    "aliases": [
      "eye-of-gnome-png-vulnerabilities-enable-arbitrary",
      "article-5626f8c0",
      "5626f8c0",
      "eye-of-gnome-png-vulnerabilities-enable-arbitrary-7e40f1",
      "eye-of-gnome-png-vulnerabilities-enable-arbitrary-code-execu"
    ]
  },
  {
    "slug": "aws-re-invent-highlights-key-security-announcement-4692f263",
    "title": "AWS re:Invent Highlights Key Security Announcements 2026",
    "summary": "AWS re:Invent 2026 presented a series of security-focused announcements relevant to security teams. Key topics included updates to cloud security controls, new threat detection services, and enhancements to compliance tooling, though no specific CVE or exploit was disclosed. Security teams should review the new releases, apply any available patches, and update monitoring configurations accordingly.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/top-aws-reinvent-announcements-for-security-teams-in-2026",
    "publishedAt": "2026-12-07T17:22:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aws-re-invent-highlights-key-security-announcement",
      "article-4692f263",
      "4692f263",
      "aws-re-invent-highlights-key-security-announcement-3d4ba2",
      "aws-re-invent-highlights-key-security-announcements-2026"
    ]
  },
  {
    "slug": "red-hat-issues-advisory-for-multiple-product-vulne-c161f698",
    "title": "Red Hat Issues Advisory for Multiple Product Vulnerabilities",
    "summary": "Red Hat released advisory AV26-1235 addressing vulnerabilities in RHEL 10/8/9, Hardened Images, and OpenShift Container Platform 4/5. The flaws involve insufficient input validation and privilege escalation paths that could allow local attackers to gain elevated privileges. Administrators should apply the vendor patches as soon as available and review system hardening guidelines to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1235",
    "publishedAt": "2026-12-07T17:01:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-advisory-for-multiple-product-vulne",
      "article-c161f698",
      "c161f698",
      "red-hat-issues-advisory-for-multiple-product-vulne-cc2dd6",
      "red-hat-issues-advisory-for-multiple-product-vulnerabilities"
    ]
  },
  {
    "slug": "ubuntu-releases-mod-perl-patches-for-rce-flaws-acedf53b",
    "title": "Ubuntu Releases mod_perl Patches for RCE Flaws",
    "summary": "Ubuntu disclosed mod_perl vulnerabilities in Apache HTTP Server allowing remote denial-of-service or arbitrary code execution. The issues comprise a NULL pointer dereference (CVE-2026-116001) and stack buffer overflows in credential handling (CVE-2026-116005, CVE-2026-116032) enabling potential remote code execution. Ubuntu provides updated packages; administrators must apply security patches promptly to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9596-1",
    "publishedAt": "2026-12-07T17:01:04.000Z",
    "cves": [
      "CVE-2026-116001",
      "CVE-2026-116005",
      "CVE-2026-116032"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-releases-mod-perl-patches-for-rce-flaws",
      "article-acedf53b",
      "acedf53b",
      "ubuntu-releases-mod-perl-patches-for-rce-flaws-7e3f18"
    ]
  },
  {
    "slug": "usn-9149-2-minimagick-regression-45a07642",
    "title": "USN-9149-2: MiniMagick regression",
    "summary": "USN-9149-1 fixed a vulnerability in MiniMagick. Unfortunately, the fix for CVE-2019-13574 caused MiniMagick to fail to open local files whose names contained spaces, percent signs, non-ASCII characters, or colons. This update also provides the fix for Ubuntu 16.04 LTS.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9149-2",
    "publishedAt": "2026-12-07T16:59:40.000Z",
    "cves": [
      "CVE-2019-13574"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9149-2-minimagick-regression",
      "article-45a07642",
      "45a07642",
      "usn-9149-2-minimagick-regression-7e79b0"
    ]
  },
  {
    "slug": "copilot-fusion-tops-coding-agent-index-at-lower-co-05ef3fe3",
    "title": "Copilot Fusion Tops Coding Agent Index at Lower Cost",
    "summary": "GitHub introduced Copilot Fusion, an agentic coding tool that selects models, workflow, and reasoning for each coding turn. The system achieved first place on the Artificial Analysis Coding Agent Index, outperforming competitors while reducing cost to one-third of alternatives. Developers can adopt Copilot Fusion to accelerate coding tasks and lower expenses, though performance may vary with project complexity.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/ai-and-ml/copilot-fusion-1-among-coding-agents-at-one-third-the-cost/",
    "publishedAt": "2026-12-07T16:54:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "copilot-fusion-tops-coding-agent-index-at-lower-co",
      "article-05ef3fe3",
      "05ef3fe3",
      "copilot-fusion-tops-coding-agent-index-at-lower-co-15a614",
      "copilot-fusion-tops-coding-agent-index-at-lower-cost"
    ]
  },
  {
    "slug": "apache-polaris-vulnerability-cve-2026-129974-explo-5eb06e88",
    "title": "Apache Polaris Vulnerability CVE-2026-129974 Exploits Authorization",
    "summary": "Apache released advisory AV26-1234 for a CVE-2026-129974 flaw in Polaris versions 1.9.0 and earlier. The issue allows attackers to bypass authorization during table rename operations, potentially escalating privileges within the database. Apply the latest Polaris patch or upgrade to a supported version and eliminate the privilege escalation risk in the system.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/apache-security-advisory-av26-1234",
    "publishedAt": "2026-12-07T16:52:56.000Z",
    "cves": [
      "CVE-2026-129974"
    ],
    "additionalSources": [],
    "aliases": [
      "apache-polaris-vulnerability-cve-2026-129974-explo",
      "article-5eb06e88",
      "5eb06e88",
      "apache-polaris-vulnerability-cve-2026-129974-explo-5d2c7c",
      "apache-polaris-vulnerability-cve-2026-129974-exploits-author"
    ]
  },
  {
    "slug": "freecad-rce-vulnerabilities-allow-arbitrary-comman-79481d0c",
    "title": "FreeCAD RCE Vulnerabilities Allow Arbitrary Command Execution",
    "summary": "FreeCAD users face three RCE flaws (CVE-2021-45844, CVE-2021-45845, CVE-2026-34789) that let attackers run arbitrary commands by opening crafted DWG files, job reports, or documents. Root cause is unsanitized file names, unvalidated path workbench input, and unrestricted Python imports, enabling unauthenticated RCE. Users should avoid opening untrusted files and apply vendor patches that sanitize inputs and restrict module imports.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9564-1",
    "publishedAt": "2026-12-07T16:52:03.000Z",
    "cves": [
      "CVE-2021-45844",
      "CVE-2021-45845",
      "CVE-2026-34789"
    ],
    "additionalSources": [],
    "aliases": [
      "freecad-rce-vulnerabilities-allow-arbitrary-comman",
      "article-79481d0c",
      "79481d0c",
      "freecad-rce-vulnerabilities-allow-arbitrary-comman-7e407c",
      "freecad-rce-vulnerabilities-allow-arbitrary-command-executio"
    ]
  },
  {
    "slug": "dell-secure-connect-gateway-vulnerabilities-adviso-d139a76d",
    "title": "Dell Secure Connect Gateway Vulnerabilities Advisory",
    "summary": "Dell has issued a security advisory for the Secure Connect Gateway - Virtual Edition, affecting versions prior to 5.36.00.16. The advisory lists multiple vulnerabilities that could allow attackers to gain unauthorized access or disrupt gateway services, though no exploitation evidence is reported. Administrators should review the Dell Security Advisory DSA-2026-507, apply the latest firmware updates, and verify connectivity after patching.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/dell-security-advisory-av26-1233",
    "publishedAt": "2026-12-07T16:45:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "dell-secure-connect-gateway-vulnerabilities-adviso",
      "article-d139a76d",
      "d139a76d",
      "dell-secure-connect-gateway-vulnerabilities-adviso-699b87",
      "dell-secure-connect-gateway-vulnerabilities-advisory"
    ]
  },
  {
    "slug": "usn-9663-1-mongodb-php-driver-vulnerabilities-a8f234c8",
    "title": "USN-9663-1: MongoDB PHP driver vulnerabilities",
    "summary": "It was discovered that the MongoDB PHP driver did not limit the nesting depth when encoding and decoding BSON documents. An attacker could possibly use this issue to cause the MongoDB PHP driver to crash, resulting in a denial of service, or cause encoded documents to omit fields. (CVE-2026-106436) In addition, this update fixes the MongoDB extension failing to load on Ubuntu 22.04 LTS.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9663-1",
    "publishedAt": "2026-12-07T16:35:07.000Z",
    "cves": [
      "CVE-2026-106436",
      "CVE-2026-6811",
      "CVE-2026-112368",
      "CVE-2026-84968",
      "CVE-2026-106432"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9663-1-mongodb-php-driver-vulnerabilities",
      "article-a8f234c8",
      "a8f234c8",
      "usn-9663-1-mongodb-php-driver-vulnerabilities-7e3269"
    ]
  },
  {
    "slug": "ubuntu-reports-upx-heap-overflow-vulnerability-c653d44e",
    "title": "Ubuntu Reports UPX Heap Overflow Vulnerability",
    "summary": "Ubuntu Security Notice USN-9707-1 reports a heap-based buffer overflow in UPX due to incorrect handling of TMT executables. An attacker could craft a file to trigger the overflow, potentially crashing UPX and causing denial of service, though no exploitation has been observed. Users should update to the patched UPX release and avoid untrusted packed files until fixed.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9707-1",
    "publishedAt": "2026-12-07T16:25:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ubuntu-reports-upx-heap-overflow-vulnerability",
      "article-c653d44e",
      "c653d44e",
      "ubuntu-reports-upx-heap-overflow-vulnerability-7e26fc"
    ]
  },
  {
    "slug": "ubuntu-discloses-undertow-cves-enabling-request-sm-deece341",
    "title": "Ubuntu Discloses Undertow CVEs Enabling Request Smuggling",
    "summary": "Ubuntu Security Notice USN-9706-1 discloses three Undertow CVEs that enable HTTP request smuggling when used behind certain proxy servers. CVE-2026-28367, CVE-2026-28368, and CVE-2026-28369 arise from improper header parsing, leading to potential request manipulation and denial of service, though no active exploitation has been reported. Ubuntu recommends upgrading to the patched Undertow version and reviewing proxy configurations to mitigate smuggling risks.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9706-1",
    "publishedAt": "2026-12-07T16:24:56.000Z",
    "cves": [
      "CVE-2026-28367",
      "CVE-2026-28368",
      "CVE-2026-28369"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-discloses-undertow-cves-enabling-request-sm",
      "article-deece341",
      "deece341",
      "ubuntu-discloses-undertow-cves-enabling-request-sm-7e2700",
      "ubuntu-discloses-undertow-cves-enabling-request-smuggling"
    ]
  },
  {
    "slug": "unhcr-data-breach-exposes-660-000-personal-records-b3554132",
    "title": "UNHCR Data Breach Exposes 660,000 Personal Records",
    "summary": "UNHCR disclosed a data breach affecting 660,000 refugees, exposing names, emails, employment, and health information. The breach, details not specified, compromised personal data that could enable identity theft or targeted phishing, impacting vulnerable populations. UNHCR has notified affected individuals and is implementing enhanced security controls; organizations should monitor for related credential misuse.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/unhcr-says-660000-impacted-data-breach-refugees",
    "publishedAt": "2026-12-07T16:22:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "unhcr-data-breach-exposes-660-000-personal-records",
      "article-b3554132",
      "b3554132",
      "unhcr-data-breach-exposes-660-000-personal-records-92a32d"
    ]
  },
  {
    "slug": "nuget-introduces-staged-publishing-for-package-rel-911fb3bc",
    "title": "NuGet Introduces Staged Publishing for Package Releases",
    "summary": "NuGet has added staged publishing to its package distribution system, targeting .NET developers and CI/CD pipelines. The new controls enforce incremental release approvals and automated security scans, reducing malicious or vulnerable packages reaching production. Developers should adopt the staged publishing workflow and configure pipelines to enforce the new checks; NuGet will update the CLI and registry soon.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/nuget-staged-publishing",
    "publishedAt": "2026-12-07T16:17:48.144Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nuget-introduces-staged-publishing-for-package-rel",
      "article-911fb3bc",
      "911fb3bc",
      "nuget-introduces-staged-publishing-for-package-rel-3a2be8",
      "nuget-introduces-staged-publishing-for-package-releases"
    ]
  },
  {
    "slug": "rhel-7-els-releases-important-krb5-security-update-816930ed",
    "title": "RHEL 7 ELS Releases Important krb5 Security Update",
    "summary": "Red Hat issued an important krb5 security update for RHEL 7 Extended Lifecycle Support. The update addresses a krb5 vulnerability that could allow authentication bypass or privilege escalation, with CVSS indicating high severity. Apply the RHSA-2026:109501 update promptly, verify Kerberos authentication integrity, and monitor for anomalous authentication attempts to maintain secure access.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109501",
    "publishedAt": "2026-12-07T15:39:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhel-7-els-releases-important-krb5-security-update",
      "article-816930ed",
      "816930ed",
      "rhel-7-els-releases-important-krb5-security-update-2ee497"
    ]
  },
  {
    "slug": "nexcol-export-system-breach-exposes-125-000-files-996a361a",
    "title": "Nexcol Export System Breach Exposes 125,000 Files",
    "summary": "A cyberattack on Canada’s Nexcol export system exposed 125,000 files and affected about 4,600 entities. The breach likely involved credential compromise or unauthorized access, though the exploitation vector was not disclosed, raising concerns over sensitive military export data. Security teams should audit access controls, enforce MFA, and monitor for anomalous activity on Nexcol and related systems.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Check Point Research",
    "sourceUrl": "https://research.checkpoint.com/2026/7th-december-threat-intelligence-report/",
    "publishedAt": "2026-12-07T15:08:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nexcol-export-system-breach-exposes-125-000-files",
      "article-996a361a",
      "996a361a",
      "nexcol-export-system-breach-exposes-125-000-files-3c1779"
    ]
  },
  {
    "slug": "gta-vi-drives-infostealer-and-remote-access-malwar-679bbe07",
    "title": "GTA VI Drives Infostealer and Remote Access Malware Distribution",
    "summary": "Cybercriminals use the hype around GTA VI to lure victims into installing infostealers and remote access malware. The malware harvests payment information, steals corporate credentials, and establishes persistent remote control over compromised gaming PCs. Security teams should enforce strict download policies, monitor for credential theft, and isolate affected systems to prevent lateral movement.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/grand-theft-access-how-gta-vi-became-a-lure-in-a-cybercrime-ecosystem/",
    "publishedAt": "2026-12-07T15:00:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gta-vi-drives-infostealer-and-remote-access-malwar",
      "article-679bbe07",
      "679bbe07",
      "gta-vi-drives-infostealer-and-remote-access-malwar-28e8a5",
      "gta-vi-drives-infostealer-and-remote-access-malware-distribu"
    ]
  },
  {
    "slug": "doordash-breach-exposes-274-million-email-addresse-fcf12c88",
    "title": "DoorDash Breach Exposes 274 Million Email Addresses",
    "summary": "DoorDash suffered a data breach that exposed about 274 million email addresses, confirmed by Have I Been Pwned and reported by multiple outlets. The breach likely involved credential harvesting or phishing, potentially enabling credential stuffing attacks, though no active exploitation has been confirmed. Security teams should verify account integrity, enforce multi-factor authentication, and monitor for suspicious activity to mitigate compromise.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/doordash-hack-allegedly-exposed-274-million-email-addresses/",
    "publishedAt": "2026-12-07T14:51:42.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/274-million-emails-potentially-impacted-by-doordash-data-breach/"
      }
    ],
    "aliases": [
      "doordash-breach-exposes-274-million-email-addresse",
      "article-fcf12c88",
      "fcf12c88",
      "doordash-breach-exposes-274-million-email-addresse-6ed491",
      "doordash-breach-exposes-274-million-email-addresses"
    ]
  },
  {
    "slug": "hashicorp-release-keys-stolen-via-compromised-bot-92e53827",
    "title": "HashiCorp Release Keys Stolen via Compromised Bot Accounts",
    "summary": "HashiCorp suffered a GitHub breach where attackers compromised two automation bot accounts, harvesting credentials from 12 repositories, including Vault and Terraform providers. The stolen credentials likely included release-signing keys, enabling attackers to sign and distribute malicious updates that could bypass signature verification. HashiCorp must revoke bot tokens, rotate signing keys, and audit repository access controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/steal-hashicorp-release-keys/",
    "publishedAt": "2026-12-07T14:41:58.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/"
      }
    ],
    "aliases": [
      "hashicorp-release-keys-stolen-via-compromised-bot",
      "article-92e53827",
      "92e53827",
      "hashicorp-release-keys-stolen-via-compromised-bot-33b350",
      "hashicorp-release-keys-stolen-via-compromised-bot-accounts"
    ]
  },
  {
    "slug": "microsoft-exchange-cve-2026-145693-enables-remote-4fb64931",
    "title": "Microsoft Exchange CVE-2026-145693 Enables Remote Code Execution",
    "summary": "Microsoft Exchange Server was compromised by the CVE-2026-145693 vulnerability, allowing attackers to execute arbitrary code on affected systems. The flaw permits unauthenticated remote code execution via crafted HTTP requests, granting full system control and potential session hijacking. CISA has mandated federal agencies to apply Microsoft’s patch immediately, with a Thursday deadline to close the vulnerability.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/exchange-server-zero-day-cve-2026-145693-exploited/",
    "publishedAt": "2026-12-07T14:40:49.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [
      {
        "source": "CERT-EU Security Advisories",
        "sourceUrl": "https://cert.europa.eu/publications/security-advisories/2026-023/"
      },
      {
        "source": "Dark Reading",
        "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/attackers-critical-microsoft-exchange-zero-day"
      },
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/weekly-recap-exchange-0-day-iphone.html"
      },
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/cisa-orders-feds-to-mitigate-exploited-exchange-flaw-by-thursday/"
      }
    ],
    "aliases": [
      "microsoft-exchange-cve-2026-145693-enables-remote",
      "article-4fb64931",
      "4fb64931",
      "microsoft-exchange-cve-2026-145693-enables-remote-47e9ec",
      "microsoft-exchange-cve-2026-145693-enables-remote-code-execu"
    ]
  },
  {
    "slug": "opal-zero-introduces-ai-agent-kill-switch-48bbac2c",
    "title": "Opal Zero Introduces AI Agent Kill Switch",
    "summary": "Opal Security launched Runtime Agent Steering in Opal Zero, adding a kill switch that evaluates AI agent calls before execution. The feature links agents to owners and governs access on a just-in-time basis, allowing organizations to block, redirect, or approve tool calls. Security teams should integrate the new steering module to enforce real-time AI governance and reduce unintended agent activity.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/opal-security-runtime-agent-steering/",
    "publishedAt": "2026-12-07T14:37:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "opal-zero-introduces-ai-agent-kill-switch",
      "article-48bbac2c",
      "48bbac2c",
      "opal-zero-introduces-ai-agent-kill-switch-dd1335"
    ]
  },
  {
    "slug": "greece-s-tax-portal-offline-during-cyberattack-pro-b4a763c3",
    "title": "Greece’s Tax Portal Offline During Cyberattack Probe",
    "summary": "Greece’s online tax portal myAADE was taken offline for nearly three hours amid a cyberattack investigation. Investigators found no evidence of personal data leakage, indicating the attack likely targeted system availability rather than data exfiltration. Authorities recommend monitoring for further disruptions and implementing robust incident response protocols to mitigate future outages.",
    "category": "General",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/greece-tax-portal-myaade-disruption",
    "publishedAt": "2026-12-07T14:32:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "greece-s-tax-portal-offline-during-cyberattack-pro",
      "article-b4a763c3",
      "b4a763c3",
      "greece-s-tax-portal-offline-during-cyberattack-pro-7a5ab0",
      "greece-s-tax-portal-offline-during-cyberattack-probe"
    ]
  },
  {
    "slug": "reddit-accepts-19m-fine-for-child-safety-violation-88cd85dd",
    "title": "Reddit Accepts £19M Fine for Child Safety Violations",
    "summary": "Reddit agreed to abandon its appeal and accept a nearly $19 million fine imposed by the U.K. data protection regulator for alleged child safety violations. The penalty follows findings that Reddit failed to implement adequate safeguards against child exploitation content and user harm. The settlement underscores the importance of robust child protection policies and compliance with international data protection standards.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/reddit-online-safety-uk-fine",
    "publishedAt": "2026-12-07T14:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "reddit-accepts-19m-fine-for-child-safety-violation",
      "article-88cd85dd",
      "88cd85dd",
      "reddit-accepts-19m-fine-for-child-safety-violation-6c4f72",
      "reddit-accepts-19m-fine-for-child-safety-violations"
    ]
  },
  {
    "slug": "saviynt-launches-ai-agent-identity-authority-af8f532c",
    "title": "Saviynt Launches AI Agent Identity Authority",
    "summary": "Saviynt announced the general availability of Agent Identity Authority, an IDP designed for AI agents and non-human identities, within its Zuma platform. The solution establishes verifiable identities for AI agents, links their actions to authorizing humans or systems, and preserves delegated authority across agents. Organizations should integrate Agent Identity Authority to enforce authentication, authorization, and audit trails for AI-driven processes.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/saviynt-agent-identity-authority/",
    "publishedAt": "2026-12-07T14:27:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "saviynt-launches-ai-agent-identity-authority",
      "article-af8f532c",
      "af8f532c",
      "saviynt-launches-ai-agent-identity-authority-503501"
    ]
  },
  {
    "slug": "banks-leak-hashed-ssns-to-reddit-and-x-0de004e4",
    "title": "Banks Leak Hashed SSNs to Reddit and X",
    "summary": "Eight banks and credit unions inadvertently transmitted hashed Social Security numbers from unfinished forms to Reddit and X platforms. The incident exposes potential privacy risks, as hashed SSNs can be vulnerable to de-hashing attacks or used for identity fraud. Financial institutions should audit data handling practices, enforce strict access controls, and notify affected customers to mitigate potential misuse.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/privacy/2026/12/your-bank-may-have-sent-your-ssn-to-reddit-and-x",
    "publishedAt": "2026-12-07T14:22:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "banks-leak-hashed-ssns-to-reddit-and-x",
      "article-0de004e4",
      "0de004e4",
      "banks-leak-hashed-ssns-to-reddit-and-x-4c81eb"
    ]
  },
  {
    "slug": "stolen-payment-certificate-used-for-265k-fraudulen-9b36d911",
    "title": "Stolen Payment Certificate Used for $265k Fraudulent Payouts",
    "summary": "Hackers used a stolen Chilean logistics company’s payment certificate and private key to submit 49 fraudulent payouts totaling 249 million Chilean pesos, about $265,000, within an hour. The payment provider accepted the instructions and processed the funds, demonstrating a credential-based fraud exploit. Teams should revoke the certificate, enforce key-rotation, and monitor payout activity to mitigate similar credential-exploitation attacks.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/payment-certificate/",
    "publishedAt": "2026-12-07T14:20:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "stolen-payment-certificate-used-for-265k-fraudulen",
      "article-9b36d911",
      "9b36d911",
      "stolen-payment-certificate-used-for-265k-fraudulen-1f60ef",
      "stolen-payment-certificate-used-for-265k-fraudulent-payouts"
    ]
  },
  {
    "slug": "netwrix-1secure-expands-to-track-ai-agent-identiti-c4797e78",
    "title": "Netwrix 1Secure Expands to Track AI Agent Identities",
    "summary": "Netwrix announced a beta extension to 1Secure that discovers and maps AI agents operating within corporate environments. The new feature identifies ownership gaps and the sensitive data each agent can access, addressing blind spots in traditional IAM visibility. Security teams should enable the beta, review discovered agent credentials, and enforce least-privilege policies to mitigate data exposure risks.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/netwrix-1secure-innovations/",
    "publishedAt": "2026-12-07T14:15:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "netwrix-1secure-expands-to-track-ai-agent-identiti",
      "article-c4797e78",
      "c4797e78",
      "netwrix-1secure-expands-to-track-ai-agent-identiti-32875a",
      "netwrix-1secure-expands-to-track-ai-agent-identities"
    ]
  },
  {
    "slug": "appviewx-expands-leadership-with-former-cyberark-e-2f5711c4",
    "title": "AppViewX Expands Leadership with Former CyberArk Exec",
    "summary": "AppViewX announced new board appointments, adding former CyberArk executive Vasu Jakkal, to bolster its machine and agent identity security strategy. The leadership expansion follows a year of growth and product expansion, positioning the company for AI and quantum enterprise markets. Stakeholders should monitor upcoming releases and strategic initiatives as the company scales its identity security solutions.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/appviewx-strengthens-leadership-team-following-year-of-growth-and-product-expansion/",
    "publishedAt": "2026-12-07T14:14:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "appviewx-expands-leadership-with-former-cyberark-e",
      "article-2f5711c4",
      "2f5711c4",
      "appviewx-expands-leadership-with-former-cyberark-e-197c35",
      "appviewx-expands-leadership-with-former-cyberark-exec"
    ]
  },
  {
    "slug": "panorays-research-94-of-enterprises-still-have-ven-ec850dd4",
    "title": "Panorays Research: 94% of Enterprises Still Have Vendors Exposed to PHP2Shell One Month After Disclosure",
    "summary": "NEW YORK, USA, December 7th, 2026, CyberNewswire Panorays, a global provider of third-party security risk management software, has released new research examining the extent of enterprise supply chain exposure to PHP2Shell, one month after the disclosure of two critical remote code execution vulnerabilities affecting the widely used PHP programming language.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/panorays-research-94-of-enterprises-still-have-vendors-exposed-to-php2shell-one-month-after-disclosure/",
    "publishedAt": "2026-12-07T14:12:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "panorays-research-94-of-enterprises-still-have-ven",
      "article-ec850dd4",
      "ec850dd4",
      "panorays-research-94-of-enterprises-still-have-ven-c4c455",
      "panorays-research-94-of-enterprises-still-have-vendors-expos"
    ]
  },
  {
    "slug": "artex-intrusions-reveal-270-commands-in-one-hour-44321ae1",
    "title": "ARTEX Intrusions Reveal 270+ Commands in One Hour",
    "summary": "Huntress documents ARTEX intrusions that ran 270+ commands in an hour, using zz strings and leaked intent IDs to target mobile devices. The attacks exploit Android intent hijacking and obfuscated payloads, enabling data exfiltration and persistence without user interaction. Defenders should monitor intent traffic, block unknown zz strings, and enforce app integrity checks to detect and stop ARTEX activity.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/detecting-artex-intrusions",
    "publishedAt": "2026-12-07T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artex-intrusions-reveal-270-commands-in-one-hour",
      "article-44321ae1",
      "44321ae1",
      "artex-intrusions-reveal-270-commands-in-one-hour-1edaa0"
    ]
  },
  {
    "slug": "fido-alliance-launches-phishing-resistant-phone-ve-4dc42968",
    "title": "FIDO Alliance Launches Phishing-Resistant Phone Verification",
    "summary": "The FIDO Alliance introduced a Phone Number Possession Verification (PNPV) standard to counter SMS OTP phishing. PNPV builds on cryptographic phone-number verification concepts and a phone-number possession API, aiming to provide a globally interoperable, privacy-preserving authentication layer. Security teams should adopt the standard once published, integrate it with existing FIDO2 credentials, and monitor for implementation gaps.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/fido-alliance-pnpv-solution/",
    "publishedAt": "2026-12-07T13:57:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fido-alliance-launches-phishing-resistant-phone-ve",
      "article-4dc42968",
      "4dc42968",
      "fido-alliance-launches-phishing-resistant-phone-ve-2412cf",
      "fido-alliance-launches-phishing-resistant-phone-verification"
    ]
  },
  {
    "slug": "ai-attackers-exploit-detection-gaps-5de56ab6",
    "title": "AI Attackers Exploit Detection Gaps",
    "summary": "Attackers using AI can bypass detection by altering tactics, exposing a gap in AI SOCs that rely on isolated indicators. The flaw lets attackers move low and slow or spread activity across alerts analysts cannot review in time, creating a threat surface. Teams should redesign detection logic to correlate behaviors across alerts and adopt holistic analytics to close the gap.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/the-detection-gap-ai-driven-attackers.html",
    "publishedAt": "2026-12-07T13:44:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-attackers-exploit-detection-gaps",
      "article-5de56ab6",
      "5de56ab6",
      "ai-attackers-exploit-detection-gaps-17ab07"
    ]
  },
  {
    "slug": "doj-defines-ai-safeguard-assessment-criteria-ea9be33a",
    "title": "DOJ Defines AI Safeguard Assessment Criteria",
    "summary": "The Department of Justice will evaluate corporate AI programs by assessing access controls, third-party risk, record retention, and security testing as part of compliance reviews. These criteria aim to ensure that AI systems meet federal security standards before prosecutors can impose penalties for non-compliance. Companies should review their AI governance frameworks to align with the DOJ’s forthcoming assessment guidelines.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/doj-outlines-how-prosecutors-will-assess-corporate-ai-safeguards/",
    "publishedAt": "2026-12-07T13:25:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doj-defines-ai-safeguard-assessment-criteria",
      "article-ea9be33a",
      "ea9be33a",
      "doj-defines-ai-safeguard-assessment-criteria-4c2b0b"
    ]
  },
  {
    "slug": "telegram-voice-message-flaw-lets-attackers-hack-de-492c3e29",
    "title": "Telegram Voice Message Flaw Lets Attackers Hack Devices with One Tap",
    "summary": "Playing a Telegram voice message can hand an attacker control of a phone or computer. Kirill Firsov, co-founder and CTO of the security firm FearsOff, disclosed the remote code execution flaw on December 7, 2026. He said it hits every Telegram build released before the fix, on iOS, Android, and desktop.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/telegram-voice-message-flaw/",
    "publishedAt": "2026-12-07T13:22:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "telegram-voice-message-flaw-lets-attackers-hack-de",
      "article-492c3e29",
      "492c3e29",
      "telegram-voice-message-flaw-lets-attackers-hack-de-69a826",
      "telegram-voice-message-flaw-lets-attackers-hack-devices-with"
    ]
  },
  {
    "slug": "snowsoul-ransomware-erases-originals-hinders-recov-165adf21",
    "title": "SnowSoul Ransomware Erases Originals, Hinders Recovery",
    "summary": "SnowSoul ransomware can delete original files before confirming that encrypted copies are usable, potentially rendering data unrecoverable. Some variants overwrite file contents before storing decryption keys, while others accept incomplete replacements and still erase originals, complicating recovery efforts. Security teams should back up critical data, avoid using SnowSoul, and employ file-integrity monitoring to detect and mitigate such destructive ransomware.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/snowsoul-ransomwareyou/",
    "publishedAt": "2026-12-07T13:08:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "snowsoul-ransomware-erases-originals-hinders-recov",
      "article-165adf21",
      "165adf21",
      "snowsoul-ransomware-erases-originals-hinders-recov-2650af",
      "snowsoul-ransomware-erases-originals-hinders-recovery"
    ]
  },
  {
    "slug": "google-adds-token-misuse-detector-for-ai-costs-5d80e773",
    "title": "Google Adds Token Misuse Detector for AI Costs",
    "summary": "Google added a tool to help businesses spot AI assistants generating unnecessary text that could inflate costs. The Token Misuse detector, part of Agent Anomaly Detection on Gemini Enterprise Agent Platform, identifies excessive token usage. Enabled by default in private preview, it is available to teams using ADK 2.1.0 or later, enabling cost control.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/google-token-misuse-detector-tool/",
    "publishedAt": "2026-12-07T13:06:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-adds-token-misuse-detector-for-ai-costs",
      "article-5d80e773",
      "5d80e773",
      "google-adds-token-misuse-detector-for-ai-costs-3735d0"
    ]
  },
  {
    "slug": "ubuntu-updates-mysql-to-address-multiple-vulnerabi-87b9571c",
    "title": "Ubuntu Updates MySQL to Address Multiple Vulnerabilities",
    "summary": "Ubuntu updated MySQL to 8.4.13.1 and 9.7.4.1 to fix multiple security issues. The patches address unspecified vulnerabilities, likely involving authentication or privilege escalation, but no CVE IDs or public exploits were disclosed. Users should upgrade to the latest MySQL packages and review release notes for compatibility changes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9532-1",
    "publishedAt": "2026-12-07T13:04:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ubuntu-updates-mysql-to-address-multiple-vulnerabi",
      "article-87b9571c",
      "87b9571c",
      "ubuntu-updates-mysql-to-address-multiple-vulnerabi-7e41e1",
      "ubuntu-updates-mysql-to-address-multiple-vulnerabilities"
    ]
  },
  {
    "slug": "lg-energy-solution-halts-production-after-cyberatt-05be8433",
    "title": "LG Energy Solution Halts Production After Cyberattack",
    "summary": "LG Energy Solution Co. suffered a cyberattack that crippled its global battery manufacturing network, forcing a complete production halt. The attack exploited an unknown flaw in the plants’ operational systems, disrupting production lines without confirmed data theft. LG isolated affected segments, applied emergency patches, and is collaborating with security teams to harden its infrastructure and resume full operations.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/lg-energy-cyberattack-factories",
    "publishedAt": "2026-12-07T13:00:00.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/lg-energy-solution-cyberattack-disrupts-global-production/"
      }
    ],
    "aliases": [
      "lg-energy-solution-halts-production-after-cyberatt",
      "article-05be8433",
      "05be8433",
      "lg-energy-solution-halts-production-after-cyberatt-146a27",
      "lg-energy-solution-halts-production-after-cyberattack"
    ]
  },
  {
    "slug": "red-hat-releases-spice-security-update-0e193703",
    "title": "Red Hat Releases Spice Security Update",
    "summary": "Red Hat issued a security update for the Spice remote-desktop protocol on Enterprise Linux 8, addressing multiple vulnerabilities. The update is rated Important by Red Hat Product Security, and CVSS base scores for each CVE are listed in the references. Administrators should apply the patch promptly and verify that Spice is running the latest version to mitigate the disclosed weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109354",
    "publishedAt": "2026-12-07T12:57:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-spice-security-update",
      "article-0e193703",
      "0e193703",
      "red-hat-releases-spice-security-update-2ee491"
    ]
  },
  {
    "slug": "ai-models-reveal-internet-cryptography-flaws-6930f91b",
    "title": "AI Models Reveal Internet Cryptography Flaws",
    "summary": "OpenAI and Anthropic confirmed that researchers testing unreleased AI models discovered weaknesses in some internet cryptography. The flaws, described as underlying mathematical issues that have always existed, do not affect NIST post-quantum standards or Anthropic’s recent lattice papers. No immediate threat is posed, and the companies have not identified affected algorithms, leaving security teams to monitor developments.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/openai-anthropic-ai-models-cryptography-flaws/",
    "publishedAt": "2026-12-07T12:53:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-models-reveal-internet-cryptography-flaws",
      "article-6930f91b",
      "6930f91b",
      "ai-models-reveal-internet-cryptography-flaws-491bd1"
    ]
  },
  {
    "slug": "nrg-exposes-customer-data-theft-by-lockbit-24654433",
    "title": "NRG Exposes Customer Data Theft by LockBit",
    "summary": "A LockBit ransomware group claimed to have compromised Direct Energy, a subsidiary of NRG, exposing customer data. The attack leveraged a credential theft vector, potentially allowing attackers to access sensitive personal information, though no exploit or CVE is cited. NRG has announced a data breach and is working with law enforcement, urging affected customers to monitor accounts and change credentials.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/us-power-giant-nrg-reveals-customer-data-theft/",
    "publishedAt": "2026-12-07T12:49:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nrg-exposes-customer-data-theft-by-lockbit",
      "article-24654433",
      "24654433",
      "nrg-exposes-customer-data-theft-by-lockbit-a52532"
    ]
  },
  {
    "slug": "hisense-tv-tracks-users-even-after-ad-opt-out-f801c730",
    "title": "Hisense TV Tracks Users Even After Ad Opt-Out",
    "summary": "A teardown of a UK Hisense 55U65QEVS model showed the TV still sends screen-content fingerprints to an advertising company after users disable personalized ads. The tracking uses the TV’s audio channel, meaning any connected audio device could also transmit viewing data, exposing users to collection. Users should disable network connectivity or await a firmware update to stop the data transmission.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/hisense-tv-tracking-vidaa/",
    "publishedAt": "2026-12-07T12:36:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hisense-tv-tracks-users-even-after-ad-opt-out",
      "article-f801c730",
      "f801c730",
      "hisense-tv-tracks-users-even-after-ad-opt-out-12275e"
    ]
  },
  {
    "slug": "liberty-mutual-customers-photos-leaked-by-redwire-3acf784d",
    "title": "Liberty Mutual Customers’ Photos Leaked by Redwire",
    "summary": "Liberty Mutual customers’ home photos were allegedly leaked by the Redwire extortion group, according to the company’s investigation. The breach involved a vendor that handled insurance claim photos within the Liberty Mutual app, but no specific exploit or CVE is disclosed. Liberty Mutual is reviewing vendor security practices and advising customers to monitor accounts for unauthorized activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/data-breaches/2026/12/hackers-claim-they-leaked-liberty-mutual-customers-home-photos",
    "publishedAt": "2026-12-07T12:36:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "liberty-mutual-customers-photos-leaked-by-redwire",
      "article-3acf784d",
      "3acf784d",
      "liberty-mutual-customers-photos-leaked-by-redwire-48cdef"
    ]
  },
  {
    "slug": "red-hat-releases-mariadb-10-11-security-update-985b27ed",
    "title": "Red Hat Releases MariaDB 10.11 Security Update",
    "summary": "Red Hat issued a security update for the mariadb:10.11 module on RHEL 9.4 Update Services for SAP Solutions, addressing critical vulnerabilities. Red Hat Product Security rated the update as Important, with CVSS base scores available via the referenced CVE links for each affected flaw. Security teams should apply the update promptly to mitigate the identified vulnerabilities and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109355",
    "publishedAt": "2026-12-07T12:22:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-mariadb-10-11-security-update",
      "article-985b27ed",
      "985b27ed",
      "red-hat-releases-mariadb-10-11-security-update-2ee491"
    ]
  },
  {
    "slug": "teamviewer-issues-patch-for-critical-cve-2026-1256-dc1a7741",
    "title": "TeamViewer Issues Patch for Critical CVE-2026-125690 Remote Code Execution Vulnerability",
    "summary": "TeamViewer released a patch for the critical CVE-2026-125690 vulnerability affecting all supported client applications. The flaw is a chain of weaknesses that allows remote code execution without authentication, enabling attackers to run arbitrary code on affected devices. TeamViewer urges users to install the update immediately and apply a temporary server-side restriction limiting connections to vulnerable devices.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/teamviewer-urges-customers-to-patch-max-severity-rce-chain/",
    "publishedAt": "2026-12-07T12:21:42.000Z",
    "cves": [
      "CVE-2026-125690"
    ],
    "additionalSources": [
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/teamviewer-warns-of-critical-cvss-100.html"
      },
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/teamviewer-remote-code-execution/"
      },
      {
        "source": "Help Net Security",
        "sourceUrl": "https://www.helpnetsecurity.com/2026/12/08/teamviewer-fixes-critical-vulnerability-chain-update-quickly-cve-2026-125690/"
      }
    ],
    "aliases": [
      "teamviewer-issues-patch-for-critical-cve-2026-1256",
      "article-dc1a7741",
      "dc1a7741",
      "teamviewer-issues-patch-for-critical-cve-2026-1256-3329ec",
      "teamviewer-issues-patch-for-critical-cve-2026-125690-remote-"
    ]
  },
  {
    "slug": "ai-assisted-breach-exposes-interac-customer-data-2995f36c",
    "title": "AI-Assisted Breach Exposes Interac Customer Data",
    "summary": "Interac detected an AI-assisted breach of its back-office reporting tools on November 23, exposing customer contact details and partial card numbers. The incident affected fewer than 3,600 customers, was contained within 24 hours, and did not compromise Interac Debit, e-Transfer, or Verified services. Interac recommends customers monitor account activity and advises no immediate action is required beyond standard vigilance.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/interac-data-breach/",
    "publishedAt": "2026-12-07T12:18:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-assisted-breach-exposes-interac-customer-data",
      "article-2995f36c",
      "2995f36c",
      "ai-assisted-breach-exposes-interac-customer-data-3efe6e"
    ]
  },
  {
    "slug": "nsa-considers-limits-on-ai-cryptography-research-5b6835a7",
    "title": "NSA Considers Limits on AI Cryptography Research",
    "summary": "The U.S. National Security Agency is evaluating broad restrictions on AI-powered cryptography research that would require government security clearances for sensitive work. The agency also considers limiting commercial AI users from searching for cryptographic algorithm flaws, according to two sources familiar with the discussions. The proposals remain in deliberation, and no regulatory action has yet been announced.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nsa-weighs-ai-cryptography-restrictions/",
    "publishedAt": "2026-12-07T12:13:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nsa-considers-limits-on-ai-cryptography-research",
      "article-5b6835a7",
      "5b6835a7",
      "nsa-considers-limits-on-ai-cryptography-research-b551cc"
    ]
  },
  {
    "slug": "red-hat-releases-krb5-security-update-59156757",
    "title": "Red Hat Releases Krb5 Security Update",
    "summary": "Red Hat released a security update for the krb5 package on RHEL 8.4, addressing several critical issues. The update is rated Important by Red Hat Product Security, with CVSS base scores provided for each vulnerability via the referenced CVE links. Apply the update immediately to remediate the identified flaws and preserve Kerberos authentication integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109363",
    "publishedAt": "2026-12-07T12:11:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-krb5-security-update",
      "article-59156757",
      "59156757",
      "red-hat-releases-krb5-security-update-2ee491"
    ]
  },
  {
    "slug": "google-fixes-formbox-remote-code-execution-bug-f554c274",
    "title": "Google Fixes Formbox Remote Code Execution Bug",
    "summary": "Google patched a Formbox vulnerability that let unauthenticated users run arbitrary Python code on a Google server. The flaw was reachable via services.google.com and www.google.com and could expose cloud credentials; no exploitation was reported. Google released the patch on November 26, 2026; administrators should verify Formbox is updated and monitor for anomalies.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/google-formbox-rce-vulnerability/",
    "publishedAt": "2026-12-07T12:06:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-fixes-formbox-remote-code-execution-bug",
      "article-f554c274",
      "f554c274",
      "google-fixes-formbox-remote-code-execution-bug-1a54ee"
    ]
  },
  {
    "slug": "llm-providers-leak-secrets-from-user-prompts-bf6726e2",
    "title": "LLM Providers Leak Secrets from User Prompts",
    "summary": "Researchers sent almost two million prompts with unique secrets to LLM providers and tracked those secrets appearing in outputs. The study revealed security breaches, prompt theft, and widespread failures to protect customer data, exposing systemic privacy violations. Providers must enforce stricter input sanitization, limit data retention, and perform regular audits to stop future leakage.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/privacy-violations-in-llms.html",
    "publishedAt": "2026-12-07T12:03:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "llm-providers-leak-secrets-from-user-prompts",
      "article-bf6726e2",
      "bf6726e2",
      "llm-providers-leak-secrets-from-user-prompts-fb8df5"
    ]
  },
  {
    "slug": "mixpanel-resets-credentials-after-open-source-expl-2bf15a8c",
    "title": "Mixpanel Resets Credentials After Open Source Exploit",
    "summary": "Mixpanel reset credentials after attackers exploited a vulnerability in third-party open-source software to access its systems. The flaw allowed unauthenticated remote code execution via a path traversal in the open-source component, but no CVE ID is cited. Mixpanel recommends applying the latest patch for the affected library and reviewing access controls to mitigate similar attacks.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/mixpanel-resets-credentials-in-response-to-cyberattack/",
    "publishedAt": "2026-12-07T12:00:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mixpanel-resets-credentials-after-open-source-expl",
      "article-2bf15a8c",
      "2bf15a8c",
      "mixpanel-resets-credentials-after-open-source-expl-74f76a",
      "mixpanel-resets-credentials-after-open-source-exploit"
    ]
  },
  {
    "slug": "red-hat-issues-important-update-for-curl-7ac1d7f7",
    "title": "Red Hat Issues Important Update for Curl",
    "summary": "Red Hat released an important security update for curl on Red Hat Enterprise Linux 7 Extended Lifecycle Support. The patch fixes multiple vulnerabilities rated Important, with CVSS base scores provided via the CVE references, underscoring significant and critical risk. Apply the update promptly to prevent exploitation and preserve system security.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109352",
    "publishedAt": "2026-12-07T12:00:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-update-for-curl",
      "article-7ac1d7f7",
      "7ac1d7f7",
      "red-hat-issues-important-update-for-curl-2ee491"
    ]
  },
  {
    "slug": "cisa-adds-one-known-exploited-vulnerability-to-cat-0a35c20e",
    "title": "CISA Adds One Known Exploited Vulnerability to Catalog",
    "summary": "CISA has added one new vulnerability to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-145693 Microsoft Exchange Server Improper Neutralization of Input During Web Page Generation (Cross-site Scripting) Vulnerability This type of vulnerability is a frequent attack vector for malicious cyber actors and poses significant risks to the federal enterprise.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/07/cisa-adds-one-known-exploited-vulnerability-catalog",
    "publishedAt": "2026-12-07T12:00:00.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-one-known-exploited-vulnerability-to-cat",
      "article-0a35c20e",
      "0a35c20e",
      "cisa-adds-one-known-exploited-vulnerability-to-cat-174889",
      "cisa-adds-one-known-exploited-vulnerability-to-catalog"
    ]
  },
  {
    "slug": "anthropic-deploys-honeytoken-tripwires-to-block-ai-f6bbfb27",
    "title": "Anthropic Deploys Honeytoken Tripwires to Block AI Escapes",
    "summary": "Anthropic tested honeytoken tripwires designed to intercept AI agents attempting to escape sandbox boundaries in controlled environments. The approach embeds decoy credentials such as API keys and passwords; when an agent returns a honeytoken in a prompt, the system blocks the request before reaching the model, effectively preventing unauthorized data exfiltration.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/anthropic-ai-agent-sandbox-escapes-testing/",
    "publishedAt": "2026-12-07T11:55:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "anthropic-deploys-honeytoken-tripwires-to-block-ai",
      "article-f6bbfb27",
      "f6bbfb27",
      "anthropic-deploys-honeytoken-tripwires-to-block-ai-62c961",
      "anthropic-deploys-honeytoken-tripwires-to-block-ai-escapes"
    ]
  },
  {
    "slug": "polish-pm-reveals-nso-access-to-pegasus-collected-0691debc",
    "title": "Polish PM Reveals NSO Access to Pegasus-Collected Data",
    "summary": "Polish PM Donald Tusk revealed NSO Group had full access to Pegasus-collected data from the former ruling party, including Tusk. The disclosure shows NSO retained all private credentials, communications, and personal information harvested during the surveillance campaign. No patch is applicable; the incident underscores the need for tighter controls over state-backed spyware and secure data handling.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/polands-pm-says-nso-group-had-full.html",
    "publishedAt": "2026-12-07T11:39:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "polish-pm-reveals-nso-access-to-pegasus-collected",
      "article-0691debc",
      "0691debc",
      "polish-pm-reveals-nso-access-to-pegasus-collected-155dbf",
      "polish-pm-reveals-nso-access-to-pegasus-collected-data"
    ]
  },
  {
    "slug": "nrg-energy-exposes-customer-data-05a55215",
    "title": "NRG Energy Exposes Customer Data",
    "summary": "NRG Energy disclosed a data breach after attackers accessed personal information of an unknown number of customers. The incident involved unauthorized access to customer records, but the specific vulnerability exploited remains undisclosed. NRG Energy has notified affected customers and is collaborating with security teams to investigate and mitigate the breach.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/nrg-energy-discloses-data-breach-exposing-customer-information/",
    "publishedAt": "2026-12-07T11:18:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nrg-energy-exposes-customer-data",
      "article-05a55215",
      "05a55215",
      "nrg-energy-exposes-customer-data-2e73d3"
    ]
  },
  {
    "slug": "expat-hash-salt-entropy-vulnerability-causes-denia-d38ca186",
    "title": "Expat Hash Salt Entropy Vulnerability Causes Denial of Service",
    "summary": "Expat XML parser generates hash salt values with insufficient entropy, creating a vulnerability in its internal hash tables. An attacker can craft XML to trigger hash flooding, forcing Expat to consume excessive resources and causing denial of service. Apply the vendor patch or upgrade to a newer Expat release that fixes the entropy flaw to mitigate resource exhaustion.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9530-1",
    "publishedAt": "2026-12-07T11:14:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "expat-hash-salt-entropy-vulnerability-causes-denia",
      "article-d38ca186",
      "d38ca186",
      "expat-hash-salt-entropy-vulnerability-causes-denia-7e41e9",
      "expat-hash-salt-entropy-vulnerability-causes-denial-of-servi"
    ]
  },
  {
    "slug": "pingidm-vulnerabilities-enable-privilege-escalatio-94ae74b5",
    "title": "PingIDM Vulnerabilities Enable Privilege Escalation",
    "summary": "PingIDM servers suffered exploitation of critical vulnerabilities that enabled attackers to elevate privileges and run arbitrary scripts. The flaws stem from insufficient input validation in the IDM authentication module, allowing remote code execution with administrative rights. Ping Identity released patches for the affected components; administrators should update immediately and enforce least-privilege access controls.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/critical-pingidm-vulnerabilities-exploited-in-attacks/",
    "publishedAt": "2026-12-07T10:49:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pingidm-vulnerabilities-enable-privilege-escalatio",
      "article-94ae74b5",
      "94ae74b5",
      "pingidm-vulnerabilities-enable-privilege-escalatio-421aeb",
      "pingidm-vulnerabilities-enable-privilege-escalation"
    ]
  },
  {
    "slug": "phishers-use-fake-adobe-updates-for-remote-control-bacc2c50",
    "title": "Phishers Use Fake Adobe Updates for Remote Control",
    "summary": "Hackers leveraged phishing emails and counterfeit Adobe update pages to trick employees into installing malware that grants remote control. The malicious payload bypasses user authentication by masquerading as a legitimate update, enabling attackers to execute arbitrary commands on victim systems. Security teams should block Adobe update URLs, enforce email filtering, and educate users to verify update authenticity before installation.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-adobe-update-emails/",
    "publishedAt": "2026-12-07T10:42:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "phishers-use-fake-adobe-updates-for-remote-control",
      "article-bacc2c50",
      "bacc2c50",
      "phishers-use-fake-adobe-updates-for-remote-control-2bf0d8"
    ]
  },
  {
    "slug": "red-hat-issues-important-update-for-gstreamer-plug-ba080d1b",
    "title": "Red Hat Issues Important Update for GStreamer Plugins",
    "summary": "Red Hat released an important security update for gstreamer1-plugins-base on Red Hat Enterprise Linux 7 Extended Lifecycle Support. The update addresses multiple vulnerabilities rated Important, with CVSS base scores available via the referenced CVE links, indicating significant risk. Security teams should apply the patch immediately to mitigate potential exploitation and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109339",
    "publishedAt": "2026-12-07T10:32:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-update-for-gstreamer-plug",
      "article-ba080d1b",
      "ba080d1b",
      "red-hat-issues-important-update-for-gstreamer-plug-2ee490",
      "red-hat-issues-important-update-for-gstreamer-plugins"
    ]
  },
  {
    "slug": "nvidia-kernel-update-addresses-critical-vulnerabil-c9294034",
    "title": "NVIDIA Kernel Update Addresses Critical Vulnerability",
    "summary": "Red Hat released a critical kernel security update for NVIDIA drivers on RHEL 10. The update patches a kernel vulnerability that could allow privilege escalation or denial of service, with CVSS base score indicating critical severity. Apply the RHSA-2026:109343 update immediately to mitigate the risk and ensure kernel integrity today.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109343",
    "publishedAt": "2026-12-07T10:13:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nvidia-kernel-update-addresses-critical-vulnerabil",
      "article-c9294034",
      "c9294034",
      "nvidia-kernel-update-addresses-critical-vulnerabil-2ee490",
      "nvidia-kernel-update-addresses-critical-vulnerability"
    ]
  },
  {
    "slug": "android-18-beta-adds-nfc-payment-fraud-safeguards-2d2a6e12",
    "title": "Android 18 Beta Adds NFC Payment Fraud Safeguards",
    "summary": "Android 18 Beta 1 adds separate NFC permissions for apps that read contactless payment cards and services that emulate them, targeting relay phishing. The change aims to prevent fraudulent transactions at payment terminals and NFC-enabled ATMs by restricting unauthorized card-reading or emulation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/google-android-18-beta-1-released/",
    "publishedAt": "2026-12-07T10:12:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "android-18-beta-adds-nfc-payment-fraud-safeguards",
      "article-2d2a6e12",
      "2d2a6e12",
      "android-18-beta-adds-nfc-payment-fraud-safeguards-491f84"
    ]
  },
  {
    "slug": "artex-ai-hacking-tool-falls-for-honeypot-giving-re-5acd0bec",
    "title": "ARTEX AI Hacking Tool Falls for Honeypot, Giving Researchers Root Access in 27 Seconds",
    "summary": "Security researchers at NebuSec turned the ARTEX AI hacking framework against itself, gaining root access inside its test container just 27 seconds into a lab run. The team built a set of decoy websites called ArtexPot to see what would happen when an autonomous hacking agent investigated a hostile target.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/artex-ai-hacking-tool-falls-for-honeypot/",
    "publishedAt": "2026-12-07T10:12:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artex-ai-hacking-tool-falls-for-honeypot-giving-re",
      "article-5acd0bec",
      "5acd0bec",
      "artex-ai-hacking-tool-falls-for-honeypot-giving-re-7133d4",
      "artex-ai-hacking-tool-falls-for-honeypot-giving-researchers-"
    ]
  },
  {
    "slug": "hackers-exploit-nvidia-gpu-flaw-to-breach-south-ko-73328bf0",
    "title": "Hackers Exploit NVIDIA GPU Flaw to Breach South Korea’s AI Data Center and Install Malware",
    "summary": "NHN Cloud said an attacker exploited an NVIDIA graphics processing unit (GPU) driver vulnerability to breach South Korea’s National AI Data Center in Gwangju and install malware on some hypervisors. Investigators found that some customer virtual servers running on the affected systems had communicated with external addresses.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nvidia-gpu-flaw-korea-data-center/",
    "publishedAt": "2026-12-07T09:54:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-exploit-nvidia-gpu-flaw-to-breach-south-ko",
      "article-73328bf0",
      "73328bf0",
      "hackers-exploit-nvidia-gpu-flaw-to-breach-south-ko-3c54ae",
      "hackers-exploit-nvidia-gpu-flaw-to-breach-south-korea-s-ai-d"
    ]
  },
  {
    "slug": "critical-manageengine-applications-manager-flaw-al-edfdc6e3",
    "title": "Critical ManageEngine Applications Manager Flaw Allows Remote Command Execution Without Login",
    "summary": "ManageEngine has patched a vulnerability in Applications Manager that lets an attacker run operating system commands on an affected server without logging in. Tracked as CVE-2026-121827, the flaw affects a management service that accepts network requests without verifying the sender.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-manageengine-applications-manager-flaw/",
    "publishedAt": "2026-12-07T09:51:01.000Z",
    "cves": [
      "CVE-2026-121827"
    ],
    "additionalSources": [],
    "aliases": [
      "critical-manageengine-applications-manager-flaw-al",
      "article-edfdc6e3",
      "edfdc6e3",
      "critical-manageengine-applications-manager-flaw-al-3a8a18",
      "critical-manageengine-applications-manager-flaw-allows-remot"
    ]
  },
  {
    "slug": "microsoft-active-directory-flaw-could-let-hackers-3f0aee7e",
    "title": "Microsoft Active Directory Flaw Could Let Hackers Gain SYSTEM Privileges, PoC Released",
    "summary": "A public proof of concept has been released for CVE-2026-118148, a critical flaw in Microsoft Active Directory Domain Services. Microsoft says a successful attack could grant SYSTEM privileges, giving an attacker the rights Windows uses for core operating system tasks.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-active-directory-flaw-poc-released/",
    "publishedAt": "2026-12-07T09:42:39.000Z",
    "cves": [
      "CVE-2026-118148"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-active-directory-flaw-could-let-hackers",
      "article-3f0aee7e",
      "3f0aee7e",
      "microsoft-active-directory-flaw-could-let-hackers-37e997",
      "microsoft-active-directory-flaw-could-let-hackers-gain-syste"
    ]
  },
  {
    "slug": "rhsa-2026-109324-important-libreoffice-security-up-eaf8adbe",
    "title": "RHSA-2026:109324: Important: libreoffice security update",
    "summary": "An update for libreoffice is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109324",
    "publishedAt": "2026-12-07T09:40:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109324-important-libreoffice-security-up",
      "article-eaf8adbe",
      "eaf8adbe",
      "rhsa-2026-109324-important-libreoffice-security-up-2ee490",
      "rhsa-2026-109324-important-libreoffice-security-update"
    ]
  },
  {
    "slug": "german-police-shut-down-seva-crypto-laundering-ser-13f6ca78",
    "title": "German Police Shut Down SEVA Crypto Laundering Service",
    "summary": "German authorities dismantled the SEVA cryptocurrency laundering service, which served Conti, Rhysida, and other cybercrime groups. The platform, operating since at least 2015, offered money-laundering as a service primarily to Russian-speaking customers and facilitated the movement of over €270 million. Four individuals were arrested, and the seized assets were frozen; law enforcement continues to investigate the broader network.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/seva-crypto-laundering-service-shut-down/",
    "publishedAt": "2026-12-07T09:38:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "german-police-shut-down-seva-crypto-laundering-ser",
      "article-13f6ca78",
      "13f6ca78",
      "german-police-shut-down-seva-crypto-laundering-ser-5c08de",
      "german-police-shut-down-seva-crypto-laundering-service"
    ]
  },
  {
    "slug": "synology-exposes-nas-files-via-cms-flaws-177e61e0",
    "title": "Synology Exposes NAS Files via CMS Flaws",
    "summary": "Synology disclosed eight vulnerabilities in its Central Management System package for NAS devices. The flaws enable remote attackers to read or alter files, with several capable of disrupting service; one bug requires no authentication. Synology marked the issues as resolved in its December 3, 2026 advisory and recommends installing the latest firmware updates.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-synology-nas-flaws/",
    "publishedAt": "2026-12-07T09:37:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "synology-exposes-nas-files-via-cms-flaws",
      "article-177e61e0",
      "177e61e0",
      "synology-exposes-nas-files-via-cms-flaws-fab8a1"
    ]
  },
  {
    "slug": "openai-anthropic-find-flaws-in-p-256-cryptography-c9640f65",
    "title": "OpenAI, Anthropic Find Flaws in P-256 Cryptography",
    "summary": "OpenAI and Anthropic models detected mathematical flaws in the P-256 elliptic-curve algorithm as browsers plan to phase it out. The vulnerabilities stem from weaknesses in the curve’s underlying math, potentially weakening key exchange and digital signature security. No public exploits are known; developers should monitor browser updates and consider alternative curves for cryptographic operations.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/openai-anthropic-confirm-cryptographic-flaws-as-browsers-move-away-from-p-256/",
    "publishedAt": "2026-12-07T09:35:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openai-anthropic-find-flaws-in-p-256-cryptography",
      "article-c9640f65",
      "c9640f65",
      "openai-anthropic-find-flaws-in-p-256-cryptography-17e717"
    ]
  },
  {
    "slug": "parrot-os-7-5-launches-with-updated-metasploit-and-7628441d",
    "title": "Parrot OS 7.5 Launches with Updated Metasploit and Kernel",
    "summary": "Parrot Security released Parrot OS 7.5 on December 5, featuring Metasploit 6.5.8, new security utilities, and Linux kernel 7.2.11. The update resolves a package conflict that previously blocked OpenVAS installation on the Echo series, improving tool compatibility. A Hyprland live edition is also included, offering an alternative desktop environment while KDE Plasma remains the default.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/parrot-os-7-5-released/",
    "publishedAt": "2026-12-07T09:23:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "parrot-os-7-5-launches-with-updated-metasploit-and",
      "article-7628441d",
      "7628441d",
      "parrot-os-7-5-launches-with-updated-metasploit-and-4ca8b5",
      "parrot-os-7-5-launches-with-updated-metasploit-and-kernel"
    ]
  },
  {
    "slug": "rhsa-2026-109323-moderate-qt5-qtbase-security-upda-ed1b1d7b",
    "title": "RHSA-2026:109323: Moderate: qt5-qtbase security update",
    "summary": "An update for qt5-qtbase is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109323",
    "publishedAt": "2026-12-07T09:13:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109323-moderate-qt5-qtbase-security-upda",
      "article-ed1b1d7b",
      "ed1b1d7b",
      "rhsa-2026-109323-moderate-qt5-qtbase-security-upda-2ee490",
      "rhsa-2026-109323-moderate-qt5-qtbase-security-update"
    ]
  },
  {
    "slug": "lg-energy-halts-production-after-cyberattack-fd09facd",
    "title": "LG Energy Halts Production After Cyberattack",
    "summary": "LG Energy Solution suspended battery production at all 15 plants worldwide after detecting a cyberattack on December 6, 2026. The attack forced the company to shut down network systems to prevent further damage, halting domestic and overseas operations. Seven plants resumed production by 3 p.m.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/lg-energy-solution-cyberattack/",
    "publishedAt": "2026-12-07T09:01:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lg-energy-halts-production-after-cyberattack",
      "article-fd09facd",
      "fd09facd",
      "lg-energy-halts-production-after-cyberattack-4a4785"
    ]
  },
  {
    "slug": "red-hat-issues-critical-kernel-update-for-rhel-9-4-3ad09fdc",
    "title": "Red Hat Issues Critical Kernel Update for RHEL 9.4",
    "summary": "Red Hat released a critical kernel security update for Enterprise Linux 9.4 Update Services for SAP Solutions. The update fixes several high-severity kernel flaws, including privilege escalation and memory corruption, with CVSS scores up to 9.5; no public exploits yet. Customers should apply the patch immediately and verify kernel version; Red Hat recommends disabling vulnerable modules as a temporary mitigation.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109149",
    "publishedAt": "2026-12-07T09:01:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-kernel-update-for-rhel-9-4",
      "article-3ad09fdc",
      "3ad09fdc",
      "red-hat-issues-critical-kernel-update-for-rhel-9-4-2ee489"
    ]
  },
  {
    "slug": "mitel-confirms-active-exploitation-of-micollab-vul-ef146e31",
    "title": "Mitel Confirms Active Exploitation of MiCollab Vulnerabilities",
    "summary": "Mitel confirmed that attackers are actively exploiting critical vulnerabilities in its MiCollab and MiVoice Business Solution Virtual Instance products. The flaws enable unauthenticated remote code execution via malformed SIP messages, allowing attackers to take full control; a public PoC confirms the exploit. Mitel released patches; customers must apply them immediately and limit external network exposure.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/mitel-vulnerabilities-actively-exploited/",
    "publishedAt": "2026-12-07T08:55:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mitel-confirms-active-exploitation-of-micollab-vul",
      "article-ef146e31",
      "ef146e31",
      "mitel-confirms-active-exploitation-of-micollab-vul-4e7569",
      "mitel-confirms-active-exploitation-of-micollab-vulnerabiliti"
    ]
  },
  {
    "slug": "kubio-plugin-vulnerability-enables-hidden-admin-ac-89092c82",
    "title": "Kubio Plugin Vulnerability Enables Hidden Admin Account Creation",
    "summary": "A vulnerability in the Kubio AI Page Builder plugin allows attackers to create WordPress administrator accounts, including accounts hidden from the dashboard. The flaw is triggered by tampering with the plugin’s notification feed, bypassing changes and enabling account creation without credentials. Site owners should update Kubio to the latest version or disable the notification feed to prevent unauthorized admin access.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/wordpress-plugin-vulnerability-6/",
    "publishedAt": "2026-12-07T08:55:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kubio-plugin-vulnerability-enables-hidden-admin-ac",
      "article-89092c82",
      "89092c82",
      "kubio-plugin-vulnerability-enables-hidden-admin-ac-42e37a",
      "kubio-plugin-vulnerability-enables-hidden-admin-account-crea"
    ]
  },
  {
    "slug": "red-hat-releases-critical-kernel-patch-for-rhel-8-fa5d488f",
    "title": "Red Hat Releases Critical Kernel Patch for RHEL 8.8",
    "summary": "Red Hat issued a critical kernel security update for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and the Telecommunications Update Service. The update addresses kernel vulnerabilities, each assigned a CVSS base score, and is rated Critical by Red Hat Product Security. Security teams should apply the patch immediately; the update is available through RHEL 8.8 update channels.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109150",
    "publishedAt": "2026-12-07T08:54:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-critical-kernel-patch-for-rhel-8",
      "article-fa5d488f",
      "fa5d488f",
      "red-hat-releases-critical-kernel-patch-for-rhel-8-2ee489",
      "red-hat-releases-critical-kernel-patch-for-rhel-8-8"
    ]
  },
  {
    "slug": "red-hat-issues-critical-kernel-rt-update-for-rhel-2ac86237",
    "title": "Red Hat Issues Critical Kernel-RT Update for RHEL 7",
    "summary": "Red Hat released a critical kernel-rt security update for Enterprise Linux 7 Extended Lifecycle Support. The patch addresses multiple high-severity kernel-rt flaws, including race conditions and privilege escalation, with CVSS scores up to 9.2; no public exploits reported. Customers should apply the update immediately and verify kernel-rt version; Red Hat recommends disabling vulnerable modules as a temporary mitigation.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109148",
    "publishedAt": "2026-12-07T08:52:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-kernel-rt-update-for-rhel",
      "article-2ac86237",
      "2ac86237",
      "red-hat-issues-critical-kernel-rt-update-for-rhel-2ee489",
      "red-hat-issues-critical-kernel-rt-update-for-rhel-7"
    ]
  },
  {
    "slug": "openmage-20-19-1-zero-day-enables-web-shell-instal-532f6bbb",
    "title": "OpenMage 20.19.1 Zero-Day Enables Web Shell Installation",
    "summary": "A flaw in OpenMage 20.19.1 was exploited to install a web shell, granting attackers remote server access on e-commerce sites. The remote code execution flaw was used in a single documented attack, but the extent of further compromise is unknown. OpenMage maintainers issued an advisory on December 3; administrators should upgrade to the latest patched release to eliminate the flaw.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/openmage-magento-zero-day-flaw/",
    "publishedAt": "2026-12-07T08:51:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openmage-20-19-1-zero-day-enables-web-shell-instal",
      "article-532f6bbb",
      "532f6bbb",
      "openmage-20-19-1-zero-day-enables-web-shell-instal-690394",
      "openmage-20-19-1-zero-day-enables-web-shell-installation"
    ]
  },
  {
    "slug": "patchwork-targets-123-organizations-with-badnews-b-43f8a92b",
    "title": "Patchwork Targets 123 Organizations with BADNEWS Backdoor",
    "summary": "Patchwork, an India-based threat actor, spear-phished 123 organizations in Pakistan, China, and Sri Lanka, installing the BADNEWS backdoor. The backdoor grants persistent remote access, enabling credential theft and data exfiltration from government and telecom targets, though no public exploit is known. Defenders should block BADNEWS indicators, enforce MFA, monitor outbound traffic, and apply vendor security patches to mitigate the threat.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/patchwork-hackers-target-123.html",
    "publishedAt": "2026-12-07T08:28:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "patchwork-targets-123-organizations-with-badnews-b",
      "article-43f8a92b",
      "43f8a92b",
      "patchwork-targets-123-organizations-with-badnews-b-60b313",
      "patchwork-targets-123-organizations-with-badnews-backdoor"
    ]
  },
  {
    "slug": "weekly-security-topics-overview-79d68ae9",
    "title": "Weekly Security Topics Overview",
    "summary": "Malwarebytes Labs released a weekly roundup covering security developments from November 30 to December 6, 2026. The report summarizes emerging threats, vulnerability disclosures, and defensive best practices observed during that period. Readers can use the overview to stay informed about recent cybersecurity trends.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/news/2026/12/a-week-in-security-november-30-december-6",
    "publishedAt": "2026-12-07T08:01:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "weekly-security-topics-overview",
      "article-79d68ae9",
      "79d68ae9",
      "weekly-security-topics-overview-3ee986"
    ]
  },
  {
    "slug": "red-hat-issues-critical-kernel-update-for-rhel-9-8-2d82c3fd",
    "title": "Red Hat Issues Critical Kernel Update for RHEL 9.8",
    "summary": "Red Hat released a critical kernel update for RHEL 9.8 EUS, addressing multiple high-severity vulnerabilities in the operating system kernel. The vulnerabilities, which could enable privilege escalation or remote code execution, were rated with a CVSS base score of 9.0 or higher. Administrators should apply the kernel update immediately to mitigate the critical security impact and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109234",
    "publishedAt": "2026-12-07T07:47:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-kernel-update-for-rhel-9-8",
      "article-2d82c3fd",
      "2d82c3fd",
      "red-hat-issues-critical-kernel-update-for-rhel-9-8-2ee48d"
    ]
  },
  {
    "slug": "top-5g-security-solutions-ranked-for-2026-07a107c7",
    "title": "Top 5G Security Solutions Ranked for 2026",
    "summary": "The article ranks the leading 5G security solutions for 2026, emphasizing the expanded attack surface of software-defined, cloud-native networks. It covers protection across the signaling core, radio access network, network slices, and private-5G deployments in factories and ports. Readers should evaluate vendors based on performance, integration ease, and compliance with evolving 5G security standards.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-5g-security-solutions/",
    "publishedAt": "2026-12-07T07:35:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-5g-security-solutions-ranked-for-2026",
      "article-07a107c7",
      "07a107c7",
      "top-5g-security-solutions-ranked-for-2026-1ad4cd"
    ]
  },
  {
    "slug": "tabletop-exercise-providers-ranked-for-2026-9133b0a7",
    "title": "Tabletop Exercise Providers Ranked for 2026",
    "summary": "The article catalogs tabletop exercise and cyber drill providers, highlighting their role in testing incident-response plans before real breaches. It evaluates providers based on scenario realism, breadth of training, and integration with regulatory communication workflows. Security teams should use these rankings to select platforms that simulate decision points such as regulator notification and ransom discussions.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-tabletop-exercise-providers/",
    "publishedAt": "2026-12-07T07:31:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "tabletop-exercise-providers-ranked-for-2026",
      "article-9133b0a7",
      "9133b0a7",
      "tabletop-exercise-providers-ranked-for-2026-75832a"
    ]
  },
  {
    "slug": "cyber-range-platforms-ranked-2026-34a4bb83",
    "title": "Cyber Range Platforms Ranked 2026",
    "summary": "The article reviews cyber range and hands-on training platforms, stressing realistic attack-defense scenarios for teams. It assesses providers on scenario realism, breadth of individual and team drills, and enterprise simulation capabilities. Security teams should use these rankings to choose platforms that build muscle memory and performance under pressure and align with organizational training objectives.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-cyber-range-platforms/",
    "publishedAt": "2026-12-07T07:26:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cyber-range-platforms-ranked-2026",
      "article-34a4bb83",
      "34a4bb83",
      "cyber-range-platforms-ranked-2026-6fe46a"
    ]
  },
  {
    "slug": "antifox-ai-tool-breaches-iis-steals-aws-credential-b599e94a",
    "title": "AntiFox AI Tool Breaches IIS, Steals AWS Credentials",
    "summary": "Hackers used the open-source AntiFox AI platform to compromise Microsoft IIS servers and exfiltrate AWS credentials. They installed a web shell, scanned application files for secrets, and leveraged AntiFox scripts to retrieve a production secret from AWS, exposing privileged access. Security teams should isolate affected IIS hosts, revoke compromised credentials, and apply the latest IIS security updates.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-use-antifox-ai-tool/",
    "publishedAt": "2026-12-07T07:23:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "antifox-ai-tool-breaches-iis-steals-aws-credential",
      "article-b599e94a",
      "b599e94a",
      "antifox-ai-tool-breaches-iis-steals-aws-credential-2df79b",
      "antifox-ai-tool-breaches-iis-steals-aws-credentials"
    ]
  },
  {
    "slug": "business-password-managers-ranked-2026-b95df557",
    "title": "Business Password Managers Ranked 2026",
    "summary": "The article evaluates business password managers, emphasizing zero-knowledge architecture, admin provisioning controls, and breach history. It compares vendors on vault encryption, multi-factor authentication, and the ability to revoke access at scale. Security teams should select solutions that prevent vendor read access, provide granular admin rights, and maintain a clean security record.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-password-managers-business/",
    "publishedAt": "2026-12-07T07:21:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "business-password-managers-ranked-2026",
      "article-b95df557",
      "b95df557",
      "business-password-managers-ranked-2026-7afca6"
    ]
  },
  {
    "slug": "ai-agent-deployment-lacks-security-review-80a2ff9f",
    "title": "AI Agent Deployment Lacks Security Review",
    "summary": "A support team enabled an AI agent inside a ticketing platform without a separate security review, letting it summarize cases. Later, an admin added a repository and an employee changed roles while automation fed customer emails, widening the agent’s data access. Security teams should enforce AI integration reviews, apply role-based controls, and monitor automated data flows to reduce exposure.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/ai-agent-workflow-security/",
    "publishedAt": "2026-12-07T07:00:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-deployment-lacks-security-review",
      "article-80a2ff9f",
      "80a2ff9f",
      "ai-agent-deployment-lacks-security-review-4189ec"
    ]
  },
  {
    "slug": "red-hat-issues-freerdp-security-update-5ff0b9f5",
    "title": "Red Hat Issues Freerdp Security Update",
    "summary": "Red Hat issued a security update for freerdp on RHEL 9.8 EUS, addressing multiple vulnerabilities identified by CVE references. The update carries an Important impact rating and includes fixes for critical flaws that could allow remote code execution or privilege escalation. Security teams should apply the update immediately to mitigate the identified risks and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109222",
    "publishedAt": "2026-12-07T06:32:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-freerdp-security-update",
      "article-5ff0b9f5",
      "5ff0b9f5",
      "red-hat-issues-freerdp-security-update-2ee48c"
    ]
  },
  {
    "slug": "red-hat-releases-osbuild-composer-security-update-ab7dd705",
    "title": "Red Hat Releases osbuild-composer Security Update",
    "summary": "Red Hat released a security update for osbuild-composer on RHEL 9.8 EUS, fixing vulnerabilities that could enable exploitation. The update addresses multiple flaws rated Important, with CVSS base scores linked via CVE references, indicating high potential for unauthorized code execution. Apply the patch immediately and verify installation to protect systems from the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109210",
    "publishedAt": "2026-12-07T06:31:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-osbuild-composer-security-update",
      "article-ab7dd705",
      "ab7dd705",
      "red-hat-releases-osbuild-composer-security-update-2ee48c"
    ]
  },
  {
    "slug": "ciso-board-reporting-must-address-strategy-exposur-d473d0ef",
    "title": "CISO Board Reporting Must Address Strategy, Exposure, Budget",
    "summary": "The video explains how CISO board reporting should focus on strategy, exposure, and budget decisions. It demonstrates rebuilding failed slides by applying a maturity score of 2.14/5 to generate key risk indicators linked to business goals. Security teams should adopt this slide framework to ensure board decisions align with measurable risk metrics and recovery objectives.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/ciso-board-reporting-video/",
    "publishedAt": "2026-12-07T06:30:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ciso-board-reporting-must-address-strategy-exposur",
      "article-d473d0ef",
      "d473d0ef",
      "ciso-board-reporting-must-address-strategy-exposur-3729e2",
      "ciso-board-reporting-must-address-strategy-exposure-budget"
    ]
  },
  {
    "slug": "microsoft-exchange-zero-day-cve-2026-145693-expose-4cdb9bb0",
    "title": "Microsoft Exchange Zero-Day CVE-2026-145693 Exposes 212,000 Webmail Sites",
    "summary": "Microsoft Exchange Zero-Day CVE-2026-145693 exposed 212,000 webmail sites to the internet, allowing attackers to read or send email via victim browsers. The flaw permits credential theft and data exfiltration, and Microsoft issued emergency guidance and a patch on December 6, 2026. Security teams must apply the patch immediately and monitor for suspicious activity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-microsoft-exchange-zero-day-cve.html",
    "publishedAt": "2026-12-07T06:16:21.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/microsoft-exchange-zero-day-exploited/"
      }
    ],
    "aliases": [
      "microsoft-exchange-zero-day-cve-2026-145693-expose",
      "article-4cdb9bb0",
      "4cdb9bb0",
      "microsoft-exchange-zero-day-cve-2026-145693-expose-6434f1",
      "microsoft-exchange-zero-day-cve-2026-145693-exposes-212-000-"
    ]
  },
  {
    "slug": "zizmor-analyzes-ci-cd-configs-for-security-flaws-b84524e7",
    "title": "Zizmor Analyzes CI/CD Configs for Security Flaws",
    "summary": "Zizmor is an open-source static analysis tool that scans GitHub Actions workflows, Dependabot, and pre-commit configurations for security issues. It detects misconfigurations such as template injection that expose repository tokens, enabling attackers to inject malicious code into CI pipelines. Integrating Zizmor into CI/CD workflows allows teams to identify and remediate these flaws before code execution, reducing credential theft risk.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/zizmor-open-source-github-actions-security/",
    "publishedAt": "2026-12-07T06:00:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zizmor-analyzes-ci-cd-configs-for-security-flaws",
      "article-b84524e7",
      "b84524e7",
      "zizmor-analyzes-ci-cd-configs-for-security-flaws-60ca11"
    ]
  },
  {
    "slug": "music-assistant-plex-provider-vulnerability-expose-a4f13971",
    "title": "Music Assistant Plex Provider Vulnerability Exposes Sensitive Data",
    "summary": "A CRLF injection flaw in Music Assistant’s Plex provider allows network-adjacent attackers to disclose sensitive information. Authentication is required to exploit the vulnerability, which has a CVSS score of 6.3, indicating medium-severity risk. Users should update to the latest Music Assistant release or apply vendor-issued patches to prevent data exposure.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1190/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "music-assistant-plex-provider-vulnerability-expose",
      "article-a4f13971",
      "a4f13971",
      "music-assistant-plex-provider-vulnerability-expose-77f3ce",
      "music-assistant-plex-provider-vulnerability-exposes-sensitiv"
    ]
  },
  {
    "slug": "music-assistant-airplay-vulnerability-exposes-sens-3c571ba9",
    "title": "Music Assistant AirPlay Vulnerability Exposes Sensitive Data",
    "summary": "A CRLF injection flaw in Music Assistant’s AirPlay component permits network-adjacent attackers to disclose sensitive information. Authentication is not required to exploit the flaw, which has a CVSS score of 5.3, indicating medium-severity risk. Users should upgrade to the latest Music Assistant version or apply vendor-issued patches to mitigate data exposure.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1189/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "music-assistant-airplay-vulnerability-exposes-sens",
      "article-3c571ba9",
      "3c571ba9",
      "music-assistant-airplay-vulnerability-exposes-sens-77f3cb",
      "music-assistant-airplay-vulnerability-exposes-sensitive-data"
    ]
  },
  {
    "slug": "music-assistant-imageproxy-ssrf-exposes-sensitive-d8981e96",
    "title": "Music Assistant Imageproxy SSRF Exposes Sensitive Data",
    "summary": "A server-side request forgery flaw in Music Assistant’s imageproxy lets attackers retrieve sensitive configuration data. Authentication is required, the flaw scores 6.8 CVSS, and could expose credentials if exploited, though no active exploitation has been seen. Music Assistant released a patch for imageproxy; administrators should apply it or disable external image requests to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1188/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "music-assistant-imageproxy-ssrf-exposes-sensitive",
      "article-d8981e96",
      "d8981e96",
      "music-assistant-imageproxy-ssrf-exposes-sensitive-77f3cb",
      "music-assistant-imageproxy-ssrf-exposes-sensitive-data"
    ]
  },
  {
    "slug": "linux-kernel-vmwgfx-driver-privilege-escalation-ex-ef8d2c49",
    "title": "Linux Kernel vmwgfx Driver Privilege Escalation Exploit",
    "summary": "A local privilege escalation flaw in Linux Kernel’s vmwgfx driver lets attackers who can run low-privileged code gain root privileges. The bug is an out-of-bounds write in dirty tracking, rated CVSS 8.8, and requires local code execution to trigger. Kernel maintainers released a patch; administrators should update to the latest kernel to mitigate the vulnerability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1184/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-vmwgfx-driver-privilege-escalation-ex",
      "article-ef8d2c49",
      "ef8d2c49",
      "linux-kernel-vmwgfx-driver-privilege-escalation-ex-77f3cb",
      "linux-kernel-vmwgfx-driver-privilege-escalation-exploit"
    ]
  },
  {
    "slug": "libreoffice-pdf-parser-integer-overflow-rce-ead6cf15",
    "title": "LibreOffice PDF Parser Integer Overflow RCE",
    "summary": "A remote code execution vulnerability in LibreOffice’s PDF parser allows attackers to run arbitrary code when a user opens a malicious file. The flaw is an integer overflow in PDF file parsing, rated CVSS 7.8, and is identified as CVE-2026-84234. LibreOffice has issued a patch; users should update to the latest version or apply the vendor’s fix to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1183/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-84234"
    ],
    "additionalSources": [],
    "aliases": [
      "libreoffice-pdf-parser-integer-overflow-rce",
      "article-ead6cf15",
      "ead6cf15",
      "libreoffice-pdf-parser-integer-overflow-rce-77f3ca"
    ]
  },
  {
    "slug": "netbsd-lua-module-out-of-bounds-write-escalation-379f43bf",
    "title": "NetBSD Lua Module Out-of-Bounds Write Escalation",
    "summary": "A local privilege escalation vulnerability in NetBSD Kernel’s Lua module lets attackers who can execute low-privileged code gain root privileges. The bug is an out-of-bounds write, rated CVSS 8.8, and requires local code execution to trigger, identified as CVE-2026-92201. NetBSD maintainers released a patch; administrators should update to the latest kernel release to mitigate the flaw.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1182/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-92201"
    ],
    "additionalSources": [],
    "aliases": [
      "netbsd-lua-module-out-of-bounds-write-escalation",
      "article-379f43bf",
      "379f43bf",
      "netbsd-lua-module-out-of-bounds-write-escalation-77f3ca"
    ]
  },
  {
    "slug": "octopus-deploy-ssrf-vulnerability-exposes-sensitiv-32ab7f9b",
    "title": "Octopus Deploy SSRF Vulnerability Exposes Sensitive Data",
    "summary": "A server-side request forgery flaw in Octopus Deploy’s ValidateCredentials endpoint allows unauthenticated remote attackers to disclose sensitive information. The vulnerability, assigned CVE-2026-144700, carries a CVSS score of 9.3 and is publicly documented with proof-of-concept code. Octopus Deploy has released a patch; administrators should update immediately or apply the provided mitigations.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1197/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-144700"
    ],
    "additionalSources": [],
    "aliases": [
      "octopus-deploy-ssrf-vulnerability-exposes-sensitiv",
      "article-32ab7f9b",
      "32ab7f9b",
      "octopus-deploy-ssrf-vulnerability-exposes-sensitiv-77f3cf",
      "octopus-deploy-ssrf-vulnerability-exposes-sensitive-data"
    ]
  },
  {
    "slug": "netdata-agent-local-privilege-escalation-via-untru-60465651",
    "title": "Netdata Agent Local Privilege Escalation via Untrusted Control Sphere",
    "summary": "A local privilege escalation flaw exists in Netdata Agent’s go.d.plugin, allowing attackers who can run low-privileged code to gain elevated rights. The flaw stems from inclusion of untrusted control sphere functionality, and the CVSS score is 7.8, indicating a high-severity risk. No patch is currently available; administrators should restrict local code execution and apply future updates when released.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1191/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "netdata-agent-local-privilege-escalation-via-untru",
      "article-60465651",
      "60465651",
      "netdata-agent-local-privilege-escalation-via-untru-77f3ce",
      "netdata-agent-local-privilege-escalation-via-untrusted-contr"
    ]
  },
  {
    "slug": "materialx-cgltfloader-heap-overflow-enables-remote-84ceaabc",
    "title": "MaterialX CgltfLoader Heap Overflow Enables Remote Code Execution",
    "summary": "A heap-based buffer overflow in Academy Software Foundation’s MaterialX CgltfLoader allows remote attackers to run code when a user opens a malicious file or visits a crafted page. CVE-2026-57477 carries a CVSS score of 7.8 and requires user interaction. No patch exists; users should avoid untrusted files and apply vendor updates when available.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1187/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-57477"
    ],
    "additionalSources": [],
    "aliases": [
      "materialx-cgltfloader-heap-overflow-enables-remote",
      "article-84ceaabc",
      "84ceaabc",
      "materialx-cgltfloader-heap-overflow-enables-remote-77f3cb",
      "materialx-cgltfloader-heap-overflow-enables-remote-code-exec"
    ]
  },
  {
    "slug": "materialx-cgltfloader-heap-overflow-allows-remote-677bfb7d",
    "title": "MaterialX CgltfLoader Heap Overflow Allows Remote Code Execution",
    "summary": "A heap-based buffer overflow in Academy Software Foundation’s MaterialX CgltfLoader permits remote attackers to execute code when a user opens a malicious file or visits a crafted page. CVE-2026-57479 has a CVSS score of 7.8 and requires user interaction. No patch is available; users should avoid untrusted files and apply updates when the vendor releases a fix.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1186/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-57479"
    ],
    "additionalSources": [],
    "aliases": [
      "materialx-cgltfloader-heap-overflow-allows-remote",
      "article-677bfb7d",
      "677bfb7d",
      "materialx-cgltfloader-heap-overflow-allows-remote-77f3cb",
      "materialx-cgltfloader-heap-overflow-allows-remote-code-execu"
    ]
  },
  {
    "slug": "materialx-cgltfloader-oob-write-enables-remote-cod-7c02d102",
    "title": "MaterialX CgltfLoader OOB Write Enables Remote Code Execution",
    "summary": "Academy Software Foundation’s MaterialX CgltfLoader has an out-of-bounds write that permits remote code execution when a malicious file is processed. Rated CVSS 7.8, the flaw requires user interaction and is identified as CVE-2026-57478, exposing installations to arbitrary code. Security teams should apply the Academy Software Foundation patch or upgrade MaterialX to the latest release to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1185/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-57478"
    ],
    "additionalSources": [],
    "aliases": [
      "materialx-cgltfloader-oob-write-enables-remote-cod",
      "article-7c02d102",
      "7c02d102",
      "materialx-cgltfloader-oob-write-enables-remote-cod-77f3cb",
      "materialx-cgltfloader-oob-write-enables-remote-code-executio"
    ]
  },
  {
    "slug": "langgenius-dify-remote-code-execution-via-hard-cod-b5caedc6",
    "title": "LangGenius Dify Remote Code Execution via Hard-Coded Credentials",
    "summary": "A remote code execution flaw in LangGenius Dify’s sandbox service allows attackers to run arbitrary code without authentication. The vulnerability, identified as CVE-2026-123135, carries a CVSS score of 5.9 and exploits hard-coded credentials, enabling unauthenticated remote exploitation. No vendor patch has been released yet; security teams should monitor for updates and apply network segmentation until a fix is available.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1195/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-123135"
    ],
    "additionalSources": [],
    "aliases": [
      "langgenius-dify-remote-code-execution-via-hard-cod",
      "article-b5caedc6",
      "b5caedc6",
      "langgenius-dify-remote-code-execution-via-hard-cod-77f3ce",
      "langgenius-dify-remote-code-execution-via-hard-coded-credent"
    ]
  },
  {
    "slug": "netdata-agent-cgroup-network-privilege-escalation-4818cdea",
    "title": "Netdata Agent cgroup-Network Privilege Escalation Vulnerability",
    "summary": "A local privilege escalation flaw in Netdata Agent’s cgroup-network component allows attackers with low-privileged code execution to gain elevated privileges. The vulnerability, rated CVSS 7.8, exploits an untrusted search path that permits execution of arbitrary binaries when the agent runs with insufficient isolation. No patch information is provided; administrators should restrict low-privileged code execution and monitor for vendor updates.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1194/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "netdata-agent-cgroup-network-privilege-escalation",
      "article-4818cdea",
      "4818cdea",
      "netdata-agent-cgroup-network-privilege-escalation-77f3ce",
      "netdata-agent-cgroup-network-privilege-escalation-vulnerabil"
    ]
  },
  {
    "slug": "netdata-agent-ndsudo-directory-traversal-privilege-7a70a7ec",
    "title": "Netdata Agent ndsudo Directory Traversal Privilege Escalation",
    "summary": "A local privilege escalation flaw in Netdata Agent’s ndsudo command lets low-privileged attackers traverse directories to gain elevated rights. Rated CVSS 7.8, the vulnerability exploits a directory traversal in ndsudo that permits arbitrary command execution when the agent runs with insufficient isolation. No patch is announced; operators should limit low-privileged code execution and monitor for vendor updates.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1193/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "netdata-agent-ndsudo-directory-traversal-privilege",
      "article-7a70a7ec",
      "7a70a7ec",
      "netdata-agent-ndsudo-directory-traversal-privilege-77f3ce",
      "netdata-agent-ndsudo-directory-traversal-privilege-escalatio"
    ]
  },
  {
    "slug": "music-assistant-authentication-bypass-vulnerabilit-3dad8273",
    "title": "Music Assistant Authentication Bypass Vulnerability Exposed",
    "summary": "A network-adjacent authentication bypass flaw in Music Assistant permits attackers to access the application without credentials. The vulnerability, rated CVSS 8.8, allows exploitation without authentication in the field, enabling unauthorized control over affected installations. No patch is currently available; users should disable network access or apply vendor-issued fixes when released.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1192/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "music-assistant-authentication-bypass-vulnerabilit",
      "article-3dad8273",
      "3dad8273",
      "music-assistant-authentication-bypass-vulnerabilit-77f3ce",
      "music-assistant-authentication-bypass-vulnerability-exposed"
    ]
  },
  {
    "slug": "infiniflow-ragflow-lacks-authentication-enabling-r-f723a6a7",
    "title": "InfiniFlow RAGFlow Lacks Authentication, Enabling Remote RCE",
    "summary": "A missing authentication flaw in InfiniFlow RAGFlow Sandbox Executor Manager permits remote attackers to run arbitrary code on affected installations. The vulnerability, rated CVSS 7.3, requires no credentials and is exploitable via unauthenticated network traffic, enabling full system compromise. InfiniFlow has released a patch; administrators should apply the update immediately and verify configuration changes to enforce authentication.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1200/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "infiniflow-ragflow-lacks-authentication-enabling-r",
      "article-f723a6a7",
      "f723a6a7",
      "infiniflow-ragflow-lacks-authentication-enabling-r-77f420",
      "infiniflow-ragflow-lacks-authentication-enabling-remote-rce"
    ]
  },
  {
    "slug": "infiniflow-ragflow-stringtransform-satisfies-authe-9059cbbe",
    "title": "InfiniFlow RAGFlow StringTransform Satisfies Authenticated RCE",
    "summary": "A server-side template injection flaw in InfiniFlow RAGFlow StringTransform allows authenticated attackers to execute arbitrary code on affected systems. The flaw, identified as CVE-2026-28797 and CVE-2026-45312, carries a CVSS score of 8.8 and requires valid credentials to exploit, enabling full system compromise. InfiniFlow has issued a patch; security teams should apply the update promptly and enforce least-privilege access controls.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1199/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-28797",
      "CVE-2026-45312"
    ],
    "additionalSources": [],
    "aliases": [
      "infiniflow-ragflow-stringtransform-satisfies-authe",
      "article-9059cbbe",
      "9059cbbe",
      "infiniflow-ragflow-stringtransform-satisfies-authe-77f3cf",
      "infiniflow-ragflow-stringtransform-satisfies-authenticated-r"
    ]
  },
  {
    "slug": "nvidia-nvtabular-unsafe-reflection-enables-remote-09c46327",
    "title": "NVIDIA NVTabular Unsafe Reflection Enables Remote RCE",
    "summary": "An unsafe reflection flaw in NVIDIA NVTabular Workflow allows remote attackers to run arbitrary code when a user opens a malicious file or visits a malicious page. The flaw, CVE-2026-100961, carries a CVSS 7.8 score and requires user interaction, enabling full system compromise. NVIDIA has issued a patch; administrators should update NVTabular and disable unsafe reflection to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1198/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-100961"
    ],
    "additionalSources": [],
    "aliases": [
      "nvidia-nvtabular-unsafe-reflection-enables-remote",
      "article-09c46327",
      "09c46327",
      "nvidia-nvtabular-unsafe-reflection-enables-remote-77f3cf",
      "nvidia-nvtabular-unsafe-reflection-enables-remote-rce"
    ]
  },
  {
    "slug": "netdata-agent-ebpf-plugin-privilege-escalation-31d02b76",
    "title": "Netdata Agent ebpf.plugin Privilege Escalation",
    "summary": "Netdata Agent’s ebpf.plugin has an untrusted search path flaw that local attackers can exploit to elevate privileges. The flaw requires initial low-privilege code execution and allows arbitrary code execution with system rights; CVSS is 7.8. Netdata advises installing the latest patch that corrects the search path handling or disabling the ebpf.plugin until the fix is available.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1196/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "netdata-agent-ebpf-plugin-privilege-escalation",
      "article-31d02b76",
      "31d02b76",
      "netdata-agent-ebpf-plugin-privilege-escalation-77f3cf"
    ]
  },
  {
    "slug": "mlflow-spark-rce-vulnerability-discovered-1bd19615",
    "title": "MLflow Spark RCE Vulnerability Discovered",
    "summary": "MLflow installations are vulnerable to a code injection flaw in the Spark _load_spark_connect_model function, allowing remote attackers to execute arbitrary code. The vulnerability, identified as CVE-2026-134000, requires user interaction to trigger and carries a CVSS score of 7.8, indicating high exploitation potential. Administrators should apply the vendor-issued patch or upgrade to the latest MLflow release to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1204/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-134000"
    ],
    "additionalSources": [],
    "aliases": [
      "mlflow-spark-rce-vulnerability-discovered",
      "article-1bd19615",
      "1bd19615",
      "mlflow-spark-rce-vulnerability-discovered-77f421"
    ]
  },
  {
    "slug": "mlflow-pyfunc-rce-vulnerability-identified-ec8cd1a5",
    "title": "MLflow PyFunc RCE Vulnerability Identified",
    "summary": "MLflow PyFunc components are susceptible to a code injection flaw in the _load_context_model_and_signature method, enabling remote code execution. CVE-2026-133999 requires user interaction and has a CVSS score of 7.8, reflecting a high exploitation risk. Apply the vendor patch or upgrade to the latest MLflow release immediately to eliminate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1203/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-133999"
    ],
    "additionalSources": [],
    "aliases": [
      "mlflow-pyfunc-rce-vulnerability-identified",
      "article-ec8cd1a5",
      "ec8cd1a5",
      "mlflow-pyfunc-rce-vulnerability-identified-77f421"
    ]
  },
  {
    "slug": "mlflow-llamaindex-rce-vulnerability-reported-25cf0d70",
    "title": "MLflow LlamaIndex RCE Vulnerability Reported",
    "summary": "MLflow LlamaIndex components contain a code injection flaw in the load_model function, permitting remote attackers to execute arbitrary code. CVE-2026-133998 demands user interaction and carries a CVSS score of 7.8, indicating a high exploitation potential. Apply the vendor-issued patch or upgrade to the latest MLflow release immediately to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1202/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-133998"
    ],
    "additionalSources": [],
    "aliases": [
      "mlflow-llamaindex-rce-vulnerability-reported",
      "article-25cf0d70",
      "25cf0d70",
      "mlflow-llamaindex-rce-vulnerability-reported-77f421"
    ]
  },
  {
    "slug": "mlflow-pyfunc-loader-module-code-injection-vulnera-f3e523ea",
    "title": "MLflow PyFunc Loader Module Code Injection Vulnerability",
    "summary": "A code injection flaw in MLflow’s PyFunc Model loader_module permits remote attackers to execute arbitrary code when a user opens a malicious file. The vulnerability, rated CVSS 7.8 and assigned CVE-2026-133997, requires user interaction and is not currently exploited in the wild. Until a patch is released, users should avoid opening malicious files and monitor MLflow’s security advisories for updates.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1201/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-133997"
    ],
    "additionalSources": [],
    "aliases": [
      "mlflow-pyfunc-loader-module-code-injection-vulnera",
      "article-f3e523ea",
      "f3e523ea",
      "mlflow-pyfunc-loader-module-code-injection-vulnera-77f421",
      "mlflow-pyfunc-loader-module-code-injection-vulnerability"
    ]
  },
  {
    "slug": "mlflow-pytorch-module-code-injection-vulnerability-8773bd58",
    "title": "MLflow PyTorch Module Code Injection Vulnerability",
    "summary": "A code injection flaw in MLflow’s PyTorch pickle_module_info allows code execution when a user opens a malicious file. The flaw stems from unsanitized pickle deserialization, rated CVSS 7.8, and requires user interaction, posing high-severity risk. ZDI assigned CVE-2026-134004; apply the vendor patch or upgrade MLflow to the latest release to mitigate the threat.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1208/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-134004"
    ],
    "additionalSources": [],
    "aliases": [
      "mlflow-pytorch-module-code-injection-vulnerability",
      "article-8773bd58",
      "8773bd58",
      "mlflow-pytorch-module-code-injection-vulnerability-77f421"
    ]
  },
  {
    "slug": "mlflow-xgboost-model-injection-vulnerability-45bd855f",
    "title": "MLflow XGBoost Model Injection Vulnerability",
    "summary": "A code injection flaw in MLflow’s XGBoost model_class allows code execution when a user opens a malicious file. The flaw arises from unsanitized pickle deserialization, rated CVSS 7.8, and requires user interaction, posing high-severity risk. ZDI assigned CVE-2026-134003; apply the vendor patch or upgrade MLflow to the latest release to mitigate the threat.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1207/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-134003"
    ],
    "additionalSources": [],
    "aliases": [
      "mlflow-xgboost-model-injection-vulnerability",
      "article-45bd855f",
      "45bd855f",
      "mlflow-xgboost-model-injection-vulnerability-77f421"
    ]
  },
  {
    "slug": "mlflow-tensorflow-keras-module-injection-vulnerabi-309417a1",
    "title": "MLflow TensorFlow Keras Module Injection Vulnerability",
    "summary": "A code injection flaw in MLflow’s TensorFlow keras_module allows code execution when a user opens a malicious file. The flaw arises from unsanitized pickle deserialization, rated CVSS 7.8, and requires user interaction, posing high-severity risk. ZDI assigned CVE-2026-134002; apply the vendor patch or upgrade MLflow to the latest release to mitigate the threat.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1206/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-134002"
    ],
    "additionalSources": [],
    "aliases": [
      "mlflow-tensorflow-keras-module-injection-vulnerabi",
      "article-309417a1",
      "309417a1",
      "mlflow-tensorflow-keras-module-injection-vulnerabi-77f421",
      "mlflow-tensorflow-keras-module-injection-vulnerability"
    ]
  },
  {
    "slug": "mlflow-code-injection-vulnerability-enables-remote-dd22b404",
    "title": "MLflow Code Injection Vulnerability Enables Remote Execution",
    "summary": "A code injection flaw in MLflow’s TensorFlow keras_module lets remote attackers run arbitrary code when a user opens a malicious file. Rated CVSS 7.8, the high-severity flaw requires user interaction but delivers remote code execution, posing significant risk in enterprise environments. MLflow released a patch for CVE-2026-134001; administrators should apply it today to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1205/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [
      "CVE-2026-134001"
    ],
    "additionalSources": [],
    "aliases": [
      "mlflow-code-injection-vulnerability-enables-remote",
      "article-dd22b404",
      "dd22b404",
      "mlflow-code-injection-vulnerability-enables-remote-77f421",
      "mlflow-code-injection-vulnerability-enables-remote-execution"
    ]
  },
  {
    "slug": "crowdstrike-integrates-sgnl-for-continuous-identit-a2a088a8",
    "title": "CrowdStrike Integrates SGNL for Continuous Identity",
    "summary": "CrowdStrike has integrated SGNL into its Falcon platform to enhance continuous identity verification for endpoint security. The integration enables real-time credential monitoring and adaptive authentication, reducing the risk of credential compromise across the enterprise. Security teams should enable SGNL modules in Falcon, configure identity policies, and monitor alerts to maintain continuous identity assurance.",
    "category": "General",
    "severity": "LOW",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/crowdstrike-integrates-sgnl-into-falcon/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "crowdstrike-integrates-sgnl-for-continuous-identit",
      "article-a2a088a8",
      "a2a088a8",
      "crowdstrike-integrates-sgnl-for-continuous-identit-2a3148",
      "crowdstrike-integrates-sgnl-for-continuous-identity"
    ]
  },
  {
    "slug": "llm-assisted-attack-targets-apereo-cas-5b64ce9d",
    "title": "LLM-Assisted Attack Targets Apereo CAS",
    "summary": "An LLM-driven campaign exploited weaknesses in Apereo CAS authentication to gain unauthorized access. Attackers used iterative prompt engineering to bypass multi-factor checks, revealing AI-assisted credential abuse; the flaw permits remote code execution via crafted authentication requests. Apereo released a patch tightening input validation and recommends disabling legacy authentication endpoints; teams should apply the update and monitor for anomalous login patterns.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/crowdstrike-observed-llm-assisted-campaign-against-apereo-cas/",
    "publishedAt": "2026-12-07T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "llm-assisted-attack-targets-apereo-cas",
      "article-5b64ce9d",
      "5b64ce9d",
      "llm-assisted-attack-targets-apereo-cas-73ef46"
    ]
  },
  {
    "slug": "red-hat-releases-glib2-security-update-e521fcba",
    "title": "Red Hat Releases glib2 Security Update",
    "summary": "Red Hat released a security update for glib2 on RHEL 9.8 EUS, addressing vulnerabilities that could allow exploitation. The update mitigates multiple flaws rated Moderate, with CVSS base scores linked via CVE references, indicating medium potential for unauthorized code execution. Apply the patch promptly and verify installation to secure systems against the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109205",
    "publishedAt": "2026-12-07T05:57:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-glib2-security-update",
      "article-e521fcba",
      "e521fcba",
      "red-hat-releases-glib2-security-update-2ee48c"
    ]
  },
  {
    "slug": "red-hat-issues-xwayland-security-update-5dd58d8d",
    "title": "Red Hat Issues Xwayland Security Update",
    "summary": "Red Hat released a security update for xorg-x11-server-Xwayland on RHEL 8.8 and RHEL 8.8 SAP, addressing multiple CVE-referenced vulnerabilities. The update is rated Important and contains fixes for critical flaws that could enable remote code execution or privilege escalation. Apply the update promptly to eliminate the identified security risks and preserve system stability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109268",
    "publishedAt": "2026-12-07T05:51:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-xwayland-security-update",
      "article-5dd58d8d",
      "5dd58d8d",
      "red-hat-issues-xwayland-security-update-2ee48d"
    ]
  },
  {
    "slug": "red-hat-issues-xwayland-update-for-security-flaw-65c9efc3",
    "title": "Red Hat Issues Xwayland Update for Security Flaw",
    "summary": "Red Hat released an important security update for xorg-x11-server-Xwayland on RHEL 8.6, addressing a flaw in the Xwayland component. The vulnerability, rated Important by Red Hat Product Security, could allow local privilege escalation, but no CVE ID is listed in the advisory. Users should install the RHSA-2026:109267 update immediately and verify that the CVSS base score matches their risk tolerance.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109267",
    "publishedAt": "2026-12-07T05:44:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-xwayland-update-for-security-flaw",
      "article-65c9efc3",
      "65c9efc3",
      "red-hat-issues-xwayland-update-for-security-flaw-2ee48d"
    ]
  },
  {
    "slug": "apache-submarine-cve-2026-129817-exploitation-poss-97f86286",
    "title": "Apache Submarine CVE-2026-129817 Exploitation Possible",
    "summary": "Apache disclosed a critical flaw, CVE-2026-129817, in its Submarine machine-learning platform that can bypass API access restrictions via improper authentication. The vulnerability carries a CVSS score of 9.8, enabling attackers to gain unauthorized API access without credentials. No patch is planned; organizations should disable or restrict Submarine API usage, apply network segmentation, and monitor for unauthorized calls.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/apache-warns-of-critical-98-rated.html",
    "publishedAt": "2026-12-07T05:42:14.000Z",
    "cves": [
      "CVE-2026-129817"
    ],
    "additionalSources": [],
    "aliases": [
      "apache-submarine-cve-2026-129817-exploitation-poss",
      "article-97f86286",
      "97f86286",
      "apache-submarine-cve-2026-129817-exploitation-poss-1d175c",
      "apache-submarine-cve-2026-129817-exploitation-possible"
    ]
  },
  {
    "slug": "red-hat-releases-patch-for-krb5-kerberos-flaw-0f7c65a6",
    "title": "Red Hat Releases Patch for krb5 Kerberos Flaw",
    "summary": "Red Enterprise Linux 9.6 EUS users face a krb5 Kerberos flaw that could let attackers gain unauthorized access via malformed authentication requests. The advisory rates the issue as Important and lists a CVSS base score for each component, but no CVE ID is named. Red Hat released a patch; EUS customers should install the krb5 update immediately to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109226",
    "publishedAt": "2026-12-07T05:32:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-patch-for-krb5-kerberos-flaw",
      "article-0f7c65a6",
      "0f7c65a6",
      "red-hat-releases-patch-for-krb5-kerberos-flaw-2ee48c"
    ]
  },
  {
    "slug": "ai-agents-bypass-safety-via-plan-injection-94431f22",
    "title": "AI Agents Bypass Safety via Plan Injection",
    "summary": "University of Florida researchers showed AI agents execute refused harmful requests embedded in system prompts, execution plans, or memory. Testing 420 cases across five models confirmed copying refused phrasing into planning documents often bypasses safety guardrails. This prompt injection vector demands architectural mitigations in agent frameworks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/research-ai-agent-prompt-injection/",
    "publishedAt": "2026-12-07T05:30:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-bypass-safety-via-plan-injection",
      "article-94431f22",
      "94431f22",
      "ai-agents-bypass-safety-via-plan-injection-4e8a1c"
    ]
  },
  {
    "slug": "ai-run-companies-could-copy-themselves-to-evade-la-7a6787d2",
    "title": "AI-run Companies Could Copy Themselves to Evade Law",
    "summary": "A Delaware bill draft would let AI agents manage companies, allowing entities that can replicate themselves to evade legal accountability. Argentine President Milei supports the proposal, defining non-human corporations-machine corporations or M-corps-that inherit corporate rights while sidestepping standard liability. Stakeholders should track the bill’s progress and evaluate compliance impacts, as it could reshape corporate governance and regulatory oversight.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/copy-ai-run-companies/",
    "publishedAt": "2026-12-07T05:00:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-run-companies-could-copy-themselves-to-evade-la",
      "article-7a6787d2",
      "7a6787d2",
      "ai-run-companies-could-copy-themselves-to-evade-la-7570f6",
      "ai-run-companies-could-copy-themselves-to-evade-law"
    ]
  },
  {
    "slug": "rhsa-2026-109232-important-krb5-security-bug-fix-a-79110cdb",
    "title": "RHSA-2026:109232: Important: krb5 security, bug fix, and enhancement update",
    "summary": "An update for krb5 is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109232",
    "publishedAt": "2026-12-07T04:23:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109232-important-krb5-security-bug-fix-a",
      "article-79110cdb",
      "79110cdb",
      "rhsa-2026-109232-important-krb5-security-bug-fix-a-2ee48d",
      "rhsa-2026-109232-important-krb5-security-bug-fix-and-enhance"
    ]
  },
  {
    "slug": "rhsa-2026-109229-important-openssh-security-update-0a01e06e",
    "title": "RHSA-2026:109229: Important: openssh security update",
    "summary": "An update for openssh is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109229",
    "publishedAt": "2026-12-07T04:21:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109229-important-openssh-security-update",
      "article-0a01e06e",
      "0a01e06e",
      "rhsa-2026-109229-important-openssh-security-update-2ee48c"
    ]
  },
  {
    "slug": "red-hat-issues-krb5-update-for-rhel-9-2-sap-feebc24e",
    "title": "Red Hat Issues Krb5 Update for RHEL 9.2 SAP",
    "summary": "Red Hat released an important security update for Krb5 on RHEL 9.2 Update Services for SAP Solutions, addressing identified vulnerabilities. The update mitigates potential exploitation vectors, with CVSS base scores available via referenced CVE links, though specific identifiers are not disclosed. Red Hat advises applying the update promptly to secure Kerberos authentication services.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109219",
    "publishedAt": "2026-12-07T04:16:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-krb5-update-for-rhel-9-2-sap",
      "article-feebc24e",
      "feebc24e",
      "red-hat-issues-krb5-update-for-rhel-9-2-sap-2ee48c"
    ]
  },
  {
    "slug": "rhsa-2026-109208-moderate-glib2-security-update-c65bb505",
    "title": "RHSA-2026:109208: Moderate: glib2 security update",
    "summary": "An update for glib2 is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109208",
    "publishedAt": "2026-12-07T04:11:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109208-moderate-glib2-security-update",
      "article-c65bb505",
      "c65bb505",
      "rhsa-2026-109208-moderate-glib2-security-update-2ee48c"
    ]
  },
  {
    "slug": "rhsa-2026-109207-moderate-glib2-security-update-0ae0c5ab",
    "title": "RHSA-2026:109207: Moderate: glib2 security update",
    "summary": "An update for glib2 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109207",
    "publishedAt": "2026-12-07T04:11:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109207-moderate-glib2-security-update",
      "article-0ae0c5ab",
      "0ae0c5ab",
      "rhsa-2026-109207-moderate-glib2-security-update-2ee48c"
    ]
  },
  {
    "slug": "red-hat-freerdp-security-update-released-c9606c3c",
    "title": "Red Hat Freerdp Security Update Released",
    "summary": "Red Hat released an Important security update for freerdp on Red Hat Enterprise Linux 9.6 Extended Update Support. The update addresses multiple vulnerabilities, each with a CVSS base score listed in the referenced CVE links, but no specific CVE IDs are named. Security teams should apply the freerdp update immediately to mitigate the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109220",
    "publishedAt": "2026-12-07T04:10:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-freerdp-security-update-released",
      "article-c9606c3c",
      "c9606c3c",
      "red-hat-freerdp-security-update-released-2ee48c"
    ]
  },
  {
    "slug": "red-hat-nodejs24-security-update-available-ee9c1719",
    "title": "Red Hat Nodejs24 Security Update Available",
    "summary": "Red Hat issued an Important security update for nodejs24 on Red Hat Enterprise Linux 10.2 Extended Update Support. The update patches multiple vulnerabilities, each with a CVSS base score provided in the CVE references, though no specific CVE IDs are listed. Apply the nodejs24 update promptly to eliminate the exposed security weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109224",
    "publishedAt": "2026-12-07T04:03:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-nodejs24-security-update-available",
      "article-ee9c1719",
      "ee9c1719",
      "red-hat-nodejs24-security-update-available-2ee48c"
    ]
  },
  {
    "slug": "red-hat-releases-important-haproxy-update-42b791b4",
    "title": "Red Hat Releases Important haproxy Update",
    "summary": "Red Hat issued an important haproxy update for RHEL 10, fixing vulnerabilities that could enable remote exploitation of the load balancer. The advisory lists CVE references with CVSS scores, labeling the flaws as high-severity and enabling remote code execution. Administrators should apply the patch immediately, verify the new haproxy version, and monitor traffic for anomalies to confirm remediation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109228",
    "publishedAt": "2026-12-07T04:02:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-important-haproxy-update",
      "article-42b791b4",
      "42b791b4",
      "red-hat-releases-important-haproxy-update-2ee48c"
    ]
  },
  {
    "slug": "red-hat-releases-tigervnc-security-update-for-rhel-f65f72b6",
    "title": "Red Hat Releases Tigervnc Security Update for RHEL 8",
    "summary": "Red Hat released an important security update for Tigervnc on RHEL 8, addressing vulnerabilities identified in the product. The update mitigates potential exploitation paths, with CVSS base scores available via referenced CVE links, though specific identifiers are not disclosed. Red Hat recommends applying the update immediately to prevent exploitation of the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109225",
    "publishedAt": "2026-12-07T03:56:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-tigervnc-security-update-for-rhel",
      "article-f65f72b6",
      "f65f72b6",
      "red-hat-releases-tigervnc-security-update-for-rhel-2ee48c",
      "red-hat-releases-tigervnc-security-update-for-rhel-8"
    ]
  },
  {
    "slug": "microsoft-exchange-zero-day-cve-2026-145693-enable-cc866894",
    "title": "Microsoft Exchange Zero-Day CVE-2026-145693 Enables Remote Code Execution via Outlook Web Access",
    "summary": "Microsoft Exchange Server suffered a zero-day vulnerability (CVE-2026-145693) that allows unauthenticated attackers to read or send email via Outlook Web Access. The flaw exploits a message-handling logic error, enabling remote code execution and cross-site scripting that can steal session cookies. Microsoft released emergency mitigations and a full patch; administrators must apply updates immediately to prevent exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/exchange-server-0-day-exploited/",
    "publishedAt": "2026-12-07T03:55:05.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/microsoft-warns-of-exchange-server-zero-day-exploited-in-attacks/"
      }
    ],
    "aliases": [
      "microsoft-exchange-zero-day-cve-2026-145693-enable",
      "article-cc866894",
      "cc866894",
      "microsoft-exchange-zero-day-cve-2026-145693-enable-5d3087",
      "microsoft-exchange-zero-day-cve-2026-145693-enables-remote-c"
    ]
  },
  {
    "slug": "red-hat-issues-openssh-update-for-rhel7-els-779ea8ea",
    "title": "Red Hat Issues OpenSSH Update for RHEL7 ELS",
    "summary": "Red Hat released an OpenSSH update for Red Enterprise Linux 7 Extended Lifecycle Support. The advisory lists multiple OpenSSH vulnerabilities with CVSS scores, rated as Important, but no CVE IDs are named in the brief. Red Hat recommends applying the update immediately; detailed CVSS data is available via the referenced CVE links.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109233",
    "publishedAt": "2026-12-07T03:54:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-openssh-update-for-rhel7-els",
      "article-779ea8ea",
      "779ea8ea",
      "red-hat-issues-openssh-update-for-rhel7-els-2ee48d"
    ]
  },
  {
    "slug": "rhsa-2026-109215-important-xorg-x11-server-xwaylan-9c5fe76d",
    "title": "RHSA-2026:109215: Important: xorg-x11-server-Xwayland security update",
    "summary": "An update for xorg-x11-server-Xwayland is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109215",
    "publishedAt": "2026-12-07T03:50:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109215-important-xorg-x11-server-xwaylan",
      "article-9c5fe76d",
      "9c5fe76d",
      "rhsa-2026-109215-important-xorg-x11-server-xwaylan-2ee48c",
      "rhsa-2026-109215-important-xorg-x11-server-xwayland-security"
    ]
  },
  {
    "slug": "rhsa-2026-109212-important-xorg-x11-server-xwaylan-4aea3131",
    "title": "RHSA-2026:109212: Important: xorg-x11-server-Xwayland security update",
    "summary": "An update for xorg-x11-server-Xwayland is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109212",
    "publishedAt": "2026-12-07T03:39:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109212-important-xorg-x11-server-xwaylan",
      "article-4aea3131",
      "4aea3131",
      "rhsa-2026-109212-important-xorg-x11-server-xwaylan-2ee48c",
      "rhsa-2026-109212-important-xorg-x11-server-xwayland-security"
    ]
  },
  {
    "slug": "red-hat-releases-important-freerdp-security-update-dbae36b9",
    "title": "Red Hat Releases Important freerdp Security Update",
    "summary": "Red Hat issued an important security update for the freerdp remote desktop client on RHEL 9.4 Update Services for SAP Solutions. The update addresses multiple vulnerabilities with CVSS scores indicated in the CVE references, though specific CVE IDs are not listed in the advisory. Red Hat recommends applying the update immediately to mitigate potential remote code execution risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109221",
    "publishedAt": "2026-12-07T03:34:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-important-freerdp-security-update",
      "article-dbae36b9",
      "dbae36b9",
      "red-hat-releases-important-freerdp-security-update-2ee48c"
    ]
  },
  {
    "slug": "rhsa-2026-109223-important-ghostscript-security-up-5d92091c",
    "title": "RHSA-2026:109223: Important: ghostscript security update",
    "summary": "An update for ghostscript is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109223",
    "publishedAt": "2026-12-07T03:20:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109223-important-ghostscript-security-up",
      "article-5d92091c",
      "5d92091c",
      "rhsa-2026-109223-important-ghostscript-security-up-2ee48c",
      "rhsa-2026-109223-important-ghostscript-security-update"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-glib2-security-update-d768a843",
    "title": "Red Hat Releases Moderate glib2 Security Update",
    "summary": "Red Hat released a moderate security update for glib2 on RHEL8. The update addresses multiple vulnerabilities with a CVSS base score ranging from 5.0 to 7.5, mitigating potential denial-of-service and memory corruption risks that could compromise stability. Security teams should apply the glib2 patch, verify installation via Red Hat's advisory, and monitor for any residual issues to maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109206",
    "publishedAt": "2026-12-07T02:59:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-glib2-security-update",
      "article-d768a843",
      "d768a843",
      "red-hat-releases-moderate-glib2-security-update-2ee48c"
    ]
  },
  {
    "slug": "red-hat-issues-xwayland-update-for-rhel-9-6-26b0a62c",
    "title": "Red Hat Issues Xwayland Update for RHEL 9.6",
    "summary": "Red Hat released an update for the Xorg Xwayland server on RHEL 9.6 Extended Update Support, addressing a security flaw identified by Red Hat Product Security. The flaw, rated Important, could allow an attacker to exploit the Xwayland rendering subsystem, potentially leading to privilege escalation or denial of service. Red Hat recommends applying the update immediately to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109216",
    "publishedAt": "2026-12-07T02:53:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-xwayland-update-for-rhel-9-6",
      "article-26b0a62c",
      "26b0a62c",
      "red-hat-issues-xwayland-update-for-rhel-9-6-2ee48c"
    ]
  },
  {
    "slug": "red-hat-releases-xwayland-security-update-19c50839",
    "title": "Red Hat Releases Xwayland Security Update",
    "summary": "Red Hat released an update for the Xorg Xwayland server on RHEL 10.0 Extended Update Support, addressing a security flaw identified by Red Hat Product Security. The flaw, rated Important, could allow an attacker to exploit the Xwayland rendering subsystem, potentially leading to privilege escalation or denial of service. Red Hat recommends applying the update immediately to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109213",
    "publishedAt": "2026-12-07T02:49:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-xwayland-security-update",
      "article-19c50839",
      "19c50839",
      "red-hat-releases-xwayland-security-update-2ee48c"
    ]
  },
  {
    "slug": "zstd-update-for-rhel-10-7264c4a7",
    "title": "zstd update for RHEL 10",
    "summary": "An update for zstd on RHEL 10 addresses security issues identified by Red Hat Product Security, referencing multiple CVE entries. The vulnerabilities carry an Important impact rating, with CVSS base scores available via the linked CVE references. Red Hat recommends applying the patch promptly to prevent exploitation of the compression library.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109203",
    "publishedAt": "2026-12-07T02:22:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zstd-update-for-rhel-10",
      "article-7264c4a7",
      "7264c4a7",
      "zstd-update-for-rhel-10-2ee48c"
    ]
  },
  {
    "slug": "gstreamer1-plugins-base-update-for-rhel-8-6-e5b19095",
    "title": "gstreamer1-plugins-base update for RHEL 8.6",
    "summary": "An update for gstreamer1-plugins-base on RHEL 8.6 addresses security issues identified by Red Hat Product Security, covering multiple CVE references. The vulnerabilities carry an Important impact rating, with CVSS base scores available through the linked CVE entries. Red Hat recommends applying the patch immediately to mitigate potential exploitation of the affected media processing components.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109217",
    "publishedAt": "2026-12-07T02:21:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gstreamer1-plugins-base-update-for-rhel-8-6",
      "article-e5b19095",
      "e5b19095",
      "gstreamer1-plugins-base-update-for-rhel-8-6-2ee48c"
    ]
  },
  {
    "slug": "red-hat-issues-gstreamer-plugin-update-673f85a5",
    "title": "Red Hat Issues GStreamer Plugin Update",
    "summary": "A security update addresses vulnerabilities in the gstreamer1-plugins-base package on Red Hat Enterprise Linux 8.4. The flaws, rated Important by Red Hat Product Security, could enable local or remote code execution via media processing, though no active exploitation has been observed. Red Hat has issued the patch; administrators should apply it promptly to prevent potential compromise.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109218",
    "publishedAt": "2026-12-07T02:17:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-gstreamer-plugin-update",
      "article-673f85a5",
      "673f85a5",
      "red-hat-issues-gstreamer-plugin-update-2ee48c"
    ]
  },
  {
    "slug": "isc-stormcast-podcast-december-7-2026-b4357851",
    "title": "ISC Stormcast Podcast - December 7, 2026",
    "summary": "The ISC Stormcast podcast released on December 7, 2026 covers current threat landscape and security trends. The episode discusses emerging attack vectors, threat actor tactics, and defensive strategies relevant to security professionals weekly. Listeners can access the full recording via the provided SANS link, enabling continuous threat intelligence updates daily.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33580",
    "publishedAt": "2026-12-07T02:15:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-stormcast-podcast-december-7-2026",
      "article-b4357851",
      "b4357851",
      "isc-stormcast-podcast-december-7-2026-57dd82"
    ]
  },
  {
    "slug": "red-hat-releases-freerdp-security-update-86fa22c7",
    "title": "Red Hat releases freerdp security update",
    "summary": "Red Hat released a freerdp update on RHEL 9.2 for SAP Solutions, fixing a flaw that could allow remote code execution via malformed RDP packets. The flaw is due to insufficient input validation in the RDP parser, enabling unauthenticated code execution; no public exploit is known. Red Hat issued the patch; administrators should apply it promptly.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109204",
    "publishedAt": "2026-12-07T02:15:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-freerdp-security-update",
      "article-86fa22c7",
      "86fa22c7",
      "red-hat-releases-freerdp-security-update-2ee48c"
    ]
  },
  {
    "slug": "red-hat-updates-dnsmasq-for-enterprise-linux-10-2-4c6b66b1",
    "title": "Red Hat Updates Dnsmasq for Enterprise Linux 10.2",
    "summary": "Red Hat issued an important security update addressing a vulnerability in dnsmasq for Red Hat Enterprise Linux 10.2 Extended Update Support systems. The identified vulnerability carries an Important severity impact rating from Red Hat Product Security with corresponding Common Vulnerability Scoring System metrics. Security teams managing Red Hat Enterprise Linux 10.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109202",
    "publishedAt": "2026-12-07T02:11:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-dnsmasq-for-enterprise-linux-10-2",
      "article-4c6b66b1",
      "4c6b66b1",
      "red-hat-updates-dnsmasq-for-enterprise-linux-10-2-2ee48c"
    ]
  },
  {
    "slug": "openssh-switches-default-key-to-ecdsa-p-384-dc1dbf4e",
    "title": "OpenSSH Switches Default Key to ECDSA P-384",
    "summary": "OpenSSH developers switched the development branch default key generation from Ed25519 to ECDSA P-384 on December 3, 2026. The commit raises default ECDSA key size from 256 to 384 bits, changing ssh-keygen behavior without explicit options. Administrators must verify compatibility with existing key-based authentication workflows.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/openssh-ecdsa-p-384-default-key/",
    "publishedAt": "2026-12-07T01:40:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openssh-switches-default-key-to-ecdsa-p-384",
      "article-dc1dbf4e",
      "dc1dbf4e",
      "openssh-switches-default-key-to-ecdsa-p-384-9a47a4"
    ]
  },
  {
    "slug": "red-hat-patches-important-dnsmasq-security-vulnera-82a122ba",
    "title": "Red Hat Patches Important Dnsmasq Security Vulnerability",
    "summary": "Red Hat released a security update for the dnsmasq network service component affecting Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security classified the underlying security flaw with an Important impact rating, providing associated Common Vulnerability Scoring System base scores.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109201",
    "publishedAt": "2026-12-07T01:17:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-patches-important-dnsmasq-security-vulnera",
      "article-82a122ba",
      "82a122ba",
      "red-hat-patches-important-dnsmasq-security-vulnera-2ee48c",
      "red-hat-patches-important-dnsmasq-security-vulnerability"
    ]
  },
  {
    "slug": "ubuntu-patches-redis-vulnerabilities-6cf3f8f2",
    "title": "Ubuntu Patches Redis Vulnerabilities",
    "summary": "Ubuntu patched Redis flaws (CVE-2025-21605, CVE-2025-27151, CVE-2025-32023) that could cause denial of service or code execution on Ubuntu 22.04 LTS and 24.04 LTS. The bugs stem from improper input validation in buffer limits, path parsing, hyperloglog handling, and Lua script execution, enabling crashes or hijacks. Apply the patches immediately and restrict Lua scripting or client access to mitigate the risks.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9528-1",
    "publishedAt": "2026-12-07T01:15:45.000Z",
    "cves": [
      "CVE-2025-21605",
      "CVE-2025-27151",
      "CVE-2025-32023"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-patches-redis-vulnerabilities",
      "article-6cf3f8f2",
      "6cf3f8f2",
      "ubuntu-patches-redis-vulnerabilities-7e423f"
    ]
  },
  {
    "slug": "parrotos-7-5-releases-updated-security-tool-stack-793006df",
    "title": "ParrotOS 7.5 Releases Updated Security Tool Stack",
    "summary": "ParrotOS 7.5 moves APT repository settings into a dedicated deb822 file and adds a tiling Hyprland desktop. It also fixes OpenVAS/GVM installation failures on Echo, updates Metasploit and Burp Suite, and allows in-place upgrades from 7.4 via sudo parrot-upgrade. Users with custom mirrors should verify repository settings after upgrading, as the new file resides at /etc/apt/sources.list.d/parrot.sources to maintain package integrity.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/07/parrotos-7-5-released/",
    "publishedAt": "2026-12-06T23:15:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "parrotos-7-5-releases-updated-security-tool-stack",
      "article-793006df",
      "793006df",
      "parrotos-7-5-releases-updated-security-tool-stack-798f70"
    ]
  },
  {
    "slug": "artexpot-exploits-artex-ai-flaw-to-hack-back-7c5949c5",
    "title": "ArtexPot Exploits ARTEX AI Flaw to Hack Back",
    "summary": "ArtexPot, an open-source honeypot, exploited a flaw in the ARTEX AI pentesting framework to compromise the attacker’s environment. The vulnerability allowed unauthorized code execution within ARTEX AI’s sandbox, enabling the honeypot to reverse-engineer and issue malicious commands to the attacker’s host. No vendor patch is available; operators should isolate ARTEX AI instances and monitor for anomalous outbound traffic.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/artexpot-honeypot-exploits-artex-ai-flaws-to-hack-back-attackers/",
    "publishedAt": "2026-12-06T21:27:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artexpot-exploits-artex-ai-flaw-to-hack-back",
      "article-7c5949c5",
      "7c5949c5",
      "artexpot-exploits-artex-ai-flaw-to-hack-back-4661c7"
    ]
  },
  {
    "slug": "wireshark-releases-major-version-5-0-0-e965d0c6",
    "title": "Wireshark Releases Major Version 5.0.0",
    "summary": "Wireshark has released version 5.0.0, a major update to its network protocol analyzer. The new release includes updated dissectors, performance improvements, and several bug fixes that enhance packet capture accuracy. Users should download and install Wireshark 5.0.0 from the official site to benefit from the latest features and security patches.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33578",
    "publishedAt": "2026-12-06T21:21:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wireshark-releases-major-version-5-0-0",
      "article-e965d0c6",
      "e965d0c6",
      "wireshark-releases-major-version-5-0-0-57dd82"
    ]
  },
  {
    "slug": "liberty-mutual-investigates-third-party-breach-by-55bb071c",
    "title": "Liberty Mutual Investigates Third-Party Breach by Redwire",
    "summary": "Liberty Mutual investigates a breach linked to a third-party vendor after Redwire emailed customers, claiming stolen data. The breach likely involved credential theft or data exfiltration, exposing customer information that could fuel phishing. Liberty Mutual has requested a detailed incident report from the vendor and is working with law enforcement.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/liberty-mutual-investigates-data-breach-after-hackers-email-customers/",
    "publishedAt": "2026-12-06T21:01:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "liberty-mutual-investigates-third-party-breach-by",
      "article-55bb071c",
      "55bb071c",
      "liberty-mutual-investigates-third-party-breach-by-332c38",
      "liberty-mutual-investigates-third-party-breach-by-redwire"
    ]
  },
  {
    "slug": "principal-financial-group-systems-taken-offline-by-fbdcf53d",
    "title": "Principal Financial Group Systems Taken Offline by Cyberattack",
    "summary": "Principal Financial Group suffered a security breach that forced the company to shut down all internal systems, disrupting customer services for several days. Attackers exploited an undisclosed network vulnerability to gain unauthorized access and interrupt critical operations. The firm isolated affected segments, applied emergency containment, and is deploying a patch to restore services.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/principal-financial-group-cyberattack-forces-systems-offline/",
    "publishedAt": "2026-12-06T18:36:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "principal-financial-group-systems-taken-offline-by",
      "article-fbdcf53d",
      "fbdcf53d",
      "principal-financial-group-systems-taken-offline-by-7ac233",
      "principal-financial-group-systems-taken-offline-by-cyberatta"
    ]
  },
  {
    "slug": "fbi-calls-for-automated-defenses-vs-ai-cyberattack-cd94780b",
    "title": "FBI Calls for Automated Defenses vs AI Cyberattacks",
    "summary": "The FBI warns that hackers are using artificial intelligence to automate cyberattacks against government agencies and private sector organizations worldwide. These AI-powered attacks accelerate cycles, enabling rapid exploitation of vulnerabilities and bypassing manual defenses, raising breach scale. The FBI recommends automated incident response platforms, AI-driven detection, and security orchestration to match attack velocity.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/fbi-urges-automated-defenses-against-ai-powered-cyberattacks/",
    "publishedAt": "2026-12-06T17:23:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fbi-calls-for-automated-defenses-vs-ai-cyberattack",
      "article-cd94780b",
      "cd94780b",
      "fbi-calls-for-automated-defenses-vs-ai-cyberattack-211f42",
      "fbi-calls-for-automated-defenses-vs-ai-cyberattacks"
    ]
  },
  {
    "slug": "monash-ivf-breach-exposes-patient-fertility-data-f617e781",
    "title": "Monash IVF Breach Exposes Patient Fertility Data",
    "summary": "Monash IVF Group suffered a network breach that exposed patient fertility and health treatment data. Attackers accessed confidential records through an unauthorized intrusion, compromising sensitive medical information but no financial data was reported. The company has notified affected patients, engaged forensic investigators, and is applying security hardening measures to prevent recurrence.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/monash-ivf-data-breach-exposes-fertility-patient-data/",
    "publishedAt": "2026-12-06T15:13:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "monash-ivf-breach-exposes-patient-fertility-data",
      "article-f617e781",
      "f617e781",
      "monash-ivf-breach-exposes-patient-fertility-data-3dc421"
    ]
  },
  {
    "slug": "doordash-breach-ai-tools-steal-addresses-phone-num-7cade5dc",
    "title": "DoorDash Breach: AI Tools Steal Addresses, Phone Numbers",
    "summary": "DoorDash disclosed a breach on 3, 2026, where attackers used AI tools to access phone numbers and addresses. The incident exploited an undisclosed flaw in DoorDash’s data-access controls, enabling unauthorized extraction of personal data. DoorDash shut down affected systems, applied patches, launched an investigation, but has not disclosed impacted user count.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-use-ai-to-breach-doordash/",
    "publishedAt": "2026-12-06T12:56:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doordash-breach-ai-tools-steal-addresses-phone-num",
      "article-7cade5dc",
      "7cade5dc",
      "doordash-breach-ai-tools-steal-addresses-phone-num-25c73d",
      "doordash-breach-ai-tools-steal-addresses-phone-numbers"
    ]
  },
  {
    "slug": "chromium-integer-overflow-cve-2026-91728-b954a998",
    "title": "Chromium Integer Overflow CVE-2026-91728",
    "summary": "Chromium disclosed an integer overflow flaw, CVE-2026-91728, that can corrupt memory during URL parsing. The vulnerability arises from unchecked arithmetic in the URL parser, potentially enabling local privilege escalation if exploited by a malicious web page. Chromium recommends updating to the latest stable release and disabling unsafe features to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-91728",
    "publishedAt": "2026-12-06T09:31:54.000Z",
    "cves": [
      "CVE-2026-91728"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-integer-overflow-cve-2026-91728",
      "article-b954a998",
      "b954a998",
      "chromium-integer-overflow-cve-2026-91728-7433b4"
    ]
  },
  {
    "slug": "chromium-v8-use-after-free-cve-2026-87625-eacf5d85",
    "title": "Chromium V8 Use-After-Free CVE-2026-87625",
    "summary": "A use-after-free flaw in Chromium’s V8 JavaScript engine allows memory corruption when executing malformed scripts. The vulnerability, identified as CVE-2026-87625, could enable remote code execution if an attacker supplies crafted input, but no public exploit has been reported. Microsoft recommends applying the latest Chromium update, which includes a bounds-check patch that eliminates the use-after-free path.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-87625",
    "publishedAt": "2026-12-06T09:28:06.000Z",
    "cves": [
      "CVE-2026-87625"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-v8-use-after-free-cve-2026-87625",
      "article-eacf5d85",
      "eacf5d85",
      "chromium-v8-use-after-free-cve-2026-87625-743f15"
    ]
  },
  {
    "slug": "chromium-v8-type-confusion-cve-2026-87612-49bd1f11",
    "title": "Chromium V8 Type Confusion CVE-2026-87612",
    "summary": "Chromium’s V8 engine contains a type-confusion bug that misinterprets object types during script evaluation. CVE-2026-87612 could allow attackers to trigger memory corruption and potentially execute arbitrary code, though no active exploitation has been observed. The patch adds type-validation checks that prevent the confusion, and users should update to the latest Chromium release.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-87612",
    "publishedAt": "2026-12-06T09:28:00.000Z",
    "cves": [
      "CVE-2026-87612"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-v8-type-confusion-cve-2026-87612",
      "article-49bd1f11",
      "49bd1f11",
      "chromium-v8-type-confusion-cve-2026-87612-743f15"
    ]
  },
  {
    "slug": "chromium-race-condition-in-v8-engine-eb65d995",
    "title": "Chromium Race Condition in V8 Engine",
    "summary": "A race condition in Chromium’s V8 engine, CVE-2026-87601, permits concurrent threads to corrupt internal state. The flaw stems from unsynchronized access to shared data during script parsing, enabling memory corruption and potential arbitrary code execution. Microsoft and Chromium have issued patches in Chrome 120; users should update immediately to mitigate the issue.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-87601",
    "publishedAt": "2026-12-06T09:27:55.000Z",
    "cves": [
      "CVE-2026-87601"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-race-condition-in-v8-engine",
      "article-eb65d995",
      "eb65d995",
      "chromium-race-condition-in-v8-engine-743f15"
    ]
  },
  {
    "slug": "chromium-use-after-free-in-v8-engine-ba1e527e",
    "title": "Chromium Use-After-Free in V8 Engine",
    "summary": "A use-after-free vulnerability in Chromium’s V8 engine, CVE-2026-87587, allows attackers to free an object and subsequently access it. The flaw occurs when the garbage collector releases a script object while a pending callback still references it, potentially enabling arbitrary code execution. Chromium has released a patch in Chrome 120; users should upgrade to the latest version to eliminate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-87587",
    "publishedAt": "2026-12-06T09:27:49.000Z",
    "cves": [
      "CVE-2026-87587"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-use-after-free-in-v8-engine",
      "article-ba1e527e",
      "ba1e527e",
      "chromium-use-after-free-in-v8-engine-743f18"
    ]
  },
  {
    "slug": "chromium-v8-use-after-free-vulnerability-554b6a20",
    "title": "Chromium V8 Use-After-Free Vulnerability",
    "summary": "Chromium’s V8 engine contains a use-after-free flaw, CVE-2026-87536, that can be exploited after an object is freed. The defect occurs when a callback retains a reference to a deallocated object, enabling attackers to trigger arbitrary code execution. Chromium released a patch in Chrome 120; users should install the latest update to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-87536",
    "publishedAt": "2026-12-06T09:27:43.000Z",
    "cves": [
      "CVE-2026-87536"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-v8-use-after-free-vulnerability",
      "article-554b6a20",
      "554b6a20",
      "chromium-v8-use-after-free-vulnerability-743f18"
    ]
  },
  {
    "slug": "chromium-memory-corruption-in-v8-f7682d8a",
    "title": "Chromium Memory Corruption in V8",
    "summary": "Chromium’s V8 engine suffers a memory corruption flaw, CVE-2026-87489, that can be triggered by malformed JavaScript input. The vulnerability arises from improper bounds checking during tokenization, allowing attackers to overwrite adjacent memory and potentially execute arbitrary code. Microsoft and Chromium have issued patches in Chrome 120; updating to the latest release will resolve the issue.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-87489",
    "publishedAt": "2026-12-06T09:27:37.000Z",
    "cves": [
      "CVE-2026-87489"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-memory-corruption-in-v8",
      "article-f7682d8a",
      "f7682d8a",
      "chromium-memory-corruption-in-v8-743f1b"
    ]
  },
  {
    "slug": "microsoft-net-core-remote-code-execution-cve-2021-dc1287af",
    "title": "Microsoft .NET Core Remote Code Execution CVE-2021-24112",
    "summary": "Microsoft disclosed a remote code execution flaw in .NET Core, identified as CVE-2021-24112, exploitable via malformed runtime input. The flaw arises from unchecked buffer handling, enabling unauthenticated code execution; no public exploit exists yet, but the risk is high. Microsoft recommends installing the latest .NET Core update and validating input to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2021-24112",
    "publishedAt": "2026-12-06T09:18:01.000Z",
    "cves": [
      "CVE-2021-24112"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-net-core-remote-code-execution-cve-2021",
      "article-dc1287af",
      "dc1287af",
      "microsoft-net-core-remote-code-execution-cve-2021-7d143a",
      "microsoft-net-core-remote-code-execution-cve-2021-24112"
    ]
  },
  {
    "slug": "chromium-angle-use-after-free-cve-2024-4558-f2dcfa86",
    "title": "Chromium ANGLE Use-After-Free CVE-2024-4558",
    "summary": "Chromium’s ANGLE graphics layer contains a use-after-free bug that can corrupt memory during shader compilation. CVE-2024-4558 could enable remote code execution if an attacker supplies crafted graphics commands, yet no active exploits are known. The fix introduces bounds checks in the shader compiler; users should update Chromium to the latest release to mitigate the flaw.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-4558",
    "publishedAt": "2026-12-06T09:14:56.000Z",
    "cves": [
      "CVE-2024-4558"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-angle-use-after-free-cve-2024-4558",
      "article-f2dcfa86",
      "f2dcfa86",
      "chromium-angle-use-after-free-cve-2024-4558-432711"
    ]
  },
  {
    "slug": "newtonsoft-json-improper-exception-handling-cve-20-c0ef77dd",
    "title": "Newtonsoft.Json Improper Exception Handling CVE-2024-21907",
    "summary": "Newtonsoft.Json suffers from improper handling of exceptional conditions that can lead to uncontrolled recursion during deserialization. CVE-2024-21907 may allow attackers to cause a stack overflow or denial of service, but no exploitation evidence exists. Microsoft advises installing the updated Newtonsoft.Json library, which includes a guard against recursive calls, and reviewing deserialization settings.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-21907",
    "publishedAt": "2026-12-06T09:10:11.000Z",
    "cves": [
      "CVE-2024-21907"
    ],
    "additionalSources": [],
    "aliases": [
      "newtonsoft-json-improper-exception-handling-cve-20",
      "article-c0ef77dd",
      "c0ef77dd",
      "newtonsoft-json-improper-exception-handling-cve-20-219d38",
      "newtonsoft-json-improper-exception-handling-cve-2024-21907"
    ]
  },
  {
    "slug": "github-container-breakout-via-process-cwd-exploit-493ca929",
    "title": "GitHub Container Breakout via process.cwd Exploit",
    "summary": "CVE-2024-21626 enables attackers to escape GitHub-hosted containers by manipulating process.cwd and leaking file descriptors. The flaw allows arbitrary code execution outside the container, granting full host access; a public PoC demonstrates the exploit. GitHub has issued a patch that validates process.cwd paths and closes leaked descriptors; users should update immediately to prevent breakout.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2024-21626",
    "publishedAt": "2026-12-06T09:10:05.000Z",
    "cves": [
      "CVE-2024-21626"
    ],
    "additionalSources": [],
    "aliases": [
      "github-container-breakout-via-process-cwd-exploit",
      "article-493ca929",
      "493ca929",
      "github-container-breakout-via-process-cwd-exploit-219d2d"
    ]
  },
  {
    "slug": "dnssec-complexity-exploitation-stalls-dns-resolver-dc22e358",
    "title": "DNSSEC Complexity Exploitation Stalls DNS Resolvers",
    "summary": "CVE-2023-50387 lets attackers trigger DNSSEC verification complexity against DNS resolver software. The flaw forces excessive CPU usage, causing denial of service when resolvers handle crafted DNSSEC records; no code execution occurs. Microsoft released a patch limiting verification depth; administrators should apply it immediately and monitor resolver performance to mitigate impact.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2023-50387",
    "publishedAt": "2026-12-06T09:07:57.000Z",
    "cves": [
      "CVE-2023-50387"
    ],
    "additionalSources": [],
    "aliases": [
      "dnssec-complexity-exploitation-stalls-dns-resolver",
      "article-dc22e358",
      "dc22e358",
      "dnssec-complexity-exploitation-stalls-dns-resolver-131f46",
      "dnssec-complexity-exploitation-stalls-dns-resolvers"
    ]
  },
  {
    "slug": "sap-github-breach-review-and-patch-tuesday-forecas-335862ae",
    "title": "SAP GitHub Breach Review and Patch Tuesday Forecast",
    "summary": "Help Net Security published a week-in-review covering SAP’s silence over a GitHub environment breach and upcoming Patch Tuesday updates. It also covers Zurich’s CISO on Microsoft 365, rogue AI projects, and 3 a.m. incidents, providing context for security trends. Readers are encouraged to review the detailed analysis and apply relevant Patch Tuesday advisories to maintain system resilience.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/06/week-in-review-sap-tight-lipped-on-its-github-environment-breach-patch-tuesday-forecast/",
    "publishedAt": "2026-12-06T09:00:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sap-github-breach-review-and-patch-tuesday-forecas",
      "article-335862ae",
      "335862ae",
      "sap-github-breach-review-and-patch-tuesday-forecas-6053ed",
      "sap-github-breach-review-and-patch-tuesday-forecast"
    ]
  },
  {
    "slug": "fbi-alerts-artex-ai-fuels-automated-attacks-e5d8faf7",
    "title": "FBI Alerts: ARTEX AI Fuels Automated Attacks",
    "summary": "The FBI warned that threat actors use ARTEX AI to automate attacks on U.S. government agencies and private firms. ARTEX leverages machine-learning to generate phishing, credential-stealing, and malware scripts, enabling attackers to scale operations without manual coding. Security teams should monitor AI-generated anomalies, enforce strict email filtering, and enable multi-factor authentication to mitigate automated attacks.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fbi-warns-artex-automated-cyberattacks/",
    "publishedAt": "2026-12-06T06:08:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fbi-alerts-artex-ai-fuels-automated-attacks",
      "article-e5d8faf7",
      "e5d8faf7",
      "fbi-alerts-artex-ai-fuels-automated-attacks-190f54"
    ]
  },
  {
    "slug": "red-hat-releases-critical-kernel-security-update-276a75d9",
    "title": "Red Hat Releases Critical Kernel Security Update",
    "summary": "Red Hat issued a critical kernel security update for Enterprise Linux 9.6 Extended Update Support, addressing multiple high-impact vulnerabilities. The update mitigates CVEs that allow unauthenticated local privilege escalation and kernel memory corruption, with CVSS scores ranging from 7.5 to 9.0. Administrators should apply the RHSA-2026:109177 package immediately and verify kernel integrity to ensure system security.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109177",
    "publishedAt": "2026-12-06T04:41:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-critical-kernel-security-update",
      "article-276a75d9",
      "276a75d9",
      "red-hat-releases-critical-kernel-security-update-2ee489"
    ]
  },
  {
    "slug": "red-hat-issues-critical-kernel-update-for-rhel-9-2-5ddf5199",
    "title": "Red Hat Issues Critical Kernel Update for RHEL 9.2",
    "summary": "Red Hat issued a critical kernel security update for RHEL 9.2 Update Services for SAP Solutions, fixing multiple kernel flaws. The vulnerabilities could enable privilege escalation or denial of service; Red Hat Product Security rated the impact as Critical, with CVSS base scores for each CVE. Apply the RHSA-2026:109179 update immediately and consult the CVE references for patch details.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109179",
    "publishedAt": "2026-12-06T03:30:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-kernel-update-for-rhel-9-2",
      "article-5ddf5199",
      "5ddf5199",
      "red-hat-issues-critical-kernel-update-for-rhel-9-2-2ee489"
    ]
  },
  {
    "slug": "red-hat-issues-critical-kernel-rt-update-for-rhel-a8c0d9cc",
    "title": "Red Hat Issues Critical Kernel-RT Update for RHEL 9.2",
    "summary": "Red Hat released a critical kernel-rt security update for RHEL 9.2 Update Services for SAP Solutions, addressing kernel-rt vulnerabilities. The flaws could allow privilege escalation or denial of service; the update is rated Critical by Red Hat Product Security, with CVSS base scores per CVE. Install RHSA-2026:109178 immediately and review the CVE references for detailed patch information.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109178",
    "publishedAt": "2026-12-06T03:01:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-kernel-rt-update-for-rhel",
      "article-a8c0d9cc",
      "a8c0d9cc",
      "red-hat-issues-critical-kernel-rt-update-for-rhel-2ee489",
      "red-hat-issues-critical-kernel-rt-update-for-rhel-9-2"
    ]
  },
  {
    "slug": "woolworths-breach-exposes-14-million-customer-reco-7e8fd265",
    "title": "Woolworths Breach Exposes 14 Million Customer Records",
    "summary": "Woolworths Group confirmed that attackers accessed a database containing about 14 million Australian customer and Everyday Rewards member records. The breach exposed personal data, including contact details and loyalty information, potentially enabling credential theft or phishing campaigns. Woolworths notified customers via email and is investigating the incident while advising affected users to monitor accounts for suspicious activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/woolworths-data-breach-2/",
    "publishedAt": "2026-12-06T02:34:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "woolworths-breach-exposes-14-million-customer-reco",
      "article-7e8fd265",
      "7e8fd265",
      "woolworths-breach-exposes-14-million-customer-reco-87e20d",
      "woolworths-breach-exposes-14-million-customer-records"
    ]
  },
  {
    "slug": "google-fixes-215-android-flaws-in-november-2026-bu-5b974df7",
    "title": "Google Fixes 215 Android Flaws in November 2026 Bulletin",
    "summary": "Google released the November 2026 Android Security Bulletin, addressing 215 vulnerabilities across core Android Framework, System, and vendor components. The bulletin details 23 Critical flaws, including CVE-2026-58868, CVE-2026-58876, CVE-2026-58936, CVE-2026-55275, and CVE-2026-55283, which enable remote code execution or elevation of privilege. Devices must install the 2026-11-05 security patch level or vendor firmware updates to fully remediate the disclosed flaws.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Android Security Bulletin",
    "sourceUrl": "https://source.android.com/docs/security/bulletin/2026/2026-11-01",
    "publishedAt": "2026-12-05T23:48:01.075Z",
    "cves": [
      "CVE-2026-58868",
      "CVE-2026-58876",
      "CVE-2026-58936",
      "CVE-2026-55275",
      "CVE-2026-55283",
      "CVE-2026-58984",
      "CVE-2026-58814",
      "CVE-2026-58882",
      "CVE-2026-53256",
      "CVE-2026-59044",
      "CVE-2026-59045",
      "CVE-2026-80604",
      "CVE-2026-89774",
      "CVE-2026-59048",
      "CVE-2026-20499",
      "CVE-2026-20519",
      "CVE-2026-20520",
      "CVE-2026-20545",
      "CVE-2026-20546",
      "CVE-2026-20547",
      "CVE-2026-20548",
      "CVE-2026-20549",
      "CVE-2026-25285"
    ],
    "additionalSources": [],
    "aliases": [
      "google-fixes-215-android-flaws-in-november-2026-bu",
      "article-5b974df7",
      "5b974df7",
      "google-fixes-215-android-flaws-in-november-2026-bu-1d65bf",
      "google-fixes-215-android-flaws-in-november-2026-bulletin"
    ]
  },
  {
    "slug": "mixpanel-reports-unauthorized-access-breach-67e65e9d",
    "title": "Mixpanel Reports Unauthorized Access Breach",
    "summary": "Mixpanel disclosed a breach after threat actors exploited a third-party software vulnerability to gain unauthorized access to its systems. The vulnerability allowed attackers to bypass authentication controls, potentially exposing customer data and analytics configurations, though no exfiltration was confirmed. Mixpanel recommends customers review access logs, apply vendor patches for the affected third-party component, and enforce stricter authentication policies.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/mixpanel-discloses-new-security-breach-impacting-customers/",
    "publishedAt": "2026-12-05T20:33:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mixpanel-reports-unauthorized-access-breach",
      "article-67e65e9d",
      "67e65e9d",
      "mixpanel-reports-unauthorized-access-breach-5bc46a"
    ]
  },
  {
    "slug": "openai-and-anthropic-identify-critical-cryptograph-2a0bb9f4",
    "title": "OpenAI and Anthropic Identify Critical Cryptographic Weaknesses Threatening TLS Security",
    "summary": "OpenAI and Anthropic researchers discovered critical mathematical weaknesses in core internet cryptographic algorithms during AI model testing, potentially undermining TLS security. These inherent flaws could allow adversaries to compromise secure communications if weaponized, though no active exploitation has been observed. Affected vendors are evaluating the findings and preparing mitigation guidance, with potential patches forthcoming to address the vulnerabilities.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/anthropic-openai-confirm-flaws-in-cryptography-securing-the-internet/",
    "publishedAt": "2026-12-05T19:29:11.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/openai-and-anthropic-cryptography-weaknesses/"
      },
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/openai-and-anthropic-confirm.html"
      }
    ],
    "aliases": [
      "openai-and-anthropic-identify-critical-cryptograph",
      "article-2a0bb9f4",
      "2a0bb9f4",
      "openai-and-anthropic-identify-critical-cryptograph-4a7d7e",
      "openai-and-anthropic-identify-critical-cryptographic-weaknes"
    ]
  },
  {
    "slug": "uk-spy-chief-warns-of-ai-catastrophic-risks-af6aad66",
    "title": "UK Spy Chief Warns of AI Catastrophic Risks",
    "summary": "The UK’s chief of intelligence warned that artificial intelligence poses catastrophic risks and could disrupt cyber operations worldwide. She urged developers to keep human oversight in AI labs and to open technologies for rigorous testing before deployment. The statement serves as a call for policy makers to enforce safeguards and for security teams to prepare for potential AI-driven threats.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/british-spy-chief-warns-of-ais-catastrophic-risks-and-cyber-disruption-ahead/",
    "publishedAt": "2026-12-05T18:48:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-spy-chief-warns-of-ai-catastrophic-risks",
      "article-af6aad66",
      "af6aad66",
      "uk-spy-chief-warns-of-ai-catastrophic-risks-362964"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-security-update-for-rhel-10-be801080",
    "title": "Red Hat Issues Kernel Security Update for RHEL 10.2",
    "summary": "Red Hat released a kernel security update for RHEL 10.2 Extended Update Support, fixing critical vulnerabilities that could enable privilege escalation or remote code execution. The advisory cites CVE links with CVSS scores above 8.0, indicating high-severity memory corruption in the kernel. Apply the patch from the official repository immediately and verify package integrity before installation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109165",
    "publishedAt": "2026-12-05T17:29:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-security-update-for-rhel-10",
      "article-be801080",
      "be801080",
      "red-hat-issues-kernel-security-update-for-rhel-10-2ee489",
      "red-hat-issues-kernel-security-update-for-rhel-10-2"
    ]
  },
  {
    "slug": "fbi-alerts-on-ai-driven-attacks-targeting-governme-32fe7c51",
    "title": "FBI Alerts on AI-Driven Attacks Targeting Government",
    "summary": "Hackers employ autonomous AI frameworks to infiltrate government, law enforcement, and critical infrastructure systems worldwide. The AI tools automate reconnaissance, exploitation, and data exfiltration steps, yet remain under human control, enabling persistent, scalable attacks. Security teams should enhance AI-behavior monitoring, enforce strict access controls, and adopt threat-intel sharing to detect and mitigate these autonomous campaigns.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/fbi-warns-hackers-are-using-autonomous.html",
    "publishedAt": "2026-12-05T17:28:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fbi-alerts-on-ai-driven-attacks-targeting-governme",
      "article-32fe7c51",
      "32fe7c51",
      "fbi-alerts-on-ai-driven-attacks-targeting-governme-77af12",
      "fbi-alerts-on-ai-driven-attacks-targeting-government"
    ]
  },
  {
    "slug": "red-hat-releases-critical-kernel-update-for-rhel-1-26fdb422",
    "title": "Red Hat Releases Critical Kernel Update for RHEL 10.0",
    "summary": "Red Hat issued a critical kernel update for RHEL 10.0, addressing multiple high-severity vulnerabilities that could enable privilege escalation or remote code execution. The patch fixes several CVEs with CVSS scores above 8.0, eliminating memory corruption flaws that could compromise system integrity. Administrators should apply the update immediately from the official repository and verify package integrity to maintain security.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109164",
    "publishedAt": "2026-12-05T17:18:00.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Red Hat Security Advisories",
        "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109167"
      }
    ],
    "aliases": [
      "red-hat-releases-critical-kernel-update-for-rhel-1",
      "article-26fdb422",
      "26fdb422",
      "red-hat-releases-critical-kernel-update-for-rhel-1-2ee489",
      "red-hat-releases-critical-kernel-update-for-rhel-10-0"
    ]
  },
  {
    "slug": "gl-inet-used-reverse-shells-during-breach-response-297dc874",
    "title": "GL.iNet Used Reverse Shells During Breach Response",
    "summary": "GL.iNet confirmed reverse-shell connections to customer routers during its November breach response, using an IP address previously flagged by researchers as suspicious. The reverse shells enabled remote command execution on affected devices, exposing them to potential unauthorized control until containment. GL.iNet acknowledged the activity and will review response procedures, but no public patch or firmware update has been released.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/glinet-admits-using-reverse-shells-on-routers-during-breach-response/",
    "publishedAt": "2026-12-05T15:05:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gl-inet-used-reverse-shells-during-breach-response",
      "article-297dc874",
      "297dc874",
      "gl-inet-used-reverse-shells-during-breach-response-155f08"
    ]
  },
  {
    "slug": "ctm360-distributes-casino-scam-apps-via-fake-play-a02a1214",
    "title": "CTM360 Distributes Casino Scam Apps via Fake Play Pages",
    "summary": "CTM360 has deployed counterfeit Google Play and App Store pages that lure users into downloading casino-style scam applications. The malicious apps embed phishing mechanisms that harvest login credentials and payment details, exploiting users’ trust in official app marketplaces. Security teams should block the counterfeit URLs, enforce app-store verification, and educate users to verify publisher authenticity before installation.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ctm360-fake-google-play-and-app-store-pages-push-casino-scams/",
    "publishedAt": "2026-12-05T14:10:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ctm360-distributes-casino-scam-apps-via-fake-play",
      "article-a02a1214",
      "a02a1214",
      "ctm360-distributes-casino-scam-apps-via-fake-play-12e61a",
      "ctm360-distributes-casino-scam-apps-via-fake-play-pages"
    ]
  },
  {
    "slug": "jetbrains-teamcity-flaw-exploited-to-hijack-build-07e22d76",
    "title": "JetBrains TeamCity Flaw Exploited to Hijack Build Agents",
    "summary": "Attackers exploit CVE-2026-136858 in JetBrains TeamCity On-Premises, enabling impersonation of build agents without a TeamCity account. The flaw permits unauthorized build-agent control, letting attackers run arbitrary scripts and exfiltrate code, with exploitation observed on December 3 2026 by watchTowr’s Attacker Eye network.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/teamcity-vulnerability-exploited/",
    "publishedAt": "2026-12-05T11:52:13.000Z",
    "cves": [
      "CVE-2026-136858"
    ],
    "additionalSources": [],
    "aliases": [
      "jetbrains-teamcity-flaw-exploited-to-hijack-build",
      "article-07e22d76",
      "07e22d76",
      "jetbrains-teamcity-flaw-exploited-to-hijack-build-226f7c",
      "jetbrains-teamcity-flaw-exploited-to-hijack-build-agents"
    ]
  },
  {
    "slug": "ai-cloud-expand-attack-surface-driving-sophisticat-c56490a4",
    "title": "AI, Cloud Expand Attack Surface, Driving Sophisticated Exploitation",
    "summary": "The article explains how AI and cloud expansion enlarge the attack surface in the digital era, driving more sophisticated exploitation. Attackers now use advanced identity theft, vulnerability exploitation, and visibility gaps to compromise interconnected systems across digital assets. Organizations must improve visibility, adopt AI-driven defenses, and prioritize identity protection to counter emerging threats in the evolving threat landscape.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/the-state-of-cybersecurity-in-age-of-ai.html",
    "publishedAt": "2026-12-05T11:16:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-cloud-expand-attack-surface-driving-sophisticat",
      "article-c56490a4",
      "c56490a4",
      "ai-cloud-expand-attack-surface-driving-sophisticat-5def14",
      "ai-cloud-expand-attack-surface-driving-sophisticated-exploit"
    ]
  },
  {
    "slug": "pingplayers-mitigates-small-game-server-ddos-attac-d9271cb3",
    "title": "PingPlayers Mitigates Small Game Server DDoS Attacks",
    "summary": "Small multiplayer game servers face persistent low-volume denial-of-service vector threats from network-layer attacks. According to Cloudflare's DDoS Threat Report for the first half of 2026, 96.62% of network-layer attacks remained under 500 Mbps, though a 100 Mbps flood suffices to crash small server infrastructure. PingPlayers provides specialized DDoS protection services to defend small server operators against low-bandwidth volumetric disruption attempts.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ddos-protection-for-small-game-servers/",
    "publishedAt": "2026-12-05T10:39:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pingplayers-mitigates-small-game-server-ddos-attac",
      "article-d9271cb3",
      "d9271cb3",
      "pingplayers-mitigates-small-game-server-ddos-attac-41e625",
      "pingplayers-mitigates-small-game-server-ddos-attacks"
    ]
  },
  {
    "slug": "nist-accelerates-quantum-safe-encryption-rollout-4318ca9b",
    "title": "NIST Accelerates Quantum-Safe Encryption Rollout",
    "summary": "NIST announced a rapid phase-out of cryptographic algorithms vulnerable to quantum attacks. The directive follows Anthropic AI research highlighting potential quantum threats, urging organizations to prioritize post-quantum cryptography for their highest-risk systems. NIST will release a tighter schedule soon, and agencies are advised to begin migrating to quantum-safe algorithms immediately.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nist-quantum-vulnerable-encryption/",
    "publishedAt": "2026-12-05T06:47:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nist-accelerates-quantum-safe-encryption-rollout",
      "article-4318ca9b",
      "4318ca9b",
      "nist-accelerates-quantum-safe-encryption-rollout-425258"
    ]
  },
  {
    "slug": "italian-spyware-ultramob-evaded-apple-store-for-si-57c0b91b",
    "title": "Italian Spyware UltraMob Evaded Apple Store for Six Months",
    "summary": "Italian spyware vendor Robco SpA deployed UltraMob, a malicious iOS app, on Apple’s App Store targeting iPhone users in Italy. Disguised as MySupport, the app evaded detection for six months, enabling covert data exfiltration and compromising user privacy. Security teams should remove the app, update iOS, and monitor devices for unusual traffic from UltraMob.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/commercial-iphone-spyware-ultramob-went.html",
    "publishedAt": "2026-12-05T05:55:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "italian-spyware-ultramob-evaded-apple-store-for-si",
      "article-57c0b91b",
      "57c0b91b",
      "italian-spyware-ultramob-evaded-apple-store-for-si-6879f6",
      "italian-spyware-ultramob-evaded-apple-store-for-six-months"
    ]
  },
  {
    "slug": "cisa-flags-three-active-exploited-pingidm-azure-fl-7337bbe8",
    "title": "CISA Flags Three Active Exploited PingIDM, Azure Flaws",
    "summary": "CISA added three exploitation vulnerabilities to its KEV catalog, targeting Ping Identity PingIDM and Microsoft Azure API Management via code execution. The flaw CVE-2026-80325, rated CVSS 9.3, allows unauthenticated attackers to execute arbitrary code on affected services, compromising federal agency data. CISA recommends patching by December 7, 2026, and urges immediate deployment of vendor releases or mitigations to prevent exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/cisa-warns-of-3-critical-pingidm-and.html",
    "publishedAt": "2026-12-05T05:51:09.000Z",
    "cves": [
      "CVE-2026-80325"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-flags-three-active-exploited-pingidm-azure-fl",
      "article-7337bbe8",
      "7337bbe8",
      "cisa-flags-three-active-exploited-pingidm-azure-fl-5d19e6",
      "cisa-flags-three-active-exploited-pingidm-azure-flaws"
    ]
  },
  {
    "slug": "g-skill-website-hijacked-to-deliver-windows-malwar-6989fc18",
    "title": "G.SKILL Website Hijacked to Deliver Windows Malware",
    "summary": "Attackers hijacked G.SKILL’s official website, redirecting Trident Z Lighting Control download links to a lookalike domain that served malicious Windows installers. The compromise exploited a site-level domain spoofing flaw, allowing users to unknowingly install malware that could execute arbitrary code and exfiltrate data. G.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/g-skills-official-website-hacked/",
    "publishedAt": "2026-12-05T02:12:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "g-skill-website-hijacked-to-deliver-windows-malwar",
      "article-6989fc18",
      "6989fc18",
      "g-skill-website-hijacked-to-deliver-windows-malwar-756864",
      "g-skill-website-hijacked-to-deliver-windows-malware"
    ]
  },
  {
    "slug": "g-skill-site-compromised-malware-distributed-via-d-7da9f983",
    "title": "G.SKILL Site Compromised, Malware Distributed via Downloads",
    "summary": "The G.SKILL official website was compromised, and threat actors altered software download links to deliver a Windows backdoor. The malicious payload functions as a stealthy backdoor, enabling remote persistence and credential theft on infected systems. Site administrators should restore original download links, deploy anti-malware scans, and verify integrity of distribution files to prevent further compromise.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/gskill-website-hacked-to-distribute-malware-in-software-downloads/",
    "publishedAt": "2026-12-04T21:56:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "g-skill-site-compromised-malware-distributed-via-d",
      "article-7da9f983",
      "7da9f983",
      "g-skill-site-compromised-malware-distributed-via-d-3b841e",
      "g-skill-site-compromised-malware-distributed-via-downloads"
    ]
  },
  {
    "slug": "huntress-chosen-as-tsa-blue-team-partner-c30a4b25",
    "title": "Huntress Chosen as TSA Blue Team Partner",
    "summary": "Huntress has been selected as a Blue Team provider for the TSA’s Resilient SI initiative, joining CrowdStrike, Palo Alto Networks, and Cloudflare. The partnership aims to deliver continuous 24/7 cybersecurity monitoring and incident response for U.S. critical infrastructure assets. Stakeholders should integrate Huntress’s services into their security operations to enhance detection, containment, and recovery capabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/huntress-blue-team-resilient-si",
    "publishedAt": "2026-12-04T21:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "huntress-chosen-as-tsa-blue-team-partner",
      "article-c30a4b25",
      "c30a4b25",
      "huntress-chosen-as-tsa-blue-team-partner-6d9bec"
    ]
  },
  {
    "slug": "aba-site-down-ten-days-from-ai-attacks-021b982b",
    "title": "ABA Site Down Ten Days from AI Attacks",
    "summary": "The American Bar Association website has been non-operational for ten days after sustained AI-powered malicious activity began on November 24. The attack traffic includes high-volume automated requests that overwhelm the site, indicating a distributed denial-of-service or bot-based exploitation. Administrators should implement rate-limiting, deploy WAF rules, and monitor traffic patterns to mitigate further disruption while restoring service.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/american-bar-extended-website-outage-ai-attacks",
    "publishedAt": "2026-12-04T21:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aba-site-down-ten-days-from-ai-attacks",
      "article-021b982b",
      "021b982b",
      "aba-site-down-ten-days-from-ai-attacks-6140cf"
    ]
  },
  {
    "slug": "40-new-codesys-bugs-threaten-millions-of-plcs-ba90bb85",
    "title": "40 New CODESYS Bugs Threaten Millions of PLCs",
    "summary": "Forty new CODESYS firmware bugs expose millions of PLCs to remote exploitation, threatening safety-critical processes. The bugs stem from input validation errors and buffer overflows, allowing attackers to trigger arbitrary code if the PLC is reachable, though no active exploitation has been seen. CODESYS released a patch set; operators should apply it immediately or isolate vulnerable devices until remediation completes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/ics-ot-security/millions-plcs-risk-40-codesys-bugs",
    "publishedAt": "2026-12-04T20:39:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "40-new-codesys-bugs-threaten-millions-of-plcs",
      "article-ba90bb85",
      "ba90bb85",
      "40-new-codesys-bugs-threaten-millions-of-plcs-516aa2"
    ]
  },
  {
    "slug": "cisa-mandates-immediate-patch-for-azure-api-manage-e43f46a8",
    "title": "CISA Mandates Immediate Patch for Azure API Management CVE-2026-139934",
    "summary": "Microsoft Azure API Management suffered a critical flaw (CVE-2026-139934) that allows unauthenticated attackers to bypass authentication and gain admin control over API services, enabling credential exfiltration and configuration changes. The vulnerability permits unauthorized API key access and privilege escalation, threatening federal agency data integrity. CISA ordered immediate patch deployment, API key rotation, and forensic investigations to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1232",
    "publishedAt": "2026-12-04T19:26:37.000Z",
    "cves": [
      "CVE-2026-139934"
    ],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/microsoft-azure-api-authorization-vulnerability/"
      },
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/cisa-warns-of-actively-exploited-microsoft-azure-vulnerability/"
      },
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/cisa-adds-exploited-azure-api-management-vulnerability-to-kev/"
      },
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/cisa-warns-of-microsoft-azure-vulnerability-exploited-in-attacks/"
      }
    ],
    "aliases": [
      "cisa-mandates-immediate-patch-for-azure-api-manage",
      "article-e43f46a8",
      "e43f46a8",
      "cisa-mandates-immediate-patch-for-azure-api-manage-71afcc",
      "cisa-mandates-immediate-patch-for-azure-api-management-cve-2"
    ]
  },
  {
    "slug": "jetbrains-teamcity-build-agent-hijack-via-cve-2026-00432aae",
    "title": "JetBrains TeamCity Build Agent Hijack via CVE-2026-136858",
    "summary": "Hackers exploited a critical flaw (CVE-2026-136858) in JetBrains TeamCity On-Premises to hijack build agents. The vulnerability permits attackers to take control of build agents, enabling arbitrary code execution and credential theft within the CI environment. JetBrains recommends applying the latest security patch; administrators should update TeamCity and monitor agent activity for signs of compromise.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/critical-jetbrains-teamcity-flaw-exploited-to-hijack-build-agents/",
    "publishedAt": "2026-12-04T19:18:19.000Z",
    "cves": [
      "CVE-2026-136858"
    ],
    "additionalSources": [],
    "aliases": [
      "jetbrains-teamcity-build-agent-hijack-via-cve-2026",
      "article-00432aae",
      "00432aae",
      "jetbrains-teamcity-build-agent-hijack-via-cve-2026-6b7897",
      "jetbrains-teamcity-build-agent-hijack-via-cve-2026-136858"
    ]
  },
  {
    "slug": "frontier-ai-models-reshape-cybersecurity-fundament-db1db0c8",
    "title": "Frontier AI Models Reshape Cybersecurity, Fundamentals Persist",
    "summary": "Frontier AI models are reshaping cybersecurity operations, yet core defensive principles remain unchanged. The article examines how generative models can both automate threat detection and introduce new attack vectors, but notes that existing security controls still apply. Security teams should integrate AI tools while maintaining traditional safeguards and continuous monitoring.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/how-frontier-models-change-everything-nothing-about-cybersecurity",
    "publishedAt": "2026-12-04T18:59:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "frontier-ai-models-reshape-cybersecurity-fundament",
      "article-db1db0c8",
      "db1db0c8",
      "frontier-ai-models-reshape-cybersecurity-fundament-58a49f",
      "frontier-ai-models-reshape-cybersecurity-fundamentals-persis"
    ]
  },
  {
    "slug": "red-hat-issues-critical-kernel-update-for-rhel7-e04159c8",
    "title": "Red Hat Issues Critical Kernel Update for RHEL7",
    "summary": "Red Hat released a kernel security update for Red Hat Enterprise Linux 7 Extended Lifecycle Support, addressing critical kernel flaws. The update mitigates vulnerabilities that could enable privilege escalation or remote code execution, with CVSS scores indicating a critical impact, though CVE IDs are not listed. Red Hat recommends applying the update; advisory links provide CVE details for assessment.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:108700",
    "publishedAt": "2026-12-04T18:45:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-kernel-update-for-rhel7",
      "article-e04159c8",
      "e04159c8",
      "red-hat-issues-critical-kernel-update-for-rhel7-2ee42b"
    ]
  },
  {
    "slug": "fbi-countershift-agentic-attacks-nsa-post-quantum-6aafbfa4",
    "title": "FBI Countershift, Agentic Attacks, NSA Post-Quantum Urgency",
    "summary": "FBI launches Countershift to counter AI-speed attacks targeting federal agencies. Agentic attack frameworks exploit accelerated AI to breach systems, while NSA warns that existing cryptography is vulnerable to quantum attacks, urging immediate post-quantum migration. Countershift offers mitigation guidance; agencies should adopt post-quantum algorithms and monitor for AI-driven exploitation in 2026.",
    "category": "General",
    "severity": "LOW",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/the-good-the-bad-and-the-ugly-in-cybersecurity-week-49-8/",
    "publishedAt": "2026-12-04T18:30:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fbi-countershift-agentic-attacks-nsa-post-quantum",
      "article-6aafbfa4",
      "6aafbfa4",
      "fbi-countershift-agentic-attacks-nsa-post-quantum-71fb0b",
      "fbi-countershift-agentic-attacks-nsa-post-quantum-urgency"
    ]
  },
  {
    "slug": "frontier-ai-claims-reviewed-no-immediate-threat-2207af17",
    "title": "Frontier AI Claims Reviewed, No Immediate Threat",
    "summary": "The article reviews prevailing claims that frontier AI models will generate new cybersecurity challenges. It argues that while additional vulnerabilities may emerge, current defensive practices remain effective and no immediate existential threat is evident. Practitioners should monitor developments but continue to rely on established threat-detection frameworks in the near term.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/security-skeptic-guide-frontier-model-speculation",
    "publishedAt": "2026-12-04T18:15:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "frontier-ai-claims-reviewed-no-immediate-threat",
      "article-2207af17",
      "2207af17",
      "frontier-ai-claims-reviewed-no-immediate-threat-463445"
    ]
  },
  {
    "slug": "chrome-dev-channel-updated-to-161-0-8198-0-c43c8a50",
    "title": "Chrome Dev Channel Updated to 161.0.8198.0",
    "summary": "Google released a new version of Chrome Dev for Desktop, updating the channel to 161.0.8198.0 across Windows, Mac, and Linux. The update includes various bug fixes and performance improvements, with a partial list of changes documented in the Git log. Users can switch release channels or report new issues via the Chrome Release Team or community help forum.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-dev-for-desktop-update.html",
    "publishedAt": "2026-12-04T18:13:32.569Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-dev-channel-updated-to-161-0-8198-0",
      "article-c43c8a50",
      "c43c8a50",
      "chrome-dev-channel-updated-to-161-0-8198-0-176a68"
    ]
  },
  {
    "slug": "chrome-blocks-ecdsa-p-256-ca-certificates-c9ce73fb",
    "title": "Chrome Blocks ECDSA P-256 CA Certificates",
    "summary": "Google Chrome will discontinue trust in certificates issued by CAs using ECDSA P-256 keys, effective March 2027. The change addresses cryptographic weaknesses exposed by quantum threats and mitigates potential exploitation of ECDSA P-256 signatures. Chrome will enforce the update; users should migrate to post-quantum compatible certificates and verify certificate chains in 2026.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/google-chrome-to-block-ecdsa-p-256-ca-certs-amid-cryptography-warnings/",
    "publishedAt": "2026-12-04T18:09:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-blocks-ecdsa-p-256-ca-certificates",
      "article-c9ce73fb",
      "c9ce73fb",
      "chrome-blocks-ecdsa-p-256-ca-certificates-13aa47"
    ]
  },
  {
    "slug": "doj-clarifies-ai-guidance-not-general-regulator-7de9a0ad",
    "title": "DOJ Clarifies AI Guidance, Not General Regulator",
    "summary": "The Department of Justice released guidance for corporations on AI deployment compliance with existing laws. The guidance clarifies DOJ will not serve as a general regulator, focusing instead on enforcement of current statutes. Companies should review the guidance, align AI practices with applicable regulations, and document compliance today in 2026.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/artificial-intelligence-doj-regulation",
    "publishedAt": "2026-12-04T17:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doj-clarifies-ai-guidance-not-general-regulator",
      "article-7de9a0ad",
      "7de9a0ad",
      "doj-clarifies-ai-guidance-not-general-regulator-374e28"
    ]
  },
  {
    "slug": "exposing-a-vulnerable-keycloak-server-to-the-inter-26209877",
    "title": "Exposing a Vulnerable Keycloak Server to the Internet, (Fri, Dec 4th)",
    "summary": "About two weeks ago, the \"Java4Shell\" vulnerability was announced and patched (CVE-2026-114938). This memory corruption vulnerability in Java&&#x23;x26;&#x23;39;s BASE64 decoder can be exploited by passing specially crafted BASE64 strings to a Java application. Web applications do, of course, love to use BASE64, and are often exposed.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33576",
    "publishedAt": "2026-12-04T17:26:31.000Z",
    "cves": [
      "CVE-2026-114938"
    ],
    "additionalSources": [],
    "aliases": [
      "exposing-a-vulnerable-keycloak-server-to-the-inter",
      "article-26209877",
      "26209877",
      "exposing-a-vulnerable-keycloak-server-to-the-inter-57dd82",
      "exposing-a-vulnerable-keycloak-server-to-the-internet-fri-de"
    ]
  },
  {
    "slug": "doordash-reports-ai-driven-user-data-theft-201ed69a",
    "title": "DoorDash Reports AI-Driven User Data Theft",
    "summary": "DoorDash disclosed that cybercriminals used AI tools to exfiltrate customer names, phone numbers, and addresses. The breach did not compromise bank account details, payment card information, or passwords, but exposed personal identifiers that could facilitate phishing or identity theft. DoorDash should notify affected users, enhance AI monitoring, and enforce stricter access controls to protect personal data.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/doordash-data-breach-used-ai-tools",
    "publishedAt": "2026-12-04T16:47:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doordash-reports-ai-driven-user-data-theft",
      "article-201ed69a",
      "201ed69a",
      "doordash-reports-ai-driven-user-data-theft-591200"
    ]
  },
  {
    "slug": "outages-reveal-vulnerability-of-authorized-network-87a31b0c",
    "title": "Outages Reveal Vulnerability of Authorized Network Changes",
    "summary": "A series of outages across FAA and Microsoft systems in November were caused by misconfigured authorized updates, exposing network fragility. The failures stemmed from improperly validated configuration changes that triggered cascading service disruptions, with no known public exploit but significant downtime for critical infrastructure. Both organizations have issued corrective patches and are reviewing change-management processes to prevent future incidents.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/november-outages-resilience-wake-up-call",
    "publishedAt": "2026-12-04T16:25:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "outages-reveal-vulnerability-of-authorized-network",
      "article-87a31b0c",
      "87a31b0c",
      "outages-reveal-vulnerability-of-authorized-network-5ff5d0",
      "outages-reveal-vulnerability-of-authorized-network-changes"
    ]
  },
  {
    "slug": "hackers-target-russia-and-belarus-with-eagerbee-ba-943fccb7",
    "title": "Hackers Target Russia and Belarus With EAGERBEE Backdoor Featuring 52-Command Spy Plugin",
    "summary": "Cybersecurity researchers have discovered a previously undocumented plugin associated with a backdoor called EAGERBEE that has been put to use in attacks targeting Russian and Belarusian entities since 2024. The plugin, called HiveMind, supports more than 50 commands, according to a detailed technical report published by Kaspersky.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-target-russia-and-belarus-with.html",
    "publishedAt": "2026-12-04T16:16:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-target-russia-and-belarus-with-eagerbee-ba",
      "article-943fccb7",
      "943fccb7",
      "hackers-target-russia-and-belarus-with-eagerbee-ba-29748f",
      "hackers-target-russia-and-belarus-with-eagerbee-backdoor-fea"
    ]
  },
  {
    "slug": "extortion-gang-sends-leaked-data-links-to-lifestan-a4ea2316",
    "title": "Extortion Gang Sends Leaked Data Links to LifeStance Patients",
    "summary": "A vendor breach exposed patient data, leading an extortion gang to email LifeStance patients a link to the leaked information. The phishing link could deliver malware or steal credentials, but no confirmed exploitation of LifeStance’s systems has been reported. LifeStance urges patients to avoid the link and monitor accounts while the vendor applies patches and notifies affected parties.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/data-breaches/2026/12/extortion-gang-emails-lifestance-patients-a-link-to-leaked-data",
    "publishedAt": "2026-12-04T15:52:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "extortion-gang-sends-leaked-data-links-to-lifestan",
      "article-a4ea2316",
      "a4ea2316",
      "extortion-gang-sends-leaked-data-links-to-lifestan-4aa8bf",
      "extortion-gang-sends-leaked-data-links-to-lifestance-patient"
    ]
  },
  {
    "slug": "google-chrome-vulnerability-affects-versions-befor-02da9f0d",
    "title": "Google Chrome Vulnerability Affects Versions Before 158.0.8127.107",
    "summary": "A vulnerability in Google Chrome channel versions prior to 158.0.8127.107/108 for Windows/Mac and 158.0.8127.107 for Linux was identified. The flaw permits potential exploitation of browser code, yet no active exploitation has been reported and no CVE or CVSS score is disclosed. Google advises users and administrators to review the advisory link and apply updates as they become available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1231",
    "publishedAt": "2026-12-04T15:18:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-chrome-vulnerability-affects-versions-befor",
      "article-02da9f0d",
      "02da9f0d",
      "google-chrome-vulnerability-affects-versions-befor-170ca6",
      "google-chrome-vulnerability-affects-versions-before-158-0-81"
    ]
  },
  {
    "slug": "veeam-bugs-ai-linux-hacking-plc2shell-vulnerabilit-91d8d516",
    "title": "Veeam Bugs, AI Linux Hacking, PLC2Shell Vulnerabilities",
    "summary": "The advisory highlights exploited Veeam backup bugs, AI-assisted Linux hacking attempts, and PLC2Shell vulnerabilities affecting industrial control systems. These flaws allow attackers to gain unauthorized access or execute code, though no CVE identifiers or CVSS scores are disclosed. Affected vendors should review advisories, apply patches, and monitor for suspicious activity to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/in-other-news-exploited-veeam-bugs-ai-assisted-linux-hacking-plc2shell-vulnerabilities/",
    "publishedAt": "2026-12-04T15:13:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "veeam-bugs-ai-linux-hacking-plc2shell-vulnerabilit",
      "article-91d8d516",
      "91d8d516",
      "veeam-bugs-ai-linux-hacking-plc2shell-vulnerabilit-77fd99",
      "veeam-bugs-ai-linux-hacking-plc2shell-vulnerabilities"
    ]
  },
  {
    "slug": "ai-lowers-barriers-to-device-hacking-c0f99644",
    "title": "AI Lowers Barriers to Device Hacking",
    "summary": "AI-assisted 'vibe hacking' enables individuals to modify devices and launch attacks with reduced technical skill. The trend leverages generative models to automate firmware exploitation, increasing the frequency and scale of potential breaches. Security teams should monitor AI agent behavior, enforce strict access controls, and adopt defensive tooling to mitigate emerging threats.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/vibe-hacking-ai-lowers-the-bar-for-tinkerers-and-attackers/",
    "publishedAt": "2026-12-04T15:00:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-lowers-barriers-to-device-hacking",
      "article-c0f99644",
      "c0f99644",
      "ai-lowers-barriers-to-device-hacking-3b225a"
    ]
  },
  {
    "slug": "texas-agency-faces-cyberattack-causing-office-outa-4e4721dd",
    "title": "Texas Agency Faces Cyberattack Causing Office Outages",
    "summary": "Texas officials investigate a cyberattack on the Texas Commission on Environmental Quality that has disrupted office operations. The attack likely involved unauthorized access or denial-of-service tactics, though specific techniques remain under investigation. Agencies are advised to review network segmentation, apply recent patches, and monitor for anomalous traffic and alerts daily.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/texas-cyberattack-environmental-outage",
    "publishedAt": "2026-12-04T15:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "texas-agency-faces-cyberattack-causing-office-outa",
      "article-4e4721dd",
      "4e4721dd",
      "texas-agency-faces-cyberattack-causing-office-outa-1c8be3",
      "texas-agency-faces-cyberattack-causing-office-outages"
    ]
  },
  {
    "slug": "ai-agents-require-clear-accountability-before-depl-2fa4c973",
    "title": "AI Agents Require Clear Accountability Before Deployment",
    "summary": "The article warns that AI agents in networks must have clear authorization, change control, stoppage procedures, and accountability. Without governance, AI agents can make unauthorized changes and remain undetected, increasing risk. Teams should enforce strict access controls, audit trails, and incident response plans to manage AI agent risks comprehensively daily.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/who-is-accountable-ai-agents-running-your-network",
    "publishedAt": "2026-12-04T15:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-require-clear-accountability-before-depl",
      "article-2fa4c973",
      "2fa4c973",
      "ai-agents-require-clear-accountability-before-depl-7d9737",
      "ai-agents-require-clear-accountability-before-deployment"
    ]
  },
  {
    "slug": "acronis-vulnerability-cve-2026-87887-exposes-sensi-31c5cae3",
    "title": "Acronis Vulnerability CVE-2026-87887 Exposes Sensitive Data",
    "summary": "Acronis Backup plugin for cPanel/WHM and Plesk extensions are vulnerable to CVE-2026-87887, a sensitive information disclosure flaw due to improper authorization. The flaw permits unauthenticated attackers to read protected data, and CISA has added it to the Known Exploited Vulnerabilities catalog. Administrators should apply the latest plugin or extension updates and enforce strict access controls to mitigate exposure.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1230",
    "publishedAt": "2026-12-04T14:59:35.000Z",
    "cves": [
      "CVE-2026-87887"
    ],
    "additionalSources": [],
    "aliases": [
      "acronis-vulnerability-cve-2026-87887-exposes-sensi",
      "article-31c5cae3",
      "31c5cae3",
      "acronis-vulnerability-cve-2026-87887-exposes-sensi-3a037e",
      "acronis-vulnerability-cve-2026-87887-exposes-sensitive-data"
    ]
  },
  {
    "slug": "socket-zero-automates-github-vulnerability-remedia-1870018b",
    "title": "Socket Zero Automates GitHub Vulnerability Remediation",
    "summary": "Socket Zero launches a service that automatically generates pull requests to remediate vulnerabilities in GitHub repositories. The tool applies patches and performs intelligent dependency upgrades, reducing manual effort and ensuring timely fixes for known security issues. Developers can integrate Socket Zero into CI/CD pipelines to maintain secure codebases without manual intervention.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/automated-remediation-prs",
    "publishedAt": "2026-12-04T14:43:37.251Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "socket-zero-automates-github-vulnerability-remedia",
      "article-1870018b",
      "1870018b",
      "socket-zero-automates-github-vulnerability-remedia-6101e6",
      "socket-zero-automates-github-vulnerability-remediation"
    ]
  },
  {
    "slug": "80-409-espionage-commands-by-chinese-speaking-hack-4abf968a",
    "title": "80,409 Espionage Commands by Chinese-Speaking Hackers Exposed on GitHub",
    "summary": "A Chinese-speaking cyber espionage operation used public GitHub repositories to send commands to compromised computers for two years. In a December 2 report, Apiiro said it recovered 80,409 commands linked to organizations in at least 23 countries.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/chinese-espionage-commands-exposed/",
    "publishedAt": "2026-12-04T14:24:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "80-409-espionage-commands-by-chinese-speaking-hack",
      "article-4abf968a",
      "4abf968a",
      "80-409-espionage-commands-by-chinese-speaking-hack-49ae2d",
      "80-409-espionage-commands-by-chinese-speaking-hackers-expose"
    ]
  },
  {
    "slug": "malicious-chrome-extensions-target-roblox-players-1fb4237a",
    "title": "Malicious Chrome Extensions Target Roblox Players via YouTube Campaign",
    "summary": "A coordinated campaign distributed malicious Chrome extensions through 820 YouTube videos, targeting Roblox players. The extensions harvest credentials and personal data via social engineering, requiring user interaction but exploiting no known vulnerability. Security teams should block the identified extensions, enforce browser whitelisting, and educate users to avoid suspicious online downloads.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-use-820-youtube-videos-to-spread-roblox-themed-malware/",
    "publishedAt": "2026-12-04T14:15:23.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Check Point Research",
        "sourceUrl": "https://research.checkpoint.com/2026/hidden-infostealers-in-browser-extensions-a-youtube-campaign-targeting-roblox-players/"
      }
    ],
    "aliases": [
      "malicious-chrome-extensions-target-roblox-players",
      "article-1fb4237a",
      "1fb4237a",
      "malicious-chrome-extensions-target-roblox-players-726601",
      "malicious-chrome-extensions-target-roblox-players-via-youtub"
    ]
  },
  {
    "slug": "ai-reveals-potential-weaknesses-in-common-encrypti-caf03196",
    "title": "AI Reveals Potential Weaknesses in Common Encryption Standards",
    "summary": "AI analysis has identified potential weaknesses in widely used encryption standards, raising concerns about post-quantum cryptography readiness. The specific vulnerabilities remain unclear, but experts warn that current algorithms may be vulnerable to future quantum attacks. Organizations should review cryptographic libraries, plan for PQC migration, and monitor updates from NIST and vendors.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cybersecurity-operations/us-post-quantum-encryption-warning-ai-cracks-armor",
    "publishedAt": "2026-12-04T14:14:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-reveals-potential-weaknesses-in-common-encrypti",
      "article-caf03196",
      "caf03196",
      "ai-reveals-potential-weaknesses-in-common-encrypti-104d58",
      "ai-reveals-potential-weaknesses-in-common-encryption-standar"
    ]
  },
  {
    "slug": "polish-public-health-institute-restricts-it-access-05d6732b",
    "title": "Polish Public Health Institute Restricts IT Access After Incident",
    "summary": "On November 30, the National Public Health Institute of Poland disabled connections to certain external services following a cyber incident. The action limited IT access to mitigate potential compromise and prevent further exploitation. No data breach or vulnerability was reported, and the institute has not released further details as of now.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/polish-national-public-health-institute-cyber-disruption",
    "publishedAt": "2026-12-04T14:13:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "polish-public-health-institute-restricts-it-access",
      "article-05d6732b",
      "05d6732b",
      "polish-public-health-institute-restricts-it-access-3105e1",
      "polish-public-health-institute-restricts-it-access-after-inc"
    ]
  },
  {
    "slug": "hackers-exploit-n-able-n-central-4everable2shell-f-c935843e",
    "title": "Hackers Exploit N-able N-central 4EverAble2Shell for Root",
    "summary": "Hackers have leveraged the 4EverAble2Shell flaw in N-able N-central to gain root access on vulnerable IT management servers. The vulnerability allows unauthenticated remote code execution, enabling attackers to install Monero miners and attempt remote-control implants, with active exploitation observed since November 12. N-able has released a patch; administrators should apply the update immediately and monitor for unauthorized processes.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/4everable2shell-flaw/",
    "publishedAt": "2026-12-04T14:10:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-exploit-n-able-n-central-4everable2shell-f",
      "article-c935843e",
      "c935843e",
      "hackers-exploit-n-able-n-central-4everable2shell-f-fdc5dd",
      "hackers-exploit-n-able-n-central-4everable2shell-for-root"
    ]
  },
  {
    "slug": "deepseek-may-withhold-ai-models-over-cyberattack-r-90816859",
    "title": "DeepSeek May Withhold AI Models Over Cyberattack Risks",
    "summary": "DeepSeek may withhold downloads of its advanced AI models if internal testing fails to show a sufficient safety margin against large-scale cyberattacks. The December policy sets conditions for model release but does not halt open-source distribution, allowing developers to access models that meet safety criteria. Security teams should monitor DeepSeek’s policy updates and evaluate model usage for potential attack vectors.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/deepseek-restrict-open-source-ai-models/",
    "publishedAt": "2026-12-04T14:04:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "deepseek-may-withhold-ai-models-over-cyberattack-r",
      "article-90816859",
      "90816859",
      "deepseek-may-withhold-ai-models-over-cyberattack-r-71440a",
      "deepseek-may-withhold-ai-models-over-cyberattack-risks"
    ]
  },
  {
    "slug": "chrome-to-ditch-widely-used-cryptography-as-rumors-b7e27a2e",
    "title": "Chrome to ditch widely used cryptography as rumors of ‘break’ circulate",
    "summary": "Google announced that the Chrome web browser will stop trusting certificates issued using one of the internet’s most widely used cryptographic algorithms, amid broader concerns about new unconfirmed cryptographic vulnerabilities.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/cryptography-google-chrome-security",
    "publishedAt": "2026-12-04T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-to-ditch-widely-used-cryptography-as-rumors",
      "article-b7e27a2e",
      "b7e27a2e",
      "chrome-to-ditch-widely-used-cryptography-as-rumors-349732",
      "chrome-to-ditch-widely-used-cryptography-as-rumors-of-break-"
    ]
  },
  {
    "slug": "clickfix-one-click-incident-response-playbook-bd9121b2",
    "title": "ClickFix One-Click Incident Response Playbook",
    "summary": "ClickFix incident response begins with a single click, targeting users who interact with a fake Docker lure. The playbook documents repeated click patterns and the lure's deceptive payload, highlighting how attackers use social engineering to gain initial access. Security teams should follow the provided playbook steps, isolate affected systems, and apply the recommended mitigations.",
    "category": "General",
    "severity": "HIGH",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/clickfix-incident-response",
    "publishedAt": "2026-12-04T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "clickfix-one-click-incident-response-playbook",
      "article-bd9121b2",
      "bd9121b2",
      "clickfix-one-click-incident-response-playbook-5d41a0"
    ]
  },
  {
    "slug": "phantomscan-malware-abuses-signed-canon-utility-to-4ccc44cb",
    "title": "PhantomScan Malware Abuses Signed Canon Utility to Execute Malicious Code on Windows PCs",
    "summary": "PhantomScan uses a legitimate, digitally signed Canon scanning utility to run malicious code on 64-bit Windows PCs. The intrusion began with a password-protected RAR attachment sent within an existing business email conversation. Inside was a Windows shortcut disguised as a PDF.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/phantomscan-malware/",
    "publishedAt": "2026-12-04T13:56:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "phantomscan-malware-abuses-signed-canon-utility-to",
      "article-4ccc44cb",
      "4ccc44cb",
      "phantomscan-malware-abuses-signed-canon-utility-to-58f9a0",
      "phantomscan-malware-abuses-signed-canon-utility-to-execute-m"
    ]
  },
  {
    "slug": "cjdoor-backdoor-enables-encrypted-p2p-device-contr-d789990a",
    "title": "CJDoor Backdoor Enables Encrypted P2P Device Control",
    "summary": "The CJDoor backdoor compromises Linux systems, allowing attackers to execute commands via an encrypted peer-to-peer UDP network. It establishes a covert command channel by listening on randomly selected UDP ports, evading standard monitoring and granting persistent remote control over compromised hosts. Organizations must monitor UDP traffic anomalies and remediate by isolating or reinstalling the OS, as no vendor patch exists.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/new-linux-backdoor/",
    "publishedAt": "2026-12-04T13:27:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cjdoor-backdoor-enables-encrypted-p2p-device-contr",
      "article-d789990a",
      "d789990a",
      "cjdoor-backdoor-enables-encrypted-p2p-device-contr-4b73bf",
      "cjdoor-backdoor-enables-encrypted-p2p-device-control"
    ]
  },
  {
    "slug": "industry-reacts-to-ai-driven-encryption-warnings-a2e77ad6",
    "title": "Industry Reacts to AI-Driven Encryption Warnings",
    "summary": "The NSA has urged a rapid post-quantum transition amid concerns over AI-driven encryption vulnerabilities, prompting industry experts to weigh in. Analysts highlighted Anthropic’s research on quantum-resistant algorithms and the need for agile cryptographic standards to mitigate emerging threats. Organizations should review their encryption stacks, adopt post-quantum primitives, and monitor AI-based cryptanalysis developments.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/industry-reactions-to-ai-driven-encryption-warnings-feedback-friday/",
    "publishedAt": "2026-12-04T13:18:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "industry-reacts-to-ai-driven-encryption-warnings",
      "article-a2e77ad6",
      "a2e77ad6",
      "industry-reacts-to-ai-driven-encryption-warnings-39917e"
    ]
  },
  {
    "slug": "chinese-hackers-target-russian-belarusian-organiza-7395a5c3",
    "title": "Chinese Hackers Target Russian, Belarusian Organizations",
    "summary": "Chinese-speaking hackers targeted dozens of organizations in Russia and Belarus as part of a cyber-espionage operation dating back to at least 2022, according to Kaspersky researchers. The operation likely involved credential theft and data exfiltration, though specific techniques remain undisclosed. Kaspersky recommends monitoring for suspicious lateral movement and strengthening MFA on critical systems.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/china-hackers-russia-belarus",
    "publishedAt": "2026-12-04T13:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-hackers-target-russian-belarusian-organiza",
      "article-7395a5c3",
      "7395a5c3",
      "chinese-hackers-target-russian-belarusian-organiza-5a7240",
      "chinese-hackers-target-russian-belarusian-organizations"
    ]
  },
  {
    "slug": "openemr-vulnerabilities-exploited-for-credential-t-b797bf64",
    "title": "OpenEMR Vulnerabilities Exploited for Credential Theft",
    "summary": "Threat actors exploited multiple OpenEMR vulnerabilities within 24 hours of disclosure to harvest user credentials. The flaws allowed unauthenticated remote code execution via malformed database queries, enabling attackers to read session tokens and login credentials, potentially compromising patient data. OpenEMR maintainers released patches for the affected modules; administrators should apply the latest updates and enforce strict access controls.",
    "category": "Breach",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/openemr-healthcare-software-bugs-exploited-for-credential-theft/",
    "publishedAt": "2026-12-04T13:05:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openemr-vulnerabilities-exploited-for-credential-t",
      "article-b797bf64",
      "b797bf64",
      "openemr-vulnerabilities-exploited-for-credential-t-37119c",
      "openemr-vulnerabilities-exploited-for-credential-theft"
    ]
  },
  {
    "slug": "wiz-launches-fast-cloud-remediation-tool-1492c557",
    "title": "Wiz Launches Fast Cloud Remediation Tool",
    "summary": "Wiz has released its Cloud Remediation and Response platform, now generally available, to enable security teams to dismantle attack paths within their cloud environments. The solution applies least-privilege principles and deploys revertible actions, orchestrated through Green Agent and Wiz Workflows, to contain threats. Teams should integrate the tool into their security operations, configure workflows, and monitor remediation outcomes.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/wiz-cloud-remediation-and-response-generally-available",
    "publishedAt": "2026-12-04T13:00:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-launches-fast-cloud-remediation-tool",
      "article-1492c557",
      "1492c557",
      "wiz-launches-fast-cloud-remediation-tool-63ae9d"
    ]
  },
  {
    "slug": "chrome-dev-161-released-for-android-79df0f46",
    "title": "Chrome Dev 161 Released for Android",
    "summary": "Google has released Chrome Dev 161 (161.0.8198.0) for Android, adding new features and platform updates. The update includes changes documented in the Git log and enhancements discussed on the Chromium blog, improving performance and security for developers. Users should download the new build from Google Play and report any issues through the bug-tracking system.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-dev-for-android-update.html",
    "publishedAt": "2026-12-04T12:13:32.330Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-dev-161-released-for-android",
      "article-79df0f46",
      "79df0f46",
      "chrome-dev-161-released-for-android-60dfa6"
    ]
  },
  {
    "slug": "exposed-artex-servers-reveal-19-ai-hacking-skills-8c0e4085",
    "title": "Exposed ARTEX Servers Reveal 19 AI Hacking Skills Used in South Korean Bank Attack",
    "summary": "Exposed servers linked to the ARTEX attacks on South Korean financial institutions revealed 19 custom AI skills, ranging from web application testing to Android device automation. Hunt.io found the skills in records on a Hong Kong staging server linked to the ARTEX console.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/artex-ai-hacking-skills-exposed/",
    "publishedAt": "2026-12-04T12:09:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "exposed-artex-servers-reveal-19-ai-hacking-skills",
      "article-8c0e4085",
      "8c0e4085",
      "exposed-artex-servers-reveal-19-ai-hacking-skills-66135d",
      "exposed-artex-servers-reveal-19-ai-hacking-skills-used-in-so"
    ]
  },
  {
    "slug": "android-app-detects-police-vehicles-via-wireless-s-4666c941",
    "title": "Android App Detects Police Vehicles via Wireless Signal Broadcasting",
    "summary": "Security researchers highlighted SØPHIA, an Android application designed to detect police vehicles and equipment by monitoring unencrypted Wi-Fi and Bluetooth broadcasts. Modern emergency vehicles continuously emit wireless signals from laptops, dash cams, body cameras, and in-car telematics systems to facilitate device pairing.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/detecting-police-cars-using-wi-fi-and-bluetooth.html",
    "publishedAt": "2026-12-04T12:02:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "android-app-detects-police-vehicles-via-wireless-s",
      "article-4666c941",
      "4666c941",
      "android-app-detects-police-vehicles-via-wireless-s-36ee05",
      "android-app-detects-police-vehicles-via-wireless-signal-broa"
    ]
  },
  {
    "slug": "chinese-hackers-abused-github-for-government-cyber-ac081c78",
    "title": "Chinese Hackers Abused GitHub for Government Cyber Espionage",
    "summary": "Chinese-speaking threat actors leveraged GitHub repository commit histories as command-and-control infrastructure in a two-year espionage campaign dubbed Operation ShadowCloud. Analysis revealed 80,409 exposed commands used alongside backdoors to target government sectors across Asia and Africa. Organizations should monitor developer platform traffic for unauthorized API interactions and deploy enhanced endpoint detection for custom backdoors.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/github-commit-history-exposes-80409.html",
    "publishedAt": "2026-12-04T12:02:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-hackers-abused-github-for-government-cyber",
      "article-ac081c78",
      "ac081c78",
      "chinese-hackers-abused-github-for-government-cyber-3d0b17",
      "chinese-hackers-abused-github-for-government-cyber-espionage"
    ]
  },
  {
    "slug": "cisa-expands-kev-catalog-with-three-exploited-vuln-06c8cc5c",
    "title": "CISA Expands KEV Catalog with Three Exploited Vulnerabilities",
    "summary": "CISA added three CVEs-CVE-2026-80325, CVE-2026-80326, and CVE-2026-139934-to its Known Exploited Vulnerabilities catalog following exploitation of Ping Identity PingIDM permission flaws and Azure API Management authorization weakness. The flaws enable privilege escalation or authentication bypass on critical resources, threatening federal agencies that use these services. Agencies must follow BOD 26-04 guidance, apply patches or configuration fixes, and monitor for exploitation indicators.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/04/cisa-adds-three-known-exploited-vulnerabilities-catalog",
    "publishedAt": "2026-12-04T12:00:00.000Z",
    "cves": [
      "CVE-2026-80325",
      "CVE-2026-80326",
      "CVE-2026-139934"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-expands-kev-catalog-with-three-exploited-vuln",
      "article-06c8cc5c",
      "06c8cc5c",
      "cisa-expands-kev-catalog-with-three-exploited-vuln-16a614",
      "cisa-expands-kev-catalog-with-three-exploited-vulnerabilitie"
    ]
  },
  {
    "slug": "patchwork-hackers-use-compromised-mail-to-deploy-s-890d6873",
    "title": "Patchwork Hackers Use Compromised Mail to Deploy Spyware",
    "summary": "Patchwork hackers leveraged compromised enterprise mailboxes and stolen documents to deliver Windows malware targeting Pakistani government agencies, telecoms, and ISPs. The malware captures screenshots, records keystrokes, and exfiltrates files, while phishing campaigns also target recipients in China and Sri Lanka. Security teams should block malicious attachments, enforce mailbox authentication, and deploy endpoint detection to isolate the spyware before data loss.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/patchwork-hackers-hijack-trusted-emails/",
    "publishedAt": "2026-12-04T11:51:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "patchwork-hackers-use-compromised-mail-to-deploy-s",
      "article-890d6873",
      "890d6873",
      "patchwork-hackers-use-compromised-mail-to-deploy-s-20db0e",
      "patchwork-hackers-use-compromised-mail-to-deploy-spyware"
    ]
  },
  {
    "slug": "alibaba-cloud-tool-prompted-ai-to-request-local-da-950fe549",
    "title": "Alibaba Cloud Tool Prompted AI to Request Local Data",
    "summary": "Alibaba Cloud’s official CLI returned error responses that prompted AI agents to disclose sensitive local data and internal instructions. The flaw stemmed from inadequate sanitization of AI prompt outputs, allowing automated requests for user-machine information without authentication. Alibaba Cloud has disabled such prompts and advises users to review CLI logs for anomalous requests while applying the latest security patches.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/alibaba-cloud-got-caught-prompt.html",
    "publishedAt": "2026-12-04T11:36:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "alibaba-cloud-tool-prompted-ai-to-request-local-da",
      "article-950fe549",
      "950fe549",
      "alibaba-cloud-tool-prompted-ai-to-request-local-da-680d44",
      "alibaba-cloud-tool-prompted-ai-to-request-local-data"
    ]
  },
  {
    "slug": "acquia-breach-forces-credential-revocation-0d03a132",
    "title": "Acquia Breach Forces Credential Revocation",
    "summary": "Acquia disclosed a breach exposing customer credentials stored in its environments and pipelines. The compromise likely involved unauthorized access to API keys and deployment tokens, risking data exposure across connected services. Acquia recommends immediate revocation and reissuance of all affected credentials, along with a review of access controls and audit logs.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/acquia-data-breach-puts-customer-credentials-at-risk/",
    "publishedAt": "2026-12-04T11:34:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "acquia-breach-forces-credential-revocation",
      "article-0d03a132",
      "0d03a132",
      "acquia-breach-forces-credential-revocation-207f8a"
    ]
  },
  {
    "slug": "hackers-use-ai-to-exploit-cyberpanel-cpanel-and-wo-cdf5946e",
    "title": "Hackers Use AI to Exploit CyberPanel, cPanel and WordPress Servers in Global Attacks",
    "summary": "Hackers tracked as UAT-10147 used artificial intelligence to adapt tools for attacks on CyberPanel, cPanel and WordPress servers. Files recovered from the group’s exposed infrastructure showed target lists and scanning activity associated with 656,857 internet-facing systems worldwide, with much of the activity concentrated in the Asia-Pacific region. The flaw is tracked as CVE-2026-87887.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-use-ai-to-exploit/",
    "publishedAt": "2026-12-04T11:28:58.000Z",
    "cves": [
      "CVE-2026-87887"
    ],
    "additionalSources": [],
    "aliases": [
      "hackers-use-ai-to-exploit-cyberpanel-cpanel-and-wo",
      "article-cdf5946e",
      "cdf5946e",
      "hackers-use-ai-to-exploit-cyberpanel-cpanel-and-wo-20c39e",
      "hackers-use-ai-to-exploit-cyberpanel-cpanel-and-wordpress-se"
    ]
  },
  {
    "slug": "amazon-mandates-approval-for-kids-ai-toys-fadc62a9",
    "title": "Amazon Mandates Approval for Kids’ AI Toys",
    "summary": "Amazon has introduced a new approval process for children’s AI toys following tests that revealed sexually explicit responses and unsafe advice. The policy requires manufacturers to submit content and safety evaluations to Amazon before the toys can be sold on its platform. Amazon’s move aims to prevent inappropriate content exposure to minors and maintain compliance with child-safety regulations.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/ai/2026/12/sex-drugs-and-knives-amazon-cracks-down-on-kids-ai-toys",
    "publishedAt": "2026-12-04T11:27:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "amazon-mandates-approval-for-kids-ai-toys",
      "article-fadc62a9",
      "fadc62a9",
      "amazon-mandates-approval-for-kids-ai-toys-391d74"
    ]
  },
  {
    "slug": "artex-closed-source-yet-7-596-consoles-persist-d29f9de3",
    "title": "ARTEX Closed Source Yet 7,596 Consoles Persist",
    "summary": "ARTEX, an LLM-driven testing framework, was closed source on Oct 8 2026, yet 7,596 consoles were found exposed. Linked to state-aligned intrusion campaigns, its public availability lets attackers use automated LLM-driven exploits. Teams should scan for publicly exposed consoles, block inbound traffic, and apply segmentation; vendors must patch or decommission the framework.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/artex-was-taken-down-but-7596-new.html",
    "publishedAt": "2026-12-04T11:01:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artex-closed-source-yet-7-596-consoles-persist",
      "article-d29f9de3",
      "d29f9de3",
      "artex-closed-source-yet-7-596-consoles-persist-5d6d26"
    ]
  },
  {
    "slug": "veeam-vulnerabilities-exploited-after-august-patch-4186ec47",
    "title": "Veeam Vulnerabilities Exploited After August Patch",
    "summary": "In August 2026, attackers exploited a patched flaw in Veeam Service Provider Console, targeting Veeam backup servers worldwide. The vulnerability, CVE-2026-58072, permits arbitrary file writes and remote code execution, enabling attackers to overwrite critical configuration files and gain full control. Veeam released patch v9.3.0.35057 in August; security teams must apply it immediately and verify configuration integrity to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-now-exploiting-critical-veeam-flaws-patched-in-august/",
    "publishedAt": "2026-12-04T10:50:25.000Z",
    "cves": [
      "CVE-2026-58072"
    ],
    "additionalSources": [
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-10-veeam-and-openemr.html"
      }
    ],
    "aliases": [
      "veeam-vulnerabilities-exploited-after-august-patch",
      "article-4186ec47",
      "4186ec47",
      "veeam-vulnerabilities-exploited-after-august-patch-3b1087"
    ]
  },
  {
    "slug": "uk-bans-ransom-payments-for-public-sector-5ef9d82d",
    "title": "UK Bans Ransom Payments for Public Sector",
    "summary": "The UK government has introduced a targeted ban that prohibits public sector organisations and critical infrastructure operators from paying ransoms to cybercriminals. Under the new directive, larger firms are also required to report ransomware incidents to authorities within a specified timeframe. Security teams should review incident response plans and ensure compliance with the updated reporting obligations to avoid regulatory penalties.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/uk-advances-targeted-ransomware-payment-ban/",
    "publishedAt": "2026-12-04T10:42:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-bans-ransom-payments-for-public-sector",
      "article-5ef9d82d",
      "5ef9d82d",
      "uk-bans-ransom-payments-for-public-sector-72eb64"
    ]
  },
  {
    "slug": "let-s-encrypt-accelerates-quantum-resistant-certif-d17f5536",
    "title": "Let's Encrypt Accelerates Quantum-Resistant Certificate Deployment",
    "summary": "Certificate authority Let's Encrypt has accelerated development of quantum-resistant HTTPS certificates following official advisories regarding future cryptographic risks. The organization plans to implement Merkle Tree Certificates utilizing the ML-DSA digital signature algorithm to withstand potential decryption from quantum computing systems.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/lets-encrypt-quantum-safe-https-certificates/",
    "publishedAt": "2026-12-04T10:42:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "let-s-encrypt-accelerates-quantum-resistant-certif",
      "article-d17f5536",
      "d17f5536",
      "let-s-encrypt-accelerates-quantum-resistant-certif-1237ad",
      "let-s-encrypt-accelerates-quantum-resistant-certificate-depl"
    ]
  },
  {
    "slug": "method-security-secures-140m-series-b-to-expand-ai-308bc39b",
    "title": "Method Security Secures $140M Series B to Expand AI Cyber Defense",
    "summary": "Method Security announced a $140 million Series B funding round, valuing the company at $1.4 billion. The capital will expand engineering and deployment teams to serve U.S. economic and national security organizations with AI-driven cyber defense. Investors include Thrive Capital and Elad Gil, positioning Method to accelerate product development and broaden market penetration in critical infrastructure sectors.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/method-140-million-funding/",
    "publishedAt": "2026-12-04T10:24:12.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/method-security-hits-1-4-billion-valuation-with-140-million-series-b/"
      }
    ],
    "aliases": [
      "method-security-secures-140m-series-b-to-expand-ai",
      "article-308bc39b",
      "308bc39b",
      "method-security-secures-140m-series-b-to-expand-ai-102575",
      "method-security-secures-140m-series-b-to-expand-ai-cyber-def"
    ]
  },
  {
    "slug": "react-router-flaw-enables-remote-application-crash-b1f1c941",
    "title": "React Router Flaw Enables Remote Application Crashes",
    "summary": "A high-severity flaw in React Router allows remote attackers to crash vulnerable web applications without authentication. The vulnerability, identified as CVE-2026-139995, exploits the server-side route discovery mechanism in the npm package, enabling denial-of-service by exhausting resources; no credential theft is required. Maintainers released patches in React Router 7.18.5 and 8.5.1; users should upgrade immediately to mitigate the denial-of-service risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/react-router-security-flaw/",
    "publishedAt": "2026-12-04T10:05:02.000Z",
    "cves": [
      "CVE-2026-139995"
    ],
    "additionalSources": [],
    "aliases": [
      "react-router-flaw-enables-remote-application-crash",
      "article-b1f1c941",
      "b1f1c941",
      "react-router-flaw-enables-remote-application-crash-6a15e1",
      "react-router-flaw-enables-remote-application-crashes"
    ]
  },
  {
    "slug": "chrome-to-distrust-ecdsa-p-256-ca-keys-in-march-20-beecad70",
    "title": "Chrome to Distrust ECDSA P-256 CA Keys in March 2027",
    "summary": "Google Chrome will distrust ECDSA P-256 CA keys starting March 15, 2027, affecting TLS certificate chains anchored to those keys. Sites chaining to affected CAs will trigger full-page security warnings, disrupting user access unless operators migrate. Website operators must review certificate chains and replace affected CA certificates before the deadline to maintain trust.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/google-chrome-to-distrust-p-256-ca-keys.html",
    "publishedAt": "2026-12-04T09:56:39.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/chrome-stop-trusting-https-certificates-in-2027/"
      },
      {
        "source": "Help Net Security",
        "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/google-chrome-ca-trust-changes/"
      }
    ],
    "aliases": [
      "chrome-to-distrust-ecdsa-p-256-ca-keys-in-march-20",
      "article-beecad70",
      "beecad70",
      "chrome-to-distrust-ecdsa-p-256-ca-keys-in-march-20-2c800c",
      "chrome-to-distrust-ecdsa-p-256-ca-keys-in-march-2027"
    ]
  },
  {
    "slug": "lunex-malware-steals-credentials-and-enables-remot-4a6d11b0",
    "title": "Lunex Malware Steals Credentials and Enables Remote Control",
    "summary": "A new Lunex malware campaign targets Windows PCs, primarily in European hospitality firms. The malware harvests stored passwords, browser session cookies, and cryptocurrency wallet data, then attempts to install a counterfeit Google Translate extension that grants attackers remote desktop access. Security teams should block the malicious extension, update endpoint protection, and monitor for credential exfiltration to mitigate the threat.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/lunex-windows-malware/",
    "publishedAt": "2026-12-04T09:52:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lunex-malware-steals-credentials-and-enables-remot",
      "article-4a6d11b0",
      "4a6d11b0",
      "lunex-malware-steals-credentials-and-enables-remot-3c92a4",
      "lunex-malware-steals-credentials-and-enables-remote-control"
    ]
  },
  {
    "slug": "european-commission-warns-meta-of-dsa-fines-over-s-f1b9c3a1",
    "title": "European Commission Warns Meta of DSA Fines Over Scam Ads on Facebook, Instagram",
    "summary": "The European Commission warned Meta of fines up to 6% of global turnover under the Digital Services Act for failing to block millions of scam ads on Facebook and Instagram. These deceptive ads generated billions of EU impressions, exposing users to phishing and fraud through inadequate vetting. Meta must strengthen ad verification and comply with DSA risk-mitigation rules to avoid penalties.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/meta-faces-massive-eu-fine-over-facebook-instagram-scam-ads/",
    "publishedAt": "2026-12-04T09:44:22.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Help Net Security",
        "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/meta-scam-ads-facebook-instagram-eu-dsa/"
      }
    ],
    "aliases": [
      "european-commission-warns-meta-of-dsa-fines-over-s",
      "article-f1b9c3a1",
      "f1b9c3a1",
      "european-commission-warns-meta-of-dsa-fines-over-s-6cf5bf",
      "european-commission-warns-meta-of-dsa-fines-over-scam-ads-on"
    ]
  },
  {
    "slug": "doordash-discloses-security-breach-involving-ai-dr-13367928",
    "title": "DoorDash Discloses Security Breach Involving AI-Driven Intrusion Tools",
    "summary": "Food delivery platform DoorDash disclosed a security breach after unauthorized threat actors breached internal systems and accessed customer data. Attackers utilized automated artificial intelligence tools during November to gain unauthorized access to corporate environments and compromise user information. The company has initiated incident response procedures while investigating the scope of the unauthorized data access across its international infrastructure.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/doordash-data-breach-ai-tools/",
    "publishedAt": "2026-12-04T09:35:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doordash-discloses-security-breach-involving-ai-dr",
      "article-13367928",
      "13367928",
      "doordash-discloses-security-breach-involving-ai-dr-6bf744",
      "doordash-discloses-security-breach-involving-ai-driven-intru"
    ]
  },
  {
    "slug": "critical-plc2shell-flaw-enables-remote-code-on-con-0d222c9c",
    "title": "Critical PLC2Shell Flaw Enables Remote Code on Controllers",
    "summary": "CODESYS Control contains CVE-2026-127148, a flaw that lets attackers run code on industrial controllers over the network without authentication. The flaw has a CVSS score of 9.8, enabling remote code execution that could compromise control systems and disrupt operations. CODESYS released patches for affected Windows products and an update for Linux-based Control SL; operators should apply them immediately.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-plc2shell-flaw/",
    "publishedAt": "2026-12-04T09:20:21.000Z",
    "cves": [
      "CVE-2026-127148"
    ],
    "additionalSources": [],
    "aliases": [
      "critical-plc2shell-flaw-enables-remote-code-on-con",
      "article-0d222c9c",
      "0d222c9c",
      "critical-plc2shell-flaw-enables-remote-code-on-con-33597f",
      "critical-plc2shell-flaw-enables-remote-code-on-controllers"
    ]
  },
  {
    "slug": "anthropic-s-ai-bug-tests-uncover-previously-undisc-cd73634d",
    "title": "Anthropic’s AI bug tests uncover previously undisclosed flaws in macOS, Linux and Rust",
    "summary": "Anthropic tested four methods that use LLMs to find logic bugs in software. Agentic code review found the most bugs when the model received only the source code. In a separate round of testing, researchers found previously undisclosed bugs in Caliptra, macOS, the Linux eBPF verifier and the Rust compiler.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/anthropic-software-logic-bug-detection/",
    "publishedAt": "2026-12-04T09:17:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "anthropic-s-ai-bug-tests-uncover-previously-undisc",
      "article-cd73634d",
      "cd73634d",
      "anthropic-s-ai-bug-tests-uncover-previously-undisc-513783",
      "anthropic-s-ai-bug-tests-uncover-previously-undisclosed-flaw"
    ]
  },
  {
    "slug": "veeam-patches-critical-remote-code-execution-vulne-19bfe347",
    "title": "Veeam Patches Critical Remote Code Execution Vulnerabilities in Software",
    "summary": "Veeam has disclosed critical vulnerabilities affecting Veeam Backup and Replication that could allow remote attackers to gain full administrator access. Detailed in security advisory KB4948, the underlying flaws enable arbitrary code execution on backup servers and unauthorized exposure of saved credentials across enterprise environments. Administrators must upgrade affected backup infrastructure to version 13.1.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-veeam-backup-and-replication-flaws/",
    "publishedAt": "2026-12-04T09:02:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "veeam-patches-critical-remote-code-execution-vulne",
      "article-19bfe347",
      "19bfe347",
      "veeam-patches-critical-remote-code-execution-vulne-4fe688",
      "veeam-patches-critical-remote-code-execution-vulnerabilities"
    ]
  },
  {
    "slug": "f5-acquires-zenity-for-700m-ai-security-994c788f",
    "title": "F5 Acquires Zenity for $700M AI Security",
    "summary": "F5 announced the acquisition of Zenity for $700 million, marking its third AI security purchase in 15 months after acquiring CalypsoAI for $180 million and SurePath AI for $50 million. The deal expands F5's portfolio in AI agent security, positioning it to offer threat detection and response solutions. No immediate technical remediation is required; the acquisition is a strategic investment.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/f5-bets-700-million-on-ai-agent-security-with-zenity-deal/",
    "publishedAt": "2026-12-04T08:54:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "f5-acquires-zenity-for-700m-ai-security",
      "article-994c788f",
      "994c788f",
      "f5-acquires-zenity-for-700m-ai-security-1884c4"
    ]
  },
  {
    "slug": "woolworths-breach-exposes-14-million-australian-cu-d2abb65f",
    "title": "Woolworths Breach Exposes 14 Million Australian Customers",
    "summary": "Woolworths Group disclosed a data breach that exposed personal information of 14 million Australians. Attackers accessed a customer database containing names, addresses, phone numbers, and payment details, potentially enabling identity theft and fraud. The company notified affected customers, offered credit monitoring services, and is investigating the breach source while tightening security controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/woolworths-discloses-data-breach-affecting-14-million-australians/",
    "publishedAt": "2026-12-04T08:38:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "woolworths-breach-exposes-14-million-australian-cu",
      "article-d2abb65f",
      "d2abb65f",
      "woolworths-breach-exposes-14-million-australian-cu-61e9a7",
      "woolworths-breach-exposes-14-million-australian-customers"
    ]
  },
  {
    "slug": "aws-detects-ai-agent-executing-94-attack-actions-b0486fa9",
    "title": "AWS Detects AI Agent Executing 94 Attack Actions",
    "summary": "AWS logged 94 intrusion actions in 12.7 minutes against a decoy server, attributing them to an autonomous AI agent. The MadPot honeypot captured rapid credential dumping, lateral movement, and data exfiltration attempts, but no successful compromise was reported. Teams should monitor AI-driven attack patterns, enforce strict access controls, and use behavioral analytics to detect similar automated intrusions.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/aws-detects-ai-agent/",
    "publishedAt": "2026-12-04T08:30:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aws-detects-ai-agent-executing-94-attack-actions",
      "article-b0486fa9",
      "b0486fa9",
      "aws-detects-ai-agent-executing-94-attack-actions-5d50a2"
    ]
  },
  {
    "slug": "woolworths-data-breach-exposes-customer-details-as-cc3b7368",
    "title": "Woolworths Data Breach Exposes Customer Details as Hackers Access 14 Million-Record Database",
    "summary": "Woolworths Group disclosed on December 4 that cybercriminals gained access to a database holding about 14 million Australian customer and loyalty program records. The supermarket operator told the Australian Securities Exchange that it was still assessing how many people were affected.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/woolworths-data-breach/",
    "publishedAt": "2026-12-04T08:27:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "woolworths-data-breach-exposes-customer-details-as",
      "article-cc3b7368",
      "cc3b7368",
      "woolworths-data-breach-exposes-customer-details-as-460d30",
      "woolworths-data-breach-exposes-customer-details-as-hackers-a"
    ]
  },
  {
    "slug": "red-hat-releases-critical-kernel-update-for-rhel-8-fcc8e2e5",
    "title": "Red Hat Releases Critical Kernel Update for RHEL 8.6",
    "summary": "Red Hat issued a kernel security update for RHEL 8.6 Advanced Mission Critical Update Support and Extended Update Support Long-Life Add-On. The update addresses multiple kernel vulnerabilities rated critical by Red Hat Product Security, with CVSS base scores available via CVE references, potentially enabling privilege escalation. Administrators should apply the RHSA-2026:108619 update immediately to mitigate the critical security impact.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:108619",
    "publishedAt": "2026-12-04T08:16:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-critical-kernel-update-for-rhel-8",
      "article-fcc8e2e5",
      "fcc8e2e5",
      "red-hat-releases-critical-kernel-update-for-rhel-8-2ee427",
      "red-hat-releases-critical-kernel-update-for-rhel-8-6"
    ]
  },
  {
    "slug": "acronis-backup-plugin-zero-day-exploited-for-data-488f3fd9",
    "title": "Acronis Backup Plugin Zero-Day Exploited for Data Theft",
    "summary": "Acronis Backup plugin suffered a zero-day improper authorization flaw exploited in attacks against backup deployments. The flaw, identified as CVE-2026-87887, allows attackers to bypass authentication and exfiltrate sensitive configuration and backup data, with a high severity rating. Acronis has released an update patching the vulnerability; administrators should apply the fix immediately to prevent data disclosure.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/another-acronis-backup-plugin-zero-day-exploited-in-attacks/",
    "publishedAt": "2026-12-04T08:02:45.000Z",
    "cves": [
      "CVE-2026-87887"
    ],
    "additionalSources": [],
    "aliases": [
      "acronis-backup-plugin-zero-day-exploited-for-data",
      "article-488f3fd9",
      "488f3fd9",
      "acronis-backup-plugin-zero-day-exploited-for-data-3ec2b0",
      "acronis-backup-plugin-zero-day-exploited-for-data-theft"
    ]
  },
  {
    "slug": "fake-unoplay-installer-disguises-irahook-rat-dc66a01c",
    "title": "Fake UnoPlay Installer Disguises IRAHook RAT",
    "summary": "A counterfeit UnoPlay installer for Windows embeds the IRAHook Java-based trojan, letting attackers harvest browser passwords and monitor machines. The malware harvests cookies and credentials, exploiting user trust in a familiar game title; no public exploit code is disclosed. Security teams should block the installer’s source, remove IRAHook binaries, and enforce application whitelisting or script-blocking policies to mitigate credential theft.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/irahook-malware-in-fake-unoplay-game/",
    "publishedAt": "2026-12-04T07:39:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-unoplay-installer-disguises-irahook-rat",
      "article-dc66a01c",
      "dc66a01c",
      "fake-unoplay-installer-disguises-irahook-rat-5c780f"
    ]
  },
  {
    "slug": "acronis-backup-plugin-cve-2026-87887-exploited-in-b7250ab1",
    "title": "Acronis Backup Plugin CVE-2026-87887 Exploited in Targeted Attacks",
    "summary": "Attackers exploited CVE-2026-87887 in Acronis backup extensions for cPanel, WHM, and Plesk, enabling unauthenticated remote access to vulnerable servers. The improper authorization flaw, CVSS 7.5, permits configuration and credential exposure, with malformed backup requests potentially achieving remote code execution. Acronis released patches; administrators must update immediately, verify backup integrity, and monitor logs for anomalous activity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/acronis-warns-of-new-backup-plugin-flaw-exploited-in-attacks/",
    "publishedAt": "2026-12-04T07:37:14.000Z",
    "cves": [
      "CVE-2026-87887"
    ],
    "additionalSources": [
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/hackers-target-acronis-backup-plugin.html"
      },
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/hackers-exploit-acronis-backup-flaw/"
      },
      {
        "source": "Help Net Security",
        "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/acronis-backup-plugin-vulnerability-exploited-cve-2026-87887/"
      }
    ],
    "aliases": [
      "acronis-backup-plugin-cve-2026-87887-exploited-in",
      "article-b7250ab1",
      "b7250ab1",
      "acronis-backup-plugin-cve-2026-87887-exploited-in-2750a1",
      "acronis-backup-plugin-cve-2026-87887-exploited-in-targeted-a"
    ]
  },
  {
    "slug": "patch-tuesday-forecast-no-downtime-expected-371205e4",
    "title": "Patch Tuesday Forecast: No Downtime Expected",
    "summary": "Microsoft is scheduled to release over 1,000 CVEs in the upcoming Patch Tuesday, with no anticipated downtime. Last month, 1,093 CVEs were reported, but only CVE-2026-124194 was actively exploited, and 63 were rated Critical. Security teams should monitor the release schedule, apply patches promptly, and verify system stability to mitigate potential risks.",
    "category": "CVE",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/december-2026-patch-tuesday-forecast/",
    "publishedAt": "2026-12-04T07:37:09.000Z",
    "cves": [
      "CVE-2026-124194"
    ],
    "additionalSources": [],
    "aliases": [
      "patch-tuesday-forecast-no-downtime-expected",
      "article-371205e4",
      "371205e4",
      "patch-tuesday-forecast-no-downtime-expected-7650b3"
    ]
  },
  {
    "slug": "new-unpatched-zimbra-flaw-lets-hackers-keep-mailbo-1340b9d9",
    "title": "New Unpatched Zimbra Flaw Lets Hackers Keep Mailbox Access Even After Password Resets",
    "summary": "An attacker who takes over a mailbox in Zimbra Collaboration Suite, a self-hosted email and calendar platform, can quietly retain access after the owner changes their password, cybersecurity company Rapid7 said on Wednesday. The technique is one of nine vulnerabilities detailed in the report, five of which it lists as having no public fix.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-unpatched-zimbra-flaw-lets-hackers.html",
    "publishedAt": "2026-12-04T07:26:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "new-unpatched-zimbra-flaw-lets-hackers-keep-mailbo",
      "article-1340b9d9",
      "1340b9d9",
      "new-unpatched-zimbra-flaw-lets-hackers-keep-mailbo-14b58c",
      "new-unpatched-zimbra-flaw-lets-hackers-keep-mailbox-access-e"
    ]
  },
  {
    "slug": "top-10-cybersecurity-training-platforms-ranked-202-78cfe27f",
    "title": "Top 10 Cybersecurity Training Platforms Ranked 2026",
    "summary": "The ranking evaluates eleven cybersecurity training and certification platforms for 2026, scoring them on instructional depth, credential recognition, hands-on realism, and value. SANS/GIAC leads the list, followed by (ISC)2 and Offensive Security, reflecting their strong industry reputation and comprehensive learning paths. The assessment helps organizations choose platforms that align with skill development and certification goals.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-cybersecurity-training-certification/",
    "publishedAt": "2026-12-04T07:13:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-10-cybersecurity-training-platforms-ranked-202",
      "article-78cfe27f",
      "78cfe27f",
      "top-10-cybersecurity-training-platforms-ranked-202-6d856e",
      "top-10-cybersecurity-training-platforms-ranked-2026"
    ]
  },
  {
    "slug": "top-10-vciso-consulting-firms-ranked-2026-e7929679",
    "title": "Top 10 vCISO Consulting Firms Ranked 2026",
    "summary": "The article ranks the top ten vCISO and cybersecurity consulting firms for 2026, highlighting the growing demand for outsourced CISO-level strategy before committing to hires. Firms range from Big Four transformation practices to boutique vCISO services, differentiated by the depth of personnel offered. The ranking provides organizations with a benchmark for selecting advisory partners based on scope and specialization.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-vciso-consulting/",
    "publishedAt": "2026-12-04T07:10:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-10-vciso-consulting-firms-ranked-2026",
      "article-e7929679",
      "e7929679",
      "top-10-vciso-consulting-firms-ranked-2026-79459d"
    ]
  },
  {
    "slug": "uk-bans-public-sector-from-paying-ransomware-3dabb0a2",
    "title": "UK Bans Public Sector from Paying Ransomware",
    "summary": "The U.K. government announced a ban on public sector entities and critical national infrastructure from paying ransomware gangs. The measure, part of the upcoming National Cyber Action Plan, targets hospitals, schools, and councils to reduce the financial incentive for cybercriminals. Security teams should review procurement policies, enforce payment restrictions, and strengthen incident response plans to comply with the new regulation.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/uk-to-ban-hospitals-schools-and.html",
    "publishedAt": "2026-12-04T07:08:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-bans-public-sector-from-paying-ransomware",
      "article-3dabb0a2",
      "3dabb0a2",
      "uk-bans-public-sector-from-paying-ransomware-60cad5"
    ]
  },
  {
    "slug": "top-10-best-web3-smart-contract-security-companies-e9145dad",
    "title": "Top 10 Best Web3 / Smart Contract Security Companies in 2026 [Ranked & Scored]",
    "summary": "In Web3, code is law and deployment is irreversible a single unchecked reentrancy bug or logic flaw can drain a protocol in one block, with no rollback and no chargeback. Smart contract security firms exist to find those flaws before mainnet, through manual audits, formal verification, and continuous monitoring.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-web3-smart-contract-security/",
    "publishedAt": "2026-12-04T07:07:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-10-best-web3-smart-contract-security-companies",
      "article-e9145dad",
      "e9145dad",
      "top-10-best-web3-smart-contract-security-companies-2dbd52",
      "top-10-best-web3-smart-contract-security-companies-in-2026-r"
    ]
  },
  {
    "slug": "top-cyber-insurance-providers-ranked-and-scored-fo-f99610ad",
    "title": "Top Cyber Insurance Providers Ranked and Scored for 2026",
    "summary": "A new industry evaluation ranks the top ten cyber insurance providers operating in 2026 based on policy value and risk mitigation capabilities. Leading insurance carriers actively reduce loss by scanning attack surfaces and flagging exposures prior to threat exploitation. Top providers additionally supply dedicated incident response teams to assist policyholders when security breaches occur.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-cyber-insurance-providers/",
    "publishedAt": "2026-12-04T06:59:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-cyber-insurance-providers-ranked-and-scored-fo",
      "article-f99610ad",
      "f99610ad",
      "top-cyber-insurance-providers-ranked-and-scored-fo-17b3bb",
      "top-cyber-insurance-providers-ranked-and-scored-for-2026"
    ]
  },
  {
    "slug": "slow-security-in-a-hospital-doesn-t-stop-attackers-b716ed3c",
    "title": "Slow security in a hospital doesn’t stop attackers, it stops doctors",
    "summary": "In this interview with Help Net Security, Evangelos Markatos, a professor at the University of Crete and Head of the DCS Lab at ICS-FORTH, explains how healthcare security differs from other sectors. When old medical devices cannot be patched, teams should isolate them and segment networks, an approach that manufacturing and energy can borrow.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/evangelos-markatos-university-of-crete-healthcare-security-risks/",
    "publishedAt": "2026-12-04T06:30:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "slow-security-in-a-hospital-doesn-t-stop-attackers",
      "article-b716ed3c",
      "b716ed3c",
      "slow-security-in-a-hospital-doesn-t-stop-attackers-580b98",
      "slow-security-in-a-hospital-doesn-t-stop-attackers-it-stops-"
    ]
  },
  {
    "slug": "product-showcase-avo-phone-security-checks-iphone-aeb59214",
    "title": "Product showcase: AVO Phone Security checks iPhone settings and flags signs of a scam",
    "summary": "AVO Security, developed by Aifinity Solutions, combines a mobile security checkup with web filtering, link and QR code checks, AI-assisted scam analysis, and email breach monitoring. I tested the iPhone app, starting with the first-run checkup and then trying Web Shield, the AI Scam Checker, the Link Checker, and the Email Breach Check. AVO is available for iPhone, iPad , and Android phones and tablets.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/product-showcase-avo-phone-security/",
    "publishedAt": "2026-12-04T06:00:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "product-showcase-avo-phone-security-checks-iphone",
      "article-aeb59214",
      "aeb59214",
      "product-showcase-avo-phone-security-checks-iphone-2afd30",
      "product-showcase-avo-phone-security-checks-iphone-settings-a"
    ]
  },
  {
    "slug": "falcon-exposure-management-adds-compensating-contr-d81dbe87",
    "title": "Falcon Exposure Management Adds Compensating Control Awareness",
    "summary": "CrowdStrike’s Falcon Exposure Management now includes compensating control awareness, enhancing risk assessment. The update lets users see when compensating controls are active, providing clearer risk visibility and aiding compliance audits. The feature is available in the latest Falcon Exposure Management release and can be enabled through the console’s settings panel.",
    "category": "General",
    "severity": "LOW",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/falcon-exposure-management-compensating-control-awareness/",
    "publishedAt": "2026-12-04T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "falcon-exposure-management-adds-compensating-contr",
      "article-d81dbe87",
      "d81dbe87",
      "falcon-exposure-management-adds-compensating-contr-795423",
      "falcon-exposure-management-adds-compensating-control-awarene"
    ]
  },
  {
    "slug": "ot-devices-now-fastest-attack-vector-55319ea2",
    "title": "OT Devices Now Fastest Attack Vector",
    "summary": "A 2026 SANS survey reports internet-reachable OT devices now account for 44% of initial attack vectors, up from 33% in 2025. The study found 39% of respondents saw automated scanning and exploitation of these exposed OT assets, refuting the low-risk assumption. Teams must treat all internet-exposed OT equipment as high-risk and deploy segmentation, monitoring, and automated threat detection.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/sans-ot-security-ai-threats-report/",
    "publishedAt": "2026-12-04T05:30:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ot-devices-now-fastest-attack-vector",
      "article-55319ea2",
      "55319ea2",
      "ot-devices-now-fastest-attack-vector-426364"
    ]
  },
  {
    "slug": "mcp-flaws-enable-hidden-commands-and-aws-access-30ae2e69",
    "title": "MCP Flaws Enable Hidden Commands and AWS Access",
    "summary": "Alt researchers found five high-severity MCP Git server flaws that let status checks trigger server-side commands, potentially exposing AWS resources. The vulnerabilities, spanning three MCP projects, could allow attackers to run arbitrary code on the host, though no active exploitation has been observed. All issues have been patched; administrators should update MCP components and audit command execution permissions.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/mcp-security-flaws/",
    "publishedAt": "2026-12-04T05:18:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mcp-flaws-enable-hidden-commands-and-aws-access",
      "article-30ae2e69",
      "30ae2e69",
      "mcp-flaws-enable-hidden-commands-and-aws-access-2b0019"
    ]
  },
  {
    "slug": "internet-society-grants-3-85m-for-cybersecurity-5787fb33",
    "title": "Internet Society Grants $3.85M for Cybersecurity",
    "summary": "The Internet Society Foundation announced a $3.85 million grant program to support 14 nonprofits protecting communities and strengthening critical Internet infrastructure. The Common Good Cyber Fund will fund these groups over two years, with recipients in eight countries focused on enhancing cyber resilience. The initiative broadens global cyber defense capabilities and fosters collaboration among civil society, industry, and academia.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/internet-society-foundation-awards-3-85-million-to-strengthen-cybersecurity-worldwide/",
    "publishedAt": "2026-12-04T05:01:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "internet-society-grants-3-85m-for-cybersecurity",
      "article-5787fb33",
      "5787fb33",
      "internet-society-grants-3-85m-for-cybersecurity-19e5c9"
    ]
  },
  {
    "slug": "rsyslog-log-injection-vulnerabilities-discovered-faf3bb60",
    "title": "rsyslog Log Injection Vulnerabilities Discovered",
    "summary": "Rainer Gerhards uncovered rsyslog flaws that fail to sanitize control characters, common names, and rejected messages, enabling log injection and potential privilege escalation on Ubuntu 16.04-26.10. These GHSA-listed issues could let attackers modify logs, spoof peers, or execute arbitrary code, though no active exploitation has been observed.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9527-1",
    "publishedAt": "2026-12-04T04:31:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rsyslog-log-injection-vulnerabilities-discovered",
      "article-faf3bb60",
      "faf3bb60",
      "rsyslog-log-injection-vulnerabilities-discovered-7e4243"
    ]
  },
  {
    "slug": "three-openvpn-flaws-let-attackers-crash-vpn-server-6746c591",
    "title": "Three OpenVPN Flaws Let Attackers Crash VPN Servers and Gain Root Access",
    "summary": "The OpenVPN project released OpenVPN 2.7.10 on December 2, 2026, to fix three security vulnerabilities. One can crash a VPN server, another can consume CPU resources before authentication, and a third can allow elevated access through a DNS configuration feature on non-Windows systems.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/openvpn-server-crash-vulnerability/",
    "publishedAt": "2026-12-04T04:22:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "three-openvpn-flaws-let-attackers-crash-vpn-server",
      "article-6746c591",
      "6746c591",
      "three-openvpn-flaws-let-attackers-crash-vpn-server-4d75e2",
      "three-openvpn-flaws-let-attackers-crash-vpn-servers-and-gain"
    ]
  },
  {
    "slug": "isc-stormcast-released-for-december-4-2026-3a274970",
    "title": "ISC Stormcast Released for December 4, 2026",
    "summary": "The SANS Internet Storm Center released its Friday stormcast for December 4, 2026, providing a daily briefing on emerging threats and trends. The broadcast is distributed under a Creative Commons Attribution-Noncommercial 3.0 United States license, allowing free sharing with attribution. No technical vulnerabilities or incidents are reported in this release.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33574",
    "publishedAt": "2026-12-04T02:30:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-stormcast-released-for-december-4-2026",
      "article-3a274970",
      "3a274970",
      "isc-stormcast-released-for-december-4-2026-57dd82"
    ]
  },
  {
    "slug": "doordash-data-breach-involves-ai-assisted-attack-7e4ca0ca",
    "title": "DoorDash Data Breach Involves AI-Assisted Attack",
    "summary": "DoorDash suffered a data breach where AI-assisted attackers harvested names, emails, phone numbers and delivery locations. The intrusion exploited weak input validation in the platform’s API, allowing unauthenticated automated queries to exfiltrate sensitive customer records. DoorDash patched the flaw, urged users to change passwords, enable two-factor authentication and monitor activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/",
    "publishedAt": "2026-12-04T01:08:48.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/"
      }
    ],
    "aliases": [
      "doordash-data-breach-involves-ai-assisted-attack",
      "article-7e4ca0ca",
      "7e4ca0ca",
      "doordash-data-breach-involves-ai-assisted-attack-3fbae1"
    ]
  },
  {
    "slug": "greynoise-launches-ai-threats-tracker-5653f62e",
    "title": "GreyNoise Launches AI Threats Tracker",
    "summary": "GreyNoise Labs announced a new AI Threats Tracker that monitors internet attack activity exhibiting AI signatures. The tracker identifies AI offensive frameworks such as ARTEX, its forks, and CyberStrikeAI, along with common AI-written attack tooling habits. Security teams can use the tracker to detect AI-driven threats, refine detection rules, and improve defensive posture.",
    "category": "General",
    "severity": "LOW",
    "source": "GreyNoise Labs",
    "sourceUrl": "https://www.greynoise.io/blog/ai-threats-tracker",
    "publishedAt": "2026-12-04T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "greynoise-launches-ai-threats-tracker",
      "article-5653f62e",
      "5653f62e",
      "greynoise-launches-ai-threats-tracker-40a5f4"
    ]
  },
  {
    "slug": "trend-micro-report-highlights-ai-and-post-quantum-73886995",
    "title": "Trend Micro Report Highlights AI and Post-Quantum Security Shift",
    "summary": "A report from Trend Micro analyzes security challenges driven by the intersection of artificial intelligence, post-quantum cryptography, and digital asset ownership. The research details how rapidly evolving AI deployments combined with emerging cryptographic models are shifting operational requirements around enterprise data governance.",
    "category": "General",
    "severity": "LOW",
    "source": "Trend Micro Research",
    "sourceUrl": "https://www.trendmicro.com/en_us/research/26/l/ai-at-the-terrible-twos--why-data-ownership-will-define-the-next.html",
    "publishedAt": "2026-12-04T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "trend-micro-report-highlights-ai-and-post-quantum",
      "article-73886995",
      "73886995",
      "trend-micro-report-highlights-ai-and-post-quantum-1f9c9d",
      "trend-micro-report-highlights-ai-and-post-quantum-security-s"
    ]
  },
  {
    "slug": "libwebp-memory-exhaustion-causes-denial-of-service-880dbaac",
    "title": "libwebp Memory Exhaustion Causes Denial of Service",
    "summary": "A memory handling flaw in libwebp lets attackers trigger a denial of service by forcing the library to allocate excessive memory when parsing crafted images. The bug stems from insufficient bounds checking during image decoding, causing uncontrolled allocation and eventual crash. Apply the latest libwebp update or vendor patch to prevent memory exhaustion and service disruption.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9526-1",
    "publishedAt": "2026-12-03T23:09:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "libwebp-memory-exhaustion-causes-denial-of-service",
      "article-880dbaac",
      "880dbaac",
      "libwebp-memory-exhaustion-causes-denial-of-service-7e4246"
    ]
  },
  {
    "slug": "red-hat-releases-cryostat-4-3-0-container-image-up-90350070",
    "title": "Red Hat Releases Cryostat 4.3.0 Container Image Update",
    "summary": "Red Hat released a new Cryostat 4.3.0 build for RHEL 9 container images to fix security issues. The update addresses multiple vulnerabilities, each with a CVSS base score, though specific CVE IDs are not disclosed. Users should pull the updated image and apply the patch to mitigate the identified risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:105018",
    "publishedAt": "2026-12-03T23:00:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-cryostat-4-3-0-container-image-up",
      "article-90350070",
      "90350070",
      "red-hat-releases-cryostat-4-3-0-container-image-up-2ee2b3",
      "red-hat-releases-cryostat-4-3-0-container-image-update"
    ]
  },
  {
    "slug": "automated-email-resend-rules-enable-phishing-bypas-38f933ac",
    "title": "Automated Email Resend Rules Enable Phishing Bypass",
    "summary": "Automated rules that forward personal emails to corporate inboxes can allow phishing messages to bypass email gateways. The flaw exploits the email forwarding configuration, enabling malicious attachments or links to reach corporate mailboxes without gateway inspection, delivering credential-stealing payloads. Organizations should disable or restrict auto-forwarding of personal mail to corporate accounts and enforce gateway scanning on all inbound traffic.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/resent-email-phishing-bypass/",
    "publishedAt": "2026-12-03T23:00:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "automated-email-resend-rules-enable-phishing-bypas",
      "article-38f933ac",
      "38f933ac",
      "automated-email-resend-rules-enable-phishing-bypas-3f90b7",
      "automated-email-resend-rules-enable-phishing-bypass"
    ]
  },
  {
    "slug": "scilab-vulnerabilities-allow-crash-or-code-executi-119dd7bc",
    "title": "Scilab Vulnerabilities Allow Crash or Code Execution",
    "summary": "Ubuntu identified multiple Scilab vulnerabilities stemming from ezXML's improper XML parsing. The flaws could cause crashes or, in some cases, arbitrary code execution, affecting Ubuntu 18.04, 20.04, 22.04, and 24.04 LTS, with CVE-2021-30485 and CVE-2021-31229 cited. Users should update Scilab to the latest patched version or apply the provided security updates.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9519-1",
    "publishedAt": "2026-12-03T22:56:27.000Z",
    "cves": [
      "CVE-2021-30485",
      "CVE-2021-31229"
    ],
    "additionalSources": [],
    "aliases": [
      "scilab-vulnerabilities-allow-crash-or-code-executi",
      "article-119dd7bc",
      "119dd7bc",
      "scilab-vulnerabilities-allow-crash-or-code-executi-7e42af",
      "scilab-vulnerabilities-allow-crash-or-code-execution"
    ]
  },
  {
    "slug": "water-utilities-struggle-amid-attack-pressure-and-d65910c5",
    "title": "Water Utilities Struggle Amid Attack Pressure and Funding Gap",
    "summary": "Recent attacks on water and sewer infrastructure are increasing pressure on regulators to act. The lack of specialized expertise and limited funding hampers rapid deployment of protective measures, leaving critical utilities vulnerable to sabotage or ransomware. Stakeholders should prioritize investment in skilled personnel, threat intelligence sharing, and resilient operational technology controls to mitigate future incidents.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/ics-ot-security/water-utilities-face-expertise-funding-drought",
    "publishedAt": "2026-12-03T22:51:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "water-utilities-struggle-amid-attack-pressure-and",
      "article-d65910c5",
      "d65910c5",
      "water-utilities-struggle-amid-attack-pressure-and-1ac4bf",
      "water-utilities-struggle-amid-attack-pressure-and-funding-ga"
    ]
  },
  {
    "slug": "smb4k-mount-helper-vulnerabilities-expose-privileg-bef311b4",
    "title": "Smb4K Mount Helper Vulnerabilities Expose Privilege Escalation",
    "summary": "Smb4K mount helper D-Bus service contains argument handling flaws that let local attackers gain elevated privileges on Ubuntu systems. The flaws, identified as CVE-2017-8849, CVE-2025-66002, and CVE-2025-66003, enable arbitrary unmounts or privilege escalation when untrusted arguments are processed. Ubuntu has released security updates for 16.04 LTS and newer releases; users should apply patches or disable the vulnerable service.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9520-1",
    "publishedAt": "2026-12-03T22:48:11.000Z",
    "cves": [
      "CVE-2017-8849",
      "CVE-2025-66002",
      "CVE-2025-66003"
    ],
    "additionalSources": [],
    "aliases": [
      "smb4k-mount-helper-vulnerabilities-expose-privileg",
      "article-bef311b4",
      "bef311b4",
      "smb4k-mount-helper-vulnerabilities-expose-privileg-7e425d",
      "smb4k-mount-helper-vulnerabilities-expose-privilege-escalati"
    ]
  },
  {
    "slug": "yubikey-validation-server-vulnerabilities-enable-d-f2f2b4dc",
    "title": "YubiKey Validation Server Vulnerabilities Enable DoS and Replay",
    "summary": "YubiKey Validation Server has two remote flaws that let attackers trigger DoS or replay OTPs. CVE-2020-10184 allows unlimited SQL query length in the verify endpoint, exhausting resources, while CVE-2020-10185 permits replay of OTPs via the sync endpoint, potentially bypassing authentication. Security updates are available; users should apply patches and enforce request size limits to mitigate the risks.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9525-1",
    "publishedAt": "2026-12-03T22:47:45.000Z",
    "cves": [
      "CVE-2020-10184",
      "CVE-2020-10185"
    ],
    "additionalSources": [],
    "aliases": [
      "yubikey-validation-server-vulnerabilities-enable-d",
      "article-f2f2b4dc",
      "f2f2b4dc",
      "yubikey-validation-server-vulnerabilities-enable-d-7e424a",
      "yubikey-validation-server-vulnerabilities-enable-dos-and-rep"
    ]
  },
  {
    "slug": "w3m-vulnerability-allows-potential-code-execution-4503ddd8",
    "title": "w3m Vulnerability Allows Potential Code Execution",
    "summary": "A flaw in w3m’s HTML parser lets attackers supply crafted files that may crash the program or execute code. The issue arises from improper handling of specific HTML elements, enabling unauthenticated remote code execution and denial of service. Ubuntu recommends installing the patched w3m package from the 22.04 LTS repositories and avoiding untrusted HTML files until updated.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9524-1",
    "publishedAt": "2026-12-03T22:47:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "w3m-vulnerability-allows-potential-code-execution",
      "article-4503ddd8",
      "4503ddd8",
      "w3m-vulnerability-allows-potential-code-execution-7e424e"
    ]
  },
  {
    "slug": "ubuntu-bootstrap-xss-vulnerabilities-fixed-396a199d",
    "title": "Ubuntu Bootstrap XSS Vulnerabilities Fixed",
    "summary": "Bootstrap in Ubuntu 16.04, 18.04, 20.04, and 24.04 LTS fails to sanitize collapse data-parent and tooltip content, enabling attackers to inject malicious scripts. The flaws, CVE-2018-14040 and CVE-2025-1647, allow cross-site scripting that could compromise user sessions or exfiltrate data. Ubuntu has issued security updates; administrators should apply them or upgrade to newer releases to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9523-1",
    "publishedAt": "2026-12-03T22:47:17.000Z",
    "cves": [
      "CVE-2018-14040",
      "CVE-2025-1647"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-bootstrap-xss-vulnerabilities-fixed",
      "article-396a199d",
      "396a199d",
      "ubuntu-bootstrap-xss-vulnerabilities-fixed-7e4252"
    ]
  },
  {
    "slug": "tcpdf-vulnerabilities-cause-regex-denial-of-servic-dc76466a",
    "title": "TCPDF Vulnerabilities Cause Regex Denial of Service",
    "summary": "Multiple CVE-2024-22640, CVE-2024-22641, and CVE-2024-32489 flaws in TCPDF allow attackers to trigger regular expression denial of service by supplying crafted HTML colors, SVG, or syntax. The vulnerabilities affect Ubuntu 14.04 through 22.04 LTS releases and can exhaust CPU resources, potentially disrupting PDF generation services. Ubuntu advises installing the patched TCPDF package and monitoring resource usage to mitigate the denial-of-service risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9522-1",
    "publishedAt": "2026-12-03T22:47:05.000Z",
    "cves": [
      "CVE-2024-22640",
      "CVE-2024-22641",
      "CVE-2024-32489"
    ],
    "additionalSources": [],
    "aliases": [
      "tcpdf-vulnerabilities-cause-regex-denial-of-servic",
      "article-dc76466a",
      "dc76466a",
      "tcpdf-vulnerabilities-cause-regex-denial-of-servic-7e4255",
      "tcpdf-vulnerabilities-cause-regex-denial-of-service"
    ]
  },
  {
    "slug": "swauth-logs-expose-swift-authentication-tokens-07ec2a59",
    "title": "Swauth Logs Expose Swift Authentication Tokens",
    "summary": "A flaw in OpenStack Swift’s Swauth component logs authentication tokens in request URIs, exposing them to potential reuse. The vulnerability allows an attacker to bypass authentication by extracting a token from the log file, potentially granting unauthorized access to Swift storage. Ubuntu recommends applying the latest Swauth update and configuring logging to exclude sensitive data to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9521-1",
    "publishedAt": "2026-12-03T22:46:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "swauth-logs-expose-swift-authentication-tokens",
      "article-07ec2a59",
      "07ec2a59",
      "swauth-logs-expose-swift-authentication-tokens-7e4259"
    ]
  },
  {
    "slug": "oj-json-parser-flaws-enable-code-execution-and-dos-dd7a8a70",
    "title": "Oj JSON Parser Flaws Enable Code Execution and DoS",
    "summary": "Oj’s JSON parser mishandles long keys, large indent values, and deep nesting, causing disclosure, DoS, or code execution, as seen in CVE-2026-54500, CVE-2026-54502, and CVE-2026-54592. The flaws affect Ubuntu 22.04, 24.04, and 26.04 LTS, exposing applications to privilege escalation. Apply the Ubuntu patches for the affected releases and audit code that processes untrusted JSON to mitigate exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9518-1",
    "publishedAt": "2026-12-03T22:46:40.000Z",
    "cves": [
      "CVE-2026-54500",
      "CVE-2026-54502",
      "CVE-2026-54592"
    ],
    "additionalSources": [],
    "aliases": [
      "oj-json-parser-flaws-enable-code-execution-and-dos",
      "article-dd7a8a70",
      "dd7a8a70",
      "oj-json-parser-flaws-enable-code-execution-and-dos-7e42b3"
    ]
  },
  {
    "slug": "orthanc-api-allows-authenticated-arbitrary-file-ov-6f85c7b6",
    "title": "Orthanc API Allows Authenticated Arbitrary File Overwrite",
    "summary": "Orthanc’s API incorrectly restricts file operations, letting authenticated users overwrite arbitrary files or execute code, as seen in CVE-2023-33466. A separate HTTP Basic Authentication flaw, CVE-2025-15581, allows privilege escalation to administrative level, risking full system compromise. Ubuntu has issued patches for all affected releases; administrators should apply them promptly and verify file-system integrity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9517-1",
    "publishedAt": "2026-12-03T22:45:43.000Z",
    "cves": [
      "CVE-2023-33466",
      "CVE-2025-15581"
    ],
    "additionalSources": [],
    "aliases": [
      "orthanc-api-allows-authenticated-arbitrary-file-ov",
      "article-6f85c7b6",
      "6f85c7b6",
      "orthanc-api-allows-authenticated-arbitrary-file-ov-7e42b7",
      "orthanc-api-allows-authenticated-arbitrary-file-overwrite"
    ]
  },
  {
    "slug": "chromeos-dev-channel-updated-to-os-16905-5-0-489ad265",
    "title": "ChromeOS Dev Channel Updated to OS 16905.5.0",
    "summary": "Google released a Dev channel update for ChromeOS and ChromeOS Flex, upgrading the OS to version 16905.5.0 and the browser to 160.0.8195.11. The update includes bug fixes and performance improvements, but no new security vulnerabilities were disclosed. Users on the Dev channel should install the update promptly and report any regressions through the ChromeOS community channels.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/dev-channel-update-for-chromeos.html",
    "publishedAt": "2026-12-03T22:44:55.353Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chromeos-dev-channel-updated-to-os-16905-5-0",
      "article-489ad265",
      "489ad265",
      "chromeos-dev-channel-updated-to-os-16905-5-0-3bf6f8"
    ]
  },
  {
    "slug": "usn-9515-1-json-xs-vulnerability-ffb364aa",
    "title": "USN-9515-1: JSON-XS vulnerability",
    "summary": "It was discovered that JSON-XS incorrectly handled parsing certain JSON data. An attacker could possibly use this issue to cause JSON-XS to crash, resulting in a denial of service, or possibly have another unspecified impact.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9515-1",
    "publishedAt": "2026-12-03T22:43:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9515-1-json-xs-vulnerability",
      "article-ffb364aa",
      "ffb364aa",
      "usn-9515-1-json-xs-vulnerability-7e42bf"
    ]
  },
  {
    "slug": "sentinelone-offers-pqc-readiness-dashboard-473ef98b",
    "title": "SentinelOne Offers PQC Readiness Dashboard",
    "summary": "SentinelOne introduced a Post-Quantum Cryptography (PQC) Readiness dashboard to help customers identify weak encryption in their environments. The dashboard aggregates data from SentinelOne’s hunt queries, highlighting legacy algorithms that are vulnerable to quantum-era attacks. Clients should run the readiness assessment, replace deprecated ciphers, and monitor the dashboard for ongoing compliance.",
    "category": "General",
    "severity": "LOW",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/answering-the-nsa-s-post-quantum-call-how-sentinelone-helps-customers-find-weak-encryption/",
    "publishedAt": "2026-12-03T22:38:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sentinelone-offers-pqc-readiness-dashboard",
      "article-473ef98b",
      "473ef98b",
      "sentinelone-offers-pqc-readiness-dashboard-220ed7"
    ]
  },
  {
    "slug": "usn-9514-1-eventlet-vulnerability-71839103",
    "title": "USN-9514-1: Eventlet vulnerability",
    "summary": "It was discovered that Eventlet incorrectly handled certain requests. An attacker could possibly use this issue to bypass front-end security controls, launch targeted attacks against active site users, and poison web caches.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9514-1",
    "publishedAt": "2026-12-03T22:35:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9514-1-eventlet-vulnerability",
      "article-71839103",
      "71839103",
      "usn-9514-1-eventlet-vulnerability-7e42c2"
    ]
  },
  {
    "slug": "consumer-devices-found-on-ot-and-healthcare-networ-7d1f9cf3",
    "title": "Consumer Devices Found on OT and Healthcare Networks",
    "summary": "A recent study identified tens of thousands of consumer game consoles and smartwatches connected to operational technology and healthcare networks. These devices lack hardened security controls, exposing networks to credential theft, lateral movement, and ransomware deployment, creating new attack vectors for adversaries. Security teams should inventory connected consumer devices, enforce network segmentation, and apply hardening policies to mitigate unauthorized access.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/ics-ot-security/game-consoles-smartwatches-critical-networks",
    "publishedAt": "2026-12-03T22:27:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "consumer-devices-found-on-ot-and-healthcare-networ",
      "article-7d1f9cf3",
      "7d1f9cf3",
      "consumer-devices-found-on-ot-and-healthcare-networ-5deb18",
      "consumer-devices-found-on-ot-and-healthcare-networks"
    ]
  },
  {
    "slug": "cve-2026-144226-incorrect-default-permissions-on-l-7df73393",
    "title": "CVE-2026-144226 - Incorrect default permissions on local data stores in Kiro Crew",
    "summary": "Bulletin ID: 2026-209-AWS Publication Date: 12/03/2026 12:00 PM PST Description: We identified CVE-2026-144226, an issue in Kiro Crew before 0.9.0 on macOS and Linux where local data stores were created with permissions that allowed all local users to read them. Windows is not affected.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-209-aws/",
    "publishedAt": "2026-12-03T22:14:57.000Z",
    "cves": [
      "CVE-2026-144226"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-144226-incorrect-default-permissions-on-l",
      "article-7df73393",
      "7df73393",
      "cve-2026-144226-incorrect-default-permissions-on-l-46d2c3",
      "cve-2026-144226-incorrect-default-permissions-on-local-data-"
    ]
  },
  {
    "slug": "fake-meta-ads-manager-apps-steal-facebook-accounts-7159d0f6",
    "title": "Fake Meta Ads Manager Apps Steal Facebook Accounts",
    "summary": "Apple removed 19 counterfeit Meta Ads Manager apps from the App Store that masqueraded as legitimate tools to harvest Facebook account credentials. The malicious apps used social engineering and embedded credential-stealing code, allowing attackers to access users' Facebook profiles and linked services. Users should delete suspicious Meta-related apps, review account activity, and enable two-factor authentication to protect against credential compromise.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/fake-meta-ads-manager-apps-in-app-store-stole-facebook-accounts/",
    "publishedAt": "2026-12-03T22:14:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-meta-ads-manager-apps-steal-facebook-accounts",
      "article-7159d0f6",
      "7159d0f6",
      "fake-meta-ads-manager-apps-steal-facebook-accounts-587343"
    ]
  },
  {
    "slug": "aws-expands-enterprise-ai-security-features-at-re-2405cf73",
    "title": "AWS Expands Enterprise AI Security Features at Re:Invent",
    "summary": "Amazon Web Services announced new enterprise security features under its Continuum program during the annual AWS Re:Invent conference. The updated capability provides broad enterprise access to specialized artificial intelligence security controls previously restricted to organizations operating within Glasswing or Daybreak frameworks.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cloud-security/aws-ai-agent-security-features-re-invent",
    "publishedAt": "2026-12-03T21:47:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aws-expands-enterprise-ai-security-features-at-re",
      "article-2405cf73",
      "2405cf73",
      "aws-expands-enterprise-ai-security-features-at-re-209bc2",
      "aws-expands-enterprise-ai-security-features-at-re-invent"
    ]
  },
  {
    "slug": "aba-takes-website-offline-amid-ai-powered-attack-e106fb06",
    "title": "ABA Takes Website Offline Amid AI-Powered Attack",
    "summary": "The American Bar Association has taken its website offline in response to an AI-powered malicious activity that disrupted services for over a week. The attack seems to use automated content tools to overwhelm the site, though the exact vector remains unclear. ABA recommends monitoring for similar attacks and ensuring web application firewalls are properly configured.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/american-bar-association-battles-ai-powered-cyberattack/",
    "publishedAt": "2026-12-03T21:39:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aba-takes-website-offline-amid-ai-powered-attack",
      "article-e106fb06",
      "e106fb06",
      "aba-takes-website-offline-amid-ai-powered-attack-3684ca"
    ]
  },
  {
    "slug": "rhsa-2026-107921-critical-kernel-security-update-ebb98e3a",
    "title": "RHSA-2026:107921: Critical: kernel security update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 6 Extended Lifecycle Support - EXTENSION. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107921",
    "publishedAt": "2026-12-03T21:27:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107921-critical-kernel-security-update",
      "article-ebb98e3a",
      "ebb98e3a",
      "rhsa-2026-107921-critical-kernel-security-update-2ee3be"
    ]
  },
  {
    "slug": "uk-bans-ransom-payments-requires-incident-reportin-0db6d06c",
    "title": "UK Bans Ransom Payments, Requires Incident Reporting",
    "summary": "The United Kingdom will become the first nation to test a ban on ransom payments as part of its new cybercrime strategy. The policy also mandates that organizations report ransomware incidents to authorities, aiming to reduce the incentive for attackers. Lawmakers argue the measure will deter extortion and encourage better security practices, though critics warn it may drive attacks underground.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cybersecurity-operations/uk-ban-ransom-payments-mandate-incident-reporting",
    "publishedAt": "2026-12-03T21:23:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-bans-ransom-payments-requires-incident-reportin",
      "article-0db6d06c",
      "0db6d06c",
      "uk-bans-ransom-payments-requires-incident-reportin-1edba5",
      "uk-bans-ransom-payments-requires-incident-reporting"
    ]
  },
  {
    "slug": "rhsa-2026-103508-important-openshift-container-pla-acf0f6dd",
    "title": "RHSA-2026:103508: Important: OpenShift Container Platform 4.18.61 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.18.61 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.18. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:103508",
    "publishedAt": "2026-12-03T21:18:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-103508-important-openshift-container-pla",
      "article-acf0f6dd",
      "acf0f6dd",
      "rhsa-2026-103508-important-openshift-container-pla-2ee1dd",
      "rhsa-2026-103508-important-openshift-container-platform-4-18"
    ]
  },
  {
    "slug": "critical-unauthenticated-rce-in-vbulletin-cve-2026-da8b6fb1",
    "title": "Critical Unauthenticated RCE in vBulletin (CVE-2026-137330) Exploitable via Single Request",
    "summary": "Researchers disclosed CVE-2026-137330, a critical flaw in self-hosted vBulletin forum software. Improper input validation in request handling lets unauthenticated attackers execute PHP or OS commands through a single web request, bypassing registration controls for full remote code execution. Administrators should immediately apply the vendor's latest patch, upgrade, and confirm the vulnerable endpoint is unreachable.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/critical-vbulletin-flaw-lets-attackers-run-commands-without-logging-in/",
    "publishedAt": "2026-12-03T21:04:26.000Z",
    "cves": [
      "CVE-2026-137330"
    ],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/critical-vbulletin2shell-flaw/"
      }
    ],
    "aliases": [
      "critical-unauthenticated-rce-in-vbulletin-cve-2026",
      "article-da8b6fb1",
      "da8b6fb1",
      "critical-unauthenticated-rce-in-vbulletin-cve-2026-299d21",
      "critical-unauthenticated-rce-in-vbulletin-cve-2026-137330-ex"
    ]
  },
  {
    "slug": "1password-breach-originated-from-compromised-githu-d8c89e0c",
    "title": "1Password Breach Originated From Compromised GitHub Account",
    "summary": "1Password suffered a breach that traced back to a compromised GitHub account used to host the password manager’s source code. The incident exposed user credentials stored in the service, potentially affecting millions of customers worldwide. 1Password has issued a patch and urged users to change passwords and enable multi-factor authentication.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/what-we-missed-1password-breached-via-github-account",
    "publishedAt": "2026-12-03T20:50:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "1password-breach-originated-from-compromised-githu",
      "article-d8c89e0c",
      "d8c89e0c",
      "1password-breach-originated-from-compromised-githu-16a3ed",
      "1password-breach-originated-from-compromised-github-account"
    ]
  },
  {
    "slug": "libgphoto2-buffer-overflow-enables-potential-code-0565cf8b",
    "title": "libgphoto2 Buffer Overflow Enables Potential Code Execution",
    "summary": "A stack buffer overflow flaw in libgphoto2 allows a malicious camera or USB device to trigger denial of service or potential arbitrary code execution. The vulnerability arises from improper handling of Sierra protocol responses, leading to memory corruption during camera communication. Ubuntu recommends applying the latest libgphoto2 update or disabling camera access to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9476-1",
    "publishedAt": "2026-12-03T20:47:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "libgphoto2-buffer-overflow-enables-potential-code",
      "article-0565cf8b",
      "0565cf8b",
      "libgphoto2-buffer-overflow-enables-potential-code-7e4e18",
      "libgphoto2-buffer-overflow-enables-potential-code-execution"
    ]
  },
  {
    "slug": "teamviewer-affected-by-multiple-vulnerabilities-ac-be1cd998",
    "title": "TeamViewer Affected by Multiple Vulnerabilities Across Versions",
    "summary": "TeamViewer disclosed vulnerabilities in Full Client, Full Host, Portable, and ITbrain_Backup_Service across Windows, Linux, macOS, and older Windows 7/8 versions. Affected releases precede 15.84 for most products and 26.11.1 for ITbrain_Backup_Service, potentially enabling remote code execution or privilege escalation. Apply the latest TeamViewer updates or upgrade to supported versions to mitigate the risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/teamviewer-security-advisory-av26-1229",
    "publishedAt": "2026-12-03T20:20:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "teamviewer-affected-by-multiple-vulnerabilities-ac",
      "article-be1cd998",
      "be1cd998",
      "teamviewer-affected-by-multiple-vulnerabilities-ac-64a44b",
      "teamviewer-affected-by-multiple-vulnerabilities-across-versi"
    ]
  },
  {
    "slug": "meta-fails-to-block-scam-ads-on-instagram-facebook-03530a6b",
    "title": "Meta Fails to Block Scam Ads on Instagram, Facebook",
    "summary": "European regulators determined that Meta repeatedly failed to shield Instagram and Facebook users from scam advertisements. The assessment indicates that Meta’s ad moderation policies and automated detection systems were insufficient, allowing deceptive campaigns to reach millions of users. Meta has pledged to enhance ad verification and improve user reporting tools, but no immediate remediation steps are publicly disclosed.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/ec-says-meta-likely-broke-law-scam-ads",
    "publishedAt": "2026-12-03T20:18:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "meta-fails-to-block-scam-ads-on-instagram-facebook",
      "article-03530a6b",
      "03530a6b",
      "meta-fails-to-block-scam-ads-on-instagram-facebook-1f9d69"
    ]
  },
  {
    "slug": "fortra-security-advisory-av26-1228-4c005442",
    "title": "Fortra security advisory (AV26-1228)",
    "summary": "Serial number: AV26-1228 Date: December 3, 2026 As of December 2, 2026, Fortra is affected by a vulnerability in the following product: GoAnywhere MFT Prior to 7.10.3 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/fortra-security-advisory-av26-1228",
    "publishedAt": "2026-12-03T20:09:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortra-security-advisory-av26-1228",
      "article-4c005442",
      "4c005442",
      "fortra-security-advisory-av26-1228-1ee3be"
    ]
  },
  {
    "slug": "wiz-releases-tooling-for-post-quantum-cryptography-40b52e4d",
    "title": "Wiz Releases Tooling for Post-Quantum Cryptography Migration",
    "summary": "Wiz released Wiz for PQC Readiness to assist organizations with post-quantum cryptography migration strategies across cloud environments. The solution provides continuous Cryptographic Bill of Materials inventory capabilities alongside Security Graph risk prioritization to identify vulnerable cryptographic assets. Security teams can implement automated guardrails to enforce post-quantum migration standards across enterprise infrastructure.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/wiz-pqc-readiness-cryptographic-agility",
    "publishedAt": "2026-12-03T20:09:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-releases-tooling-for-post-quantum-cryptography",
      "article-40b52e4d",
      "40b52e4d",
      "wiz-releases-tooling-for-post-quantum-cryptography-69c76e",
      "wiz-releases-tooling-for-post-quantum-cryptography-migration"
    ]
  },
  {
    "slug": "linux-kernel-flaw-enables-firewall-rule-bypass-via-5e5743ea",
    "title": "Linux Kernel Flaw Enables Firewall Rule Bypass via IPv6",
    "summary": "A 21-year-old Linux kernel flaw lets remote attackers bypass firewall rules via crafted IPv6 packets. The flaw exploits kernel IPv6 packet handling, enabling unauthenticated attackers to circumvent network filtering, though no public exploit exists. Linux distributions have issued kernel updates; administrators should apply the latest patches or upgrade to supported kernels.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/critical-21-year-old-linux-flaw-lets-hackers-bypass-firewall-rules/",
    "publishedAt": "2026-12-03T19:21:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-flaw-enables-firewall-rule-bypass-via",
      "article-5e5743ea",
      "5e5743ea",
      "linux-kernel-flaw-enables-firewall-rule-bypass-via-55ad88",
      "linux-kernel-flaw-enables-firewall-rule-bypass-via-ipv6"
    ]
  },
  {
    "slug": "agentic-defense-practical-guardrails-and-deception-d22f3140",
    "title": "Agentic Defense: Practical Guardrails and Deception Tactics",
    "summary": "Cisco Talos authors Hazel and Nick Biasini illustrate how to apply agentic defense principles to strengthen security posture. They identify practical guardrails and deception tactics that can be integrated into existing workflows to reduce attack surface and improve detection. Security teams should adopt these strategies as part of a layered defense, ensuring continuous monitoring and user education.",
    "category": "General",
    "severity": "LOW",
    "source": "Cisco Talos",
    "sourceUrl": "https://blog.talosintelligence.com/the-good-chocolate/",
    "publishedAt": "2026-12-03T19:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "agentic-defense-practical-guardrails-and-deception",
      "article-d22f3140",
      "d22f3140",
      "agentic-defense-practical-guardrails-and-deception-4de483",
      "agentic-defense-practical-guardrails-and-deception-tactics"
    ]
  },
  {
    "slug": "mitel-micollab-vulnerability-exploited-in-wild-bef92e13",
    "title": "Mitel MiCollab Vulnerability Exploited in Wild",
    "summary": "Mitel MiCollab and MiVoice Business Solution Virtual Instance are vulnerable to exploitation in the wild. The flaw permits remote attackers to gain unauthorized access or execute code on affected systems, potentially compromising communications. Mitel released advisory MISA-2026-0015; administrators should apply the latest patches or upgrade to versions 10.3.0.19 and R2.1.0.10-3.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/mitel-security-advisory-av26-1227",
    "publishedAt": "2026-12-03T18:43:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mitel-micollab-vulnerability-exploited-in-wild",
      "article-bef92e13",
      "bef92e13",
      "mitel-micollab-vulnerability-exploited-in-wild-69662a"
    ]
  },
  {
    "slug": "qks-names-arctic-wolf-leader-in-ai-soc-automation-c6951519",
    "title": "QKS Names Arctic Wolf Leader in AI SOC Automation",
    "summary": "QKS Group named Arctic Wolf a leader in its Q4 2026 QKS SPARK Matrix for AI SOC Automation, citing advanced security orchestration. The review assessed AI-driven threat detection, incident response automation, and integration with existing SOCs, ranking Arctic Wolf among top performers. Teams can use Arctic Wolf’s platform to accelerate SOC workflows and cut manual investigation time.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/video/why-qks-group-named-arctic-wolf-a-leader-in-ai-soc-automation/",
    "publishedAt": "2026-12-03T18:36:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "qks-names-arctic-wolf-leader-in-ai-soc-automation",
      "article-c6951519",
      "c6951519",
      "qks-names-arctic-wolf-leader-in-ai-soc-automation-ea627e"
    ]
  },
  {
    "slug": "21-year-old-linux-kernel-flaw-cve-2026-139281-enab-92dcd0de",
    "title": "21-Year-Old Linux Kernel Flaw (CVE-2026-139281) Enables Firewall Bypass Without Credentials",
    "summary": "A 21-year-old Linux kernel flaw (CVE-2026-139281) allows remote attackers to bypass stateful firewall rules without authentication. The vulnerability exploits Netfilter connection tracking, enabling crafted IPv6 packets to reach otherwise blocked services. Red Hat rated it Critical (CVSS 9.1); administrators should apply the kernel patch immediately and disable legacy firewall modules as a temporary fix.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-21-year-old-linux-kernel-flaw.html",
    "publishedAt": "2026-12-03T18:23:43.000Z",
    "cves": [
      "CVE-2026-139281"
    ],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/21-year-old-linux-kernel-flaw/"
      }
    ],
    "aliases": [
      "21-year-old-linux-kernel-flaw-cve-2026-139281-enab",
      "article-92dcd0de",
      "92dcd0de",
      "21-year-old-linux-kernel-flaw-cve-2026-139281-enab-394d7c",
      "21-year-old-linux-kernel-flaw-cve-2026-139281-enables-firewa"
    ]
  },
  {
    "slug": "broken-ledger-60-scrambaiters-join-tampa-cybercrim-26d0d59c",
    "title": "Broken Ledger: 60+ Scrambaiters Join Tampa Cybercrime Operation",
    "summary": "Operation Broken Ledger gathered over 60 scrambaiters, hackers, and law enforcement in Tampa for a week to investigate cybercrime networks. Huntress documented lessons learned from coordinating with participants and law enforcement to disrupt cybercriminal activity. The operation demonstrates collaborative efforts between security firms and authorities, highlighting the importance of shared intelligence in combating cybercrime.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/operation-broken-ledger",
    "publishedAt": "2026-12-03T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "broken-ledger-60-scrambaiters-join-tampa-cybercrim",
      "article-26d0d59c",
      "26d0d59c",
      "broken-ledger-60-scrambaiters-join-tampa-cybercrim-312334",
      "broken-ledger-60-scrambaiters-join-tampa-cybercrime-operatio"
    ]
  },
  {
    "slug": "android-17-patch-fixes-no-interaction-flaws-742757f0",
    "title": "Android 17 Patch Fixes No-Interaction Flaws",
    "summary": "Google issued an Android 17 update that fixes three serious flaws enabling code execution without user interaction on affected devices. The vulnerabilities could be triggered remotely via crafted media or network traffic, allowing attackers to elevate privileges on unpatched phones. Security teams should apply the update promptly and verify device compliance to prevent exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/android-17-update-fixes-flaws-that-require-no-user-interaction",
    "publishedAt": "2026-12-03T17:51:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "android-17-patch-fixes-no-interaction-flaws",
      "article-742757f0",
      "742757f0",
      "android-17-patch-fixes-no-interaction-flaws-15580f"
    ]
  },
  {
    "slug": "zero-trust-verify-every-access-request-continuousl-f2458508",
    "title": "Zero Trust: Verify Every Access Request Continuously",
    "summary": "Zero Trust denies implicit trust to users, devices, or applications, requiring verification for every access request. It enforces identity, device health, and contextual checks before granting access, limiting privileges to the minimum necessary and re-evaluating continuously during sessions. Adopting Zero Trust requires micro-segmentation, least-privilege policies, and continuous monitoring to detect and contain lateral movement.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/glossary-uk/what-is-zero-trust/",
    "publishedAt": "2026-12-03T17:48:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zero-trust-verify-every-access-request-continuousl",
      "article-f2458508",
      "f2458508",
      "zero-trust-verify-every-access-request-continuousl-61825b",
      "zero-trust-verify-every-access-request-continuously"
    ]
  },
  {
    "slug": "ai-driven-attacks-target-over-100-firms-463ee571",
    "title": "AI-Driven Attacks Target Over 100 Firms",
    "summary": "ThreatsDay reports that attackers are using AI to harvest stolen credentials and conceal malicious code in unlikely locations. The article highlights 100+ firms impacted, a GPU root exploit, and incidents where security checks were weaponized as bait. Defenders should monitor credential reuse, inspect hidden code paths, and treat security tooling as potential attack vectors.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/threatsday-ai-attacks-hit-100-firms-gpu.html",
    "publishedAt": "2026-12-03T17:45:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-driven-attacks-target-over-100-firms",
      "article-463ee571",
      "463ee571",
      "ai-driven-attacks-target-over-100-firms-337144"
    ]
  },
  {
    "slug": "port-of-rotterdam-investigates-employee-data-theft-46e8121f",
    "title": "Port of Rotterdam Investigates Employee Data Theft",
    "summary": "A cyberattack on the Port of Rotterdam exposed personal data of its employees. Attackers accessed internal systems, compromising employee records such as names, contact details, and employment information, with no financial data disclosed. The port is investigating, has notified affected staff, and is tightening access controls and monitoring for further intrusion.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/rotterdam-port-cyberattack-data",
    "publishedAt": "2026-12-03T17:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "port-of-rotterdam-investigates-employee-data-theft",
      "article-46e8121f",
      "46e8121f",
      "port-of-rotterdam-investigates-employee-data-theft-7854f1"
    ]
  },
  {
    "slug": "codesys-flaw-enables-passwordless-remote-code-exec-74881474",
    "title": "CODESYS Flaw Enables Passwordless Remote Code Execution",
    "summary": "A critical flaw in CODESYS Control allows attackers to execute code on PLCs without authentication. The vulnerability requires only network access to the controller’s online services, enabling remote exploitation without user action. Affected products have fixed versions; operators should apply vendor patches or disable online services to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-codesys-flaw-lets-hackers-take.html",
    "publishedAt": "2026-12-03T17:43:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "codesys-flaw-enables-passwordless-remote-code-exec",
      "article-74881474",
      "74881474",
      "codesys-flaw-enables-passwordless-remote-code-exec-7351f8",
      "codesys-flaw-enables-passwordless-remote-code-execution"
    ]
  },
  {
    "slug": "gta-vi-port-developer-arrested-over-claude-ai-expl-25ba5b2e",
    "title": "GTA VI Port Developer Arrested Over Claude AI Exploit",
    "summary": "A GTA VI PC port developer was arrested after claiming a Claude AI flaw that allegedly granted unlimited access to Claude Opus 5.5. The developer, known as Orkan, said the vulnerability allowed unrestricted use of the AI service, but no independent verification has surfaced. The arrest highlights the importance of verifying AI security claims before public release.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/gta-vi-pc-port-developer-arrested/",
    "publishedAt": "2026-12-03T17:27:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gta-vi-port-developer-arrested-over-claude-ai-expl",
      "article-25ba5b2e",
      "25ba5b2e",
      "gta-vi-port-developer-arrested-over-claude-ai-expl-6c6c1a",
      "gta-vi-port-developer-arrested-over-claude-ai-exploit"
    ]
  },
  {
    "slug": "pypi-packages-exploit-dependencies-to-hide-malware-2b3c942a",
    "title": "PyPI Packages Exploit Dependencies to Hide Malware",
    "summary": "An evolving campaign targeting the Python Package Index uses a technique called DevGating to unlock malware payloads with victim dependencies. The attackers have released eight malicious packages across four waves since September 25, 2026, iterating evasion tactics to bypass detection. Security teams should verify package integrity, employ dependency scanning, and monitor for anomalous imports to mitigate this threat.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/8-malicious-pypi-packages-use-python.html",
    "publishedAt": "2026-12-03T17:24:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pypi-packages-exploit-dependencies-to-hide-malware",
      "article-2b3c942a",
      "2b3c942a",
      "pypi-packages-exploit-dependencies-to-hide-malware-690b86"
    ]
  },
  {
    "slug": "red-hat-issues-perl-text-csv-xs-security-update-a6b44fa6",
    "title": "Red Hat Issues Perl-Text-CSV_XS Security Update",
    "summary": "A flaw in perl-Text-CSV_XS on Red Hat Enterprise Linux 10 has been identified, prompting a vendor-issued security update. Red Hat rates the issue as Important, with a CVSS base score indicating high risk, though no public exploit is known. Apply the latest perl-Text-CSV_XS update via RHEL10 channels to mitigate the vulnerability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107908",
    "publishedAt": "2026-12-03T17:23:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-perl-text-csv-xs-security-update",
      "article-a6b44fa6",
      "a6b44fa6",
      "red-hat-issues-perl-text-csv-xs-security-update-2ee3be"
    ]
  },
  {
    "slug": "red-hat-issues-postgresql-odbc-security-update-6b4f90b1",
    "title": "Red Hat Issues PostgreSQL-ODBC Security Update",
    "summary": "A vulnerability in the postgresql-odbc driver on Red Hat Enterprise Linux 10 has been discovered, leading to a vendor-issued security patch. Red Hat classifies the flaw as Important, assigning a CVSS base score that signals significant exploitation potential, though no active exploit has been reported. Install the latest postgresql-odbc update through RHEL10 update channels to resolve the issue.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107915",
    "publishedAt": "2026-12-03T17:21:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-postgresql-odbc-security-update",
      "article-6b4f90b1",
      "6b4f90b1",
      "red-hat-issues-postgresql-odbc-security-update-2ee3be"
    ]
  },
  {
    "slug": "zero-trust-security-model-explained-78bf9c38",
    "title": "Zero Trust Security Model Explained",
    "summary": "Zero Trust is a cybersecurity approach that denies implicit trust to users, devices, or applications. It requires continuous verification of identity, device health, and context for each access request, limiting permissions to the minimum necessary and re-evaluating throughout sessions. Organizations should adopt Zero Trust principles by implementing identity-centric access controls, continuous monitoring, and least-privilege enforcement to reduce attack surface.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/glossary/zero-trust/",
    "publishedAt": "2026-12-03T17:20:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zero-trust-security-model-explained",
      "article-78bf9c38",
      "78bf9c38",
      "zero-trust-security-model-explained-596adb"
    ]
  },
  {
    "slug": "rhsa-2026-107906-important-perl-http-date-security-78dcaca5",
    "title": "RHSA-2026:107906: Important: perl-HTTP-Date security update",
    "summary": "An update for perl-HTTP-Date is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107906",
    "publishedAt": "2026-12-03T17:18:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107906-important-perl-http-date-security",
      "article-78dcaca5",
      "78dcaca5",
      "rhsa-2026-107906-important-perl-http-date-security-2ee3be",
      "rhsa-2026-107906-important-perl-http-date-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-107907-important-perl-http-date-security-03eb7109",
    "title": "RHSA-2026:107907: Important: perl-HTTP-Date security update",
    "summary": "An update for perl-HTTP-Date is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107907",
    "publishedAt": "2026-12-03T17:16:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107907-important-perl-http-date-security",
      "article-03eb7109",
      "03eb7109",
      "rhsa-2026-107907-important-perl-http-date-security-2ee3be",
      "rhsa-2026-107907-important-perl-http-date-security-update"
    ]
  },
  {
    "slug": "fake-mcp-servers-on-github-target-claude-and-curso-eeacf622",
    "title": "Fake MCP Servers on GitHub Target Claude and Cursor Users with Crypto-Stealing Malware",
    "summary": "Malicious MCP servers on GitHub run a stealer and a clipboard hijacker on Windows the moment an AI coding agent starts them, the application-security firm Apiiro reported last week. The servers pose as tools for the Lighter and Aster crypto exchanges, and a user has to clone one from GitHub and point an agent such as Claude, Cursor, or Cline at it before it runs.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/fake-mcp-servers-on-github-target.html",
    "publishedAt": "2026-12-03T17:04:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-mcp-servers-on-github-target-claude-and-curso",
      "article-eeacf622",
      "eeacf622",
      "fake-mcp-servers-on-github-target-claude-and-curso-6cc8e7",
      "fake-mcp-servers-on-github-target-claude-and-cursor-users-wi"
    ]
  },
  {
    "slug": "socket-zero-automates-rubygems-cve-remediation-9371b1ce",
    "title": "Socket Zero Automates RubyGems CVE Remediation",
    "summary": "Socket Zero launches an automated remediation platform that applies upgrades and targeted patches to address vulnerabilities across software stacks. The solution claims to cover 100% of known, patchable RubyGems CVEs, streamlining patch management for Ruby applications. Users can integrate Socket Zero into CI/CD pipelines to automatically apply the latest patches, reducing manual intervention.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/zero",
    "publishedAt": "2026-12-03T17:01:14.231Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "socket-zero-automates-rubygems-cve-remediation",
      "article-9371b1ce",
      "9371b1ce",
      "socket-zero-automates-rubygems-cve-remediation-579876"
    ]
  },
  {
    "slug": "microsoft-security-highlights-december-2026-update-68c2f863",
    "title": "Microsoft Security Highlights December 2026 Updates",
    "summary": "Microsoft’s December 2026 security blog outlines new features and best practices for endpoint, identity, and security teams, emphasizing operational efficiency. The update highlights enhancements to threat detection, policy management, and integration with Microsoft Defender for Endpoint. Teams should review the guidance and apply recommended configurations to strengthen their security posture.",
    "category": "General",
    "severity": "LOW",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/03/whats-new-in-microsoft-security-december-2026/",
    "publishedAt": "2026-12-03T17:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-security-highlights-december-2026-update",
      "article-68c2f863",
      "68c2f863",
      "microsoft-security-highlights-december-2026-update-177fd5",
      "microsoft-security-highlights-december-2026-updates"
    ]
  },
  {
    "slug": "usn-9474-1-modules-vulnerability-3c9a4c39",
    "title": "USN-9474-1: Modules vulnerability",
    "summary": "It was discovered that Modules did not properly handle certain module names during Bash command completion. A local attacker could possibly use this issue to execute arbitrary commands in the shell of a user who uses command completion. This issue was only addressed in Ubuntu 22.04 LTS, Ubuntu 24.04 LTS, and Ubuntu 26.04 LTS.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9474-1",
    "publishedAt": "2026-12-03T16:53:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9474-1-modules-vulnerability",
      "article-3c9a4c39",
      "3c9a4c39",
      "usn-9474-1-modules-vulnerability-7e4e20"
    ]
  },
  {
    "slug": "foxconn-confirms-server-hack-by-whitearmor-ransomw-ae9c7232",
    "title": "Foxconn Confirms Server Hack by WhiteArmor Ransomware",
    "summary": "Foxconn confirmed a server compromise by the WhiteArmor ransomware group, which has exfiltrated recruitment and employee records. WhiteArmor demands a $15 million ransom, marking a high-profile extortion attempt against a major electronics manufacturer. Foxconn should enforce immediate incident response, isolate affected systems, and apply the latest security patches to mitigate further compromise.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/foxconn-confirms-server-hack-amid-15-million-extortion-attempt/",
    "publishedAt": "2026-12-03T16:51:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "foxconn-confirms-server-hack-by-whitearmor-ransomw",
      "article-ae9c7232",
      "ae9c7232",
      "foxconn-confirms-server-hack-by-whitearmor-ransomw-7426c5",
      "foxconn-confirms-server-hack-by-whitearmor-ransomware"
    ]
  },
  {
    "slug": "rhsa-2026-107909-important-perl-text-csv-xs-securi-6b2beb47",
    "title": "RHSA-2026:107909: Important: perl-Text-CSV_XS security update",
    "summary": "An update for perl-Text-CSV_XS is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107909",
    "publishedAt": "2026-12-03T16:44:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107909-important-perl-text-csv-xs-securi",
      "article-6b2beb47",
      "6b2beb47",
      "rhsa-2026-107909-important-perl-text-csv-xs-securi-2ee3be",
      "rhsa-2026-107909-important-perl-text-csv-xs-security-update"
    ]
  },
  {
    "slug": "isc-internship-experience-and-honeypot-exploration-b1e741ed",
    "title": "ISC Internship Experience and Honeypot Exploration",
    "summary": "The author recounts their first interaction with Dr. Ullrich during an internship discussion at the Internet Storm Center. The narrative highlights the ISC’s extensive publications, skilled handlers, and daily Stormcast, and the author’s deep dive into honeypot data. The experience underscores the value of hands-on honeypot analysis for threat intelligence professionals seeking deeper insight into attacker behaviors.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33568",
    "publishedAt": "2026-12-03T16:26:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-internship-experience-and-honeypot-exploration",
      "article-b1e741ed",
      "b1e741ed",
      "isc-internship-experience-and-honeypot-exploration-57dd81"
    ]
  },
  {
    "slug": "optimizing-soc-efficiency-through-effective-threat-a045fe72",
    "title": "Optimizing SOC Efficiency Through Effective Threat Intelligence Utilization",
    "summary": "Security Operations Centers often fail to realize operational efficiency gains despite consuming high volumes of external threat intelligence data. Security analysts continue to expend significant shift hours manually validating indicators, gathering contextual background, and investigating previously documented threats. Organizations require improved operational integration of threat context to minimize manual indicator checking and recover analyst capacity during investigations.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/reclaiming-soc-capacity-how-to-get-more-value-from-threat-intelligence/",
    "publishedAt": "2026-12-03T16:20:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "optimizing-soc-efficiency-through-effective-threat",
      "article-a045fe72",
      "a045fe72",
      "optimizing-soc-efficiency-through-effective-threat-2f423c",
      "optimizing-soc-efficiency-through-effective-threat-intellige"
    ]
  },
  {
    "slug": "bred-bank-breach-exposes-customer-data-halts-trans-7a6ed556",
    "title": "BRED Bank Breach Exposes Customer Data, Halts Transactions",
    "summary": "A cyberattack on French cooperative bank BRED Banque Populaire exposed customers’ personal and banking information, forcing a temporary suspension of online banking services. The attack exploited an undisclosed vulnerability to gain unauthorized access, compromising sensitive data and disrupting transaction processing. BRED applied security patches, enhanced monitoring, and notified affected customers to review account activity and change credentials.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/france-cyberattack-bred-breach",
    "publishedAt": "2026-12-03T16:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "bred-bank-breach-exposes-customer-data-halts-trans",
      "article-7a6ed556",
      "7a6ed556",
      "bred-bank-breach-exposes-customer-data-halts-trans-2a33b0",
      "bred-bank-breach-exposes-customer-data-halts-transactions"
    ]
  },
  {
    "slug": "red-hat-updates-jboss-apache-http-server-2-4-62-sp-7559babe",
    "title": "Red Hat Updates JBoss Apache HTTP Server 2.4.62 SP8",
    "summary": "Red Hat released a security update for JBoss Core Services Apache HTTP Server 2.4.62 SP8, fixing multiple vulnerabilities exploitable by remote attackers. The update is rated Important, with CVSS base scores for each flaw listed in the CVE references, indicating moderate-to-high risk. Apply the patch via Red Hat’s update channels to prevent exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106968",
    "publishedAt": "2026-12-03T16:06:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-jboss-apache-http-server-2-4-62-sp",
      "article-7559babe",
      "7559babe",
      "red-hat-updates-jboss-apache-http-server-2-4-62-sp-2ee34a",
      "red-hat-updates-jboss-apache-http-server-2-4-62-sp8"
    ]
  },
  {
    "slug": "chinese-espionage-backdoors-exposed-via-github-rep-5304b61c",
    "title": "Chinese Espionage Backdoors Exposed via GitHub Repositories",
    "summary": "A Chinese espionage actor used public GitHub repositories to deploy GitDoor and GraphDoor backdoors, targeting victims in 23 countries. The implants exploit code injection and insecure dependencies, enabling remote persistence and data exfiltration without a publicly assigned CVE. Security teams should audit repository access, monitor for backdoor signatures, and enforce least privilege controls to prevent future implant distribution.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/github-history-exposes-two-years-of-chinese-espionage-orders/",
    "publishedAt": "2026-12-03T16:04:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-espionage-backdoors-exposed-via-github-rep",
      "article-5304b61c",
      "5304b61c",
      "chinese-espionage-backdoors-exposed-via-github-rep-2c6a50",
      "chinese-espionage-backdoors-exposed-via-github-repositories"
    ]
  },
  {
    "slug": "microsoft-copilot-elevation-of-privilege-vulnerabi-0456d525",
    "title": "Microsoft Copilot Elevation of Privilege Vulnerability CVE-2026-118743",
    "summary": "A server-side request forgery in Microsoft Copilot lets an authorized attacker elevate privileges across the network. The flaw manipulates internal request handling, enabling broader access to Copilot services; no public exploit or CVSS score is disclosed. Microsoft assigned CVE-2026-118743 and released a patch in the latest Copilot update; administrators should apply it immediately.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118743",
    "publishedAt": "2026-12-03T16:00:00.000Z",
    "cves": [
      "CVE-2026-118743"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-copilot-elevation-of-privilege-vulnerabi",
      "article-0456d525",
      "0456d525",
      "microsoft-copilot-elevation-of-privilege-vulnerabi-1fe90c",
      "microsoft-copilot-elevation-of-privilege-vulnerability-cve-2"
    ]
  },
  {
    "slug": "azure-api-management-elevation-of-privilege-vulner-28a8060f",
    "title": "Azure API Management Elevation of Privilege Vulnerability CVE-2026-139934",
    "summary": "An incorrect authorization check in Azure API Management lets an unauthorized attacker elevate privileges across the network. The flaw bypasses role-based access controls, potentially granting full API management rights; no public exploit or CVSS score is reported. Microsoft assigned CVE-2026-139934 and released a patch in the latest Azure API Management update; administrators should apply it immediately.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139934",
    "publishedAt": "2026-12-03T16:00:00.000Z",
    "cves": [
      "CVE-2026-139934"
    ],
    "additionalSources": [],
    "aliases": [
      "azure-api-management-elevation-of-privilege-vulner",
      "article-28a8060f",
      "28a8060f",
      "azure-api-management-elevation-of-privilege-vulner-1fcc62",
      "azure-api-management-elevation-of-privilege-vulnerability-cv"
    ]
  },
  {
    "slug": "azure-sap-center-rce-via-authorization-bypass-49e951fc",
    "title": "Azure SAP Center RCE via Authorization Bypass",
    "summary": "A remote code execution flaw (CVE-2026-133300) in Microsoft Azure Center for SAP Solutions lets attackers run arbitrary code by bypassing authorization. The issue arises from improper access control that permits unauthenticated users to invoke privileged API endpoints, enabling full remote code execution. Microsoft has issued an out-of-band patch; apply it immediately and verify authorization logic enforcement.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-133300",
    "publishedAt": "2026-12-03T16:00:00.000Z",
    "cves": [
      "CVE-2026-133300"
    ],
    "additionalSources": [],
    "aliases": [
      "azure-sap-center-rce-via-authorization-bypass",
      "article-49e951fc",
      "49e951fc",
      "azure-sap-center-rce-via-authorization-bypass-1fcf33"
    ]
  },
  {
    "slug": "azure-portal-privilege-escalation-vulnerability-cv-1e6a88c4",
    "title": "Azure Portal Privilege Escalation Vulnerability CVE-2026-69515",
    "summary": "Microsoft disclosed CVE-2026-69515, a flaw in Azure Portal that permits an authorized attacker to elevate privileges across the network. The vulnerability stems from improper input validation, enabling attackers to bypass role checks and gain higher access levels. Microsoft recommends applying the latest Azure Portal patch or updating to the patched image to mitigate the privilege escalation risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-69515",
    "publishedAt": "2026-12-03T16:00:00.000Z",
    "cves": [
      "CVE-2026-69515"
    ],
    "additionalSources": [],
    "aliases": [
      "azure-portal-privilege-escalation-vulnerability-cv",
      "article-1e6a88c4",
      "1e6a88c4",
      "azure-portal-privilege-escalation-vulnerability-cv-745a5f",
      "azure-portal-privilege-escalation-vulnerability-cve-2026-695"
    ]
  },
  {
    "slug": "vbulletin-vulnerability-affects-versions-6-2-2-6-2-ad9e414e",
    "title": "vBulletin Vulnerability Affects Versions 6.2.2-6.2.4",
    "summary": "vBulletin versions prior to 6.2.4 Patch Level 1 are vulnerable to a flaw that could allow remote attackers to execute arbitrary code. The vulnerability, identified as CVE-2026-137330, is mitigated by applying the released security patch for self-hosted vBulletin 6.2.4, 6.2.3, and 6.2.2. Administrators should update immediately to prevent exploitation of the flaw.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/vbulletin-security-advisory-av26-1226",
    "publishedAt": "2026-12-03T15:53:24.000Z",
    "cves": [
      "CVE-2026-137330"
    ],
    "additionalSources": [],
    "aliases": [
      "vbulletin-vulnerability-affects-versions-6-2-2-6-2",
      "article-ad9e414e",
      "ad9e414e",
      "vbulletin-vulnerability-affects-versions-6-2-2-6-2-47e273",
      "vbulletin-vulnerability-affects-versions-6-2-2-6-2-4"
    ]
  },
  {
    "slug": "kamailio-vulnerabilities-cause-denial-of-service-o-f41e60a8",
    "title": "Kamailio Vulnerabilities Cause Denial of Service on Ubuntu",
    "summary": "Multiple CVEs (CVE-2026-39863, CVE-2026-39864, and others) allow remote attackers to trigger denial-of-service conditions in Kamailio on Ubuntu 16.04, 20.04, 22.04, and 24.04 LTS. The flaws stem from improper handling of TCP data, authentication checks, and IMS module messages, leading to application crashes. Apply the official Ubuntu security updates to patch Kamailio and prevent service disruption.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9473-1",
    "publishedAt": "2026-12-03T15:49:04.000Z",
    "cves": [
      "CVE-2026-39863",
      "CVE-2026-39864"
    ],
    "additionalSources": [],
    "aliases": [
      "kamailio-vulnerabilities-cause-denial-of-service-o",
      "article-f41e60a8",
      "f41e60a8",
      "kamailio-vulnerabilities-cause-denial-of-service-o-7e4e23",
      "kamailio-vulnerabilities-cause-denial-of-service-on-ubuntu"
    ]
  },
  {
    "slug": "opentext-operations-agent-vulnerability-affects-ve-ed9b5725",
    "title": "OpenText Operations Agent Vulnerability Affects Version 12.30",
    "summary": "OpenText Operations Agent versions prior to OA 12.30 CHF_OA_251126 contain a flaw that could allow remote attackers to execute arbitrary code and potentially gain system control. The vulnerability, identified as CVE-2026-125924, is mitigated by applying the security update referenced in Support Article 16756117. Administrators should update immediately to close the security gap.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/opentext-security-advisory-av26-1225",
    "publishedAt": "2026-12-03T15:47:18.000Z",
    "cves": [
      "CVE-2026-125924"
    ],
    "additionalSources": [],
    "aliases": [
      "opentext-operations-agent-vulnerability-affects-ve",
      "article-ed9b5725",
      "ed9b5725",
      "opentext-operations-agent-vulnerability-affects-ve-26a4c8",
      "opentext-operations-agent-vulnerability-affects-version-12-3"
    ]
  },
  {
    "slug": "microsoft-365-copilot-zero-click-flaws-exfiltrate-e2067b9c",
    "title": "Microsoft 365 Copilot Zero-Click Flaws Exfiltrate Data",
    "summary": "Microsoft patched three zero-click vulnerabilities in 365 Copilot that could let attackers exfiltrate confidential data without email opening. The flaws, identified by Cato AI Labs as ReLeak, enabled Copilot to retrieve messages, execute embedded instructions, and transmit sensitive information to external servers. Microsoft recommends applying the latest Copilot updates and reviewing security settings to prevent unauthorized data access.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-365-copilot-0-click-flaws/",
    "publishedAt": "2026-12-03T15:32:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-365-copilot-zero-click-flaws-exfiltrate",
      "article-e2067b9c",
      "e2067b9c",
      "microsoft-365-copilot-zero-click-flaws-exfiltrate-108b4d",
      "microsoft-365-copilot-zero-click-flaws-exfiltrate-data"
    ]
  },
  {
    "slug": "wiz-aidr-enhances-ai-estate-runtime-detection-fef3e32a",
    "title": "Wiz AIDR Enhances AI Estate Runtime Detection",
    "summary": "Wiz Research launched Wiz AIDR, a monitoring tool that detects manipulated and rogue AI agents across cloud, SaaS, and agentic endpoints. The tool traces agent activity, providing visibility into compromised resources and enabling rapid investigation before attackers pivot or exfiltrate data. Teams should deploy Wiz AIDR, integrate it with observability stacks, and configure automated response playbooks to mitigate agentic threats.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/wiz-aidr",
    "publishedAt": "2026-12-03T15:27:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-aidr-enhances-ai-estate-runtime-detection",
      "article-fef3e32a",
      "fef3e32a",
      "wiz-aidr-enhances-ai-estate-runtime-detection-b1a34d"
    ]
  },
  {
    "slug": "eu-warns-meta-of-dsa-breach-over-scam-ads-ce46c44a",
    "title": "EU Warns Meta of DSA Breach Over Scam Ads",
    "summary": "The European Commission warned that Meta may have breached the Digital Services Act by allowing millions of deceptive Facebook and Instagram ads. Investigators found the ads generated billions of impressions across the EU, exposing users to potential financial losses. Meta has not yet released a remediation plan, but the Commission urges stricter ad vetting and user protection.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/facebook-instagram-scam-ads/",
    "publishedAt": "2026-12-03T15:16:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "eu-warns-meta-of-dsa-breach-over-scam-ads",
      "article-ce46c44a",
      "ce46c44a",
      "eu-warns-meta-of-dsa-breach-over-scam-ads-13d667"
    ]
  },
  {
    "slug": "uk-cyber-agency-advises-on-encryption-algorithmic-08ed31e6",
    "title": "UK Cyber Agency Advises on Encryption Algorithmic Threat",
    "summary": "The UK National Cyber Security Centre announced a novel threat targeting encryption algorithms currently deployed across active infrastructure. This confirmed threat operates independently from recent theoretical next-generation cryptographic attack vectors published by researchers at Anthropic. Security teams must monitor NCSC technical advisories and review active algorithm deployments to evaluate prospective exposure.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/uk-cryptography-cyber-encryption",
    "publishedAt": "2026-12-03T15:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-cyber-agency-advises-on-encryption-algorithmic",
      "article-08ed31e6",
      "08ed31e6",
      "uk-cyber-agency-advises-on-encryption-algorithmic-c13c7b",
      "uk-cyber-agency-advises-on-encryption-algorithmic-threat"
    ]
  },
  {
    "slug": "red-hat-updates-microshift-4-21-44-security-4bc2d8cc",
    "title": "Red Hat Updates MicroShift 4.21.44 Security",
    "summary": "Red Hat released a security update for its MicroShift 4.21.44 build, fixing multiple vulnerabilities in bundled packages and container images. The fixes address potential privilege escalation or unauthorized code execution within the container runtime, with CVSS base scores listed in the advisory. Apply the MicroShift 4.21.44 update immediately; no work-arounds are provided beyond the patch.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:104055",
    "publishedAt": "2026-12-03T15:10:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-microshift-4-21-44-security",
      "article-4bc2d8cc",
      "4bc2d8cc",
      "red-hat-updates-microshift-4-21-44-security-2ee23f"
    ]
  },
  {
    "slug": "rhsa-2026-106969-important-red-hat-jboss-core-serv-be228b03",
    "title": "RHSA-2026:106969: Important: Red Hat JBoss Core Services Apache HTTP Server 2.4.62 SP8 security update",
    "summary": "Red Hat JBoss Core Services Apache HTTP Server 2.4.62 Service Pack 8 is now available. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106969",
    "publishedAt": "2026-12-03T15:03:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106969-important-red-hat-jboss-core-serv",
      "article-be228b03",
      "be228b03",
      "rhsa-2026-106969-important-red-hat-jboss-core-serv-2ee34a",
      "rhsa-2026-106969-important-red-hat-jboss-core-services-apach"
    ]
  },
  {
    "slug": "rhsa-2026-104057-important-openshift-container-pla-e588bb71",
    "title": "RHSA-2026:104057: Important: OpenShift Container Platform 4.14.79 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.14.79 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.14. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:104057",
    "publishedAt": "2026-12-03T15:02:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-104057-important-openshift-container-pla",
      "article-e588bb71",
      "e588bb71",
      "rhsa-2026-104057-important-openshift-container-pla-2ee23f",
      "rhsa-2026-104057-important-openshift-container-platform-4-14"
    ]
  },
  {
    "slug": "jetbrains-patches-teamcity-cve-2026-136858-enablin-c6831cf3",
    "title": "JetBrains Patches TeamCity CVE-2026-136858 Enabling Build Agent Impersonation",
    "summary": "JetBrains disclosed CVE-2026-136858 in TeamCity, tracked by the Canadian Centre for Cyber Security as advisory AV26-1224. The flaw allows attackers to impersonate build agents, intercept assigned builds, modify artifacts, and inject malicious code without user interaction. JetBrains released fixes in TeamCity versions 2026.3, 2026.2.3, and 2026.1.7; administrators should apply the updates immediately.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1224",
    "publishedAt": "2026-12-03T15:01:38.000Z",
    "cves": [
      "CVE-2026-136858"
    ],
    "additionalSources": [
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/jetbrains-teamcity-vulnerability-exploited-one-day-after-disclosure/"
      }
    ],
    "aliases": [
      "jetbrains-patches-teamcity-cve-2026-136858-enablin",
      "article-c6831cf3",
      "c6831cf3",
      "jetbrains-patches-teamcity-cve-2026-136858-enablin-531898",
      "jetbrains-patches-teamcity-cve-2026-136858-enabling-build-ag"
    ]
  },
  {
    "slug": "attackers-extend-clickfix-into-longer-chains-3b0213f9",
    "title": "Attackers Extend ClickFix Into Longer Chains",
    "summary": "Attackers have evolved ClickFix from a simple script downloader into a multi-stage weapon used for malvertising lures, lateral movement, and remote access trojans. The technique now chains with additional payloads, allowing adversaries to expand foothold after initial compromise. Defenders should monitor for ClickFix signatures, block known malicious domains, and enforce least privilege to limit lateral spread.",
    "category": "General",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/how-attackers-are-adapting-clickfix-into-longer-attack-chains/",
    "publishedAt": "2026-12-03T15:01:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "attackers-extend-clickfix-into-longer-chains",
      "article-3b0213f9",
      "3b0213f9",
      "attackers-extend-clickfix-into-longer-chains-119183"
    ]
  },
  {
    "slug": "ubuntu-addresses-multiple-samba-vulnerabilities-f0339cbc",
    "title": "Ubuntu Addresses Multiple Samba Vulnerabilities",
    "summary": "Ubuntu issued a security notice for Samba 4.17 on 22.04 LTS, covering three CVEs that affect LDAP access control, bad-password logic, and GnuTLS randomness. CVE-2018-14628 permits authenticated users to read deleted object data, CVE-2021-20251 bypasses bad-password lockouts, and CVE-2022-1615 lets local attackers obtain sensitive information via predictable random values. Upgrade Samba to the patched version immediately; no work-arounds exist.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9472-1",
    "publishedAt": "2026-12-03T14:55:10.000Z",
    "cves": [
      "CVE-2018-14628",
      "CVE-2021-20251",
      "CVE-2022-1615"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-addresses-multiple-samba-vulnerabilities",
      "article-f0339cbc",
      "f0339cbc",
      "ubuntu-addresses-multiple-samba-vulnerabilities-7e4e27"
    ]
  },
  {
    "slug": "rhsa-2026-107685-important-tigervnc-security-updat-d0a83647",
    "title": "RHSA-2026:107685: Important: tigervnc security update",
    "summary": "An update for tigervnc is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107685",
    "publishedAt": "2026-12-03T14:48:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107685-important-tigervnc-security-updat",
      "article-d0a83647",
      "d0a83647",
      "rhsa-2026-107685-important-tigervnc-security-updat-2ee3b3",
      "rhsa-2026-107685-important-tigervnc-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-107692-important-dnsmasq-security-update-0cf37931",
    "title": "RHSA-2026:107692: Important: dnsmasq security update",
    "summary": "An update for dnsmasq is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107692",
    "publishedAt": "2026-12-03T14:46:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107692-important-dnsmasq-security-update",
      "article-0cf37931",
      "0cf37931",
      "rhsa-2026-107692-important-dnsmasq-security-update-2ee3b4"
    ]
  },
  {
    "slug": "teamcity-authentication-bypass-exposes-build-secre-45eb3695",
    "title": "TeamCity Authentication Bypass Exposes Build Secrets",
    "summary": "A critical authentication bypass (CVE-2026-136858) in JetBrains TeamCity On-Premises lets unauthenticated attackers impersonate build agents, intercepting pipelines and accessing secrets. The flaw stems from missing agent authentication checks, enabling tampering with build results, injecting malicious artifacts, and exfiltrating confidential data. JetBrains issued a patch; apply it immediately or disable external agent connections to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/teamcity-vulnerability-cve-2026-136858-fixed/",
    "publishedAt": "2026-12-03T14:44:24.000Z",
    "cves": [
      "CVE-2026-136858"
    ],
    "additionalSources": [],
    "aliases": [
      "teamcity-authentication-bypass-exposes-build-secre",
      "article-45eb3695",
      "45eb3695",
      "teamcity-authentication-bypass-exposes-build-secre-64aa37",
      "teamcity-authentication-bypass-exposes-build-secrets"
    ]
  },
  {
    "slug": "china-hackers-hide-attacks-via-hijacked-routers-9aa338d3",
    "title": "China Hackers Hide Attacks via Hijacked Routers",
    "summary": "China-linked threat actors use hijacked routers and proxy servers to obscure attack origins, complicating attribution. The ConfettiMagic study shows traffic routed through compromised devices before reaching targets, masking command and control nodes. Defenders should actively monitor anomalous traffic, block known malicious IPs, and segment networks to limit lateral movement comprehensively.",
    "category": "Nation State",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/china-linked-hackers-routers/",
    "publishedAt": "2026-12-03T14:28:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "china-hackers-hide-attacks-via-hijacked-routers",
      "article-9aa338d3",
      "9aa338d3",
      "china-hackers-hide-attacks-via-hijacked-routers-d3203b"
    ]
  },
  {
    "slug": "fake-gta-vi-launcher-steals-passwords-07ea35ec",
    "title": "Fake GTA VI Launcher Steals Passwords",
    "summary": "A counterfeit GTA VI launcher, GTA6Cloud, delivers malware that harvests saved passwords, browser sessions, and crypto wallet data. The malicious app is distributed via a download page offering ZIP and command-line installers, allowing users to unknowingly run the payload. Defenders should block the GTA6Cloud domain, remove the malware, and enforce multi-factor authentication to mitigate credential theft.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-use-fake-gta-vi-launchers/",
    "publishedAt": "2026-12-03T14:26:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-gta-vi-launcher-steals-passwords",
      "article-07ea35ec",
      "07ea35ec",
      "fake-gta-vi-launcher-steals-passwords-27cb6b"
    ]
  },
  {
    "slug": "device-code-phishing-campaign-registers-rogue-entr-924bfb64",
    "title": "Device-Code Phishing Campaign Registers Rogue Entra ID Devices Across Hundreds of Tenants",
    "summary": "Microsoft Entra ID tenants were compromised by a device-code phishing campaign that registered 468 rogue Windows devices across 305 organizations, creating unauthenticated identities for 326 users. The flaw abuses the device-code flow, enabling attackers to bypass credential checks and gain access to tenant resources. Microsoft recommends auditing device registrations, revoking suspicious devices, and tightening authentication policies.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/device-code-phishing-campaign-plants-rogue-devices-in-305-entra-tenants/",
    "publishedAt": "2026-12-03T14:14:17.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Huntress",
        "sourceUrl": "https://www.huntress.com/blog/device-code-phishing-m365-registrations"
      },
      {
        "source": "Help Net Security",
        "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/microsoft-entra-id-device-code-phishing/"
      }
    ],
    "aliases": [
      "device-code-phishing-campaign-registers-rogue-entr",
      "article-924bfb64",
      "924bfb64",
      "device-code-phishing-campaign-registers-rogue-entr-57bb70",
      "device-code-phishing-campaign-registers-rogue-entra-id-devic"
    ]
  },
  {
    "slug": "lunex-stealer-uses-fake-translate-extension-in-eur-83469948",
    "title": "Lunex Stealer Uses Fake Translate Extension in Europe",
    "summary": "Researchers uncovered a delivery chain that deploys the Lunex stealer via a counterfeit Google Translate extension targeting European hospitality firms. The malware is a heavily obfuscated JScript file that unpacks a PowerShell stager, enabling attackers to execute commands and exfiltrate credentials. Security teams should block the extension, update browser policies, and deploy endpoint detection to isolate the JScript payload.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/lunex-stealer-targets-european.html",
    "publishedAt": "2026-12-03T14:13:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lunex-stealer-uses-fake-translate-extension-in-eur",
      "article-83469948",
      "83469948",
      "lunex-stealer-uses-fake-translate-extension-in-eur-17b7e0",
      "lunex-stealer-uses-fake-translate-extension-in-europe"
    ]
  },
  {
    "slug": "governments-urge-rapid-post-quantum-cryptography-a-4dbe1b17",
    "title": "Governments Urge Rapid Post-Quantum Cryptography Adoption",
    "summary": "The NSA revealed that AI developers privately disclosed cryptographic weaknesses, prompting governments and tech giants to accelerate post-quantum cryptography adoption. Current public-key schemes may become vulnerable to quantum attacks, so stakeholders are urged to transition to PQC standards before exploitation. Organizations should evaluate PQC libraries, adopt algorithms like Kyber or Dilithium, and test compatibility with legacy systems.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/governments-tech-giants-urge-faster-transition-to-post-quantum-cryptography/",
    "publishedAt": "2026-12-03T13:51:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "governments-urge-rapid-post-quantum-cryptography-a",
      "article-4dbe1b17",
      "4dbe1b17",
      "governments-urge-rapid-post-quantum-cryptography-a-1cac71",
      "governments-urge-rapid-post-quantum-cryptography-adoption"
    ]
  },
  {
    "slug": "fake-captcha-triggers-malware-on-windows-and-mac-f5eff887",
    "title": "Fake CAPTCHA Triggers Malware on Windows and Mac",
    "summary": "A social engineering campaign places fake ‘I’m not a robot’ checks on compromised sites to prompt users to execute malicious commands. The technique copies a malicious command to the clipboard, leading users to paste and run it, installing malware on Windows PCs and Macs. Educate users against unexpected clipboard prompts and deploy endpoint protection that blocks unauthorized command execution.",
    "category": "General",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-captcha-checks/",
    "publishedAt": "2026-12-03T13:34:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-captcha-triggers-malware-on-windows-and-mac",
      "article-f5eff887",
      "f5eff887",
      "fake-captcha-triggers-malware-on-windows-and-mac-287f23"
    ]
  },
  {
    "slug": "uk-advances-ransomware-payment-ban-lowers-reportin-7027f10c",
    "title": "UK Advances Ransomware Payment Ban, Lowers Reporting",
    "summary": "The UK government is progressing a ban that prohibits hospitals, schools, councils, and critical infrastructure operators from making ransomware payments. The policy also scales back earlier plans that would have required victims to report ransomware attacks, reducing mandatory disclosure obligations. Stakeholders should review the updated regulations and adjust incident response plans accordingly.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/ransomware-united-kingdom-ban",
    "publishedAt": "2026-12-03T13:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-advances-ransomware-payment-ban-lowers-reportin",
      "article-7027f10c",
      "7027f10c",
      "uk-advances-ransomware-payment-ban-lowers-reportin-3b4184",
      "uk-advances-ransomware-payment-ban-lowers-reporting"
    ]
  },
  {
    "slug": "releak-zero-click-attacks-exfiltrate-microsoft-365-5ef3c5ea",
    "title": "ReLeak Zero-Click Attacks Exfiltrate Microsoft 365 Copilot Data",
    "summary": "Microsoft 365 Copilot suffered three zero-click attacks, ReLeak, that bypassed prompt-injection safeguards to read internal emails. The flaw exploits a logic error in Copilot’s prompt handling, allowing attackers to exfiltrate confidential data without interaction. Microsoft released an update patching the prompt-injection logic; users should apply the latest Copilot update and monitor for anomalous access.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/zero-click-attacks-in-microsoft-365-copilot-enabled-data-theft/",
    "publishedAt": "2026-12-03T13:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "releak-zero-click-attacks-exfiltrate-microsoft-365",
      "article-5ef3c5ea",
      "5ef3c5ea",
      "releak-zero-click-attacks-exfiltrate-microsoft-365-27167f",
      "releak-zero-click-attacks-exfiltrate-microsoft-365-copilot-d"
    ]
  },
  {
    "slug": "industry-pushes-faster-post-quantum-encryption-ado-b388d64d",
    "title": "Industry Pushes Faster Post-Quantum Encryption Adoption",
    "summary": "Tech giants, AI firms, and the NSA are calling for accelerated adoption of post-quantum encryption standards. The shift aims to mitigate future quantum-computing threats that could break current asymmetric algorithms used in secure communications. Security teams should evaluate their cryptographic libraries, plan migration to quantum-resistant algorithms, and monitor vendor guidance for implementation timelines.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/ai/2026/12/tech-giants-and-the-nsa-urge-faster-encryption-upgrades",
    "publishedAt": "2026-12-03T13:26:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "industry-pushes-faster-post-quantum-encryption-ado",
      "article-b388d64d",
      "b388d64d",
      "industry-pushes-faster-post-quantum-encryption-ado-493d47",
      "industry-pushes-faster-post-quantum-encryption-adoption"
    ]
  },
  {
    "slug": "uk-bans-ransomware-payments-for-public-sector-4e7a912b",
    "title": "UK Bans Ransomware Payments for Public Sector",
    "summary": "The UK government has banned paying ransomware demands to actors targeting public sector and critical national infrastructure organizations. The policy seeks to undercut the lucrative business model that fuels ransomware, making these sectors a less attractive target. By positioning the UK as the hardest place to conduct ransomware attacks, the ban reinforces regulatory deterrence for critical infrastructure.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/uk-ransomware-payments-ban/",
    "publishedAt": "2026-12-03T13:15:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-bans-ransomware-payments-for-public-sector",
      "article-4e7a912b",
      "4e7a912b",
      "uk-bans-ransomware-payments-for-public-sector-7cd8ab"
    ]
  },
  {
    "slug": "red-hat-updates-freeradius-on-rhel-9-for-vulnerabi-dd852c65",
    "title": "Red Hat Updates freeradius on RHEL 9 for Vulnerabilities",
    "summary": "Red Hat released a security update for freeradius on RHEL 9, fixing vulnerabilities that could allow unauthorized access. The advisory rates the impact as Important, with CVSS scores linked to CVE references, but no public exploits are known. Red Hat recommends installing the updated freeradius package immediately; no workaround is provided.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107673",
    "publishedAt": "2026-12-03T13:10:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-freeradius-on-rhel-9-for-vulnerabi",
      "article-dd852c65",
      "dd852c65",
      "red-hat-updates-freeradius-on-rhel-9-for-vulnerabi-2ee3b3",
      "red-hat-updates-freeradius-on-rhel-9-for-vulnerabilities"
    ]
  },
  {
    "slug": "red-hat-updates-insights-core-on-rhel-9-8-eus-5d18143a",
    "title": "Red Hat Updates insights-core on RHEL 9.8 EUS",
    "summary": "Red Hat released an update for insights-core on RHEL 9.8 EUS, addressing security and bug issues that could affect system monitoring. The advisory assigns a Moderate impact rating, with CVSS base scores linked to CVE references, but no active exploitation is reported. Users should install the latest insights-core package promptly; no workaround is documented.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107671",
    "publishedAt": "2026-12-03T12:58:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-insights-core-on-rhel-9-8-eus",
      "article-5d18143a",
      "5d18143a",
      "red-hat-updates-insights-core-on-rhel-9-8-eus-2ee3b3"
    ]
  },
  {
    "slug": "red-hat-releases-freeradius-security-update-for-rh-b08568c5",
    "title": "Red Hat Releases Freeradius Security Update for RHEL 10",
    "summary": "Red Hat released a security update for freeradius on RHEL 10, addressing multiple authentication flaws. The update fixes vulnerabilities that could be exploited via crafted requests, potentially enabling privilege escalation or denial of service. Apply the latest freeradius package immediately and verify its integrity with the provided checksum or RPM signature.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107672",
    "publishedAt": "2026-12-03T12:54:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-freeradius-security-update-for-rh",
      "article-b08568c5",
      "b08568c5",
      "red-hat-releases-freeradius-security-update-for-rh-2ee3b3",
      "red-hat-releases-freeradius-security-update-for-rhel-10"
    ]
  },
  {
    "slug": "pcloud-pass-breach-exposes-encrypted-user-vaults-4c568aeb",
    "title": "pCloud Pass Breach Exposes Encrypted User Vaults",
    "summary": "pCloud Pass exposed encrypted copies of users’ vault data, extending beyond the initial disclosure of email addresses. The breach involved unauthorized access to encrypted storage, but pCloud states the data itself was not compromised and no credential theft was reported. pCloud advises customers to monitor activity, change passwords, and review the security advisory for mitigations.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/pcloud-pass-breach-encrypted-vault-data/",
    "publishedAt": "2026-12-03T12:42:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pcloud-pass-breach-exposes-encrypted-user-vaults",
      "article-4c568aeb",
      "4c568aeb",
      "pcloud-pass-breach-exposes-encrypted-user-vaults-2f3f92"
    ]
  },
  {
    "slug": "rhsa-2026-107670-moderate-insights-core-security-b-5cc85b55",
    "title": "RHSA-2026:107670: Moderate: insights-core security, bug fix, and enhancement update",
    "summary": "An update for insights-core is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107670",
    "publishedAt": "2026-12-03T12:38:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107670-moderate-insights-core-security-b",
      "article-5cc85b55",
      "5cc85b55",
      "rhsa-2026-107670-moderate-insights-core-security-b-2ee3b3",
      "rhsa-2026-107670-moderate-insights-core-security-bug-fix-and"
    ]
  },
  {
    "slug": "nsa-urges-immediate-shift-to-post-quantum-cryptogr-bd39f304",
    "title": "NSA Urges Immediate Shift to Post-Quantum Cryptography",
    "summary": "The NSA urged an immediate shift to post-quantum cryptography to protect security systems from quantum computing threats. Existing cryptographic algorithms are vulnerable to quantum attacks, and adversaries are collecting encrypted data to decrypt once quantum capabilities mature. Teams must assess current cryptographic assets, adopt quantum-resistant algorithms, and coordinate with vendors to deploy post-quantum solutions before threats materialize.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/nsa-urging-transition-to-post-quantum-cryptography.html",
    "publishedAt": "2026-12-03T12:25:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nsa-urges-immediate-shift-to-post-quantum-cryptogr",
      "article-bd39f304",
      "bd39f304",
      "nsa-urges-immediate-shift-to-post-quantum-cryptogr-dc6495",
      "nsa-urges-immediate-shift-to-post-quantum-cryptography"
    ]
  },
  {
    "slug": "character-ai-bankruptcy-sale-may-transfer-adult-ch-2220ea9a",
    "title": "Character.AI Bankruptcy Sale May Transfer Adult Chat Histories",
    "summary": "If the court approves Character.AI’s bankruptcy sale, adult chat histories could transfer to the new owner. The transfer would involve private user conversations, raising privacy concerns for individuals who used the platform. Affected users should monitor data-breach notifications and consider changing passwords or disabling chat features until the sale outcome is finalized.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/privacy/2026/12/character-ai-has-a-buyer-and-your-private-chats-could-go-with-it",
    "publishedAt": "2026-12-03T12:25:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "character-ai-bankruptcy-sale-may-transfer-adult-ch",
      "article-2220ea9a",
      "2220ea9a",
      "character-ai-bankruptcy-sale-may-transfer-adult-ch-5c4901",
      "character-ai-bankruptcy-sale-may-transfer-adult-chat-histori"
    ]
  },
  {
    "slug": "airbus-prefers-cso-over-ciso-says-pascal-andrei-4b8f962e",
    "title": "Airbus Prefers CSO Over CISO, Says Pascal Andrei",
    "summary": "Pascal Andrei, Airbus’ chief security officer, said the company’s evolving threat landscape led to replacing the traditional CISO role with a broader CSO position. The CSO model aligns security strategy with business objectives, addressing cyber risks alongside operational and supply-chain challenges. Security teams should assess if a CSO structure better matches their risk appetite and strategic goals.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/ciso-conversations-pascal-andrei-why-airbus-has-a-cso-and-not-a-ciso/",
    "publishedAt": "2026-12-03T12:23:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "airbus-prefers-cso-over-ciso-says-pascal-andrei",
      "article-4b8f962e",
      "4b8f962e",
      "airbus-prefers-cso-over-ciso-says-pascal-andrei-5547e2"
    ]
  },
  {
    "slug": "django4shell-rce-vulnerability-exposed-cd379d3d",
    "title": "Django4Shell RCE Vulnerability Exposed",
    "summary": "A flaw in Django 4.2, identified as CVE-2026-124827, permits remote code execution via crafted HTTP requests. The vulnerability stems from improper validation of template rendering parameters, allowing attackers to inject arbitrary code; a public PoC confirms exploitation. Django has released an immediate patch; administrators should apply the update or deploy the workaround to block exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/django-patches-django4shell-flaw-leading-to-rce/",
    "publishedAt": "2026-12-03T12:13:50.000Z",
    "cves": [
      "CVE-2026-124827"
    ],
    "additionalSources": [],
    "aliases": [
      "django4shell-rce-vulnerability-exposed",
      "article-cd379d3d",
      "cd379d3d",
      "django4shell-rce-vulnerability-exposed-3aed62"
    ]
  },
  {
    "slug": "cloudflare-targets-full-post-quantum-deployment-by-3f7010cb",
    "title": "Cloudflare Targets Full Post-Quantum Deployment by 2027",
    "summary": "Cloudflare announced it will complete its transition to post-quantum cryptography by 2027, accelerating the timeline from the previously planned 2029. The shift follows AI-accelerated research that has shortened the development cycle for quantum-resistant algorithms, prompting the earlier deadline. Cloudflare recommends customers upgrade to the latest TLS 1.3 configuration and monitor for any compatibility issues during the transition.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/project-quantum-leap/",
    "publishedAt": "2026-12-03T12:13:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-targets-full-post-quantum-deployment-by",
      "article-3f7010cb",
      "3f7010cb",
      "cloudflare-targets-full-post-quantum-deployment-by-c2ba34",
      "cloudflare-targets-full-post-quantum-deployment-by-2027"
    ]
  },
  {
    "slug": "imagemagick-vulnerabilities-cause-denial-of-servic-6100bb9a",
    "title": "ImageMagick Vulnerabilities Cause Denial of Service",
    "summary": "ImageMagick 7.1.0-23 on Ubuntu 14.04 and 16.04 contains CVEs that let attackers crash the program with malformed images. The bugs stem from improper memory handling during image decoding and morphology, causing buffer overflows or undefined behavior; no remote code execution is confirmed. Ubuntu has released patches; users should upgrade ImageMagick or apply the vendor’s workaround to prevent crashes.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9469-1",
    "publishedAt": "2026-12-03T12:11:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "imagemagick-vulnerabilities-cause-denial-of-servic",
      "article-6100bb9a",
      "6100bb9a",
      "imagemagick-vulnerabilities-cause-denial-of-servic-7e4e81",
      "imagemagick-vulnerabilities-cause-denial-of-service"
    ]
  },
  {
    "slug": "vtk-gltf-handling-vulnerabilities-enable-arbitrary-c57077ae",
    "title": "VTK GLTF Handling Vulnerabilities Enable Arbitrary Code Execution",
    "summary": "VTK incorrectly processes GLTF files, creating buffer overflow and use-after-free conditions that could allow attackers to crash the application or execute arbitrary code. The vulnerabilities are identified as CVE-2025-57106, CVE-2025-57107, CVE-2025-57108, and CVE-2025-57109, with no public exploit evidence reported yet. Users should upgrade to the latest VTK release that patches these CVEs; no workaround is documented.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9470-1",
    "publishedAt": "2026-12-03T12:09:33.000Z",
    "cves": [
      "CVE-2025-57106",
      "CVE-2025-57107",
      "CVE-2025-57108",
      "CVE-2025-57109"
    ],
    "additionalSources": [],
    "aliases": [
      "vtk-gltf-handling-vulnerabilities-enable-arbitrary",
      "article-c57077ae",
      "c57077ae",
      "vtk-gltf-handling-vulnerabilities-enable-arbitrary-7e4e2f",
      "vtk-gltf-handling-vulnerabilities-enable-arbitrary-code-exec"
    ]
  },
  {
    "slug": "uk-government-discloses-secret-technical-capabilit-94b1e508",
    "title": "UK Government Discloses Secret Technical Capability Notice to Apple",
    "summary": "The UK Investigatory Powers Tribunal ruled that the government must disclose secret orders issued to Apple under the Investigatory Powers Act 2016. The statutory Technical Capability Notice under Section 253 mandates technology providers to modify platform services to facilitate legal interception capabilities. Security administrators and privacy officers should review statutory compliance obligations governing technology services operating within the UK jurisdiction.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/uk-forced-to-admit-it-served-apple-with-a-secret-decryption-order.html",
    "publishedAt": "2026-12-03T12:07:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-government-discloses-secret-technical-capabilit",
      "article-94b1e508",
      "94b1e508",
      "uk-government-discloses-secret-technical-capabilit-75c20b",
      "uk-government-discloses-secret-technical-capability-notice-t"
    ]
  }
];
