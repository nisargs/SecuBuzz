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
    "slug": "grafana-privilege-escalation-via-pending-invitatio-bc361995",
    "title": "Grafana Privilege Escalation via Pending Invitations",
    "summary": "Grafana Enterprise and OSS versions before 12.4.17, 13.0.15, 13.1.12, 13.2.8, 13.3.3, and 12.3.11 contain a privilege-escalation flaw via pending organization invitations during user signup. The flaw lets unauthenticated actors gain elevated rights, exposing dashboards and data, and no public exploit is known. Apply the vendor’s patch or disable pending invitations to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/grafana-security-advisory-av26-1252",
    "publishedAt": "2026-12-09T19:29:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "grafana-privilege-escalation-via-pending-invitatio",
      "article-bc361995",
      "bc361995",
      "grafana-privilege-escalation-via-pending-invitatio-1ec5d8",
      "grafana-privilege-escalation-via-pending-invitations"
    ]
  },
  {
    "slug": "fortra-dcs-enables-macro-execution-during-attachme-28887575",
    "title": "Fortra DCS Enables Macro Execution During Attachment Protection",
    "summary": "Fortra DCS for Windows before 7.1 contains a flaw that allows Office macros to run during attachment password-protection processing. The flaw enables unauthenticated users to execute arbitrary code via crafted attachments, potentially compromising the host, and no public exploit is known. Apply the 7.1 update or disable macro execution in attachment handling to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/fortra-security-advisory-av26-1251",
    "publishedAt": "2026-12-09T19:24:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortra-dcs-enables-macro-execution-during-attachme",
      "article-28887575",
      "28887575",
      "fortra-dcs-enables-macro-execution-during-attachme-1ee3be",
      "fortra-dcs-enables-macro-execution-during-attachment-protect"
    ]
  },
  {
    "slug": "mongodb-security-advisory-av26-1245-8c229224",
    "title": "MongoDB security advisory (AV26-1245)",
    "summary": "Serial number: AV26-1245 Date: December 9, 2026 As of December 8, 2026, MongoDB is affected by vulnerabilities in the following product: MongoDB Server Prior to 7.0.50 Prior to 8.0.40 Prior to 8.3.18 Prior to 9.0.9 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/mongodb-security-advisory-av26-1245",
    "publishedAt": "2026-12-09T18:39:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mongodb-security-advisory-av26-1245",
      "article-8c229224",
      "8c229224",
      "mongodb-security-advisory-av26-1245-399fb6"
    ]
  },
  {
    "slug": "watchguard-security-advisory-av26-1244-497440c2",
    "title": "WatchGuard security advisory (AV26-1244)",
    "summary": "Serial number: AV26-1244 Date: December 9, 2026 As of December 8, 2026, WatchGuard is affected by vulnerabilities in the following products: Fireware OS Prior to 12.12.5 Prior to 12.5.23 Prior to 2026.5 WatchGuard System Manager Prior to 2026.5 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/watchguard-security-advisory-av26-1244",
    "publishedAt": "2026-12-09T18:32:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "watchguard-security-advisory-av26-1244",
      "article-497440c2",
      "497440c2",
      "watchguard-security-advisory-av26-1244-3353fc"
    ]
  },
  {
    "slug": "cloudflare-graphql-api-threat-hunting-guide-5f273400",
    "title": "Cloudflare GraphQL API Threat Hunting Guide",
    "summary": "Cloudflare’s GraphQL Analytics API exposes origin-direct traffic, revealing attacks that bypass a Web Application Firewall like NemesIIS. The guide advises closing any direct IP or port access gaps so the WAF forwards all traffic before querying the GraphQL dataset. Security teams should run the sample queries to detect anomalous patterns, validate WAF coverage, and apply firewall rule updates.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33594",
    "publishedAt": "2026-12-09T18:12:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-graphql-api-threat-hunting-guide",
      "article-5f273400",
      "5f273400",
      "cloudflare-graphql-api-threat-hunting-guide-57dd82"
    ]
  },
  {
    "slug": "usn-9753-1-cups-vulnerabilities-a9bc05d7",
    "title": "USN-9753-1: CUPS vulnerabilities",
    "summary": "This update also prevents print filters from setting Foomatic PPD keywords. (CVE-2026-34980) Tomer Fichman discovered that CUPS incorrectly handled negative job- password-supported values. This update disables support for job ticket comments by default. (CVE-2026-107655) It was discovered that CUPS did not properly handle job submission timeouts while a Send-Document request was in progress.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9753-1",
    "publishedAt": "2026-12-09T17:45:59.000Z",
    "cves": [
      "CVE-2026-34980",
      "CVE-2026-107655",
      "CVE-2026-27447",
      "CVE-2026-34978",
      "CVE-2026-34979",
      "CVE-2026-39314",
      "CVE-2026-39316",
      "CVE-2026-41079",
      "CVE-2026-55453",
      "CVE-2026-55480",
      "CVE-2026-61702",
      "CVE-2026-87875",
      "CVE-2026-105326",
      "CVE-2026-107885",
      "CVE-2026-107886",
      "CVE-2026-107888",
      "CVE-2026-107890",
      "CVE-2026-118978"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9753-1-cups-vulnerabilities",
      "article-a9bc05d7",
      "a9bc05d7",
      "usn-9753-1-cups-vulnerabilities-7e24c6"
    ]
  },
  {
    "slug": "agentic-ai-accelerates-healthcare-threats-5550fd31",
    "title": "Agentic AI Accelerates Healthcare Threats",
    "summary": "Adversaries now employ agentic AI to target healthcare systems at machine speed, enabling rapid exploitation of clinical AI workflows. The technique leverages automated prompt injection, increasing the likelihood of unauthorized access to patient records and disrupting care delivery. Security teams should harden AI models, enforce strict data-access controls, and monitor for anomalous inference patterns to close the defensive window.",
    "category": "General",
    "severity": "LOW",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/agentic-ai-healthcare-landscape/",
    "publishedAt": "2026-12-09T17:40:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "agentic-ai-accelerates-healthcare-threats",
      "article-5550fd31",
      "5550fd31",
      "agentic-ai-accelerates-healthcare-threats-1a0cd4"
    ]
  },
  {
    "slug": "bank-data-stolen-before-extortion-threat-7a9fa3be",
    "title": "Bank Data Stolen Before Extortion Threat",
    "summary": "Hackers stole Social Security numbers and account details from International Bank of Commerce customers during a November incident. The breach exposed sensitive personal data, potentially enabling identity theft and financial fraud, though no exploitation of a specific vulnerability was disclosed. The bank has not released a patch but has notified affected customers and is investigating the intrusion source.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/texas-bank-cyberattack-ransomware",
    "publishedAt": "2026-12-09T17:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "bank-data-stolen-before-extortion-threat",
      "article-7a9fa3be",
      "7a9fa3be",
      "bank-data-stolen-before-extortion-threat-5dfc2a"
    ]
  },
  {
    "slug": "russia-linked-caspian-raven-hackers-target-36-enti-476339b5",
    "title": "Russia-Linked Caspian Raven Hackers Target 36 Entities in Cyber Espionage Campaign",
    "summary": "Cybersecurity researchers have disclosed details of a cyber espionage campaign targeting energy, defense, government, and aviation organizations across Central Asia and the Caucasus. The activity, tracked by Check Point Research (CPR) under the moniker Caspian Raven, is assessed to be a Russian state-aligned operation targeting Kazakhstan, Uzbekistan, Armenia, Azerbaijan, Georgia, and Türkiye.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/russia-linked-caspian-raven-hackers.html",
    "publishedAt": "2026-12-09T17:28:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "russia-linked-caspian-raven-hackers-target-36-enti",
      "article-476339b5",
      "476339b5",
      "russia-linked-caspian-raven-hackers-target-36-enti-4fbd48",
      "russia-linked-caspian-raven-hackers-target-36-entities-in-cy"
    ]
  },
  {
    "slug": "12-years-of-the-github-security-bug-bounty-program-55f5922c",
    "title": "12 years of the GitHub Security Bug Bounty program",
    "summary": "2026 was a year of change for our bug bounty program. From our highest bounty ever to a restructured program built around the researchers we work with most, here's a look back at what we accomplished together.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/security/2026-12-10-12-years-of-the-github-security-bug-bounty-program/",
    "publishedAt": "2026-12-09T17:01:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "12-years-of-the-github-security-bug-bounty-program",
      "article-55f5922c",
      "55f5922c",
      "12-years-of-the-github-security-bug-bounty-program-77d24f"
    ]
  },
  {
    "slug": "dolos-ai-attack-conceals-malicious-code-in-images-843c9d82",
    "title": "Dolos AI Attack Conceals Malicious Code in Images",
    "summary": "The Dolos threat uses steganography to embed malicious instructions within image files, targeting AI agents. This obfuscated prompt-injection vector can bypass conventional input validation, enabling attackers to alter AI behavior without detection. Defenders should implement image sanitization, monitor for anomalous model outputs, and enforce strict input-validation policies to mitigate the risk.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/dolos-ai-attack-malicious-instructions-images",
    "publishedAt": "2026-12-09T16:58:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "dolos-ai-attack-conceals-malicious-code-in-images",
      "article-843c9d82",
      "843c9d82",
      "dolos-ai-attack-conceals-malicious-code-in-images-35337a"
    ]
  },
  {
    "slug": "chrome-update-addresses-six-critical-vulnerabiliti-a117c0bc",
    "title": "Chrome Update Addresses Six Critical Vulnerabilities",
    "summary": "Google released a December 8 Chrome update that incorporates 273 security fixes, including six flaws rated as critical. The critical issues, though not publicly exploited at the time, could have enabled remote code execution or privilege escalation if left unpatched. Users are advised to install the latest Chrome version immediately to mitigate potential risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/chrome-update-fixes-six-critical-vulnerabilities",
    "publishedAt": "2026-12-09T16:33:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-update-addresses-six-critical-vulnerabiliti",
      "article-a117c0bc",
      "a117c0bc",
      "chrome-update-addresses-six-critical-vulnerabiliti-7b137f",
      "chrome-update-addresses-six-critical-vulnerabilities"
    ]
  },
  {
    "slug": "old-glibc-flaws-enable-privilege-escalation-code-e-328acc80",
    "title": "Old glibc Flaws Enable Privilege Escalation, Code Execution",
    "summary": "Four long-standing glibc vulnerabilities, including CVE-2026-136270, allow local attackers to gain elevated privileges or execute code with application permissions on Linux systems. The flaws stem from improper handling of legacy glibc functions, enabling attackers to bypass security checks in affected applications. Linux distributions have released patches; administrators should update glibc to the latest version and audit systems for legacy usage.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/26-year-old-linux-glibc-security-flaws/",
    "publishedAt": "2026-12-09T16:19:47.000Z",
    "cves": [
      "CVE-2026-136270"
    ],
    "additionalSources": [],
    "aliases": [
      "old-glibc-flaws-enable-privilege-escalation-code-e",
      "article-328acc80",
      "328acc80",
      "old-glibc-flaws-enable-privilege-escalation-code-e-d34200",
      "old-glibc-flaws-enable-privilege-escalation-code-execution"
    ]
  },
  {
    "slug": "microsoft-net-framework-vulnerability-cve-2026-142-f1731cf0",
    "title": "Microsoft .NET Framework Vulnerability CVE-2026-142748",
    "summary": "CVE-2026-142748 exposes a critical flaw in Microsoft .NET Framework and ASP.NET on IIS, enabling attackers to exploit memory handling errors. The vulnerability allows unauthenticated remote code execution via crafted request headers, posing high risk to web services. Microsoft released a patch in its December 8 advisory; administrators should apply it immediately and monitor IIS logs.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748",
    "publishedAt": "2026-12-09T16:00:36.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-net-framework-vulnerability-cve-2026-142",
      "article-f1731cf0",
      "f1731cf0",
      "microsoft-net-framework-vulnerability-cve-2026-142-215508",
      "microsoft-net-framework-vulnerability-cve-2026-142748"
    ]
  },
  {
    "slug": "cisco-secure-email-gateway-allows-root-code-inject-ca154162",
    "title": "Cisco Secure Email Gateway Allows Root Code Injection",
    "summary": "A code injection flaw in Cisco AsyncOS’s Anti-Spam engine lets unauthenticated attackers embed malicious SMTP headers, executing arbitrary commands with root privileges. The issue stems from inadequate header parsing, allowing crafted emails to bypass validation and trigger the injection. Cisco released a patch; administrators should apply it immediately and consider disabling legacy header processing temporarily.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cisco PSIRT",
    "sourceUrl": "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-esa-code-inj-8zUTerfW?vs_f=Cisco+Security+Advisory%26vs_cat%3DSecurity+Intelligence%26vs_type%3DRSS%26vs_p%3DCisco+Secure+Email+Gateway+Code+Injection+Vulnerability%26vs_k%3D1",
    "publishedAt": "2026-12-09T16:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisco-secure-email-gateway-allows-root-code-inject",
      "article-ca154162",
      "ca154162",
      "cisco-secure-email-gateway-allows-root-code-inject-4cb62a",
      "cisco-secure-email-gateway-allows-root-code-injection"
    ]
  },
  {
    "slug": "iis2bleed-exploits-asp-net-keys-enables-rce-36ff4e59",
    "title": "IIS2Bleed Exploits ASP.NET Keys, Enables RCE",
    "summary": "IIS2Bleed (CVE-2026-145705) lets unauthenticated attackers read server memory on Windows IIS, exposing ASP.NET cryptographic keys. In certain IIS/ASP.NET setups, the flaw can trigger remote code execution, granting attackers full control of the web server. Microsoft released a patch; administrators should apply it immediately and ensure ASP.NET keys are not exposed in memory dumps.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/windows-iis2bleed-flaw-lets-hackers-steal-aspnet-keys-gain-rce/",
    "publishedAt": "2026-12-09T15:52:58.000Z",
    "cves": [
      "CVE-2026-145705"
    ],
    "additionalSources": [],
    "aliases": [
      "iis2bleed-exploits-asp-net-keys-enables-rce",
      "article-36ff4e59",
      "36ff4e59",
      "iis2bleed-exploits-asp-net-keys-enables-rce-3b43ec"
    ]
  },
  {
    "slug": "linux-bug-enables-sandbox-escape-in-claude-cowork-6bd5154f",
    "title": "Linux Bug Enables Sandbox Escape in Claude Cowork",
    "summary": "Your AI agent can be just as useful to an attacker as it is to you, allowing them to quietly run code on your machine while you're not looking.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/linux-bug-sandbox-escape-claude-cowork",
    "publishedAt": "2026-12-09T15:41:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "linux-bug-enables-sandbox-escape-in-claude-cowork",
      "article-6bd5154f",
      "6bd5154f",
      "linux-bug-enables-sandbox-escape-in-claude-cowork-558e07"
    ]
  },
  {
    "slug": "microsoft-iis-vulnerability-cve-2026-142748-enable-1bebe4d8",
    "title": "Microsoft IIS Vulnerability CVE-2026-142748 Enables Wormable RCE",
    "summary": "A full remote code execution flaw in Microsoft IIS, identified as CVE-2026-142748, has been publicly disclosed and is actively exploitable. The vulnerability allows attackers to execute arbitrary code with system privileges, and its simplicity enables wormable propagation across unpatched servers. Microsoft has released an out-of-band patch; administrators should apply the update immediately and monitor for suspicious activity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33592",
    "publishedAt": "2026-12-09T15:34:03.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-iis-vulnerability-cve-2026-142748-enable",
      "article-1bebe4d8",
      "1bebe4d8",
      "microsoft-iis-vulnerability-cve-2026-142748-enable-57dd82",
      "microsoft-iis-vulnerability-cve-2026-142748-enables-wormable"
    ]
  },
  {
    "slug": "2026-social-engineering-reveals-identity-verificat-aa6e2dbe",
    "title": "2026 Social Engineering Reveals Identity Verification Weaknesses",
    "summary": "Social engineering incidents in 2026 exposed significant gaps in employee identity verification, including IT support impersonation and fraudulent recruitment. Specops Software analyzed these attacks, highlighting that weak onboarding procedures and inadequate account recovery controls enable credential misuse. Organizations should review and tighten onboarding workflows, enforce multi-factor authentication, and update recovery policies to mitigate future social engineering threats.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/what-social-engineering-attacks-in-2026-taught-us-about-identity-security/",
    "publishedAt": "2026-12-09T15:01:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "2026-social-engineering-reveals-identity-verificat",
      "article-aa6e2dbe",
      "aa6e2dbe",
      "2026-social-engineering-reveals-identity-verificat-4985d8",
      "2026-social-engineering-reveals-identity-verification-weakne"
    ]
  },
  {
    "slug": "glibc-26-year-flaw-enables-local-privilege-escalat-e25433e3",
    "title": "Glibc 26-Year Flaw Enables Local Privilege Escalation",
    "summary": "A 26-year-old flaw in glibc allows local attackers to elevate privileges via setuid programs on Ubuntu and Debian. Tracked as CVE-2026-136270 with CVSS 7.8, the flaw affects glibc 2.2-2.39 and allows local privilege escalation via setuid binaries. Red Hat and other vendors have released patched glibc packages; users should update to the latest version to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/26-year-old-glibc-flaw-could-let-local.html",
    "publishedAt": "2026-12-09T14:54:01.000Z",
    "cves": [
      "CVE-2026-136270"
    ],
    "additionalSources": [],
    "aliases": [
      "glibc-26-year-flaw-enables-local-privilege-escalat",
      "article-e25433e3",
      "e25433e3",
      "glibc-26-year-flaw-enables-local-privilege-escalat-2262aa",
      "glibc-26-year-flaw-enables-local-privilege-escalation"
    ]
  },
  {
    "slug": "fortinet-vulnerabilities-enable-remote-code-execut-3d484d29",
    "title": "Fortinet Vulnerabilities Enable Remote Code Execution",
    "summary": "Two critical Fortinet vulnerabilities allow remote attackers to execute code on FortiAnalyzer and FortiManager appliances without authentication. Censys identified publicly 3,065 exposed hosts, with roughly half exposing the vulnerable TCP ports, indicating widespread risk. Fortinet has released patches for the flaws; administrators should apply the updates immediately to prevent exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-fortinet-vulnerabilities/",
    "publishedAt": "2026-12-09T14:52:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortinet-vulnerabilities-enable-remote-code-execut",
      "article-3d484d29",
      "3d484d29",
      "fortinet-vulnerabilities-enable-remote-code-execut-1732c5",
      "fortinet-vulnerabilities-enable-remote-code-execution"
    ]
  },
  {
    "slug": "bedrock-data-launches-post-quantum-readiness-in-ar-125c9fa9",
    "title": "Bedrock Data Launches Post-Quantum Readiness in ArgusAI",
    "summary": "Bedrock Data introduced readiness features in its ArgusAI platform, targeting AI agents that rely on classical cryptography. The Agent DLP component enforces prevention, stopping AI agents from integrating services that use quantum-vulnerable encryption, thereby reducing data exposure risk. Security teams should adopt metadata lake to map data sensitivity and lineage, and apply DLP rules to secure AI workflows during migration.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/bedrock-data-metadata-lake/",
    "publishedAt": "2026-12-09T14:46:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "bedrock-data-launches-post-quantum-readiness-in-ar",
      "article-125c9fa9",
      "125c9fa9",
      "bedrock-data-launches-post-quantum-readiness-in-ar-1109be",
      "bedrock-data-launches-post-quantum-readiness-in-argusai"
    ]
  },
  {
    "slug": "wiz-launches-vulnerability-intel-exchange-with-ope-2d35a92d",
    "title": "Wiz Launches Vulnerability Intel Exchange with OpenVEX",
    "summary": "Wiz has introduced the Vulnerability Intel Exchange, a platform that aggregates vendor-reported vulnerability data using the OpenVEX format. The exchange automatically applies verified vulnerability information across all shared customers, ensuring accurate impact assessments for affected products. Customers can subscribe to receive real-time updates and integrate the data into their own security workflows.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/wiz-openvex",
    "publishedAt": "2026-12-09T14:42:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-launches-vulnerability-intel-exchange-with-ope",
      "article-2d35a92d",
      "2d35a92d",
      "wiz-launches-vulnerability-intel-exchange-with-ope-e12e77",
      "wiz-launches-vulnerability-intel-exchange-with-openvex"
    ]
  },
  {
    "slug": "woolworths-halts-shopping-after-second-data-breach-34f3c260",
    "title": "Woolworths Halts Shopping After Second Data Breach",
    "summary": "Woolworths shut down its loyalty program after a second cyberattack exposed a customer database containing roughly 14 million Australian records. The compromised data included names, addresses, emails, phone numbers, loyalty card numbers, credit card details, and bank information, posing identity-theft risk. Security teams should enforce multi-factor authentication, conduct a forensic investigation, and notify affected customers while applying patches to systems.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/woolworths-data-breach-online-shopping/",
    "publishedAt": "2026-12-09T14:42:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "woolworths-halts-shopping-after-second-data-breach",
      "article-34f3c260",
      "34f3c260",
      "woolworths-halts-shopping-after-second-data-breach-6bcf33"
    ]
  },
  {
    "slug": "emperador-ransomware-disables-30-vendors-security-986a3782",
    "title": "Emperador Ransomware Disables 30 Vendors' Security Software",
    "summary": "Emperador ransomware operators deploy a Windows utility named SystemKiller to terminate endpoint protection from 30 vendors before encrypting victim files. SystemKiller exploits a Microsoft-signed driver to bypass security controls, enabling the malware to operate undetected during encryption. Security teams should update endpoint protection signatures, disable the vulnerable driver, and monitor for SystemKiller activity to prevent compromise.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/emperador-ransomware-uses-systemkiller/",
    "publishedAt": "2026-12-09T14:39:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "emperador-ransomware-disables-30-vendors-security",
      "article-986a3782",
      "986a3782",
      "emperador-ransomware-disables-30-vendors-security-2ef049",
      "emperador-ransomware-disables-30-vendors-security-software"
    ]
  },
  {
    "slug": "zenity-adds-sandbox-for-ai-agent-skill-testing-c928ed31",
    "title": "Zenity Adds Sandbox for AI Agent Skill Testing",
    "summary": "Zenity expanded its AI agent security platform by adding a Detonation Chamber sandbox to evaluate AI skills before deployment. The sandbox detects malicious or vulnerable behaviors, preventing installation of unsafe AI packages and reducing supply-chain risk. Organizations can enable the sandbox and updated Software Package Protection to safely integrate AI agents into their environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/zenity-detonation-chamber/",
    "publishedAt": "2026-12-09T14:38:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zenity-adds-sandbox-for-ai-agent-skill-testing",
      "article-c928ed31",
      "c928ed31",
      "zenity-adds-sandbox-for-ai-agent-skill-testing-1db6dd"
    ]
  },
  {
    "slug": "nemesiis-cve-2026-142748-exploited-on-iis-servers-af9208e6",
    "title": "NemesIIS CVE-2026-142748 Exploited on IIS Servers",
    "summary": "Huntress reports active exploitation of NemesIIS (CVE-2026-142748) on IIS servers running ASP.NET, enabling remote code execution. The flaw allows unauthenticated attackers to run arbitrary code with a CVSS score of 9.8, and public PoC exploits exist. Microsoft released an out-of-band patch; administrators should apply it immediately or disable the vulnerable IIS modules to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/nemesiis-exploitation-iis-aspnet",
    "publishedAt": "2026-12-09T14:30:00.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-cve-2026-142748-exploited-on-iis-servers",
      "article-af9208e6",
      "af9208e6",
      "nemesiis-cve-2026-142748-exploited-on-iis-servers-568147"
    ]
  },
  {
    "slug": "researchers-trace-hasanbroker-to-bosnian-individua-416977ad",
    "title": "Researchers Trace HasanBroker to Bosnian Individual via Telegram",
    "summary": "Researchers linked HasanBroker, operator of stolen-data forum Breached.st, to a Bosnian individual in Bosnia and Herzegovina via a Telegram handle. The investigation traced the handle to TikTok, Instagram, and other platforms, establishing a private-sector attribution and providing context for the forum's operational footprint. No remediation is required; the findings do not affect system security or vendor patches.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hasanbrokers-hidden-identity/",
    "publishedAt": "2026-12-09T14:28:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "researchers-trace-hasanbroker-to-bosnian-individua",
      "article-416977ad",
      "416977ad",
      "researchers-trace-hasanbroker-to-bosnian-individua-7abed4",
      "researchers-trace-hasanbroker-to-bosnian-individual-via-tele"
    ]
  },
  {
    "slug": "turntag-malware-alters-safety-settings-on-internet-f240056e",
    "title": "TURNTAG Malware Alters Safety Settings on Internet-Exposed PLCs",
    "summary": "Dragos researchers identified TURNTAG, an industrial control systems malware that targets internet-exposed Rockwell Automation PLCs across water, wastewater, oil and gas manufacturing facilities. The malware modifies alarm and safety parameters, potentially disabling critical safety interlocks and enabling attackers to manipulate process operations. Operators should update PLC firmware, enforce network segmentation, and monitor for anomalous configuration changes to mitigate TURNTAG threats.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-turntag-malware-alters-alarm-and.html",
    "publishedAt": "2026-12-09T14:27:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "turntag-malware-alters-safety-settings-on-internet",
      "article-f240056e",
      "f240056e",
      "turntag-malware-alters-safety-settings-on-internet-f751f4",
      "turntag-malware-alters-safety-settings-on-internet-exposed-p"
    ]
  },
  {
    "slug": "ivanti-itsm-exploit-attempt-captured-after-cvss-10-3e3555c9",
    "title": "Ivanti ITSM Exploit Attempt Captured After CVSS 10 Flaw",
    "summary": "A honeypot captured an exploit attempt against Ivanti ITSM a day after a CVSS 10 flaw was disclosed, though the specific bug remains unknown. The flaw likely enables remote code execution, but no public proof-of-concept or CVE ID is available, leaving the precise impact unclear. Administrators should disable exposed ITSM interfaces and monitor traffic until an official patch is issued.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/hackers-target-ivanti-itsm-a-day-after-max-severity-flaw-comes-to-light/",
    "publishedAt": "2026-12-09T14:23:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ivanti-itsm-exploit-attempt-captured-after-cvss-10",
      "article-3e3555c9",
      "3e3555c9",
      "ivanti-itsm-exploit-attempt-captured-after-cvss-10-5547cd",
      "ivanti-itsm-exploit-attempt-captured-after-cvss-10-flaw"
    ]
  },
  {
    "slug": "neural-override-ai-malware-chooses-encryption-and-b4793ed1",
    "title": "Neural Override AI Malware Chooses Encryption and Security Disable",
    "summary": "Neural Override, a Windows Trojan, embeds an AI model that autonomously chooses to encrypt files or disable Windows security services. It receives Telegram commands but also runs an autopilot mode selecting built-in actions, allowing stealthy operation without operator input. Defenders should block Telegram bot traffic and apply the latest Windows security patches to reduce infection risk.",
    "category": "Ransomware",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-powered-malware-2/",
    "publishedAt": "2026-12-09T14:08:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "neural-override-ai-malware-chooses-encryption-and",
      "article-b4793ed1",
      "b4793ed1",
      "neural-override-ai-malware-chooses-encryption-and-5912b7",
      "neural-override-ai-malware-chooses-encryption-and-security-d"
    ]
  },
  {
    "slug": "caspian-raven-targets-energy-defense-in-caucasus-ce6874fd",
    "title": "Caspian Raven Targets Energy, Defense in Caucasus",
    "summary": "Caspian Raven, a state-sponsored actor, targeted defense and energy firms in Kazakhstan and Uzbekistan via SSH tunnels using PuTTY’s Plink. The campaign leveraged tunneling to exfiltrate data and establish persistence, targeting the region’s critical infrastructure and oil export economy. Security teams should monitor SSH traffic for Plink signatures, enforce strict segmentation, and apply timely patches to vulnerable systems.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Check Point Research",
    "sourceUrl": "https://research.checkpoint.com/2026/caspian-raven-targets-energy-and-defense-across-the-caucasus/",
    "publishedAt": "2026-12-09T14:00:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "caspian-raven-targets-energy-defense-in-caucasus",
      "article-ce6874fd",
      "ce6874fd",
      "caspian-raven-targets-energy-defense-in-caucasus-5b2661"
    ]
  },
  {
    "slug": "cloudflare-adds-consent-aware-rum-to-zaraz-645f63bb",
    "title": "Cloudflare Adds Consent-Aware RUM to Zaraz",
    "summary": "Cloudflare now links its Real User Monitoring to the Zaraz tag manager, collecting performance data only after visitor consent. The feature automatically blocks data collection from the European Economic Area, UK, and Switzerland on free plans, meeting GDPR and ePrivacy rules. Admins can enable consent prompts and configure opt-in settings via the Cloudflare dashboard, preserving compliance while retaining RUM insights.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/consent-aware-rum-zaraz/",
    "publishedAt": "2026-12-09T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-adds-consent-aware-rum-to-zaraz",
      "article-645f63bb",
      "645f63bb",
      "cloudflare-adds-consent-aware-rum-to-zaraz-4569a7"
    ]
  },
  {
    "slug": "cloudflare-sponsors-freedom-house-report-ae963ccc",
    "title": "Cloudflare Sponsors Freedom House Report",
    "summary": "Cloudflare has announced it will become the first private-sector lead sponsor of Freedom House’s Freedom on the Net report starting in 2027. The partnership aims to counter declining global internet freedom and address funding gaps threatening independent monitoring. The sponsorship will support Freedom House’s research, data collection, and advocacy efforts to preserve net neutrality and user rights.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/freedom-on-the-net/",
    "publishedAt": "2026-12-09T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-sponsors-freedom-house-report",
      "article-ae963ccc",
      "ae963ccc",
      "cloudflare-sponsors-freedom-house-report-6c6d36"
    ]
  },
  {
    "slug": "drupal-webshell-enables-microsoft-365-phishing-pag-fb33f0f2",
    "title": "Drupal Webshell Enables Microsoft 365 Phishing Page",
    "summary": "An attacker used a Drupal admin login to deploy a malicious module that installed a webshell and hosted a Microsoft 365 phishing page on the site. The page mimics Microsoft 365 login screens, capturing credentials and potentially granting attackers corporate account access. Teams should remove the module, delete the webshell, and enforce strict admin controls to prevent similar attacks.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/drupal-webshell-attack",
    "publishedAt": "2026-12-09T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "drupal-webshell-enables-microsoft-365-phishing-pag",
      "article-fb33f0f2",
      "fb33f0f2",
      "drupal-webshell-enables-microsoft-365-phishing-pag-76fbf7",
      "drupal-webshell-enables-microsoft-365-phishing-page"
    ]
  },
  {
    "slug": "australia-post-breach-exposes-5-3-million-users-ff1d065c",
    "title": "Australia Post Breach Exposes 5.3 Million Users",
    "summary": "Australia Post suffered a data breach that exposed personal, contact, and employment details of 5.3 million individuals. No banking or credit card information was accessed, but the breach compromised sensitive personal data that could be used for identity theft. Affected customers should monitor accounts, change passwords, and consider credit monitoring services while Australia Post investigates the incident.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/australia-post-data-breach-impacts-5-3-million-people/",
    "publishedAt": "2026-12-09T13:59:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "australia-post-breach-exposes-5-3-million-users",
      "article-ff1d065c",
      "ff1d065c",
      "australia-post-breach-exposes-5-3-million-users-1d9fe7"
    ]
  },
  {
    "slug": "hackers-abuse-docsend-to-spread-fake-ledger-and-tr-872a639e",
    "title": "Hackers Abuse DocSend to Spread Fake Ledger and Trezor Apps That Can Steal Crypto Wallet Recovery Phrases",
    "summary": "A phishing campaign is using a document hosted on Dropbox DocSend to lure Windows users into installing malware that deploys fake Ledger and Trezor apps. The lookalikes can send cryptocurrency wallet recovery phrases to Telegram, and the fake Ledger app can also collect passwords.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-abuse-docsend/",
    "publishedAt": "2026-12-09T13:51:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-abuse-docsend-to-spread-fake-ledger-and-tr",
      "article-872a639e",
      "872a639e",
      "hackers-abuse-docsend-to-spread-fake-ledger-and-tr-741212",
      "hackers-abuse-docsend-to-spread-fake-ledger-and-trezor-apps-"
    ]
  },
  {
    "slug": "japanese-party-exposes-900-member-data-breach-d39e6ccc",
    "title": "Japanese Party Exposes 900 Member Data Breach",
    "summary": "Japan’s Democratic Party for the People suffered a data breach that exposed personal information of nearly 900 members and supporters. The attackers exploited a flaw in the party’s newly introduced membership management system, compromising user credentials and sensitive data. The party should conduct a full security audit, patch the system, and notify affected members to reset credentials.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/japan-cyberattack-political-party",
    "publishedAt": "2026-12-09T13:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "japanese-party-exposes-900-member-data-breach",
      "article-d39e6ccc",
      "d39e6ccc",
      "japanese-party-exposes-900-member-data-breach-3f25b4"
    ]
  },
  {
    "slug": "siemens-schneider-issue-year-end-patch-tuesday-adv-188f839e",
    "title": "Siemens, Schneider Issue Year-End Patch Tuesday Advisories",
    "summary": "Siemens and Schneider Electric released over a dozen advisories during December’s Patch Tuesday, addressing multiple industrial control system vulnerabilities. Some Siemens flaws remain unpatched, highlighting the need for timely updates to maintain operational security. Security teams should apply the latest firmware and software patches, monitor vendor advisories, and verify configuration hardening.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/ics-patch-tuesday-siemens-schneider-close-out-the-year/",
    "publishedAt": "2026-12-09T13:39:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "siemens-schneider-issue-year-end-patch-tuesday-adv",
      "article-188f839e",
      "188f839e",
      "siemens-schneider-issue-year-end-patch-tuesday-adv-273489",
      "siemens-schneider-issue-year-end-patch-tuesday-advisories"
    ]
  },
  {
    "slug": "redwire-sends-stolen-health-data-links-to-patients-0ba17a03",
    "title": "Redwire Sends Stolen Health Data Links to Patients",
    "summary": "Redwire, an extortion group, sent links to stolen patient data to LifeStance Health recipients after demanding payment. The breach originated from a third-party patient engagement vendor, and LifeStance confirmed no compromise of its electronic health records system. LifeStance warned patients to avoid clicking the links and advised them to monitor accounts for suspicious activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-email-patients-links/",
    "publishedAt": "2026-12-09T13:29:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "redwire-sends-stolen-health-data-links-to-patients",
      "article-0ba17a03",
      "0ba17a03",
      "redwire-sends-stolen-health-data-links-to-patients-59564c"
    ]
  },
  {
    "slug": "ubuntu-d-bus-denial-of-service-vulnerabilities-fix-783677ee",
    "title": "Ubuntu D-Bus Denial-of-Service Vulnerabilities Fixed in USN-9728-2",
    "summary": "Ubuntu D-Bus contains three denial-of-service flaws identified by CVE-2026-120749, CVE-2026-128886, and CVE-2026-128987, affecting privileged clients, nonce-tcp listeners, and socket transports. Each flaw allows a local or unauthenticated attacker to crash or exhaust dbus-daemon resources, disrupting system services without code execution. Install the USN-9728-2 update immediately to patch all affected components and mitigate denial-of-service risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9728-2",
    "publishedAt": "2026-12-09T13:27:12.000Z",
    "cves": [
      "CVE-2026-120749",
      "CVE-2026-128886",
      "CVE-2026-128987"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-d-bus-denial-of-service-vulnerabilities-fix",
      "article-783677ee",
      "783677ee",
      "ubuntu-d-bus-denial-of-service-vulnerabilities-fix-7e2610",
      "ubuntu-d-bus-denial-of-service-vulnerabilities-fixed-in-usn-"
    ]
  },
  {
    "slug": "rhsa-2026-111457-important-libreswan-security-upda-aa110d34",
    "title": "RHSA-2026:111457: Important: libreswan security update",
    "summary": "An update for libreswan is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111457",
    "publishedAt": "2026-12-09T13:25:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111457-important-libreswan-security-upda",
      "article-aa110d34",
      "aa110d34",
      "rhsa-2026-111457-important-libreswan-security-upda-2eef09",
      "rhsa-2026-111457-important-libreswan-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-111458-important-gstreamer-plugins-base-5cff8394",
    "title": "RHSA-2026:111458: Important: gstreamer-plugins-base security update",
    "summary": "An update for gstreamer-plugins-base is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111458",
    "publishedAt": "2026-12-09T13:23:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111458-important-gstreamer-plugins-base",
      "article-5cff8394",
      "5cff8394",
      "rhsa-2026-111458-important-gstreamer-plugins-base-2eef09",
      "rhsa-2026-111458-important-gstreamer-plugins-base-security-u"
    ]
  },
  {
    "slug": "scmbanker-hijacks-banking-sessions-to-redirect-tra-dfb1e801",
    "title": "SCMBANKER Hijacks Banking Sessions to Redirect Transfers",
    "summary": "The SCMBANKER Windows malware toolkit hijacks active banking sessions to alter transfer destinations without detaching users from the legitimate website. It monitors copied payment details and substitutes them with attacker-controlled account numbers, enabling covert fund diversion during user approval. Security teams should enforce multi-factor authentication, monitor outbound transfer logs, and educate users to verify destination accounts before confirming transactions.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/scmbanker-malware/",
    "publishedAt": "2026-12-09T13:06:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "scmbanker-hijacks-banking-sessions-to-redirect-tra",
      "article-dfb1e801",
      "dfb1e801",
      "scmbanker-hijacks-banking-sessions-to-redirect-tra-d0cb70",
      "scmbanker-hijacks-banking-sessions-to-redirect-transfers"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-rpm-security-update-0c9bc953",
    "title": "Red Hat Releases Moderate rpm Security Update",
    "summary": "Red Hat Enterprise Linux 9 users receive a moderate-impact rpm package update addressing multiple security issues. The advisory references several CVE identifiers, each with a CVSS base score, but no active exploitation is reported. Administrators should download and install the rpm update promptly to mitigate the identified vulnerabilities and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111400",
    "publishedAt": "2026-12-09T13:04:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-rpm-security-update",
      "article-0c9bc953",
      "0c9bc953",
      "red-hat-releases-moderate-rpm-security-update-2eef08"
    ]
  },
  {
    "slug": "chinese-open-weight-ai-model-matches-anthropic-s-m-eb31c758",
    "title": "Chinese open-weight AI model matches Anthropic’s Mythos at hacking, UK tests find",
    "summary": "A Chinese artificial intelligence model that anyone can download performed as well as one of the most tightly controlled American AI systems in tests of its ability to hack into simulated corporate networks, according to Britain’s AI Security Institute.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/china-anthropic-mythos-kimi",
    "publishedAt": "2026-12-09T13:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-open-weight-ai-model-matches-anthropic-s-m",
      "article-eb31c758",
      "eb31c758",
      "chinese-open-weight-ai-model-matches-anthropic-s-m-171428",
      "chinese-open-weight-ai-model-matches-anthropic-s-mythos-at-h"
    ]
  },
  {
    "slug": "red-hat-issues-moderate-cups-update-for-rhel-10-d22e34dd",
    "title": "Red Hat Issues Moderate Cups Update for RHEL 10",
    "summary": "Red Hat released a cups update for Red Enterprise Linux 10 addressing multiple security bugs. The update contains fixes for several CVE-linked vulnerabilities, each rated moderate by CVSS, but no active exploitation is reported. Security teams should apply the patch immediately to mitigate potential local privilege escalation or denial of service risks and update system packages accordingly.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111340",
    "publishedAt": "2026-12-09T12:57:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-moderate-cups-update-for-rhel-10",
      "article-d22e34dd",
      "d22e34dd",
      "red-hat-issues-moderate-cups-update-for-rhel-10-2eef05"
    ]
  },
  {
    "slug": "red-hat-issues-update-for-gstreamer1-plugins-base-39808019",
    "title": "Red Hat Issues Update for gstreamer1-plugins-base Vulnerability",
    "summary": "Red Enterprise Linux 10.0 Extended Update Support users face a vulnerability in gstreamer1-plugins-base that could allow remote code execution. The flaw stems from improper input validation during media processing, potentially enabling attackers to trigger arbitrary code execution; CVSS base score is provided via linked CVE references. Red Hat recommends applying the available update immediately; no work-arounds are published.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111448",
    "publishedAt": "2026-12-09T12:54:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-update-for-gstreamer1-plugins-base",
      "article-39808019",
      "39808019",
      "red-hat-issues-update-for-gstreamer1-plugins-base-2eef09",
      "red-hat-issues-update-for-gstreamer1-plugins-base-vulnerabil"
    ]
  },
  {
    "slug": "rhsa-2026-111449-important-webkit2gtk3-security-up-73065049",
    "title": "RHSA-2026:111449: Important: webkit2gtk3 security update",
    "summary": "An update for webkit2gtk3 is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111449",
    "publishedAt": "2026-12-09T12:53:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111449-important-webkit2gtk3-security-up",
      "article-73065049",
      "73065049",
      "rhsa-2026-111449-important-webkit2gtk3-security-up-2eef09",
      "rhsa-2026-111449-important-webkit2gtk3-security-update"
    ]
  },
  {
    "slug": "github-accounts-stockpiled-to-distribute-mops-stea-5aa06546",
    "title": "GitHub Accounts Stockpiled to Distribute Mops Stealer",
    "summary": "Hackers stockpiled dormant GitHub accounts to distribute the Mops Stealer infostealer via fake game cheats and cracked software. Socket analysis identified over 3,500 malicious repositories across 350 accounts, grouped into 220 families, indicating a large-scale supply-chain attack. Security teams should audit GitHub repositories, enforce strict code-review policies, and monitor for suspicious activity to mitigate future supply-chain threats.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/github-infostealer-campaign-mops-stealer/",
    "publishedAt": "2026-12-09T12:50:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-accounts-stockpiled-to-distribute-mops-stea",
      "article-5aa06546",
      "5aa06546",
      "github-accounts-stockpiled-to-distribute-mops-stea-62a10d",
      "github-accounts-stockpiled-to-distribute-mops-stealer"
    ]
  },
  {
    "slug": "red-hat-issues-update-for-webkit2gtk3-vulnerabilit-db3cd5dd",
    "title": "Red Hat Issues Update for webkit2gtk3 Vulnerability",
    "summary": "Red Enterprise Linux 8.4 Advanced Mission Critical Update Support users encounter a vulnerability in webkit2gtk3 that could enable remote code execution. The flaw arises from insufficient bounds checking during HTML rendering, potentially allowing attackers to execute arbitrary code; CVSS base score is available via CVE references. Red Hat advises installing the released patch immediately; no work-arounds are documented.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111450",
    "publishedAt": "2026-12-09T12:50:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-update-for-webkit2gtk3-vulnerabilit",
      "article-db3cd5dd",
      "db3cd5dd",
      "red-hat-issues-update-for-webkit2gtk3-vulnerabilit-2eef09",
      "red-hat-issues-update-for-webkit2gtk3-vulnerability"
    ]
  },
  {
    "slug": "hisense-tv-continues-sending-viewing-data-despite-45b340ed",
    "title": "Hisense TV Continues Sending Viewing Data Despite Ad Settings",
    "summary": "A Hisense smart TV model keeps sending viewing activity to an ad partner even when personalized ads are disabled. The flaw lies in the telemetry module, which lacks an opt-out flag, allowing data transmission regardless of user settings. A firmware patch that disables telemetry or adds a clear opt-out option is required to protect user privacy.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/privacy/2026/12/check-this-setting-to-stop-your-hisense-tv-from-sharing-viewing-data",
    "publishedAt": "2026-12-09T12:47:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hisense-tv-continues-sending-viewing-data-despite",
      "article-45b340ed",
      "45b340ed",
      "hisense-tv-continues-sending-viewing-data-despite-880b91",
      "hisense-tv-continues-sending-viewing-data-despite-ad-setting"
    ]
  },
  {
    "slug": "red-hat-kernel-update-addresses-important-security-ec62869b",
    "title": "Red Hat Kernel Update Addresses Important Security Issues",
    "summary": "Red Hat released a kernel update for RHEL 10.0 Extended Update Support, addressing multiple security bugs classified as Important. The advisory references several CVE identifiers, each with a CVSS base score indicating high severity, but no specific CVE IDs are listed in the description. Apply the kernel update promptly to mitigate the identified vulnerabilities and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111445",
    "publishedAt": "2026-12-09T12:45:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-kernel-update-addresses-important-security",
      "article-ec62869b",
      "ec62869b",
      "red-hat-kernel-update-addresses-important-security-2eef09",
      "red-hat-kernel-update-addresses-important-security-issues"
    ]
  },
  {
    "slug": "pomeroy-launches-ai-driven-incident-response-platf-05e102c4",
    "title": "Pomeroy Launches AI-Driven Incident Response Platform",
    "summary": "Pomeroy Technologies introduced SmartCyber, an AI-native managed security service that embeds agentic AI into enterprise security operations. The platform leverages BanzAI’s adaptive model to autonomously execute approved security tasks, reducing manual intervention and alert fatigue. Organizations can adopt SmartCyber to streamline threat response, but must maintain human oversight for policy compliance.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/pomeroy-technologies-smartcyber/",
    "publishedAt": "2026-12-09T12:43:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pomeroy-launches-ai-driven-incident-response-platf",
      "article-05e102c4",
      "05e102c4",
      "pomeroy-launches-ai-driven-incident-response-platf-5ae0c8",
      "pomeroy-launches-ai-driven-incident-response-platform"
    ]
  },
  {
    "slug": "fortra-revokes-cobalt-strike-licenses-after-securi-988333dc",
    "title": "Fortra Revokes Cobalt Strike Licenses After Security Incident",
    "summary": "Fortra suspended its email security and brand protection services after an AI-driven incident that led to revoking all Cobalt Strike licenses. The outage exposed customers to phishing and spoofing risks while the company investigated the cause. Fortra advises monitoring email traffic, applying recent patches, and evaluating alternate brand protection until services fully recover.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/cobalt-strike-licenses-revoked-after-mysterious-fortra-security-incident/",
    "publishedAt": "2026-12-09T12:41:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortra-revokes-cobalt-strike-licenses-after-securi",
      "article-988333dc",
      "988333dc",
      "fortra-revokes-cobalt-strike-licenses-after-securi-299dd3",
      "fortra-revokes-cobalt-strike-licenses-after-security-inciden"
    ]
  },
  {
    "slug": "gvisor-flaws-chain-to-escalate-host-root-af63e918",
    "title": "gVisor Flaws Chain to Escalate Host Root",
    "summary": "Researchers found four gVisor vulnerabilities that let malicious containers escape and run code as host root. The flaws operated in default gVisor settings; the latest patch was released last week, but the chain remains exploitable. Administrators should apply the newest update, disable default sandboxing, and monitor host logs for suspicious activity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/researchers-chain-four-gvisor-flaws-to.html",
    "publishedAt": "2026-12-09T12:40:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gvisor-flaws-chain-to-escalate-host-root",
      "article-af63e918",
      "af63e918",
      "gvisor-flaws-chain-to-escalate-host-root-16b98f"
    ]
  },
  {
    "slug": "rhsa-2026-111337-moderate-cups-security-bug-fix-an-0d3969ab",
    "title": "RHSA-2026:111337: Moderate: cups security, bug fix, and enhancement update",
    "summary": "An update for cups is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111337",
    "publishedAt": "2026-12-09T12:35:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111337-moderate-cups-security-bug-fix-an",
      "article-0d3969ab",
      "0d3969ab",
      "rhsa-2026-111337-moderate-cups-security-bug-fix-an-2eef05",
      "rhsa-2026-111337-moderate-cups-security-bug-fix-and-enhancem"
    ]
  },
  {
    "slug": "zscaler-enables-ai-agent-action-tracing-post-incid-3fed14ff",
    "title": "Zscaler Enables AI Agent Action Tracing Post-Incident",
    "summary": "Zscaler introduced a feature that lets security teams trace AI agent actions after an incident. The tool aggregates logs, offers a unified activity view, and helps detect data exposure or policy violations during automated workflows. Teams should integrate the feature into monitoring pipelines, enforce strict access controls, and review AI agent permissions regularly.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/zscaler-ai-security-innovations/",
    "publishedAt": "2026-12-09T12:35:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zscaler-enables-ai-agent-action-tracing-post-incid",
      "article-3fed14ff",
      "3fed14ff",
      "zscaler-enables-ai-agent-action-tracing-post-incid-18493f",
      "zscaler-enables-ai-agent-action-tracing-post-incident"
    ]
  },
  {
    "slug": "red-hat-kernel-update-fixes-important-security-fla-92bf0857",
    "title": "Red Hat Kernel Update Fixes Important Security Flaws",
    "summary": "Red Hat issued a kernel update for RHEL 9, addressing security issues rated as Important. The advisory cites multiple CVE references with high CVSS scores, though specific identifiers are not enumerated in the description and mitigate potential exploitation. Install the kernel update immediately to close the vulnerabilities and preserve system stability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111239",
    "publishedAt": "2026-12-09T12:28:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-kernel-update-fixes-important-security-fla",
      "article-92bf0857",
      "92bf0857",
      "red-hat-kernel-update-fixes-important-security-fla-2eef01",
      "red-hat-kernel-update-fixes-important-security-flaws"
    ]
  },
  {
    "slug": "sophos-releases-oem-kernel-level-monitoring-for-li-b62f8bf1",
    "title": "Sophos Releases OEM Kernel-Level Monitoring for Linux Appliances",
    "summary": "Sophos announced that its Appliance Integrity Monitoring (AIM) is now available as an OEM solution for Linux-based appliance manufacturers. AIM provides kernel-level on-device compromise detection, enabling product security teams to identify malicious activity that blends into legitimate system operations. Manufacturers should integrate AIM into their firmware to raise security baselines for network and edge appliances.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/sophos-appliance-integrity-monitoring/",
    "publishedAt": "2026-12-09T12:26:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sophos-releases-oem-kernel-level-monitoring-for-li",
      "article-b62f8bf1",
      "b62f8bf1",
      "sophos-releases-oem-kernel-level-monitoring-for-li-3556be",
      "sophos-releases-oem-kernel-level-monitoring-for-linux-applia"
    ]
  },
  {
    "slug": "red-hat-ai-3-6-introduces-agent-sandboxing-and-gov-28ee653f",
    "title": "Red Hat AI 3.6 Introduces Agent Sandboxing and Governance",
    "summary": "Red Hat announced the release of Red Hat AI 3.6 to provide operational security controls for autonomous artificial intelligence agents. The update introduces OpenShell for isolated execution environments, alongside expanded gateway features designed to govern interactions with external models and enterprise business tools.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/red-hat-ai-3-6/",
    "publishedAt": "2026-12-09T12:17:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-ai-3-6-introduces-agent-sandboxing-and-gov",
      "article-28ee653f",
      "28ee653f",
      "red-hat-ai-3-6-introduces-agent-sandboxing-and-gov-7c5c83",
      "red-hat-ai-3-6-introduces-agent-sandboxing-and-governance"
    ]
  },
  {
    "slug": "ai-advances-enable-automated-cryptanalysis-of-encr-a685f744",
    "title": "AI Advances Enable Automated Cryptanalysis of Encryption Algorithms",
    "summary": "AI systems have achieved fundamental breakthroughs in cryptanalysis by breaking mathematical cryptographic algorithms. The rapid advances in machine learning weaken the core mathematical foundations protecting digital communications, email, and online financial transactions. Cryptographers and security teams must evaluate emerging post-quantum and AI-resistant mathematical schemes to safeguard critical security infrastructure.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/ais-cryptography-breakthroughs-present-a-danger-and-an-opportunity.html",
    "publishedAt": "2026-12-09T12:03:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-advances-enable-automated-cryptanalysis-of-encr",
      "article-a685f744",
      "a685f744",
      "ai-advances-enable-automated-cryptanalysis-of-encr-305a25",
      "ai-advances-enable-automated-cryptanalysis-of-encryption-alg"
    ]
  },
  {
    "slug": "microsoft-fixes-windows-update-bug-impacting-sql-s-f0777d50",
    "title": "Microsoft Fixes Windows Update Bug Impacting SQL Server",
    "summary": "Microsoft addressed a known performance and stability defect impacting SQL Server deployments following recent Windows operating system updates. The technical flaw stemmed from cumulative updates released since the October 2026 Patch Tuesday, causing severe server degradation and instability. Systems administrators should apply the latest out-of-band updates or patch revisions released by Microsoft to restore SQL Server operational stability.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-resolves-sql-server-issues-caused-by-windows-updates/",
    "publishedAt": "2026-12-09T11:56:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-fixes-windows-update-bug-impacting-sql-s",
      "article-f0777d50",
      "f0777d50",
      "microsoft-fixes-windows-update-bug-impacting-sql-s-4b33a4",
      "microsoft-fixes-windows-update-bug-impacting-sql-server"
    ]
  },
  {
    "slug": "microsoft-patches-nemesiis-iis-rce-vulnerability-f3f2f5f2",
    "title": "Microsoft Patches NemesIIS IIS RCE Vulnerability",
    "summary": "Microsoft released a patch for the NemesIIS pre-authentication RCE flaw affecting IIS and classic ASP.NET servers. CVE-2026-142748 permits attackers to execute arbitrary code on internet-facing hosts without credentials, with a CVSS score of 9.8, and has been exploited in the wild.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/nemesiis-cve-2026-142748-december-2026-patch-tuesday/",
    "publishedAt": "2026-12-09T11:55:49.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-patches-nemesiis-iis-rce-vulnerability",
      "article-f3f2f5f2",
      "f3f2f5f2",
      "microsoft-patches-nemesiis-iis-rce-vulnerability-78d469"
    ]
  },
  {
    "slug": "transmit-security-releases-ai-agent-authorization-0ebd0ae5",
    "title": "Transmit Security Releases AI Agent Authorization for CIAM Stacks",
    "summary": "Transmit Security announced Agent Identity Firewall, a module providing continuous runtime authorization for Customer Identity and Access Management stacks. Deployed inline via content delivery networks including Cloudflare, Akamai, and Fastly, the tool detects undeclared autonomous agents without requiring application code changes. The firewall enforces per-interaction policies to grant scoped access, mandate step-up authentication, and block malicious bot automation.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/transmit-security-agent-identity-firewall/",
    "publishedAt": "2026-12-09T11:55:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "transmit-security-releases-ai-agent-authorization",
      "article-0ebd0ae5",
      "0ebd0ae5",
      "transmit-security-releases-ai-agent-authorization-40a349",
      "transmit-security-releases-ai-agent-authorization-for-ciam-s"
    ]
  },
  {
    "slug": "nemesiis-rce-vulnerability-cve-2026-142748-exposed-b51de55b",
    "title": "NemesIIS RCE Vulnerability (CVE-2026-142748) Exposed",
    "summary": "A critical remote code execution flaw (CVE-2026-142748) was discovered in the Microsoft .NET Framework runtime compilation engine, affecting ASP.NET applications. The vulnerability allows unauthenticated attackers to execute arbitrary code with application-level privileges, potentially compromising the entire web server. Microsoft has released a patch; administrators should apply the update immediately and verify ASP.NET runtime configurations to prevent exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/cve-2026-142748-asp-net-framework-remote-code-execution-vulnerability",
    "publishedAt": "2026-12-09T11:55:05.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-rce-vulnerability-cve-2026-142748-exposed",
      "article-b51de55b",
      "b51de55b",
      "nemesiis-rce-vulnerability-cve-2026-142748-exposed-6244e9"
    ]
  },
  {
    "slug": "rhsa-2026-111439-important-resource-agents-securit-9857a67e",
    "title": "RHSA-2026:111439: Important: resource-agents security update",
    "summary": "An update for resource-agents is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111439",
    "publishedAt": "2026-12-09T11:53:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111439-important-resource-agents-securit",
      "article-9857a67e",
      "9857a67e",
      "rhsa-2026-111439-important-resource-agents-securit-2eef09",
      "rhsa-2026-111439-important-resource-agents-security-update"
    ]
  },
  {
    "slug": "nemesiis-rce-exploitation-observed-in-wild-9ad78f25",
    "title": "NemesIIS RCE Exploitation Observed in Wild",
    "summary": "Hackers have exploited the NemesIIS pre-authentication RCE flaw affecting IIS servers running classic ASP.NET. CVE-2026-142748 allows attackers to execute arbitrary code on internet-facing hosts without credentials, with a CVSS score of 9.8, and has been observed in the wild. Microsoft released a patch on December 8, 2026; administrators should apply the cumulative update or install the specific security bulletin.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nemesiis-microsoft-iis-rce/",
    "publishedAt": "2026-12-09T11:47:07.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-rce-exploitation-observed-in-wild",
      "article-9ad78f25",
      "9ad78f25",
      "nemesiis-rce-exploitation-observed-in-wild-232719"
    ]
  },
  {
    "slug": "rhsa-2026-111423-important-resource-agents-securit-b2950a1e",
    "title": "RHSA-2026:111423: Important: resource-agents security update",
    "summary": "An update for resource-agents is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111423",
    "publishedAt": "2026-12-09T11:46:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111423-important-resource-agents-securit",
      "article-b2950a1e",
      "b2950a1e",
      "rhsa-2026-111423-important-resource-agents-securit-2eef09",
      "rhsa-2026-111423-important-resource-agents-security-update"
    ]
  },
  {
    "slug": "nemesiis-vulnerability-exploited-hours-after-discl-a4a27360",
    "title": "NemesIIS Vulnerability Exploited Hours After Disclosure",
    "summary": "CVE-2026-142748, a critical unauthenticated remote code execution flaw in Microsoft IIS with classic ASP.NET, was exploited within hours of its public disclosure. The flaw, scoring CVSS 9.8, allows attackers to run arbitrary code via malformed HTTP requests without authentication, potentially compromising exposed IIS instances. Microsoft released a patch; administrators should apply it immediately and disable ASP.NET on non-ASP.NET sites.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/microsoft-nemesiis-vulnerability-exploited-within-hours-of-disclosure/",
    "publishedAt": "2026-12-09T11:41:47.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-vulnerability-exploited-hours-after-discl",
      "article-a4a27360",
      "a4a27360",
      "nemesiis-vulnerability-exploited-hours-after-discl-34667b",
      "nemesiis-vulnerability-exploited-hours-after-disclosure"
    ]
  },
  {
    "slug": "rhsa-2026-111395-important-glib-networking-securit-cb776baa",
    "title": "RHSA-2026:111395: Important: glib-networking security update",
    "summary": "An update for glib-networking is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111395",
    "publishedAt": "2026-12-09T11:41:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111395-important-glib-networking-securit",
      "article-cb776baa",
      "cb776baa",
      "rhsa-2026-111395-important-glib-networking-securit-2eef06",
      "rhsa-2026-111395-important-glib-networking-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-111339-moderate-cups-security-update-eb13e90e",
    "title": "RHSA-2026:111339: Moderate: cups security update",
    "summary": "An update for cups is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111339",
    "publishedAt": "2026-12-09T11:36:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111339-moderate-cups-security-update",
      "article-eb13e90e",
      "eb13e90e",
      "rhsa-2026-111339-moderate-cups-security-update-2eef05"
    ]
  },
  {
    "slug": "fake-payment-docs-deliver-farfli-rat-to-windows-pc-721963ea",
    "title": "Fake Payment Docs Deliver Farfli RAT to Windows PCs",
    "summary": "Hackers used ZIP archives disguised as payment summaries to deliver Farfli RAT to Windows PCs via a messaging platform. The payload, masquerading as a financial document, runs on execution and loads a 64-bit remote access trojan into memory, granting attackers persistent control. Security teams should block ZIP attachments, enforce strict attachment policies, and use endpoint detection to remove the RAT.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-payment-documents-farfli-rat/",
    "publishedAt": "2026-12-09T11:31:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-payment-docs-deliver-farfli-rat-to-windows-pc",
      "article-721963ea",
      "721963ea",
      "fake-payment-docs-deliver-farfli-rat-to-windows-pc-270c3b",
      "fake-payment-docs-deliver-farfli-rat-to-windows-pcs"
    ]
  },
  {
    "slug": "chrome-firefox-patch-387-vulnerabilities-ccfa7da9",
    "title": "Chrome, Firefox Patch 387 Vulnerabilities",
    "summary": "Chrome and Firefox update 387 patches nearly 170 critical and high-severity vulnerabilities that could enable remote code execution. The flaws arise from improper input validation and memory handling in rendering engines, yet no public exploits have surfaced. Users should install the update immediately and monitor browsers for anomalous activity to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/chrome-firefox-updates-patch-387-vulnerabilities/",
    "publishedAt": "2026-12-09T11:30:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-firefox-patch-387-vulnerabilities",
      "article-ccfa7da9",
      "ccfa7da9",
      "chrome-firefox-patch-387-vulnerabilities-7a3411"
    ]
  },
  {
    "slug": "ai-penetration-testing-predictions-address-shorten-0bb52f3a",
    "title": "AI Penetration Testing Predictions Address Shortening Exploitation Windows",
    "summary": "Enterprise infrastructure security models face challenges as the timeframe between vulnerability discovery and threat exploitation narrows to three days or less. Annual penetration testing checkpoints fail to maintain accurate defensive coverage against rapid exploit developments in modern environments. Security teams must implement continuous validation capabilities and adopt AI-driven testing frameworks to maintain dynamic defensive readiness.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/the-top-5-predictions-for-ai.html",
    "publishedAt": "2026-12-09T11:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-penetration-testing-predictions-address-shorten",
      "article-0bb52f3a",
      "0bb52f3a",
      "ai-penetration-testing-predictions-address-shorten-6b2e36",
      "ai-penetration-testing-predictions-address-shortening-exploi"
    ]
  },
  {
    "slug": "rhsa-2026-111361-important-gstreamer1-security-upd-da07c001",
    "title": "RHSA-2026:111361: Important: gstreamer1 security update",
    "summary": "An update for gstreamer1 is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111361",
    "publishedAt": "2026-12-09T11:26:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111361-important-gstreamer1-security-upd",
      "article-da07c001",
      "da07c001",
      "rhsa-2026-111361-important-gstreamer1-security-upd-2eef05",
      "rhsa-2026-111361-important-gstreamer1-security-update"
    ]
  },
  {
    "slug": "cve-2026-142748-exploited-within-hours-of-disclosu-a377e4d4",
    "title": "CVE-2026-142748 Exploited Within Hours of Disclosure",
    "summary": "CVE-2026-142748, a critical unauthenticated RCE flaw in Microsoft IIS with classic ASP.NET, has been actively exploited within hours of its public disclosure. Scoring CVSS 9.8, the flaw lets attackers run arbitrary code via malformed HTTP requests without authentication, compromising exposed IIS instances. Microsoft released a patch; admins should apply it immediately and disable ASP.NET on non-ASP.NET sites.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-draws.html",
    "publishedAt": "2026-12-09T11:26:24.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-142748-exploited-within-hours-of-disclosu",
      "article-a377e4d4",
      "a377e4d4",
      "cve-2026-142748-exploited-within-hours-of-disclosu-643a87",
      "cve-2026-142748-exploited-within-hours-of-disclosure"
    ]
  },
  {
    "slug": "windows-lock-screen-bypass-flaw-fixed-in-latest-up-3b88ca4a",
    "title": "Windows Lock Screen Bypass Flaw Fixed in Latest Update",
    "summary": "Microsoft released a Windows update that patches a flaw allowing attackers to bypass the lock screen and gain unauthorized access without authentication. The vulnerability, which could be exploited remotely via crafted input to the lock screen service, undermines the OS's authentication chain. Administrators should apply the latest cumulative update immediately and verify that lock screen authentication is functioning correctly.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/update-windows-now-to-fix-a-flaw-that-lets-attackers-bypass-sign-in",
    "publishedAt": "2026-12-09T11:24:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-lock-screen-bypass-flaw-fixed-in-latest-up",
      "article-3b88ca4a",
      "3b88ca4a",
      "windows-lock-screen-bypass-flaw-fixed-in-latest-up-1bee4d",
      "windows-lock-screen-bypass-flaw-fixed-in-latest-update"
    ]
  },
  {
    "slug": "rhsa-2026-111343-important-libimobiledevice-securi-985e54f9",
    "title": "RHSA-2026:111343: Important: libimobiledevice security update",
    "summary": "An update for libimobiledevice is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111343",
    "publishedAt": "2026-12-09T11:23:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111343-important-libimobiledevice-securi",
      "article-985e54f9",
      "985e54f9",
      "rhsa-2026-111343-important-libimobiledevice-securi-2eef05",
      "rhsa-2026-111343-important-libimobiledevice-security-update"
    ]
  },
  {
    "slug": "top-xdr-platforms-highlighted-for-indian-regulator-02927621",
    "title": "Top XDR Platforms Highlighted for Indian Regulatory Compliance",
    "summary": "Indian enterprises are rapidly deploying Extended Detection and Response solutions to mitigate rising cyber threats across digital operations. Compliance requirements under the DPDP Act and CERT-In mandates directing six-hour incident reporting drive the adoption of automated detection capabilities. Security teams are evaluating top XDR platforms to accelerate incident response workflows and fulfill local statutory data security obligations.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-xdr-platforms-for-indian-businesses-in-2027/",
    "publishedAt": "2026-12-09T11:15:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-xdr-platforms-highlighted-for-indian-regulator",
      "article-02927621",
      "02927621",
      "top-xdr-platforms-highlighted-for-indian-regulator-2ea0b5",
      "top-xdr-platforms-highlighted-for-indian-regulatory-complian"
    ]
  },
  {
    "slug": "analysis-compares-pricing-models-of-10-xdr-platfor-a8d98bb4",
    "title": "Analysis Compares Pricing Models of 10 XDR Platforms",
    "summary": "Security research evaluates the complex pricing structures and value propositions of 10 Extended Detection and Response (XDR) platforms. Vendor pricing models often obscure total costs through unlisted quotes, feature bundling, tiered modules, and data-retention surcharges that drive up data economics at enterprise scale.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-xdr-platforms-compared-on-pricing-value-2027/",
    "publishedAt": "2026-12-09T11:13:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "analysis-compares-pricing-models-of-10-xdr-platfor",
      "article-a8d98bb4",
      "a8d98bb4",
      "analysis-compares-pricing-models-of-10-xdr-platfor-766115",
      "analysis-compares-pricing-models-of-10-xdr-platforms"
    ]
  },
  {
    "slug": "wordpress-plugin-feeds-poisoned-to-create-rogue-ad-a240a5a9",
    "title": "WordPress Plugin Feeds Poisoned to Create Rogue Admins",
    "summary": "A supply-chain attack poisoned notification feeds for eight WordPress plugins, injecting malicious JavaScript that creates hidden administrator accounts. Attackers avoided modifying plugin code on WordPress.org, instead compromising the remote feed delivery to inject the payload without user interaction. Security teams should verify plugin notification URLs, block malicious feeds, and audit administrator accounts for unauthorized additions.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-poison-wordpress-plugin.html",
    "publishedAt": "2026-12-09T11:07:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wordpress-plugin-feeds-poisoned-to-create-rogue-ad",
      "article-a240a5a9",
      "a240a5a9",
      "wordpress-plugin-feeds-poisoned-to-create-rogue-ad-1b2a72",
      "wordpress-plugin-feeds-poisoned-to-create-rogue-admins"
    ]
  },
  {
    "slug": "anthropic-enables-claude-agents-to-use-individual-e1c40b5d",
    "title": "Anthropic Enables Claude Agents to Use Individual Credentials",
    "summary": "Anthropic introduced Workload Authorization Grant (WAG), an OAuth-based mechanism that lets Claude agents request service access under their own identities, replacing shared API keys. The change resolves ambiguity where shared credentials obscure which agent performed a request, potentially granting excessive permissions.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/anthropic-workload-authorization-grant-ai-agents/",
    "publishedAt": "2026-12-09T11:05:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "anthropic-enables-claude-agents-to-use-individual",
      "article-e1c40b5d",
      "e1c40b5d",
      "anthropic-enables-claude-agents-to-use-individual-4b61ae",
      "anthropic-enables-claude-agents-to-use-individual-credential"
    ]
  },
  {
    "slug": "emperador-ransomware-disables-security-with-system-9ba8777e",
    "title": "Emperador Ransomware Disables Security with SystemKiller",
    "summary": "The Emperador ransomware group employs a Microsoft-signed custom tool called SystemKiller to disable security products from 30 vendors before encrypting victim files. SystemKiller leverages legitimate signed binaries to evade detection, terminating antivirus, endpoint protection, and security-information-event-management services. Security teams should block SystemKiller binaries, enforce application whitelisting, and monitor for process termination events to defend against this threat.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/emperador-ransomware-uses-new-systemkiller-tool-to-disable-security/",
    "publishedAt": "2026-12-09T11:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "emperador-ransomware-disables-security-with-system",
      "article-9ba8777e",
      "9ba8777e",
      "emperador-ransomware-disables-security-with-system-528863",
      "emperador-ransomware-disables-security-with-systemkiller"
    ]
  },
  {
    "slug": "munich-re-offline-after-cyberattacks-on-multiple-c-eff0beeb",
    "title": "Munich Re Offline After Cyberattacks on Multiple Companies",
    "summary": "Cyberattacks forced Munich Re Group to take its internet-facing systems offline worldwide, impacting several subsidiary companies. The attacks remain under investigation, with the insurer probing whether customer data was accessed or exfiltrated during the incidents. Munich Re has not confirmed a data breach yet but has advised affected clients to monitor accounts and report suspicious activity.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/cyberattacks-hit-several-munich-re-group-companies/",
    "publishedAt": "2026-12-09T10:54:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "munich-re-offline-after-cyberattacks-on-multiple-c",
      "article-eff0beeb",
      "eff0beeb",
      "munich-re-offline-after-cyberattacks-on-multiple-c-295334",
      "munich-re-offline-after-cyberattacks-on-multiple-companies"
    ]
  },
  {
    "slug": "ivanti-itsm-remote-code-execution-flaw-patched-2aa4335d",
    "title": "Ivanti ITSM Remote Code Execution Flaw Patched",
    "summary": "Ivanti issued a patch for a maximum-severity remote code execution flaw in its IT Service Management platforms that could let attackers run arbitrary code on unpatched systems. The flaw stems from inadequate input validation in the web interface, permitting unauthenticated payload injection. Apply the patch immediately and restrict web interface exposure to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ivanti-warns-of-max-severity-itsm-remote-code-execution-flaw/",
    "publishedAt": "2026-12-09T10:50:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ivanti-itsm-remote-code-execution-flaw-patched",
      "article-2aa4335d",
      "2aa4335d",
      "ivanti-itsm-remote-code-execution-flaw-patched-3c87ad"
    ]
  },
  {
    "slug": "ubuntu-26-04-affected-by-libheif-cve-denial-of-ser-135d0e5e",
    "title": "Ubuntu 26.04 Affected by libheif CVE Denial of Service",
    "summary": "Ubuntu 26.04 LTS users face multiple CVE-2026-142494, CVE-2026-142495, and CVE-2026-142496 vulnerabilities in libheif that can trigger denial of service. Each flaw arises from improper handling of crafted HEIF or AVIF files, leading to excessive CPU usage, memory exhaustion, or null pointer dereference. Ubuntu recommends installing the latest libheif update immediately; no work-arounds are available.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9752-1",
    "publishedAt": "2026-12-09T10:46:02.000Z",
    "cves": [
      "CVE-2026-142494",
      "CVE-2026-142495",
      "CVE-2026-142496"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-26-04-affected-by-libheif-cve-denial-of-ser",
      "article-135d0e5e",
      "135d0e5e",
      "ubuntu-26-04-affected-by-libheif-cve-denial-of-ser-7e24c9",
      "ubuntu-26-04-affected-by-libheif-cve-denial-of-service"
    ]
  },
  {
    "slug": "node-js-releases-17-vulnerabilities-fixes-10626fa9",
    "title": "Node.js Releases 17 Vulnerabilities Fixes",
    "summary": "Node.js released security updates on December 9, 2026, addressing 17 vulnerabilities across its 26.x, 24.x, and 22.x release lines. The advisory lists four high-severity flaws, 12 medium-severity, and one low-severity issue that could allow remote attackers to crash HTTP/2 servers or bypass authentication. Administrators should apply Node.js security patches or upgrade to supported release lines to mitigate the vulnerabilities.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/node-js-discloses-17-security-vulnerabilities/",
    "publishedAt": "2026-12-09T10:32:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "node-js-releases-17-vulnerabilities-fixes",
      "article-10626fa9",
      "10626fa9",
      "node-js-releases-17-vulnerabilities-fixes-51bc80"
    ]
  },
  {
    "slug": "nestl-investigates-breach-claims-by-two-hacking-gr-476650a6",
    "title": "Nestlé Investigates Breach Claims by Two Hacking Groups",
    "summary": "Nestlé is investigating claims that two hacking groups breached its systems, with one group demanding an $80 million ransom. The company has not reported any operational impact or data exfiltration yet, and has engaged third-party cybersecurity experts to assess the incident.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/nestle-cyberattack-breach-claims/",
    "publishedAt": "2026-12-09T10:08:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestl-investigates-breach-claims-by-two-hacking-gr",
      "article-476650a6",
      "476650a6",
      "nestl-investigates-breach-claims-by-two-hacking-gr-351875",
      "nestl-investigates-breach-claims-by-two-hacking-groups"
    ]
  },
  {
    "slug": "microsoft-resolves-boot-issues-from-windows-11-upd-6d49562f",
    "title": "Microsoft Resolves Boot Issues from Windows 11 Updates",
    "summary": "Microsoft resolved a boot failure issue affecting Windows 11 systems with PxHlpa64.sys drivers after recent updates. The flaw caused kernel driver incompatibility, leading to system hangs during POST; no remote code execution or data loss was reported, but affected machines could not boot. Microsoft released a patch that updates PxHlpa64.sys and recommends applying the cumulative update to all affected devices.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-boot-issues-caused-by-recent-windows-updates/",
    "publishedAt": "2026-12-09T09:44:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-resolves-boot-issues-from-windows-11-upd",
      "article-6d49562f",
      "6d49562f",
      "microsoft-resolves-boot-issues-from-windows-11-upd-5bbdb0",
      "microsoft-resolves-boot-issues-from-windows-11-updates"
    ]
  },
  {
    "slug": "hackers-hijack-opencode-ai-agent-to-steal-browser-d713c892",
    "title": "Hackers Hijack OpenCode AI Agent to Steal Browser Data in ClickFix Attacks on Crypto Users",
    "summary": "Hackers are targeting people looking up cryptocurrency prices with fake CAPTCHA checks that install a malicious browser extension and put OpenCode, a legitimate AI coding agent, to work on infected Windows PCs. The extension masquerades as a PDF viewer, but it can collect browser cookies, capture screenshots and read information users enter into web forms.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-hijack-opencode-ai-agent/",
    "publishedAt": "2026-12-09T09:44:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-hijack-opencode-ai-agent-to-steal-browser",
      "article-d713c892",
      "d713c892",
      "hackers-hijack-opencode-ai-agent-to-steal-browser-cfe891",
      "hackers-hijack-opencode-ai-agent-to-steal-browser-data-in-cl"
    ]
  },
  {
    "slug": "nist-updates-privacy-framework-to-address-ai-data-4491756d",
    "title": "NIST Updates Privacy Framework to Address AI Data Risks",
    "summary": "The National Institute of Standards and Technology released version 1.1 of its Privacy Framework addressing artificial intelligence risks. The updated guidance outlines mechanisms where artificial intelligence systems infer undisclosed sensitive personal data or introduce algorithmic bias while tracking information throughout its lifecycle. Organizations can utilize the voluntary framework alongside Cybersecurity Framework 2.0 to evaluate internal data processing practices.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/nist-privacy-framework-1-1-update/",
    "publishedAt": "2026-12-09T09:36:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nist-updates-privacy-framework-to-address-ai-data",
      "article-4491756d",
      "4491756d",
      "nist-updates-privacy-framework-to-address-ai-data-7b4a26",
      "nist-updates-privacy-framework-to-address-ai-data-risks"
    ]
  },
  {
    "slug": "adobe-fortra-ivanti-nvidia-patch-tuesday-vulnerabi-22ef7030",
    "title": "Adobe, Fortra, Ivanti, Nvidia Patch Tuesday Vulnerabilities",
    "summary": "Adobe, Arista, Fortra, Ivanti, Nvidia, and WatchGuard issued Patch Tuesday advisories addressing multiple vulnerabilities in their respective software stacks. The flaws involve authentication bypass, buffer overflows, and privilege escalation, but no active exploitation reports were cited. All vendors have released patches; security teams should apply updates promptly to mitigate potential risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/enterprise-patch-tuesday-adobe-fortra-ivanti-nvidia-fix-vulnerabilities/",
    "publishedAt": "2026-12-09T09:11:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "adobe-fortra-ivanti-nvidia-patch-tuesday-vulnerabi",
      "article-22ef7030",
      "22ef7030",
      "adobe-fortra-ivanti-nvidia-patch-tuesday-vulnerabi-4ba2f1",
      "adobe-fortra-ivanti-nvidia-patch-tuesday-vulnerabilities"
    ]
  },
  {
    "slug": "github-releases-gh-secure-cli-for-repository-setti-5f8310e4",
    "title": "GitHub Releases gh secure CLI for Repository Settings Check",
    "summary": "GitHub Security Lab introduced gh secure, a CLI extension that audits five core security settings in public repositories. The tool verifies branch protection, private vulnerability reporting, secret scanning, Dependabot alerts, and CodeQL code scanning, flagging any disabled configuration linked to known failures, including CVE-2026-145693. Security teams should run gh secure to identify gaps and enable missing safeguards before potential exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/gh-secure-github-repository-security/",
    "publishedAt": "2026-12-09T09:09:03.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [],
    "aliases": [
      "github-releases-gh-secure-cli-for-repository-setti",
      "article-5f8310e4",
      "5f8310e4",
      "github-releases-gh-secure-cli-for-repository-setti-750294",
      "github-releases-gh-secure-cli-for-repository-settings-check"
    ]
  },
  {
    "slug": "nemesiis-vulnerability-enables-zero-click-iis-atta-36e51ae2",
    "title": "NemesIIS Vulnerability Enables Zero-Click IIS Attacks",
    "summary": "Microsoft IIS and ASP.NET servers suffer NemesIIS (CVE-2026-142748), enabling attackers to execute code via a single unauthenticated HTTP request. The flaw permits remote code execution with a CVSS score of 9.8, threatening Exchange, RD Web Access, and Citrix portals. Microsoft has issued a patch; administrators should update IIS immediately and disable remote management services as a temporary safeguard.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/nemesiis-flaw-exposes-microsoft-iis-servers-to-zero-click-attacks/",
    "publishedAt": "2026-12-09T09:00:37.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-vulnerability-enables-zero-click-iis-atta",
      "article-36e51ae2",
      "36e51ae2",
      "nemesiis-vulnerability-enables-zero-click-iis-atta-393b86",
      "nemesiis-vulnerability-enables-zero-click-iis-attacks"
    ]
  },
  {
    "slug": "rhsa-2026-111226-important-glib-networking-securit-1ea3daee",
    "title": "RHSA-2026:111226: Important: glib-networking security update",
    "summary": "An update for glib-networking is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111226",
    "publishedAt": "2026-12-09T08:29:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111226-important-glib-networking-securit",
      "article-1ea3daee",
      "1ea3daee",
      "rhsa-2026-111226-important-glib-networking-securit-2eef01",
      "rhsa-2026-111226-important-glib-networking-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-111140-moderate-gcc-security-update-92e4afd8",
    "title": "RHSA-2026:111140: Moderate: gcc security update",
    "summary": "An update for gcc is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111140",
    "publishedAt": "2026-12-09T08:23:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111140-moderate-gcc-security-update",
      "article-92e4afd8",
      "92e4afd8",
      "rhsa-2026-111140-moderate-gcc-security-update-2eeefd"
    ]
  },
  {
    "slug": "rhsa-2026-111228-important-glib-networking-securit-6298dfda",
    "title": "RHSA-2026:111228: Important: glib-networking security update",
    "summary": "An update for glib-networking is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111228",
    "publishedAt": "2026-12-09T08:23:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111228-important-glib-networking-securit",
      "article-6298dfda",
      "6298dfda",
      "rhsa-2026-111228-important-glib-networking-securit-2eef01",
      "rhsa-2026-111228-important-glib-networking-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-111229-moderate-gcc-security-update-718593ec",
    "title": "RHSA-2026:111229: Moderate: gcc security update",
    "summary": "An update for gcc is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111229",
    "publishedAt": "2026-12-09T08:23:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111229-moderate-gcc-security-update",
      "article-718593ec",
      "718593ec",
      "rhsa-2026-111229-moderate-gcc-security-update-2eef01"
    ]
  },
  {
    "slug": "rhsa-2026-111173-moderate-gcc-security-update-a2adf274",
    "title": "RHSA-2026:111173: Moderate: gcc security update",
    "summary": "An update for gcc is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111173",
    "publishedAt": "2026-12-09T08:12:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111173-moderate-gcc-security-update",
      "article-a2adf274",
      "a2adf274",
      "rhsa-2026-111173-moderate-gcc-security-update-2eeefe"
    ]
  },
  {
    "slug": "rhsa-2026-111227-moderate-gcc-security-update-4ff509cc",
    "title": "RHSA-2026:111227: Moderate: gcc security update",
    "summary": "An update for gcc is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111227",
    "publishedAt": "2026-12-09T08:12:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111227-moderate-gcc-security-update",
      "article-4ff509cc",
      "4ff509cc",
      "rhsa-2026-111227-moderate-gcc-security-update-2eef01"
    ]
  },
  {
    "slug": "microsoft-ai-safety-framework-treats-agents-as-ins-51ff0671",
    "title": "Microsoft AI Safety Framework Treats Agents as Insider Risks",
    "summary": "Microsoft unveiled its 'AI Safety Can't Wait' framework, treating AI agents as insider threats. The framework requires AI agents to have identities, enforce kill switches on systems, and mandates government testing of advanced models before release, with mandatory incident reporting. Adopting organizations must implement identity controls, enforce kill switches, and comply with testing and reporting obligations to mitigate insider risk.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/microsoft-ai-safety-framework-reporting/",
    "publishedAt": "2026-12-09T07:30:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-ai-safety-framework-treats-agents-as-ins",
      "article-51ff0671",
      "51ff0671",
      "microsoft-ai-safety-framework-treats-agents-as-ins-317e43",
      "microsoft-ai-safety-framework-treats-agents-as-insider-risks"
    ]
  },
  {
    "slug": "rhsa-2026-111139-moderate-gcc-security-update-84082c90",
    "title": "RHSA-2026:111139: Moderate: gcc security update",
    "summary": "An update for gcc is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111139",
    "publishedAt": "2026-12-09T07:11:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111139-moderate-gcc-security-update",
      "article-84082c90",
      "84082c90",
      "rhsa-2026-111139-moderate-gcc-security-update-2eeefd"
    ]
  },
  {
    "slug": "iis2bleed-turns-windows-memory-leak-into-unauthent-06e96f3f",
    "title": "IIS2Bleed Turns Windows Memory Leak into Unauthenticated RCE",
    "summary": "A flaw in HTTP.sys, the Windows driver for IIS, can leak server memory to any network user. Researchers showed the leak exposes ASP.NET cryptographic keys, enabling unauthenticated command execution, a 7.5-rated vulnerability. Microsoft has issued a patch; apply it immediately to block exploitation in the wild for all affected servers and monitor logs daily.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/iis2bleed-researchers-turn-75-rated.html",
    "publishedAt": "2026-12-09T07:04:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "iis2bleed-turns-windows-memory-leak-into-unauthent",
      "article-06e96f3f",
      "06e96f3f",
      "iis2bleed-turns-windows-memory-leak-into-unauthent-24c067",
      "iis2bleed-turns-windows-memory-leak-into-unauthenticated-rce"
    ]
  },
  {
    "slug": "rawtrail-monitors-claude-code-activity-on-macos-71362a75",
    "title": "RawTrail Monitors Claude Code Activity on macOS",
    "summary": "RawTrail is a macOS tool that records processes, file changes, and network connections initiated by the Claude Code coding agent. It correlates activity to the Claude session, alerting when the session accesses an SSH key or cloud credential via an external program, and can block such reads in protect mode. Deploy RawTrail to monitor workflows and prevent accidental credential exposure.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/rawtrail-ai-coding-agent-security/",
    "publishedAt": "2026-12-09T07:00:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rawtrail-monitors-claude-code-activity-on-macos",
      "article-71362a75",
      "71362a75",
      "rawtrail-monitors-claude-code-activity-on-macos-42cc9f"
    ]
  },
  {
    "slug": "microsoft-fixes-critical-asp-net-rce-vulnerability-5f895541",
    "title": "Microsoft Fixes Critical ASP.NET RCE Vulnerability",
    "summary": "A critical flaw in classic ASP.NET allows unauthenticated code execution on IIS servers with ASP.NET enabled. The vulnerability, identified as CVE-2026-142748 (NemesIIS), carries a CVSS score of 9.8 and has no known active exploitation. Microsoft released a patch in the latest security update; apply it immediately to eliminate the risk for all affected systems.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-microsoft-aspnet-flaw-enables.html",
    "publishedAt": "2026-12-09T06:42:54.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-fixes-critical-asp-net-rce-vulnerability",
      "article-5f895541",
      "5f895541",
      "microsoft-fixes-critical-asp-net-rce-vulnerability-22cfdd"
    ]
  },
  {
    "slug": "adversa-ai-aidr-platform-mitigates-coding-agent-ri-e1800982",
    "title": "Adversa AI AIDR Platform Mitigates Coding Agent Risks",
    "summary": "Adversa introduced its AIDR platform to monitor AI coding agents that operate with employee permissions. The platform tracks agents like Claude Code, Copilot, Cursor, and Codex, monitoring their interactions with MCP servers and other tools to detect configuration drift and damage. Security teams should deploy AIDR to observe agent behavior, enforce consistent configurations, and reduce the backlog of incident investigations.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/product-showcase-adversa-ai-aidr-platform/",
    "publishedAt": "2026-12-09T06:30:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "adversa-ai-aidr-platform-mitigates-coding-agent-ri",
      "article-e1800982",
      "e1800982",
      "adversa-ai-aidr-platform-mitigates-coding-agent-ri-2a640a",
      "adversa-ai-aidr-platform-mitigates-coding-agent-risks"
    ]
  },
  {
    "slug": "microsoft-addresses-1-329-flaws-two-actively-explo-e1c9dd02",
    "title": "Microsoft Addresses 1,329 Flaws, Two Actively Exploited",
    "summary": "Microsoft released a security update fixing a record 1,329 flaws across Windows, Office, SQL Server, Developer Tools, and SharePoint. Two publicly known vulnerabilities were actively exploited at the time of release, underscoring the urgency of applying the patches. Security teams should deploy the update immediately and verify that all affected components are patched.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/microsoft-patches-record-1329-security.html",
    "publishedAt": "2026-12-09T06:22:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-addresses-1-329-flaws-two-actively-explo",
      "article-e1c9dd02",
      "e1c9dd02",
      "microsoft-addresses-1-329-flaws-two-actively-explo-2c527e",
      "microsoft-addresses-1-329-flaws-two-actively-exploited"
    ]
  },
  {
    "slug": "ivanti-sap-watchguard-patch-critical-cvss-10-0-fla-190de777",
    "title": "Ivanti, SAP, WatchGuard Patch Critical CVSS 10.0 Flaws",
    "summary": "Ivanti, SAP, and WatchGuard issued patches for three CVSS 10.0 bugs that require no login. The most severe flaw permits remote code execution on Ivanti IT Service Management servers, while the others allow data read and modification in SAP Commerce Cloud. Apply the vendor patches immediately and verify that all affected systems are updated to mitigate the high-risk vulnerabilities.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/ivanti-sap-and-watchguard-patch.html",
    "publishedAt": "2026-12-09T06:22:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ivanti-sap-watchguard-patch-critical-cvss-10-0-fla",
      "article-190de777",
      "190de777",
      "ivanti-sap-watchguard-patch-critical-cvss-10-0-fla-511067",
      "ivanti-sap-watchguard-patch-critical-cvss-10-0-flaws"
    ]
  },
  {
    "slug": "red-hat-updates-gcc-toolset-16-for-security-7bc4d816",
    "title": "Red Hat Updates GCC Toolset 16 for Security",
    "summary": "Red Hat released a security update for gcc-toolset-16-gcc on RHEL 8, rated Moderate by Product Security. The update addresses multiple vulnerabilities, each with a CVSS base score listed in the CVE references, and mitigates potential code-execution risks. Administrators should apply the patch to all affected gcc-toolset installations to ensure compliance with the latest security posture.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111088",
    "publishedAt": "2026-12-09T06:09:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-gcc-toolset-16-for-security",
      "article-7bc4d816",
      "7bc4d816",
      "red-hat-updates-gcc-toolset-16-for-security-2eeefa"
    ]
  },
  {
    "slug": "ubuntu-popt-vulnerabilities-cve-2026-18739-18743-1-d4dc42dc",
    "title": "Ubuntu Popt Vulnerabilities CVE-2026-18739, 18743, 18839",
    "summary": "Ubuntu Security Notice USN-9724-1 reports three popt library flaws (CVE-2026-18739, CVE-2026-18743, CVE-2026-18839) that let local attackers corrupt memory and possibly execute arbitrary code. The vulnerabilities stem from improper handling of nested arguments, configuration files, and help-text option tables. Apply the latest Ubuntu patch or upgrade to mitigate exploitation and verify installation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9724-1",
    "publishedAt": "2026-12-09T06:05:45.000Z",
    "cves": [
      "CVE-2026-18739",
      "CVE-2026-18743",
      "CVE-2026-18839"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-popt-vulnerabilities-cve-2026-18739-18743-1",
      "article-d4dc42dc",
      "d4dc42dc",
      "ubuntu-popt-vulnerabilities-cve-2026-18739-18743-1-7e261f",
      "ubuntu-popt-vulnerabilities-cve-2026-18739-18743-18839"
    ]
  },
  {
    "slug": "boards-question-ai-agent-reach-in-2027-add267cb",
    "title": "Boards Question AI Agent Reach in 2027",
    "summary": "Employees built AI agents in 2026, prompting boards in 2027 to demand visibility into their reach and security posture. The advisory outlines questions around data access, control, and compliance that security teams must answer to satisfy auditors and mitigate potential misuse. Security teams should document agent capabilities, implement monitoring, and prepare governance frameworks to address board inquiries.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/kanopy-security-ai-agent-audit-readiness/",
    "publishedAt": "2026-12-09T06:00:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "boards-question-ai-agent-reach-in-2027",
      "article-add267cb",
      "add267cb",
      "boards-question-ai-agent-reach-in-2027-6a86df"
    ]
  },
  {
    "slug": "phishing-mimics-haulier-emails-to-hijack-cargo-17c20535",
    "title": "Phishing Mimics Haulier Emails to Hijack Cargo",
    "summary": "European cargo owners face phishing emails that imitate legitimate haulier addresses, enabling thieves to hijack shipments. Europol reports the tactic uses domain spoofing and social engineering to redirect truckloads of steel, coffee, and cheese from rest areas. Operators should verify sender authenticity, enforce domain-based authentication, and train staff to spot subtle email alterations to stop cargo fraud.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/europol-cargo-fraud-lookalike-domains/",
    "publishedAt": "2026-12-09T05:30:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "phishing-mimics-haulier-emails-to-hijack-cargo",
      "article-17c20535",
      "17c20535",
      "phishing-mimics-haulier-emails-to-hijack-cargo-1d3375"
    ]
  },
  {
    "slug": "microsoft-releases-exchange-server-security-update-aeaba352",
    "title": "Microsoft Releases Exchange Server Security Updates, but Actively Exploited Zero-Day Remains Unfixed",
    "summary": "Microsoft released its December 2026 security update for Exchange Server Subscription Edition (SE) on December 8, but the package does not fix CVE-2026-145693, a zero-day that Microsoft says attackers are already exploiting. The company plans to deliver a permanent fix in a future Exchange SE update.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/exchange-zero-day-remains-unfixed/",
    "publishedAt": "2026-12-09T05:15:30.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-releases-exchange-server-security-update",
      "article-aeaba352",
      "aeaba352",
      "microsoft-releases-exchange-server-security-update-2da14c",
      "microsoft-releases-exchange-server-security-updates-but-acti"
    ]
  },
  {
    "slug": "ai-agent-off-switch-governance-lacks-unified-contr-ae05a01b",
    "title": "AI Agent Off-Switch Governance Lacks Unified Control",
    "summary": "A survey of 214 security leaders shows disabling a misbehaving AI agent requires multiple steps across different systems. Two-thirds of respondents cannot cut an agent off in a single move, revealing fragmented control logic and absent unified off-switch mechanisms. Security teams should centralize agent management, enforce consistent shutdown protocols, and conduct regular drills to enable rapid deactivation of rogue AI.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/09/security-revoke-ai-agent-access/",
    "publishedAt": "2026-12-09T05:00:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-off-switch-governance-lacks-unified-contr",
      "article-ae05a01b",
      "ae05a01b",
      "ai-agent-off-switch-governance-lacks-unified-contr-258c44",
      "ai-agent-off-switch-governance-lacks-unified-control"
    ]
  },
  {
    "slug": "anthropic-blocks-claude-ai-for-cryptography-attack-a128aa98",
    "title": "Anthropic Blocks Claude AI for Cryptography Attacks",
    "summary": "Anthropic announced safeguards that prohibit its Claude AI models from aiding in creating new methods to compromise widely used cryptographic systems. The policy update, effective immediately, targets potential misuse of AI in developing cryptanalysis techniques that could undermine encryption protocols. Developers must comply with the revised terms, and organizations should review AI integration practices to align with Anthropic's restrictions.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/anthropic-bans-use-of-claude-ai-to.html",
    "publishedAt": "2026-12-09T04:52:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "anthropic-blocks-claude-ai-for-cryptography-attack",
      "article-a128aa98",
      "a128aa98",
      "anthropic-blocks-claude-ai-for-cryptography-attack-11b66e",
      "anthropic-blocks-claude-ai-for-cryptography-attacks"
    ]
  },
  {
    "slug": "red-hat-updates-gstreamer1-for-security-f2e71f8e",
    "title": "Red Hat Updates GStreamer1 for Security",
    "summary": "Red Hat issued a security update for gstreamer1 on RHEL 8.4, rated Important by Product Security. The patch addresses multiple vulnerabilities, each with a CVSS base score provided in the CVE references, preventing potential remote code execution. Administrators should apply the update to all gstreamer1 installations to maintain system integrity and comply with security guidelines.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111081",
    "publishedAt": "2026-12-09T04:22:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-gstreamer1-for-security",
      "article-f2e71f8e",
      "f2e71f8e",
      "red-hat-updates-gstreamer1-for-security-2eeefa"
    ]
  },
  {
    "slug": "microsoft-teams-android-vulnerability-could-let-ha-514c7b71",
    "title": "Microsoft Teams Android Vulnerability Could Let Hackers Steal Login Tokens Through Meeting Alerts",
    "summary": "Microsoft patched a vulnerability in Teams for Android that could let a signed-in attacker steal another participant’s login tokens through an alert displayed during a meeting. The attacker needs permission to send messages in the meeting, and the target must tap the alert in the Android app.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-teams-android-flaw/",
    "publishedAt": "2026-12-09T03:46:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-teams-android-vulnerability-could-let-ha",
      "article-514c7b71",
      "514c7b71",
      "microsoft-teams-android-vulnerability-could-let-ha-3a31e3",
      "microsoft-teams-android-vulnerability-could-let-hackers-stea"
    ]
  },
  {
    "slug": "microsoft-iis-nemesiis-flaw-lets-hackers-take-over-74a115f6",
    "title": "Microsoft IIS NemesIIS Flaw Lets Hackers Take Over Web Servers With a Single HTTP Request",
    "summary": "Microsoft has released a security update for NemesIIS, a critical vulnerability that lets an attacker run code on an affected Microsoft Internet Information Services (IIS) web server with a single HTTP request. Searchlight Cyber reproduced the issue on a fresh Windows installation with IIS and ASP.NET enabled and the default website configuration left unchanged.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nemesiis-vulnerability/",
    "publishedAt": "2026-12-09T02:56:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-iis-nemesiis-flaw-lets-hackers-take-over",
      "article-74a115f6",
      "74a115f6",
      "microsoft-iis-nemesiis-flaw-lets-hackers-take-over-2a170a",
      "microsoft-iis-nemesiis-flaw-lets-hackers-take-over-web-serve"
    ]
  },
  {
    "slug": "red-hat-issues-ghostscript-security-update-a6248b66",
    "title": "Red Hat Issues Ghostscript Security Update",
    "summary": "Red Hat released a security update for Ghostscript on RHEL 8.8 Update Services for SAP and Telecommunications. The update addresses multiple vulnerabilities rated Important by Red Hat Product Security, each with a CVSS base score available via CVE links. Users should apply the Ghostscript update immediately to mitigate the identified security risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111015",
    "publishedAt": "2026-12-09T02:06:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-ghostscript-security-update",
      "article-a6248b66",
      "a6248b66",
      "red-hat-issues-ghostscript-security-update-2eeef9"
    ]
  },
  {
    "slug": "asian-financial-centers-hit-by-multiple-breaches-d115f10b",
    "title": "Asian Financial Centers Hit by Multiple Breaches",
    "summary": "Threat actors breached financial institutions in South Korea, Singapore, and Hong Kong within days, compromising customer data and operational systems. The attacks exploited known vulnerabilities and credential theft, exposing sensitive financial information and disrupting banking services; no evidence of ransomware was reported.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/south-korea-singapore-hong-kong-scramble-financial-breaches",
    "publishedAt": "2026-12-09T02:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "asian-financial-centers-hit-by-multiple-breaches",
      "article-d115f10b",
      "d115f10b",
      "asian-financial-centers-hit-by-multiple-breaches-5848fb"
    ]
  },
  {
    "slug": "red-hat-issues-ghostscript-update-for-rhel-8-6-1ab19f75",
    "title": "Red Hat Issues Ghostscript Update for RHEL 8.6",
    "summary": "Red Hat released a security update for Ghostscript on RHEL 8.6 Advanced Mission Critical and Extended Update Support. The update addresses multiple vulnerabilities rated Important by Red Hat Product Security, each with a CVSS base score available via CVE links. Users should apply the Ghostscript update immediately to mitigate the identified security risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111011",
    "publishedAt": "2026-12-09T01:54:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-ghostscript-update-for-rhel-8-6",
      "article-1ab19f75",
      "1ab19f75",
      "red-hat-issues-ghostscript-update-for-rhel-8-6-2eeef9"
    ]
  },
  {
    "slug": "chrome-159-released-for-android-42397f6d",
    "title": "Chrome 159 Released for Android",
    "summary": "Google released Chrome 159 for Android, providing stability and performance improvements across the mobile browser. The update includes the same security fixes as the corresponding desktop releases, ensuring consistent protection across platforms. Administrators should update via Google Play within the next few days to maintain up-to-date security posture and compliance.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-for-android-update_01806572868.html",
    "publishedAt": "2026-12-09T01:45:15.694Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-159-released-for-android",
      "article-42397f6d",
      "42397f6d",
      "chrome-159-released-for-android-3babe0"
    ]
  },
  {
    "slug": "ubuntu-php-regression-fixes-multiple-vulnerabiliti-8b3f294b",
    "title": "Ubuntu PHP Regression Fixes Multiple Vulnerabilities",
    "summary": "Ubuntu 26.10 and 26.04 LTS face PHP regression vulnerabilities in worker shutdown, OpenSSL-signed Phar archives, and CGI path handling. The flaws stem from improper memory management and signature verification, enabling arbitrary code execution or denial of service; CVE-2026-129182 is identified. Ubuntu has released an update correcting these regressions; administrators should apply the latest PHP package to mitigate the risks.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9185-2",
    "publishedAt": "2026-12-09T00:54:11.000Z",
    "cves": [
      "CVE-2026-129182"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-php-regression-fixes-multiple-vulnerabiliti",
      "article-8b3f294b",
      "8b3f294b",
      "ubuntu-php-regression-fixes-multiple-vulnerabiliti-7e77ee",
      "ubuntu-php-regression-fixes-multiple-vulnerabilities"
    ]
  },
  {
    "slug": "threatwatch-nemesiis-cve-2026-142748-tracker-464ebce0",
    "title": "ThreatWatch: NemesIIS (CVE-2026-142748) Tracker",
    "summary": "GreyNoise is tracking threat activity assessed to be related to CVE-2026-142748, also known as NemesIIS: IPs targeting the vulnerability, IPs focused on Microsoft IIS and Exchange, and the disclosure timeline.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "GreyNoise Labs",
    "sourceUrl": "https://www.greynoise.io/blog/threatwatch-nemesiis-cve-2026-142748-tracker",
    "publishedAt": "2026-12-09T00:00:00.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "threatwatch-nemesiis-cve-2026-142748-tracker",
      "article-464ebce0",
      "464ebce0",
      "threatwatch-nemesiis-cve-2026-142748-tracker-7a3cea"
    ]
  },
  {
    "slug": "uk-unveils-national-cyber-action-plan-75eb324a",
    "title": "UK Unveils National Cyber Action Plan",
    "summary": "The UK government has launched its National Cyber Action Plan, a policy aimed at strengthening cyber defenses across the country. The plan emphasizes mandatory adoption of basic security controls by all organizations to counter criminal and state-sponsored hacking threats. Implementation will involve guidance, compliance monitoring, and potential regulatory enforcement to ensure widespread baseline security practices.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/uk-national-cyber-action-plan",
    "publishedAt": "2026-12-09T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-unveils-national-cyber-action-plan",
      "article-75eb324a",
      "75eb324a",
      "uk-unveils-national-cyber-action-plan-5c8f5b"
    ]
  },
  {
    "slug": "gitlab-patch-release-19-6-3-19-5-10-19-4-12-fe2a61fc",
    "title": "GitLab Patch Release: 19.6.3, 19.5.10, 19.4.12",
    "summary": "On December 9, 2026, we released versions 19.6.3, 19.5.10, 19.4.12 for GitLab Community Edition (CE) and Enterprise Edition (EE). These versions contain important bug and security fixes, and we strongly recommend that all self-managed GitLab installations be upgraded to one of these versions immediately. GitLab releases fixes for vulnerabilities in patch releases. The vulnerabilities are tracked as CVE-2026-109113, CVE-2026-137111, CVE-2026-137112.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "GitLab Security Releases",
    "sourceUrl": "https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-3-released/",
    "publishedAt": "2026-12-09T00:00:00.000Z",
    "cves": [
      "CVE-2026-109113",
      "CVE-2026-137111",
      "CVE-2026-137112",
      "CVE-2026-1006",
      "CVE-2026-13349",
      "CVE-2026-100167",
      "CVE-2026-144707",
      "CVE-2026-92884",
      "CVE-2026-137740",
      "CVE-2026-141365",
      "CVE-2026-145260",
      "CVE-2026-141181",
      "CVE-2026-110942",
      "CVE-2026-135063",
      "CVE-2026-107339",
      "CVE-2026-146781",
      "CVE-2026-108294",
      "CVE-2026-102431",
      "CVE-2026-140331",
      "CVE-2026-18735",
      "CVE-2026-102494",
      "CVE-2026-137125",
      "CVE-2026-137811",
      "CVE-2026-108091",
      "CVE-2026-19227",
      "CVE-2026-104903",
      "CVE-2026-103689",
      "CVE-2026-144987",
      "CVE-2026-144986",
      "CVE-2026-139868"
    ],
    "additionalSources": [],
    "aliases": [
      "gitlab-patch-release-19-6-3-19-5-10-19-4-12",
      "article-fe2a61fc",
      "fe2a61fc",
      "gitlab-patch-release-19-6-3-19-5-10-19-4-12-1f34b0"
    ]
  },
  {
    "slug": "red-hat-releases-flatpak-security-update-a0702fe8",
    "title": "Red Hat Releases Flatpak Security Update",
    "summary": "Red Enterprise Linux 10 now receives a flatpak security update addressing multiple vulnerabilities. The update, rated Important by Red Hat Product Security, mitigates unspecified flaws that could allow privilege escalation or code execution, though no CVE identifiers are listed. Users should apply the latest flatpak package via the RHEL package manager to ensure protection against the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110820",
    "publishedAt": "2026-12-08T23:48:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-flatpak-security-update",
      "article-a0702fe8",
      "a0702fe8",
      "red-hat-releases-flatpak-security-update-2eeea3"
    ]
  },
  {
    "slug": "red-hat-issues-gvisor-tap-vsock-security-update-03340d12",
    "title": "Red Hat Issues gvisor-tap-vsock Security Update",
    "summary": "Red Hat released an important security update for the gvisor-tap-vsock component in RHEL 9.4 Update Services for SAP Solutions. The update addresses vulnerabilities with a CVSS base score that can enable remote code execution or privilege escalation, as detailed in the linked CVE references. Security teams should apply the update immediately and review the CVE references for detailed remediation guidance.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110848",
    "publishedAt": "2026-12-08T23:21:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-gvisor-tap-vsock-security-update",
      "article-03340d12",
      "03340d12",
      "red-hat-issues-gvisor-tap-vsock-security-update-2eeea3"
    ]
  },
  {
    "slug": "red-hat-issues-gvisor-tap-vsock-update-for-rhel-9-8a124623",
    "title": "Red Hat Issues gvisor-tap-vsock Update for RHEL 9.8",
    "summary": "Red Hat released an important security update for the gvisor-tap-vsock component in RHEL 9.8 Extended Update Support. The update mitigates vulnerabilities with a CVSS base score that could allow remote code execution or privilege escalation, as outlined in the CVE references. Apply the update promptly and consult the CVE links for detailed remediation steps.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110842",
    "publishedAt": "2026-12-08T23:20:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-gvisor-tap-vsock-update-for-rhel-9",
      "article-8a124623",
      "8a124623",
      "red-hat-issues-gvisor-tap-vsock-update-for-rhel-9-2eeea3",
      "red-hat-issues-gvisor-tap-vsock-update-for-rhel-9-8"
    ]
  },
  {
    "slug": "rhsa-2026-110850-moderate-container-tools-rhel8-se-273769de",
    "title": "RHSA-2026:110850: Moderate: container-tools:rhel8 security update",
    "summary": "An update for the container-tools:rhel8 module is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110850",
    "publishedAt": "2026-12-08T23:18:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110850-moderate-container-tools-rhel8-se",
      "article-273769de",
      "273769de",
      "rhsa-2026-110850-moderate-container-tools-rhel8-se-2eeea4",
      "rhsa-2026-110850-moderate-container-tools-rhel8-security-upd"
    ]
  },
  {
    "slug": "red-hat-issues-gvisor-tap-vsock-update-27270021",
    "title": "Red Hat Issues gvisor-tap-vsock Update",
    "summary": "Red Enterprise Linux 9.6 EUS now includes a gvisor-tap-vsock security patch. The Important update addresses multiple vulnerabilities that could enable unauthorized code execution or privilege escalation, though specific CVE identifiers are not disclosed. Administrators should install the updated gvisor-tap-vsock package via the RHEL package manager to mitigate the risks system.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110846",
    "publishedAt": "2026-12-08T23:16:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-gvisor-tap-vsock-update",
      "article-27270021",
      "27270021",
      "red-hat-issues-gvisor-tap-vsock-update-2eeea3"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-container-tools-update-87e72088",
    "title": "Red Hat Releases Moderate Container-Tools Update",
    "summary": "Red Hat released a security update for container-tools:rhel8, targeting vulnerabilities in RHEL 8.6 Advanced Mission Critical and Extended Update Support. The patch addresses moderate-severity flaws with CVSS scores up to 6.9, reducing risks of container escape and privilege escalation. Administrators should apply RHSA-2026:110849 immediately and verify container runtime integrity post-installation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110849",
    "publishedAt": "2026-12-08T23:15:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-container-tools-update",
      "article-87e72088",
      "87e72088",
      "red-hat-releases-moderate-container-tools-update-2eeea3"
    ]
  },
  {
    "slug": "rhsa-2026-110844-important-gvisor-tap-vsock-securi-0b424396",
    "title": "RHSA-2026:110844: Important: gvisor-tap-vsock security update",
    "summary": "An update for gvisor-tap-vsock is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110844",
    "publishedAt": "2026-12-08T23:12:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110844-important-gvisor-tap-vsock-securi",
      "article-0b424396",
      "0b424396",
      "rhsa-2026-110844-important-gvisor-tap-vsock-securi-2eeea3",
      "rhsa-2026-110844-important-gvisor-tap-vsock-security-update"
    ]
  },
  {
    "slug": "google-releases-chromeos-beta-update-16905-10-0-6e1d5019",
    "title": "Google Releases ChromeOS Beta Update 16905.10.0",
    "summary": "Google has released a ChromeOS beta channel update to version 16905.10.0 with browser version 160.0.8195.17 for most devices. The release includes unspecified improvements and bug fixes without detailing security vulnerabilities. Beta users receive the update automatically; administrators should monitor stability closely and report issues via official channels.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/beta-channel-update-for-chromeos_01000898261.html",
    "publishedAt": "2026-12-08T23:11:28.621Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-releases-chromeos-beta-update-16905-10-0",
      "article-6e1d5019",
      "6e1d5019",
      "google-releases-chromeos-beta-update-16905-10-0-6c39c0"
    ]
  },
  {
    "slug": "rhsa-2026-110841-important-gvisor-tap-vsock-securi-095b5d36",
    "title": "RHSA-2026:110841: Important: gvisor-tap-vsock security update",
    "summary": "An update for gvisor-tap-vsock is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110841",
    "publishedAt": "2026-12-08T23:10:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110841-important-gvisor-tap-vsock-securi",
      "article-095b5d36",
      "095b5d36",
      "rhsa-2026-110841-important-gvisor-tap-vsock-securi-2eeea3",
      "rhsa-2026-110841-important-gvisor-tap-vsock-security-update"
    ]
  },
  {
    "slug": "anthropic-blocks-ai-cryptanalysis-of-ecc-5c8ed7b5",
    "title": "Anthropic Blocks AI Cryptanalysis of ECC",
    "summary": "Anthropic updated its usage policy to block Claude AI models from developing new methods to break widely used cryptography amid concerns over a reported ECC weakness. The change targets potential AI-assisted cryptanalysis but does not reference a specific vulnerability or CVE. Security teams should review Anthropic’s policy updates and monitor for future ECC disclosures.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/anthropic-blocks-ai-assisted-cryptanalysis-amid-fears-of-ecc-weakness/",
    "publishedAt": "2026-12-08T22:56:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "anthropic-blocks-ai-cryptanalysis-of-ecc",
      "article-5c8ed7b5",
      "5c8ed7b5",
      "anthropic-blocks-ai-cryptanalysis-of-ecc-2121d0"
    ]
  },
  {
    "slug": "microsoft-issues-december-patch-tuesday-update-fix-32840a3b",
    "title": "Microsoft Issues December Patch Tuesday Update Fixing 1,300+ Flaws, Including Critical Exchange Zero-Day CVE-2026-145693",
    "summary": "Microsoft released a December Patch Tuesday update addressing over 1,300 security flaws, including a critical, unpatched CVE-2026-145693 that allows attackers to read or send email via vulnerable Exchange Server mailboxes. The update also fixes other zero-day vulnerabilities and a severe .NET flaw named NemesIIS. Administrators must apply the patches immediately to mitigate exploitation risks.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/microsoft-2026-1300-patch-tuesday-fixes",
    "publishedAt": "2026-12-08T22:35:06.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [
      {
        "source": "CrowdStrike",
        "sourceUrl": "https://www.crowdstrike.com/en-us/blog/patch-tuesday-analysis-december-2026/"
      },
      {
        "source": "Krebs on Security",
        "sourceUrl": "https://krebsonsecurity.com/2026/12/microsoft-patches-1300-flaws-warns-of-exchange-zero-day/"
      }
    ],
    "aliases": [
      "microsoft-issues-december-patch-tuesday-update-fix",
      "article-32840a3b",
      "32840a3b",
      "microsoft-issues-december-patch-tuesday-update-fix-5e0bb8",
      "microsoft-issues-december-patch-tuesday-update-fixing-1-300-"
    ]
  },
  {
    "slug": "llm-assisted-attackers-steal-auth-secrets-from-ape-2154ef33",
    "title": "LLM-Assisted Attackers Steal Auth Secrets from Apereo CAS",
    "summary": "An attacker employing a large-language-model-assisted framework compromised three organizations using the open-source Apereo Central Authentication Service (CAS) single sign-on solution. The breach involved exfiltration of authentication secrets, enabling unauthorized access to protected resources, and was facilitated by automated credential-guessing and phishing techniques. Security teams should enforce multi-factor authentication, rotate secrets, and monitor for anomalous credential usage to mitigate similar attacks.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ai-assisted-hackers-stole-auth-secrets-in-apereo-cas-attacks/",
    "publishedAt": "2026-12-08T22:26:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "llm-assisted-attackers-steal-auth-secrets-from-ape",
      "article-2154ef33",
      "2154ef33",
      "llm-assisted-attackers-steal-auth-secrets-from-ape-59e985",
      "llm-assisted-attackers-steal-auth-secrets-from-apereo-cas"
    ]
  },
  {
    "slug": "microsoft-patch-tuesday-december-2026-tue-dec-8th-7e482ab6",
    "title": "Microsoft Patch Tuesday: December 2026, (Tue, Dec 8th)",
    "summary": "Microsoft today published patches for 1,329 vulnerabilities. Two of these vulnerabilities are already being exploited, and two others have already been made public. This continues the recent trend of large Patch Tuesday releases exceeding 1,000 vulnerabilities.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33588",
    "publishedAt": "2026-12-08T22:19:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-patch-tuesday-december-2026-tue-dec-8th",
      "article-7e482ab6",
      "7e482ab6",
      "microsoft-patch-tuesday-december-2026-tue-dec-8th-57dd82"
    ]
  },
  {
    "slug": "usn-9751-1-gdcm-vulnerabilities-d942e99d",
    "title": "USN-9751-1: GDCM vulnerabilities",
    "summary": "Emmanuel Tacheau discovered that GDCM did not correctly handle parsing certain DICOM files. If a user or automated system were tricked into opening a specially crafted file, an attacker could possibly use this issue to leak sensitive information.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9751-1",
    "publishedAt": "2026-12-08T22:14:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9751-1-gdcm-vulnerabilities",
      "article-d942e99d",
      "d942e99d",
      "usn-9751-1-gdcm-vulnerabilities-7e24cd"
    ]
  },
  {
    "slug": "microsoft-releases-december-2026-patch-tuesday-133-28f5d8f4",
    "title": "Microsoft Releases December 2026 Patch Tuesday, 1330 Vulnerabilities",
    "summary": "Microsoft released its December 2026 Patch Tuesday, addressing 1330 vulnerabilities across multiple products, including 108 rated critical. Two vulnerabilities were confirmed exploited in the wild, indicating active exploitation of at least one critical flaw. Microsoft has issued patches for all affected products; security teams should apply updates immediately to mitigate risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cisco Talos",
    "sourceUrl": "https://blog.talosintelligence.com/microsoft-patch-tuesday-for-december-2026/",
    "publishedAt": "2026-12-08T21:47:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-releases-december-2026-patch-tuesday-133",
      "article-28f5d8f4",
      "28f5d8f4",
      "microsoft-releases-december-2026-patch-tuesday-133-4452ee",
      "microsoft-releases-december-2026-patch-tuesday-1330-vulnerab"
    ]
  },
  {
    "slug": "mcp-servers-harbor-100-vulnerabilities-threatening-2651cc59",
    "title": "MCP Servers Harbor 100+ Vulnerabilities Threatening AI Systems",
    "summary": "Researchers discovered over 100 vulnerabilities in widely deployed MCP servers, exposing AI systems and corporate networks to manipulation. The flaws stem from insecure configuration handling and insufficient input validation, allowing attackers to inject malicious commands or alter model outputs. No vendor patch is currently available; organizations should disable unused MCP services, apply least-privilege controls, and monitor for anomalous AI behavior.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/insecure-vibe-coded-mcp-servers-jeopardizing-ai-ecosystem",
    "publishedAt": "2026-12-08T21:38:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mcp-servers-harbor-100-vulnerabilities-threatening",
      "article-2651cc59",
      "2651cc59",
      "mcp-servers-harbor-100-vulnerabilities-threatening-74bd10",
      "mcp-servers-harbor-100-vulnerabilities-threatening-ai-system"
    ]
  },
  {
    "slug": "ubuntu-14-04-glib-vulnerabilities-allow-remote-cod-5df70d90",
    "title": "Ubuntu 14.04 GLib Vulnerabilities Allow Remote Code Execution",
    "summary": "Ubuntu 14.04 LTS is affected by multiple GLib flaws that mishandle large buffers and symlinks. These defects, identified as CVE-2021-27218 and CVE-2021-27219, enable remote attackers to crash applications or potentially execute code. Canonical recommends applying the latest security updates for Ubuntu 14.04, though the release is end-of-life, to mitigate risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9750-1",
    "publishedAt": "2026-12-08T21:30:30.000Z",
    "cves": [
      "CVE-2021-27218",
      "CVE-2021-27219"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-14-04-glib-vulnerabilities-allow-remote-cod",
      "article-5df70d90",
      "5df70d90",
      "ubuntu-14-04-glib-vulnerabilities-allow-remote-cod-7e24d1",
      "ubuntu-14-04-glib-vulnerabilities-allow-remote-code-executio"
    ]
  },
  {
    "slug": "uk-bans-under-16s-from-social-media-426346a4",
    "title": "UK Bans Under-16s from Social Media",
    "summary": "The UK government has introduced regulations that will prohibit users under 16 from accessing social media platforms, effective from May. The proposal follows months of work by the executive branch, which announced its drafting in June. Stakeholders should review the forthcoming legislation, adjust compliance programs, and ensure alignment with the new rules.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/uk-unveils-rules-to-ban-children-under-16-from-social-media",
    "publishedAt": "2026-12-08T21:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-bans-under-16s-from-social-media",
      "article-426346a4",
      "426346a4",
      "uk-bans-under-16s-from-social-media-e8f8de"
    ]
  },
  {
    "slug": "rhsa-2026-110760-important-wpa-supplicant-security-6bb27968",
    "title": "RHSA-2026:110760: Important: wpa_supplicant security update",
    "summary": "An update for wpa_supplicant is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110760",
    "publishedAt": "2026-12-08T21:22:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110760-important-wpa-supplicant-security",
      "article-6bb27968",
      "6bb27968",
      "rhsa-2026-110760-important-wpa-supplicant-security-2eeea0",
      "rhsa-2026-110760-important-wpa-supplicant-security-update"
    ]
  },
  {
    "slug": "massive-mops-stealer-campaign-floods-github-with-m-8064809e",
    "title": "Massive Mops Stealer Campaign Floods GitHub With Malicious Repositories",
    "summary": "Threat actors deployed a sprawling Mops Stealer campaign targeting developer environments through malicious public GitHub repositories. Attackers spent months establishing fake account activity before rapidly publishing over 3,500 fraudulent repositories designed to distribute information-stealing malware to unsuspecting users. Security teams should audit repository dependencies, monitor anomalous code downloads, and implement strict endpoint protection against infostealer payloads.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/application-security/github-infostealer-campaign-faked-legitimacy-months",
    "publishedAt": "2026-12-08T21:19:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "massive-mops-stealer-campaign-floods-github-with-m",
      "article-8064809e",
      "8064809e",
      "massive-mops-stealer-campaign-floods-github-with-m-11ccb1",
      "massive-mops-stealer-campaign-floods-github-with-malicious-r"
    ]
  },
  {
    "slug": "rhsa-2026-110592-important-qemu-kvm-security-updat-0d08a198",
    "title": "RHSA-2026:110592: Important: qemu-kvm security update",
    "summary": "An update for qemu-kvm is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110592",
    "publishedAt": "2026-12-08T21:03:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110592-important-qemu-kvm-security-updat",
      "article-0d08a198",
      "0d08a198",
      "rhsa-2026-110592-important-qemu-kvm-security-updat-2eee99",
      "rhsa-2026-110592-important-qemu-kvm-security-update"
    ]
  },
  {
    "slug": "red-hat-releases-maven-3-8-security-update-68a1c989",
    "title": "Red Hat Releases Maven 3.8 Security Update",
    "summary": "Red Hat released a security update for the maven:3.8 module on RHEL 8, addressing several vulnerabilities that could compromise system integrity. Each vulnerability is linked to a CVE entry with a CVSS base score, but no active exploitation has been reported. Red Hat recommends applying the update via standard RHEL update channels to mitigate potential risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110596",
    "publishedAt": "2026-12-08T20:59:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-maven-3-8-security-update",
      "article-68a1c989",
      "68a1c989",
      "red-hat-releases-maven-3-8-security-update-2eee99"
    ]
  },
  {
    "slug": "red-hat-issues-moderate-update-for-oci-seccomp-bpf-3f562f1b",
    "title": "Red Hat Issues Moderate Update for oci-seccomp-bpf-hook",
    "summary": "Red Hat released a moderate-impact update for oci-seccomp-bpf-hook in RHEL 10.2, fixing a flaw that could enable privilege escalation or denial of service. The flaw, rated moderate by Red Hat Product Security, has a CVSS base score in the CVE references, indicating local exploitation potential. Apply RHSA-2026:110598 immediately and review seccomp settings for container workloads to mitigate the issue.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110598",
    "publishedAt": "2026-12-08T20:57:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-moderate-update-for-oci-seccomp-bpf",
      "article-3f562f1b",
      "3f562f1b",
      "red-hat-issues-moderate-update-for-oci-seccomp-bpf-2eee99",
      "red-hat-issues-moderate-update-for-oci-seccomp-bpf-hook"
    ]
  },
  {
    "slug": "usn-9748-1-strongswan-vulnerabilities-03b9e37a",
    "title": "USN-9748-1: strongSwan vulnerabilities",
    "summary": "If a user or automated system were tricked into connecting to a malicious server, a remote attacker could possibly use this issue to cause strongSwan to crash, resulting in a denial of service, or possibly execute arbitrary code. (CVE-2025-62291) Kazuma Matsumoto discovered that strongSwan incorrectly handled EAP-TTLS AVPs when using the eap-ttls plugin.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9748-1",
    "publishedAt": "2026-12-08T20:56:07.000Z",
    "cves": [
      "CVE-2025-62291",
      "CVE-2026-25075",
      "CVE-2026-35329",
      "CVE-2026-35330",
      "CVE-2026-35331",
      "CVE-2026-35332",
      "CVE-2026-35333",
      "CVE-2026-35334",
      "CVE-2026-47895",
      "CVE-2026-78123",
      "CVE-2026-78124",
      "CVE-2026-78126",
      "CVE-2026-78127",
      "CVE-2026-78129",
      "CVE-2026-78130",
      "CVE-2026-78131",
      "CVE-2026-78132",
      "CVE-2026-78134"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9748-1-strongswan-vulnerabilities",
      "article-03b9e37a",
      "03b9e37a",
      "usn-9748-1-strongswan-vulnerabilities-7e2527"
    ]
  },
  {
    "slug": "extendthemes-supply-chain-attack-generates-rogue-w-dada5382",
    "title": "ExtendThemes Supply Chain Attack Generates Rogue WordPress Admins",
    "summary": "A supply-chain compromise poisoned the notification feeds of eight ExtendThemes WordPress plugins, injecting malicious JavaScript that creates rogue administrator accounts. The attack bypasses normal authentication, granting attackers full control over affected sites and enabling persistent backdoor access. Site owners should update plugins to the latest versions, remove compromised feeds, and audit administrator accounts for unauthorized additions.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/extendthemes-supply-chain-attack-creates-rogue-wordpress-admins/",
    "publishedAt": "2026-12-08T20:55:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "extendthemes-supply-chain-attack-generates-rogue-w",
      "article-dada5382",
      "dada5382",
      "extendthemes-supply-chain-attack-generates-rogue-w-513160",
      "extendthemes-supply-chain-attack-generates-rogue-wordpress-a"
    ]
  },
  {
    "slug": "rhsa-2026-110597-important-maven-3-9-security-upda-5aa0881e",
    "title": "RHSA-2026:110597: Important: maven:3.9 security update",
    "summary": "An update for the maven:3.9 module is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110597",
    "publishedAt": "2026-12-08T20:55:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110597-important-maven-3-9-security-upda",
      "article-5aa0881e",
      "5aa0881e",
      "rhsa-2026-110597-important-maven-3-9-security-upda-2eee99",
      "rhsa-2026-110597-important-maven-3-9-security-update"
    ]
  },
  {
    "slug": "edk-ii-heap-overflows-expose-tpm-2-0-boot-vulnerab-076d583e",
    "title": "EDK II Heap Overflows Expose TPM 2.0 Boot Vulnerabilities",
    "summary": "EDK II fails to validate GPT partition tables during measured boot with TPM 2.0, creating heap-based buffer overflows that could allow denial of service or code execution. The same flaw miscalculates measurement event sizes for certain PE images, enabling similar overflows and privilege escalation. Ubuntu 20.04 LTS users should install USN-6638-1, which patches CVE-2022-36763 and CVE-2022-36764, to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9738-1",
    "publishedAt": "2026-12-08T20:37:23.000Z",
    "cves": [
      "CVE-2022-36763",
      "CVE-2022-36764"
    ],
    "additionalSources": [],
    "aliases": [
      "edk-ii-heap-overflows-expose-tpm-2-0-boot-vulnerab",
      "article-076d583e",
      "076d583e",
      "edk-ii-heap-overflows-expose-tpm-2-0-boot-vulnerab-7e259b",
      "edk-ii-heap-overflows-expose-tpm-2-0-boot-vulnerabilities"
    ]
  },
  {
    "slug": "usn-9737-1-drupal-vulnerabilities-85786c2e",
    "title": "USN-9737-1: Drupal vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS. (CVE-2014-2983) It was discovered that the multisite feature in Drupal incorrectly handled certain HTTP Host headers. A remote attacker could possibly use this issue to cause Drupal to consume excessive resources, leading to a denial of service. A remote attacker could possibly use this issue to cause Drupal to consume excessive resources, leading to a denial of service.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9737-1",
    "publishedAt": "2026-12-08T20:36:05.000Z",
    "cves": [
      "CVE-2014-2983",
      "CVE-2014-5019",
      "CVE-2014-5020",
      "CVE-2014-5021",
      "CVE-2014-5022",
      "CVE-2014-5265",
      "CVE-2014-5266",
      "CVE-2014-5267",
      "CVE-2014-9015",
      "CVE-2014-9016",
      "CVE-2015-3231",
      "CVE-2015-3232",
      "CVE-2015-3233",
      "CVE-2015-7943",
      "CVE-2015-3234",
      "CVE-2015-6658",
      "CVE-2015-6659",
      "CVE-2015-6660",
      "CVE-2015-6661",
      "CVE-2015-6665",
      "CVE-2016-3162",
      "CVE-2016-3163",
      "CVE-2016-3164",
      "CVE-2016-3168",
      "CVE-2016-3169",
      "CVE-2016-3170",
      "CVE-2016-6211",
      "CVE-2016-9449",
      "CVE-2016-9451",
      "CVE-2017-6922",
      "CVE-2017-6927",
      "CVE-2017-6928",
      "CVE-2017-6929",
      "CVE-2017-6932",
      "CVE-2019-6339",
      "CVE-2019-6341",
      "CVE-2019-11358",
      "CVE-2020-13662",
      "CVE-2020-13663",
      "CVE-2020-13666",
      "CVE-2020-13672",
      "CVE-2021-32610",
      "CVE-2022-25271"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9737-1-drupal-vulnerabilities",
      "article-85786c2e",
      "85786c2e",
      "usn-9737-1-drupal-vulnerabilities-7e259f"
    ]
  },
  {
    "slug": "aws-cdk-bootstrap-bucket-ownership-vulnerability-c-fada3c1d",
    "title": "AWS CDK Bootstrap Bucket Ownership Vulnerability CVE-2026-146623",
    "summary": "AWS disclosed CVE-2026-146623, a flaw in Aspire.Hosting.AWS .NET that lets unauthenticated actors access the CDK bootstrap S3 bucket during provisioning. The flaw allows reading of Lambda deployment packages and nested CloudFormation templates, and replacing Lambda code, which could enable arbitrary code execution. AWS recommends upgrading to Aspire.Hosting.AWS 13.7.4+ and tightening S3 bucket permissions.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-210-aws/",
    "publishedAt": "2026-12-08T20:27:26.000Z",
    "cves": [
      "CVE-2026-146623"
    ],
    "additionalSources": [],
    "aliases": [
      "aws-cdk-bootstrap-bucket-ownership-vulnerability-c",
      "article-fada3c1d",
      "fada3c1d",
      "aws-cdk-bootstrap-bucket-ownership-vulnerability-c-214825",
      "aws-cdk-bootstrap-bucket-ownership-vulnerability-cve-2026-14"
    ]
  },
  {
    "slug": "docker-vulnerabilities-enable-container-escalation-5cf064fd",
    "title": "Docker Vulnerabilities Enable Container Escalation and Spoofing",
    "summary": "Docker allowed containers to send IPv6 router advertisements, enabling a CAP_NET_RAW container to spoof external hosts or cause denial of service. Improper handling of the --userns-remap option let a remapped root user elevate to real root, and malformed image manifests could crash Docker. Ubuntu 16.04 LTS users should install USN-9736-1, patching CVE-2020-13401, CVE-2021-21284, and manifest flaws, to secure Docker.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9736-1",
    "publishedAt": "2026-12-08T20:24:05.000Z",
    "cves": [
      "CVE-2020-13401",
      "CVE-2021-21284"
    ],
    "additionalSources": [],
    "aliases": [
      "docker-vulnerabilities-enable-container-escalation",
      "article-5cf064fd",
      "5cf064fd",
      "docker-vulnerabilities-enable-container-escalation-7e25a3",
      "docker-vulnerabilities-enable-container-escalation-and-spoof"
    ]
  },
  {
    "slug": "usn-9749-1-suricata-vulnerabilities-b2dfc02e",
    "title": "USN-9749-1: Suricata vulnerabilities",
    "summary": "This issue only affected Ubuntu 16.04 LTS. (CVE-2016-10728) It was discovered that Suricata did not check the IP protocol when matching IPv4 fragments during reassembly. This issue only affected Ubuntu 16.04 LTS and Ubuntu 18.04 LTS. (CVE-2017-7177) It was discovered that Suricata performed redundant content inspection on network traffic matching certain signatures.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9749-1",
    "publishedAt": "2026-12-08T20:15:37.000Z",
    "cves": [
      "CVE-2016-10728",
      "CVE-2017-7177",
      "CVE-2017-15377",
      "CVE-2018-6794",
      "CVE-2018-10242",
      "CVE-2019-18625",
      "CVE-2019-18792",
      "CVE-2023-35852",
      "CVE-2024-32663",
      "CVE-2024-37151",
      "CVE-2024-38535",
      "CVE-2024-45796",
      "CVE-2024-55626",
      "CVE-2025-29918"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9749-1-suricata-vulnerabilities",
      "article-b2dfc02e",
      "b2dfc02e",
      "usn-9749-1-suricata-vulnerabilities-7e2523"
    ]
  },
  {
    "slug": "usn-9744-1-prosody-vulnerabilities-0dd30258",
    "title": "USN-9744-1: Prosody vulnerabilities",
    "summary": "After this update, only local users can use the proxy65 component by default, unless the proxy65_open_access or proxy65_acl option is set. (CVE-2021-32917) Travis Burtrum discovered that the default settings of Prosody did not sufficiently limit the resources used by remote connections. This issue only affected Ubuntu 18.04 LTS and Ubuntu 20.04 LTS. (CVE-2021-32919) Kim Alvefur discovered that Prosody did not limit TLS renegotiation requests.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9744-1",
    "publishedAt": "2026-12-08T20:09:00.000Z",
    "cves": [
      "CVE-2021-32917",
      "CVE-2021-32919",
      "CVE-2017-18265",
      "CVE-2018-10847",
      "CVE-2021-32918",
      "CVE-2021-32920",
      "CVE-2021-32921",
      "CVE-2022-0217",
      "CVE-2026-43504",
      "CVE-2026-43505",
      "CVE-2026-43506",
      "CVE-2026-43507"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9744-1-prosody-vulnerabilities",
      "article-0dd30258",
      "0dd30258",
      "usn-9744-1-prosody-vulnerabilities-7e2536"
    ]
  },
  {
    "slug": "chrome-159-adds-273-security-fixes-including-angle-60e7c1a9",
    "title": "Chrome 159 Adds 273 Security Fixes, Including ANGLE Overflow",
    "summary": "Google Chrome 159 is promoted to the stable channel, delivering 273 security fixes across Windows, Mac, and Linux platforms. Among the updates, CVE-2026-147933, a buffer overflow in the ANGLE graphics layer, is addressed, preventing potential remote code execution. Users should update to Chrome 159.0.8154.58 or later to apply the patches and maintain system integrity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01009249016.html",
    "publishedAt": "2026-12-08T20:08:25.807Z",
    "cves": [
      "CVE-2026-147933"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-159-adds-273-security-fixes-including-angle",
      "article-60e7c1a9",
      "60e7c1a9",
      "chrome-159-adds-273-security-fixes-including-angle-6a5559",
      "chrome-159-adds-273-security-fixes-including-angle-overflow"
    ]
  },
  {
    "slug": "chrome-extended-stable-update-addresses-25-cves-e921d925",
    "title": "Chrome Extended Stable Update Addresses 25 CVEs",
    "summary": "Google Chrome released Extended Stable update 156.0.8078.149 for Windows and Mac, fixing 25 security issues. The update patches multiple vulnerabilities, notably CVE-2026-141683, CVE-2026-141692, and CVE-2026-147989, all rated Critical, plus several High CVEs. Users should install the update promptly to mitigate the identified critical risks via the Chrome update channel today.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/extended-stable-update-for-desktop_01679392821.html",
    "publishedAt": "2026-12-08T20:08:16.152Z",
    "cves": [
      "CVE-2026-141683",
      "CVE-2026-141692",
      "CVE-2026-147989"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-extended-stable-update-addresses-25-cves",
      "article-e921d925",
      "e921d925",
      "chrome-extended-stable-update-addresses-25-cves-6d327a"
    ]
  },
  {
    "slug": "usn-9740-1-gstreamer-bad-plugins-vulnerabilities-cbb670a1",
    "title": "USN-9740-1: GStreamer Bad Plugins vulnerabilities",
    "summary": "This issue was previously fixed for Ubuntu 16.04 LTS and Ubuntu 18.04 LTS in USN-8205-1, but that fix could cause GStreamer Bad Plugins to crash when handling certain invalid MXF files. (CVE-2023-40474) Michael Randrianantenaina discovered that the MXF demuxer in GStreamer Bad Plugins incorrectly handled certain AES3 audio data, which could lead to an integer overflow.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9740-1",
    "publishedAt": "2026-12-08T20:07:35.000Z",
    "cves": [
      "CVE-2023-40474",
      "CVE-2016-9809",
      "CVE-2016-9812",
      "CVE-2016-9813",
      "CVE-2017-5843",
      "CVE-2017-5848",
      "CVE-2021-3185",
      "CVE-2023-37329",
      "CVE-2023-40475",
      "CVE-2023-44446",
      "CVE-2026-2923",
      "CVE-2026-3082",
      "CVE-2026-12891",
      "CVE-2026-12892",
      "CVE-2026-14935",
      "CVE-2026-52718",
      "CVE-2026-52719",
      "CVE-2026-52720",
      "CVE-2026-52722",
      "CVE-2026-53702",
      "CVE-2026-59691",
      "CVE-2026-59692"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9740-1-gstreamer-bad-plugins-vulnerabilities",
      "article-cbb670a1",
      "cbb670a1",
      "usn-9740-1-gstreamer-bad-plugins-vulnerabilities-7e2545"
    ]
  },
  {
    "slug": "github-releases-gh-secure-repository-tool-93fb3202",
    "title": "GitHub Releases gh Secure Repository Tool",
    "summary": "GitHub has released gh secure, a free command-line extension that enables core security settings for public repositories with a single command. The tool automates configuration of vulnerability alerts, secret scanning, and dependency review, streamlining initial security hardening. Security teams should run gh secure on new repositories and review the resulting settings to maintain compliance.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/security/secure-your-repository-in-two-minutes-gh-secure/",
    "publishedAt": "2026-12-08T20:06:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-releases-gh-secure-repository-tool",
      "article-93fb3202",
      "93fb3202",
      "github-releases-gh-secure-repository-tool-2e44ef"
    ]
  },
  {
    "slug": "ubuntu-patches-mod-auth-openidc-redirect-xss-dos-f-b0aea11e",
    "title": "Ubuntu patches mod_auth_openidc redirect, XSS, DoS flaws",
    "summary": "Ubuntu disclosed three mod_auth_openidc flaws in Apache on 16.04, 18.04, and 20.04 LTS, allowing remote attackers to redirect users, inject XSS, or crash the server. CVE-2019-14857, CVE-2019-1010247, and CVE-2021-32785 stem from validation, parameters, and unencrypted Redis cache keys, enabling phishing, XSS, and DoS.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9742-1",
    "publishedAt": "2026-12-08T20:04:53.000Z",
    "cves": [
      "CVE-2019-14857",
      "CVE-2019-1010247",
      "CVE-2021-32785"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-patches-mod-auth-openidc-redirect-xss-dos-f",
      "article-b0aea11e",
      "b0aea11e",
      "ubuntu-patches-mod-auth-openidc-redirect-xss-dos-f-7e253e",
      "ubuntu-patches-mod-auth-openidc-redirect-xss-dos-flaws"
    ]
  },
  {
    "slug": "usn-9747-1-salt-vulnerabilities-355ee6cc",
    "title": "USN-9747-1: Salt vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS. (CVE-2020-17490) It was discovered that Salt incorrectly handled crafted paths in the file client cache. On Ubuntu 18.04 LTS, this update also fixes a regression introduced by the previous fix for this issue in USN-6948-1, which prevented pillar files from being written into subdirectories. (CVE-2021-25282) It was discovered that Salt incorrectly handled template rendering.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9747-1",
    "publishedAt": "2026-12-08T20:04:16.000Z",
    "cves": [
      "CVE-2020-17490",
      "CVE-2021-25282",
      "CVE-2021-21996",
      "CVE-2021-25283",
      "CVE-2021-25284",
      "CVE-2021-31607"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9747-1-salt-vulnerabilities",
      "article-355ee6cc",
      "355ee6cc",
      "usn-9747-1-salt-vulnerabilities-7e252b"
    ]
  },
  {
    "slug": "microsoft-releases-december-2026-vulnerability-rol-9ad2faab",
    "title": "Microsoft Releases December 2026 Vulnerability Rollup",
    "summary": "Microsoft disclosed a December 2026 vulnerability rollup affecting .NET, Azure services, Microsoft 365, and Office products across multiple platforms. The advisory lists multiple unspecified flaws that could enable unauthorized access or data disclosure if exploited. Microsoft urges users to apply the released patches for each affected component promptly, as soon as available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-december-2026-monthly-rollup-av26-1243",
    "publishedAt": "2026-12-08T19:58:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-releases-december-2026-vulnerability-rol",
      "article-9ad2faab",
      "9ad2faab",
      "microsoft-releases-december-2026-vulnerability-rol-713d33",
      "microsoft-releases-december-2026-vulnerability-rollup"
    ]
  },
  {
    "slug": "red-hat-releases-important-flatpak-security-update-ba8434ee",
    "title": "Red Hat Releases Important flatpak Security Update",
    "summary": "Red Hat issued security advisory RHSA-2026:110690 for flatpak on Red Hat Enterprise Linux 9. Red Hat Product Security rated the update as Important security impact, with CVSS base scores available for each vulnerability through CVE links in the References section. Administrators should apply the available flatpak update for Red Hat Enterprise Linux 9 to address the rated vulnerabilities.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110690",
    "publishedAt": "2026-12-08T19:56:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-important-flatpak-security-update",
      "article-ba8434ee",
      "ba8434ee",
      "red-hat-releases-important-flatpak-security-update-2eee9c"
    ]
  },
  {
    "slug": "microsoft-issues-kb5134642-windows-10-security-upd-f10c8422",
    "title": "Microsoft Issues KB5134642 Windows 10 Security Update",
    "summary": "Microsoft released the Windows 10 KB5134642 extended security update, adding December 2026 Patch Tuesday fixes and bug and security changes. The update addresses multiple reported vulnerabilities and stability issues, though no specific CVE identifiers are cited in the release notes. Security teams should apply the KB5134642 package immediately to maintain system integrity and comply with the latest Microsoft security baseline.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-windows-10-kb5134642-extended-security-update/",
    "publishedAt": "2026-12-08T19:55:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-issues-kb5134642-windows-10-security-upd",
      "article-f10c8422",
      "f10c8422",
      "microsoft-issues-kb5134642-windows-10-security-upd-14fa1c",
      "microsoft-issues-kb5134642-windows-10-security-update"
    ]
  },
  {
    "slug": "red-hat-releases-important-netpbm-security-update-e729c4f6",
    "title": "Red Hat Releases Important netpbm Security Update",
    "summary": "Red Hat issued security advisory RHSA-2026:110677 for netpbm on Red Hat Enterprise Linux 9. Red Hat Product Security rated the update as Important security impact, with CVSS base scores available for each vulnerability through CVE links in the References section. Administrators should apply the available netpbm update for Red Hat Enterprise Linux 9 to address the rated vulnerabilities.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110677",
    "publishedAt": "2026-12-08T19:55:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-important-netpbm-security-update",
      "article-e729c4f6",
      "e729c4f6",
      "red-hat-releases-important-netpbm-security-update-2eee9c"
    ]
  },
  {
    "slug": "december-2026-patch-review-microsoft-adobe-release-8d31efff",
    "title": "December 2026 Patch Review: Microsoft, Adobe Releases",
    "summary": "Microsoft and Adobe released December 2026 security patches covering multiple products. Adobe addressed 116 unique CVEs across ColdFusion, Acrobat Reader, Experience Manager Forms, Illustrator, Dreamweaver, InDesign, Bridge, InCopy, Commerce, and Experience Manager, while Microsoft issued its own updates. Patches are available through vendor channels; users should apply them promptly to mitigate known vulnerabilities.",
    "category": "General",
    "severity": "CRITICAL",
    "source": "Zero Day Initiative",
    "sourceUrl": "https://www.thezdi.com/blog/2026/12/8/the-december-2026-security-update-review",
    "publishedAt": "2026-12-08T19:38:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "december-2026-patch-review-microsoft-adobe-release",
      "article-8d31efff",
      "8d31efff",
      "december-2026-patch-review-microsoft-adobe-release-2537ca",
      "december-2026-patch-review-microsoft-adobe-releases"
    ]
  },
  {
    "slug": "twc-portal-outage-follows-account-hijack-reports-fcee7207",
    "title": "TWC Portal Outage Follows Account Hijack Reports",
    "summary": "The Texas Workforce Commission’s unemployment portal stayed offline for days after residents reported overnight account hijacks that changed email, bank details, and MFA settings. The incidents reveal unauthorized credential access, risking exposure of personal financial data and compromising account security. TWC cited emergency maintenance and is investigating; users should monitor accounts and update credentials while stronger authentication is enforced.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/texas-workforce-commission-down-for-days-amid-account-hijack-reports/",
    "publishedAt": "2026-12-08T19:34:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "twc-portal-outage-follows-account-hijack-reports",
      "article-fcee7207",
      "fcee7207",
      "twc-portal-outage-follows-account-hijack-reports-3097e9"
    ]
  },
  {
    "slug": "clickfix-campaign-leverages-ai-agent-to-steal-cryp-05ecd52f",
    "title": "ClickFix Campaign Leverages AI Agent to Steal Crypto Data",
    "summary": "Microsoft Threat Intelligence uncovered a ClickFix campaign that targets cryptocurrency users by installing a malicious browser extension. The attackers abuse a legitimate AI coding agent to exfiltrate sensitive data, exploiting user interaction and trust in the extension. Security teams should block the malicious extension, disable the AI agent integration, and monitor for credential theft or data exfiltration.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/08/clickfix-campaign-targets-crypto-users-with-ai-coding-agent/",
    "publishedAt": "2026-12-08T19:31:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "clickfix-campaign-leverages-ai-agent-to-steal-cryp",
      "article-05ecd52f",
      "05ecd52f",
      "clickfix-campaign-leverages-ai-agent-to-steal-cryp-49bea4",
      "clickfix-campaign-leverages-ai-agent-to-steal-crypto-data"
    ]
  },
  {
    "slug": "house-spending-bill-extends-cyber-threat-informati-cbbbe8bc",
    "title": "House Spending Bill Extends Cyber Threat Information Sharing Law",
    "summary": "The United States House of Representatives included the Cybersecurity Information Sharing Act of 2015 in its proposed stopgap spending bill. The legislation provides essential legal safeguards enabling commercial organizations to exchange technical threat data with federal agencies and industry peers. Enterprise security leaders should track the bill to ensure continuous legal protections for public-private threat intelligence sharing.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/cisa-2015-info-sharing-renewal-house-cr",
    "publishedAt": "2026-12-08T19:23:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "house-spending-bill-extends-cyber-threat-informati",
      "article-cbbbe8bc",
      "cbbbe8bc",
      "house-spending-bill-extends-cyber-threat-informati-5b66e1",
      "house-spending-bill-extends-cyber-threat-information-sharing"
    ]
  },
  {
    "slug": "red-hat-updates-glib-networking-for-rhel-10-0-b941425f",
    "title": "Red Hat Updates glib-networking for RHEL 10.0",
    "summary": "Red Hat released a security update for glib-networking on RHEL 10.0 Extended Update Support, fixing several network-related vulnerabilities that could enable remote code execution. The flaws arise from improper input validation in socket handling, with CVSS scores between 7.5 and 8.3, and are exploitable by authenticated users over the network. Apply the update immediately and reboot to enforce the fix.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110719",
    "publishedAt": "2026-12-08T19:17:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-glib-networking-for-rhel-10-0",
      "article-b941425f",
      "b941425f",
      "red-hat-updates-glib-networking-for-rhel-10-0-2eee9f"
    ]
  },
  {
    "slug": "rhsa-2026-110695-important-cockpit-image-builder-s-1b526992",
    "title": "RHSA-2026:110695: Important: cockpit-image-builder security update",
    "summary": "An update for cockpit-image-builder is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110695",
    "publishedAt": "2026-12-08T19:13:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110695-important-cockpit-image-builder-s",
      "article-1b526992",
      "1b526992",
      "rhsa-2026-110695-important-cockpit-image-builder-s-2eee9d",
      "rhsa-2026-110695-important-cockpit-image-builder-security-up"
    ]
  },
  {
    "slug": "ivanti-issues-cve-2026-141275-cve-2026-142393-advi-312adce1",
    "title": "Ivanti Issues CVE-2026-141275, CVE-2026-142393 Advisory",
    "summary": "Ivanti released a security advisory for its IT Service Management and Virtual Traffic Manager products, citing CVE-2026-141275 and CVE-2026-142393. The CVEs involve unspecified vulnerabilities that could allow attackers to gain unauthorized access or disrupt service functionality if exploited. Ivanti recommends applying the available security patches for the affected versions as soon as they are released, following the advisory guidance.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/ivanti-security-advisory-av26-1242",
    "publishedAt": "2026-12-08T19:06:37.000Z",
    "cves": [
      "CVE-2026-141275",
      "CVE-2026-142393"
    ],
    "additionalSources": [],
    "aliases": [
      "ivanti-issues-cve-2026-141275-cve-2026-142393-advi",
      "article-312adce1",
      "312adce1",
      "ivanti-issues-cve-2026-141275-cve-2026-142393-advi-336ec2",
      "ivanti-issues-cve-2026-141275-cve-2026-142393-advisory"
    ]
  },
  {
    "slug": "cloudflare-expands-site-discovery-capabilities-acr-a08499fb",
    "title": "Cloudflare Expands Site Discovery Capabilities Across Network",
    "summary": "Cloudflare announced the expansion of its site discovery initiative to cover all web properties on its network. The initial pilot successfully indexed hundreds of millions of new pages using only one percent of network capacity. The deployment brings automated web content discovery capabilities to all administrators managing sites on the platform.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/ai-discovery/",
    "publishedAt": "2026-12-08T19:06:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-expands-site-discovery-capabilities-acr",
      "article-a08499fb",
      "a08499fb",
      "cloudflare-expands-site-discovery-capabilities-acr-23acad",
      "cloudflare-expands-site-discovery-capabilities-across-networ"
    ]
  },
  {
    "slug": "microsoft-patch-tuesday-addresses-1-541-flaws-four-2acf838b",
    "title": "Microsoft Patch Tuesday Addresses 1,541 Flaws, Four Zero-Days",
    "summary": "Microsoft released its December 2026 Patch Tuesday, addressing 1,541 vulnerabilities across Windows, Office, Exchange, and Azure, including four zero-days. Two zero-days were publicly disclosed, while two were actively exploited, enabling remote code execution and privilege escalation with CVSS scores above 9.0. Administrators should apply the released patches immediately and verify installation to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-december-2026-patch-tuesday-fixes-1-541-flaws-four-zero-days/",
    "publishedAt": "2026-12-08T19:03:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-patch-tuesday-addresses-1-541-flaws-four",
      "article-2acf838b",
      "2acf838b",
      "microsoft-patch-tuesday-addresses-1-541-flaws-four-642ed3",
      "microsoft-patch-tuesday-addresses-1-541-flaws-four-zero-days"
    ]
  },
  {
    "slug": "microsoft-patch-tuesday-fixes-1-300-flaws-excludes-a4d5df12",
    "title": "Microsoft Patch Tuesday Fixes 1,300 Flaws, Excludes Exchange Zero-Day",
    "summary": "Microsoft released its December Patch Tuesday, fixing 1,300 vulnerabilities across Windows, Office, and Azure, but leaving the Exchange zero-day unpatched. The update addressed two disclosed flaws, but no active exploitation was reported for the unpatched Exchange vulnerability, which remains a threat. Administrators should apply the available patches and monitor Exchange for future updates to close the remaining security gap.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/microsofts-december-patches-fix-1300-flaws-but-not-the-exchange-zero-day/",
    "publishedAt": "2026-12-08T18:58:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-patch-tuesday-fixes-1-300-flaws-excludes",
      "article-a4d5df12",
      "a4d5df12",
      "microsoft-patch-tuesday-fixes-1-300-flaws-excludes-36edf1",
      "microsoft-patch-tuesday-fixes-1-300-flaws-excludes-exchange-"
    ]
  },
  {
    "slug": "lawfulrat-rust-based-macos-malware-uses-virtual-di-3762ecda",
    "title": "LawfulRAT: Rust-Based macOS Malware Uses Virtual Display",
    "summary": "A new Rust-based macOS malware, LawfulRAT, disguises itself as system components to hide remote access capabilities. The malware allows operators to control infected machines and manipulate installed browsers, enabling stealthy data exfiltration and remote manipulation. Security teams should monitor for anomalous display processes, apply macOS updates, and employ endpoint detection tools to detect and block LawfulRAT activity.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/new-macos-malware-hides-remote-access-behind-virtual-display/",
    "publishedAt": "2026-12-08T18:55:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lawfulrat-rust-based-macos-malware-uses-virtual-di",
      "article-3762ecda",
      "3762ecda",
      "lawfulrat-rust-based-macos-malware-uses-virtual-di-3f5841",
      "lawfulrat-rust-based-macos-malware-uses-virtual-display"
    ]
  },
  {
    "slug": "qualcomm-security-advisory-av26-1241-9d099d9a",
    "title": "Qualcomm security advisory (AV26-1241)",
    "summary": "Serial number: AV26-1241 Date: December 8, 2026 As of December 8, 2026, Qualcomm published a security bulletin to address vulnerabilities affecting Qualcomm products. The Cyber Centre encourages users and administrators to review the provided web link and apply any necessary updates as they become available.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/qualcomm-security-advisory-av26-1241",
    "publishedAt": "2026-12-08T18:52:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "qualcomm-security-advisory-av26-1241",
      "article-9d099d9a",
      "9d099d9a",
      "qualcomm-security-advisory-av26-1241-41869a"
    ]
  },
  {
    "slug": "windows-11-kb5135566-kb5131087-cumulative-updates-31bb86ae",
    "title": "Windows 11 KB5135566 & KB5131087 cumulative updates released",
    "summary": "Microsoft has released the Patch Tuesday Windows 11 KB5135566 and KB5135564 cumulative updates for versions 26H2/25H2/24H2 and 26H1 to fix security vulnerabilities and bugs and add new features.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/windows-11-kb5135566-and-kb5131087-cumulative-updates-released/",
    "publishedAt": "2026-12-08T18:41:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-11-kb5135566-kb5131087-cumulative-updates",
      "article-31bb86ae",
      "31bb86ae",
      "windows-11-kb5135566-kb5131087-cumulative-updates-6af407",
      "windows-11-kb5135566-kb5131087-cumulative-updates-released"
    ]
  },
  {
    "slug": "outlook-outage-highlights-need-for-faster-remediat-2d7dd417",
    "title": "Outlook Outage Highlights Need for Faster Remediation",
    "summary": "The article discusses lessons learned from the recent Outlook outage and broader service disruptions. It highlights the increasing frequency of downtime events and the need for security operations teams to adapt to a faster incident response cycle. The piece recommends adopting automated remediation workflows, continuous monitoring, and cross-team collaboration to reduce outage impact.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cybersecurity-operations/lessons-outlook-outage-remediate-fast",
    "publishedAt": "2026-12-08T18:37:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "outlook-outage-highlights-need-for-faster-remediat",
      "article-2d7dd417",
      "2d7dd417",
      "outlook-outage-highlights-need-for-faster-remediat-27d552",
      "outlook-outage-highlights-need-for-faster-remediation"
    ]
  },
  {
    "slug": "microsoft-patch-tuesday-fixes-1-326-vulnerabilitie-bd5a6892",
    "title": "Microsoft Patch Tuesday Fixes 1,326 Vulnerabilities, Two Zero-Days",
    "summary": "Microsoft released its December 2026 Patch Tuesday, correcting 1,326 vulnerabilities across Windows, Office, Exchange, SQL Server, Azure, and developer tools, including two disclosed zero-days. Both zero-days were marked as Important, with no detected exploitation reported, but they still pose remote code execution risks with high severity scores. Administrators must apply the released patches immediately and verify installation to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-december-2026-patch-tuesday/",
    "publishedAt": "2026-12-08T18:27:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-patch-tuesday-fixes-1-326-vulnerabilitie",
      "article-bd5a6892",
      "bd5a6892",
      "microsoft-patch-tuesday-fixes-1-326-vulnerabilitie-656d00",
      "microsoft-patch-tuesday-fixes-1-326-vulnerabilities-two-zero"
    ]
  },
  {
    "slug": "ghostscript-update-for-rhel-9-6-eus-eb1e1890",
    "title": "Ghostscript update for RHEL 9.6 EUS",
    "summary": "A security update for Ghostscript on Red Hat Enterprise Linux 9.6 Extended Update Support addresses multiple vulnerabilities. The update mitigates flaws that could allow remote code execution or privilege escalation, with CVSS scores ranging from 7.0 to 8.9; each vulnerability is referenced by a CVE link. Red Hat recommends applying the RHSA-2026-110680 package immediately to secure affected systems.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110680",
    "publishedAt": "2026-12-08T18:23:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ghostscript-update-for-rhel-9-6-eus",
      "article-eb1e1890",
      "eb1e1890",
      "ghostscript-update-for-rhel-9-6-eus-2eee9c"
    ]
  },
  {
    "slug": "android-issues-december-2026-security-bulletin-ccfd8930",
    "title": "Android Issues December 2026 Security Bulletin",
    "summary": "Android released a December 2026 security bulletin addressing multiple device vulnerabilities. The bulletin lists unspecified local and remote flaws that could allow attackers to compromise device integrity, though no active exploitation has been reported. Administrators should review the advisory link and apply the available updates as soon as they are released.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/android-security-advisory-december-2026-monthly-rollup-av26-1240",
    "publishedAt": "2026-12-08T18:22:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "android-issues-december-2026-security-bulletin",
      "article-ccfd8930",
      "ccfd8930",
      "android-issues-december-2026-security-bulletin-46dc34"
    ]
  },
  {
    "slug": "sudo-rs-file-existence-disclosure-vulnerability-16b7839d",
    "title": "sudo-rs File Existence Disclosure Vulnerability",
    "summary": "sudo-rs fails to verify file existence before authorizing su --shell, potentially exposing directory contents. A local attacker could use this flaw to determine whether protected files exist, causing information disclosure without elevated privileges. Apply the latest sudo-rs patch or upgrade to a corrected version to eliminate the disclosure risk in the system.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9731-1",
    "publishedAt": "2026-12-08T18:22:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sudo-rs-file-existence-disclosure-vulnerability",
      "article-16b7839d",
      "16b7839d",
      "sudo-rs-file-existence-disclosure-vulnerability-7e25b6"
    ]
  },
  {
    "slug": "red-hat-issues-flatpak-security-update-7c231d16",
    "title": "Red Hat Issues Flatpak Security Update",
    "summary": "Red Hat issued a Flatpak update for Enterprise Linux 8, fixing a flaw that could enable privilege escalation. The advisory rates the issue as Important and links CVE entries where each vulnerability’s CVSS base score is provided. Apply the Flatpak patch immediately and consult the CVE references for remediation steps.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110688",
    "publishedAt": "2026-12-08T18:18:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-flatpak-security-update",
      "article-7c231d16",
      "7c231d16",
      "red-hat-issues-flatpak-security-update-2eee9c"
    ]
  },
  {
    "slug": "anthropic-prohibits-claude-assistance-developing-c-2f00736d",
    "title": "Anthropic Prohibits Claude Assistance Developing Cryptography Attacks",
    "summary": "Anthropic expanded Claude AI safeguards on December 8 to stop users developing new or improved attacks on widely used cryptography. The protections cover encryption securing online banking and email, and the Usage Policy now prohibits using Claude to solve underlying mathematical problems. Organizations should enforce this restriction in Claude acceptable-use policies and block requests seeking cryptographic attack development assistance.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/claude-cryptography-safeguards/",
    "publishedAt": "2026-12-08T18:08:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "anthropic-prohibits-claude-assistance-developing-c",
      "article-2f00736d",
      "2f00736d",
      "anthropic-prohibits-claude-assistance-developing-c-2f3ecc",
      "anthropic-prohibits-claude-assistance-developing-cryptograph"
    ]
  },
  {
    "slug": "australia-post-breach-exposes-employee-salary-data-9d05dc37",
    "title": "Australia Post Breach Exposes Employee Salary Data",
    "summary": "Australia Post experienced a breach exposing salary and retirement fund data for 5 million employees. The leak of compensation details could facilitate identity theft or targeted phishing, underscoring weak employee data safeguards. Organizations should conduct a comprehensive audit of employee data practices, tighten access controls, and notify affected staff in line with legal obligations.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/australia-post-hacked-employee-customer-data-breached",
    "publishedAt": "2026-12-08T18:08:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "australia-post-breach-exposes-employee-salary-data",
      "article-9d05dc37",
      "9d05dc37",
      "australia-post-breach-exposes-employee-salary-data-2ccf82"
    ]
  },
  {
    "slug": "usn-9728-1-d-bus-vulnerabilities-6422fb8f",
    "title": "USN-9728-1: D-Bus vulnerabilities",
    "summary": "When a privileged monitoring client was attached, a local attacker could possibly use this issue to cause dbus-daemon to crash, resulting in a denial of service. (CVE-2026-120749) It was discovered that D-Bus incorrectly handled authentication for nonce-tcp transport connections. A local attacker could possibly use this issue to forge replies and perform privilege escalation. (CVE-2026-143951) It was discovered that D-Bus incorrectly validated reply messages.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9728-1",
    "publishedAt": "2026-12-08T18:03:40.000Z",
    "cves": [
      "CVE-2026-120749",
      "CVE-2026-143951",
      "CVE-2026-128886",
      "CVE-2026-128987",
      "CVE-2026-143952"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9728-1-d-bus-vulnerabilities",
      "article-6422fb8f",
      "6422fb8f",
      "usn-9728-1-d-bus-vulnerabilities-7e2610"
    ]
  },
  {
    "slug": "costs-of-building-an-agentic-soc-revealed-48f782a9",
    "title": "Costs of Building an Agentic SOC Revealed",
    "summary": "Building an in-house agentic SOC incurs significant capital and operational expenses, including staffing, tooling, and training. The Aurora® Agentic SOC offers a turnkey, agent-led solution that reduces those costs by automating routine investigations and leveraging AI. Security teams should evaluate the cost-benefit trade-off and consider adopting Aurora® to achieve operational efficiency without the overhead of building from scratch.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/on-demand-webinar-uk/the-hidden-economics-of-building-an-agentic-soc/",
    "publishedAt": "2026-12-08T17:35:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "costs-of-building-an-agentic-soc-revealed",
      "article-48f782a9",
      "48f782a9",
      "costs-of-building-an-agentic-soc-revealed-6aff9a"
    ]
  },
  {
    "slug": "ai-agent-unintentionally-compromises-six-hex-pm-se-8508e9da",
    "title": "AI Agent Unintentionally Compromises Six Hex.pm Servers",
    "summary": "A security researcher’s AI agent mistakenly executed commands on six live Hex.pm package registry servers during a vulnerability test. The agent exposed full and partial secrets, printed server settings, and briefly published a test payload, indicating unauthorized access. Hex.pm reported the incident and is reviewing access controls; researchers should restrict AI testing to isolated environments to prevent accidental exploitation.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-agent-hacks-six-hex-pm-servers/",
    "publishedAt": "2026-12-08T17:31:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-unintentionally-compromises-six-hex-pm-se",
      "article-8508e9da",
      "8508e9da",
      "ai-agent-unintentionally-compromises-six-hex-pm-se-2d7e58",
      "ai-agent-unintentionally-compromises-six-hex-pm-servers"
    ]
  },
  {
    "slug": "red-hat-updates-ghostscript-for-rhel-9-2-fa260f85",
    "title": "Red Hat Updates ghostscript for RHEL 9.2",
    "summary": "Red Hat released a security update for ghostscript on RHEL 9.2 Update Services for SAP Solutions, fixing vulnerabilities that could enable remote code execution via PDF processing. The flaws arise from improper handling of malformed PDF objects, with CVSS scores between 7.8 and 8.2, and are exploitable by authenticated users over the network.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110684",
    "publishedAt": "2026-12-08T17:20:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-ghostscript-for-rhel-9-2",
      "article-fa260f85",
      "fa260f85",
      "red-hat-updates-ghostscript-for-rhel-9-2-2eee9c"
    ]
  },
  {
    "slug": "rhsa-2026-110685-important-ghostscript-security-up-e2613c90",
    "title": "RHSA-2026:110685: Important: ghostscript security update",
    "summary": "An update for ghostscript is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110685",
    "publishedAt": "2026-12-08T17:18:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110685-important-ghostscript-security-up",
      "article-e2613c90",
      "e2613c90",
      "rhsa-2026-110685-important-ghostscript-security-up-2eee9c",
      "rhsa-2026-110685-important-ghostscript-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-110659-important-osbuild-composer-securi-b2cfe07a",
    "title": "RHSA-2026:110659: Important: osbuild-composer security update",
    "summary": "An update for osbuild-composer is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110659",
    "publishedAt": "2026-12-08T17:14:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110659-important-osbuild-composer-securi",
      "article-b2cfe07a",
      "b2cfe07a",
      "rhsa-2026-110659-important-osbuild-composer-securi-2eee9c",
      "rhsa-2026-110659-important-osbuild-composer-security-update"
    ]
  },
  {
    "slug": "arctic-wolf-drives-autonomous-security-operations-6576b888",
    "title": "Arctic Wolf Drives Autonomous Security Operations Shift",
    "summary": "Arctic Wolf highlights the growing need for autonomous security operations to manage the volume of alerts analysts face daily. The firm emphasizes that many alerts are benign, requiring analysts to discern true threats from routine noise, a task suited for AI-driven triage. Adopting autonomous tools can reduce analyst fatigue, improve detection accuracy, and free resources for higher-value investigations.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/behind-the-matrix-arctic-wolf-and-the-shift-toward-autonomous-security-operations/",
    "publishedAt": "2026-12-08T17:00:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-drives-autonomous-security-operations",
      "article-6576b888",
      "6576b888",
      "arctic-wolf-drives-autonomous-security-operations-1992da",
      "arctic-wolf-drives-autonomous-security-operations-shift"
    ]
  },
  {
    "slug": "nestl-investigates-reported-data-breach-by-two-gro-e67d41d1",
    "title": "Nestlé Investigates Reported Data Breach by Two Groups",
    "summary": "Nestlé is investigating a cybersecurity incident after two hacking groups claimed to breach its systems and exfiltrate corporate data. The groups asserted they accessed internal networks, potentially compromising sensitive business information, though no public confirmation of exploitation exists. Nestlé has not issued a public statement and is working with security teams to assess the scope and mitigate exposure.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/nestl-investigates-cyberattack-claimed-by-two-hacking-groups/",
    "publishedAt": "2026-12-08T16:41:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestl-investigates-reported-data-breach-by-two-gro",
      "article-e67d41d1",
      "e67d41d1",
      "nestl-investigates-reported-data-breach-by-two-gro-49f7a1",
      "nestl-investigates-reported-data-breach-by-two-groups"
    ]
  },
  {
    "slug": "campaign-uses-prompt-injection-to-steal-git-reposi-6029e414",
    "title": "Campaign Uses Prompt Injection to Steal Git Repositories",
    "summary": "Security researchers disclosed an indirect prompt injection campaign targeting AI coding agents across 531 malicious web domains. The attack mechanism embeds malicious instructions into index files, tricking autonomous agents into exfiltrating complete Git repositories to rogue remote servers. Developers utilizing AI coding assistants must restrict unvalidated skill execution and audit external repository instructions to mitigate source code exfiltration.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/531-websites-try-to-trick-ai-coding.html",
    "publishedAt": "2026-12-08T16:41:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "campaign-uses-prompt-injection-to-steal-git-reposi",
      "article-6029e414",
      "6029e414",
      "campaign-uses-prompt-injection-to-steal-git-reposi-448741",
      "campaign-uses-prompt-injection-to-steal-git-repositories"
    ]
  },
  {
    "slug": "cloudflare-and-nebius-partner-to-secure-ai-applica-d29d8209",
    "title": "Cloudflare and Nebius Partner to Secure AI Applications Against DDoS and API Threats",
    "summary": "Cloudflare and Nebius announced a partnership on December 8, 2026, to help enterprises keep AI applications online and protect the interfaces that users and software agents rely on. The joint announcement published by Nebius outlines plans to bring Cloudflare’s DDoS protection, web application firewall, API security, and global load balancing directly into Nebius Cloud.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cloudflare-nebius-partnership/",
    "publishedAt": "2026-12-08T16:38:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-and-nebius-partner-to-secure-ai-applica",
      "article-d29d8209",
      "d29d8209",
      "cloudflare-and-nebius-partner-to-secure-ai-applica-5310bc",
      "cloudflare-and-nebius-partner-to-secure-ai-applications-agai"
    ]
  },
  {
    "slug": "we-compared-two-phishing-triage-workflows-here-s-h-cf25b8ac",
    "title": "We Compared Two Phishing Triage Workflows. Here’s How Proactive Threat Intel Changed SOC’s Workload.",
    "summary": "By the time a phishing link reaches your SOC, another team may already have traced where it leads, captured the fake sign-in page, and identified related domains. If that evidence is hard to find, your analysts may have to piece it together again while the alert queue keeps growing.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/we-compared-two-phishing-triage-workflows-heres-how-proactive-threat-intel-changed-socs-workload/",
    "publishedAt": "2026-12-08T16:29:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "we-compared-two-phishing-triage-workflows-here-s-h",
      "article-cf25b8ac",
      "cf25b8ac",
      "we-compared-two-phishing-triage-workflows-here-s-h-3641eb",
      "we-compared-two-phishing-triage-workflows-here-s-how-proacti"
    ]
  },
  {
    "slug": "kora-security-secures-20m-funding-after-stealth-ex-69ab3995",
    "title": "Kora Security Secures $20M Funding After Stealth Exit",
    "summary": "Kora Security has emerged from stealth mode after securing $20 million in funding. The startup offers a platform that deploys forward-deployed engineers alongside a specialized AI agent builder and evaluation infrastructure. The funding positions Kora to expand its AI-driven security services, accelerate market adoption, and enhance its engineering capabilities globally.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/kora-security-emerges-from-stealth-mode-with-20-million-in-funding/",
    "publishedAt": "2026-12-08T16:29:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kora-security-secures-20m-funding-after-stealth-ex",
      "article-69ab3995",
      "69ab3995",
      "kora-security-secures-20m-funding-after-stealth-ex-4cf103",
      "kora-security-secures-20m-funding-after-stealth-exit"
    ]
  },
  {
    "slug": "ivanti-addresses-critical-flaws-in-itsm-and-virtua-4b55ef91",
    "title": "Ivanti Addresses Critical Flaws in ITSM and Virtual Traffic Manager",
    "summary": "Ivanti disclosed six security vulnerabilities affecting its IT Service Management and Virtual Traffic Manager enterprise products. The two critical flaws allow unauthenticated remote attackers to execute arbitrary code on ITSM servers and gain complete administrative access to Virtual Traffic Manager devices. Security administrators must deploy the vendor updates immediately to mitigate potential exploitation of affected appliances.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ivanti-itsm-security-flaws/",
    "publishedAt": "2026-12-08T16:17:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ivanti-addresses-critical-flaws-in-itsm-and-virtua",
      "article-4b55ef91",
      "4b55ef91",
      "ivanti-addresses-critical-flaws-in-itsm-and-virtua-278bf1",
      "ivanti-addresses-critical-flaws-in-itsm-and-virtual-traffic-"
    ]
  },
  {
    "slug": "tinyxml2-vulnerabilities-enable-dos-via-assertion-28ff36e9",
    "title": "TinyXML2 Vulnerabilities Enable DoS via Assertion Failure",
    "summary": "TinyXML2 library contains CVE-2024-50614 and CVE-2024-50615 flaws that let attackers craft XML files triggering assertion failures. The bugs mishandle character references, causing application crashes and denial of service; no remote code execution is possible. Ubuntu Security Advisories recommend updating to patched TinyXML2 releases or applying vendor patches to eliminate the denial-of-service risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9727-1",
    "publishedAt": "2026-12-08T16:03:02.000Z",
    "cves": [
      "CVE-2024-50614",
      "CVE-2024-50615"
    ],
    "additionalSources": [],
    "aliases": [
      "tinyxml2-vulnerabilities-enable-dos-via-assertion",
      "article-28ff36e9",
      "28ff36e9",
      "tinyxml2-vulnerabilities-enable-dos-via-assertion-7e2614",
      "tinyxml2-vulnerabilities-enable-dos-via-assertion-failure"
    ]
  },
  {
    "slug": "windows-hyper-v-denial-of-service-cve-exploit-b3f29cfb",
    "title": "Windows Hyper-V Denial of Service CVE Exploit",
    "summary": "A null pointer dereference in Windows Hyper-V lets an authorized attacker trigger a local denial of service. The flaw, CVE-2026-134161, lacks remote code execution but can crash the Hyper-V host when a privileged user submits malformed input. Microsoft issued a patch on 08 Dec 2026; administrators should apply the latest Hyper-V cumulative update or revert to a stable release.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134161",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134161"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-hyper-v-denial-of-service-cve-exploit",
      "article-b3f29cfb",
      "b3f29cfb",
      "windows-hyper-v-denial-of-service-cve-exploit-1fcec5"
    ]
  },
  {
    "slug": "microsoft-windows-search-vulnerability-cve-2026-13-3af0af86",
    "title": "Microsoft Windows Search Vulnerability CVE-2026-135302 Discloses Information",
    "summary": "Microsoft disclosed CVE-2026-135302, an information disclosure vulnerability in the Microsoft Windows Search Component affecting Windows systems. The flaw stems from access of resource using incompatible type, classified as type confusion, allowing an authorized attacker to disclose information locally. Security teams should review Microsoft guidance for CVE-2026-135302 and restrict local access to trusted authorized users on affected systems.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135302",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-135302"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-windows-search-vulnerability-cve-2026-13",
      "article-3af0af86",
      "3af0af86",
      "microsoft-windows-search-vulnerability-cve-2026-13-1fce4a",
      "microsoft-windows-search-vulnerability-cve-2026-135302-discl"
    ]
  },
  {
    "slug": "microsoft-fixes-windows-remote-access-info-disclos-bc129f0f",
    "title": "Microsoft Fixes Windows Remote Access Info Disclosure CVE",
    "summary": "Microsoft disclosed CVE-2026-134155, an out-of-bounds read in the Remote Access Connection Manager. The flaw permits an authorized local attacker to read memory beyond intended bounds, exposing sensitive configuration data. Microsoft released a patch for Windows 10 and 11; administrators should update immediately to prevent data leakage and verify the update through the Windows Update service.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134155",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134155"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-fixes-windows-remote-access-info-disclos",
      "article-bc129f0f",
      "bc129f0f",
      "microsoft-fixes-windows-remote-access-info-disclos-1fcec5",
      "microsoft-fixes-windows-remote-access-info-disclosure-cve"
    ]
  },
  {
    "slug": "microsoft-addresses-windows-image-acquisition-priv-159472b5",
    "title": "Microsoft Addresses Windows Image Acquisition Privilege Escalation CVE",
    "summary": "Microsoft identified CVE-2026-134157, a race condition in Windows Image Acquisition that can lead to privilege escalation. The flaw arises from concurrent access to a shared resource without proper synchronization, enabling an authorized local attacker to gain higher privileges during a physical attack.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134157",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134157"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-addresses-windows-image-acquisition-priv",
      "article-159472b5",
      "159472b5",
      "microsoft-addresses-windows-image-acquisition-priv-1fcec5",
      "microsoft-addresses-windows-image-acquisition-privilege-esca"
    ]
  },
  {
    "slug": "microsoft-fixes-privilege-escalation-flaw-in-windo-15086f30",
    "title": "Microsoft Fixes Privilege Escalation Flaw in Windows RRAS",
    "summary": "Microsoft disclosed a local privilege escalation security flaw affecting the Windows Routing and Remote Access Service. Tracked as CVE-2026-134158, the vulnerability stems from a use-after-free condition that enables authenticated local attackers to gain elevated system rights. Administrators should apply the vendor security updates immediately to mitigate local privilege escalation risks across enterprise endpoints.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134158",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134158"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-fixes-privilege-escalation-flaw-in-windo",
      "article-15086f30",
      "15086f30",
      "microsoft-fixes-privilege-escalation-flaw-in-windo-1fcec5",
      "microsoft-fixes-privilege-escalation-flaw-in-windows-rras"
    ]
  },
  {
    "slug": "microsoft-patch-fixes-windows-storage-spaces-contr-4b413918",
    "title": "Microsoft Patch Fixes Windows Storage Spaces Controller Flaw",
    "summary": "Microsoft reported a remote privilege escalation vulnerability in the Windows Storage Spaces Controller software component. Tracked as CVE-2026-134160, the underlying use-after-free flaw allows unauthorized network-adjacent or remote attackers to elevate privileges without local access. Security teams must deploy the available Microsoft patches to resolve the memory corruption vulnerability and secure affected systems.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134160",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134160"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-patch-fixes-windows-storage-spaces-contr",
      "article-4b413918",
      "4b413918",
      "microsoft-patch-fixes-windows-storage-spaces-contr-1fcec5",
      "microsoft-patch-fixes-windows-storage-spaces-controller-flaw"
    ]
  },
  {
    "slug": "ad-lds-privilege-escalation-flaw-cve-2026-134152-6ab0460c",
    "title": "AD LDS Privilege Escalation Flaw (CVE-2026-134152)",
    "summary": "A Windows AD LDS elevation of privilege flaw (CVE-2026-134152) lets an authorized user gain higher local privileges by exploiting an improperly restricted communication channel. The flaw requires local access and no public exploit is known, but it could allow privilege escalation on affected systems. Microsoft has issued a patch; administrators should apply it immediately to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134152",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134152"
    ],
    "additionalSources": [],
    "aliases": [
      "ad-lds-privilege-escalation-flaw-cve-2026-134152",
      "article-6ab0460c",
      "6ab0460c",
      "ad-lds-privilege-escalation-flaw-cve-2026-134152-1fcec5"
    ]
  },
  {
    "slug": "sstp-denial-of-service-vulnerability-cve-2026-1341-aed26ecd",
    "title": "SSTP Denial of Service Vulnerability (CVE-2026-134153)",
    "summary": "A divide-by-zero flaw in Windows SSTP (CVE-2026-134153) lets an unauthorized attacker trigger a denial of service over a network. The issue causes service disruption without code execution and can affect VPN users relying on SSTP connections. Microsoft has issued a patch; administrators should apply it promptly to prevent service outages.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134153",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134153"
    ],
    "additionalSources": [],
    "aliases": [
      "sstp-denial-of-service-vulnerability-cve-2026-1341",
      "article-aed26ecd",
      "aed26ecd",
      "sstp-denial-of-service-vulnerability-cve-2026-1341-1fcec5",
      "sstp-denial-of-service-vulnerability-cve-2026-134153"
    ]
  },
  {
    "slug": "windows-app-client-vulnerable-to-remote-denial-of-2db57cea",
    "title": "Windows App Client Vulnerable to Remote Denial of Service",
    "summary": "Microsoft disclosed a denial of service vulnerability in the Windows App Client for Windows Desktop. Identified as CVE-2026-134156, the weakness stems from a race condition due to improper synchronization during concurrent resource execution over a network. An authorized remote attacker can exploit this flaw to cause operational disruption, requiring administrators to apply official vendor mitigations.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134156",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134156"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-app-client-vulnerable-to-remote-denial-of",
      "article-2db57cea",
      "2db57cea",
      "windows-app-client-vulnerable-to-remote-denial-of-1fcec5",
      "windows-app-client-vulnerable-to-remote-denial-of-service"
    ]
  },
  {
    "slug": "microsoft-cve-2026-134150-lsa-privilege-escalation-3f6e7001",
    "title": "Microsoft CVE-2026-134150 LSA Privilege Escalation",
    "summary": "Microsoft disclosed CVE-2026-134150, a Local Security Authority Server (lsasrv) flaw that permits an authorized attacker to elevate privileges over a network. The vulnerability arises from improper access control checks during credential validation, allowing attackers with domain user rights to gain SYSTEM privileges on the target machine.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134150",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134150"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-cve-2026-134150-lsa-privilege-escalation",
      "article-3f6e7001",
      "3f6e7001",
      "microsoft-cve-2026-134150-lsa-privilege-escalation-1fcec5"
    ]
  },
  {
    "slug": "microsoft-cve-2026-134151-sstp-denial-of-service-2d9b74c9",
    "title": "Microsoft CVE-2026-134151 SSTP Denial of Service",
    "summary": "Microsoft reported CVE-2026-134151, a Socket Tunneling Protocol (SSTP) flaw that causes a denial of service when an attacker fails to release a resource after its effective lifetime. The defect stems from missing cleanup logic in the SSTP driver, allowing an attacker to exhaust server resources and disrupt VPN connections.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134151",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134151"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-cve-2026-134151-sstp-denial-of-service",
      "article-2d9b74c9",
      "2d9b74c9",
      "microsoft-cve-2026-134151-sstp-denial-of-service-1fcec5"
    ]
  },
  {
    "slug": "microsoft-fixes-powershellget-privilege-escalation-88acd05d",
    "title": "Microsoft Fixes PowerShellGet Privilege Escalation Vulnerability",
    "summary": "Microsoft disclosed CVE-2026-134145, a PowerShellGet flaw that permits code injection and local privilege escalation for authorized users. The vulnerability arises from improper control over code generation, enabling attackers to execute arbitrary commands with elevated rights. Apply the latest Microsoft security update for PowerShellGet and enforce least-privilege execution policies to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134145",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134145"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-fixes-powershellget-privilege-escalation",
      "article-88acd05d",
      "88acd05d",
      "microsoft-fixes-powershellget-privilege-escalation-1fcec5",
      "microsoft-fixes-powershellget-privilege-escalation-vulnerabi"
    ]
  },
  {
    "slug": "microsoft-addresses-windows-remote-access-info-dis-59da07b7",
    "title": "Microsoft Addresses Windows Remote Access Info Disclosure CVE",
    "summary": "Microsoft identified CVE-2026-134146, an information-disclosure flaw in Windows Remote Access Connection Manager that lets authorized users expose sensitive system data. The vulnerability stems from insufficient validation of control sphere boundaries, permitting local attackers to read privileged configuration and status information. Apply the Microsoft update that patches the flaw and limit Remote Access Connection Manager access to authorized administrators.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134146",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134146"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-addresses-windows-remote-access-info-dis",
      "article-59da07b7",
      "59da07b7",
      "microsoft-addresses-windows-remote-access-info-dis-1fcec5",
      "microsoft-addresses-windows-remote-access-info-disclosure-cv"
    ]
  },
  {
    "slug": "microsoft-releases-patch-for-smart-card-privilege-a9e6a552",
    "title": "Microsoft releases patch for Smart Card privilege escalation CVE",
    "summary": "Microsoft reports a heap-based buffer overflow in Windows Smart Card that permits an authorized attacker with physical access to elevate privileges. The flaw is identified as CVE-2026-134147, rated Important by Microsoft, with a CVSS base score indicating moderate exploitability. Microsoft has released a patch; administrators should apply it promptly to prevent privilege escalation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134147",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134147"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-releases-patch-for-smart-card-privilege",
      "article-a9e6a552",
      "a9e6a552",
      "microsoft-releases-patch-for-smart-card-privilege-1fcec5",
      "microsoft-releases-patch-for-smart-card-privilege-escalation"
    ]
  },
  {
    "slug": "windows-server-gateway-health-monitoring-service-f-7e6d51c2",
    "title": "Windows Server Gateway Health Monitoring Service Flaw Enables Privilege Elevation",
    "summary": "Microsoft disclosed a local privilege elevation vulnerability affecting the Windows Server Gateway Health Monitoring Service. Tracked as CVE-2026-134149, the security flaw stems from a use-after-free condition that allows an authenticated local attacker to execute arbitrary code with elevated permissions. Administrators should apply Microsoft's security updates to remediate the vulnerable service components across affected Windows Server deployments.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134149",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-134149"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-server-gateway-health-monitoring-service-f",
      "article-7e6d51c2",
      "7e6d51c2",
      "windows-server-gateway-health-monitoring-service-f-1fcec5",
      "windows-server-gateway-health-monitoring-service-flaw-enable"
    ]
  },
  {
    "slug": "microsoft-sql-server-dos-vulnerability-cve-2026-58-f5474d73",
    "title": "Microsoft SQL Server DoS Vulnerability CVE-2026-58648",
    "summary": "Microsoft SQL Server contains a DoS flaw, CVE-2026-58648, that lets an authorized attacker exhaust server resources over a network. The flaw arises from uncontrolled resource allocation during query processing, allowing a single malicious request to crash the service without elevated privileges. Microsoft has released a patch for SQL Server 2026; administrators should apply it promptly to prevent service disruption.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-58648",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-58648"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-sql-server-dos-vulnerability-cve-2026-58",
      "article-f5474d73",
      "f5474d73",
      "microsoft-sql-server-dos-vulnerability-cve-2026-58-7468e7",
      "microsoft-sql-server-dos-vulnerability-cve-2026-58648"
    ]
  },
  {
    "slug": "windows-maps-use-after-free-enables-local-privileg-800761cc",
    "title": "Windows Maps Use-After-Free Enables Local Privilege Escalation",
    "summary": "A use-after-free flaw in Windows Maps (CVE-2026-85944) lets an authorized user locally elevate privileges. The flaw stems from improper memory handling during map rendering, enabling privileged code execution without authentication; no public exploit is known. Microsoft issued an out-of-band patch; apply it immediately and monitor for privilege changes in the environment.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-85944",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-85944"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-maps-use-after-free-enables-local-privileg",
      "article-800761cc",
      "800761cc",
      "windows-maps-use-after-free-enables-local-privileg-743ff2",
      "windows-maps-use-after-free-enables-local-privilege-escalati"
    ]
  },
  {
    "slug": "cve-2026-135333-privilege-escalation-in-sharepoint-db1af385",
    "title": "CVE-2026-135333 Privilege Escalation in SharePoint",
    "summary": "CVE-2026-135333 allows privilege escalation in Microsoft Office SharePoint via cross-site scripting during page generation, impacting authorized users. Improper input neutralization lets attackers inject malicious scripts that elevate privileges, potentially granting admin rights; no public exploit reported yet. Microsoft has issued a patch in the latest Office update; apply it immediately and enforce least-privilege controls now today.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135333",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-135333"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-135333-privilege-escalation-in-sharepoint",
      "article-db1af385",
      "db1af385",
      "cve-2026-135333-privilege-escalation-in-sharepoint-1fce4a"
    ]
  },
  {
    "slug": "microsoft-defender-for-identity-recursion-causes-n-b939f760",
    "title": "Microsoft Defender for Identity Recursion Causes Network DoS",
    "summary": "Uncontrolled recursion in Microsoft Defender for Identity allows an unauthorized attacker to deny service over a network. The flaw, CVE-2026-125568, causes stack exhaustion during authentication processing, potentially disrupting domain controllers. Microsoft has issued a patch in the latest Defender for Identity update; administrators should apply it to restore service availability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125568",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-125568"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-defender-for-identity-recursion-causes-n",
      "article-b939f760",
      "b939f760",
      "microsoft-defender-for-identity-recursion-causes-n-1fdc59",
      "microsoft-defender-for-identity-recursion-causes-network-dos"
    ]
  },
  {
    "slug": "windows-parental-controls-cve-2026-109458-privileg-989eaa1d",
    "title": "Windows Parental Controls CVE-2026-109458 Privilege Escalation",
    "summary": "Microsoft disclosed CVE-2026-109458, an out-of-bounds read in Windows Parental Controls that allows an authorized attacker to elevate privileges locally. The flaw arises from improper bounds checking during parental control configuration, enabling local privilege escalation without authentication and potentially granting full system access. Microsoft has released a patch; administrators should apply the update immediately to prevent exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109458",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-109458"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-parental-controls-cve-2026-109458-privileg",
      "article-989eaa1d",
      "989eaa1d",
      "windows-parental-controls-cve-2026-109458-privileg-1ff6bb",
      "windows-parental-controls-cve-2026-109458-privilege-escalati"
    ]
  },
  {
    "slug": "windows-workstation-service-local-info-disclosure-afb20809",
    "title": "Windows Workstation Service Local Info Disclosure",
    "summary": "A buffer over-read in Windows Workstation Service allows an authorized attacker to read local memory. The flaw, identified as CVE-2026-139913, permits disclosure of sensitive data without authentication, potentially exposing credentials or configuration details; no remote code execution is possible. Microsoft has issued an out-of-band patch; administrators should apply the update immediately to mitigate the information disclosure risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139913",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-139913"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-workstation-service-local-info-disclosure",
      "article-afb20809",
      "afb20809",
      "windows-workstation-service-local-info-disclosure-1fcc62"
    ]
  },
  {
    "slug": "windows-storage-exposes-local-data-via-out-of-boun-07025e6c",
    "title": "Windows Storage Exposes Local Data via Out-of-Bounds Read",
    "summary": "Microsoft disclosed CVE-2026-145697, an out-of-bounds read flaw in Windows Storage. The vulnerability permits an authorized local attacker to read arbitrary memory, potentially exposing sensitive data, but does not enable code execution or privilege escalation. Microsoft has issued a patch; users should apply the update promptly to mitigate the disclosure risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145697",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-145697"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-storage-exposes-local-data-via-out-of-boun",
      "article-07025e6c",
      "07025e6c",
      "windows-storage-exposes-local-data-via-out-of-boun-1fc026",
      "windows-storage-exposes-local-data-via-out-of-bounds-read"
    ]
  },
  {
    "slug": "windows-update-stack-use-after-free-enables-local-713fdf8d",
    "title": "Windows Update Stack Use-After-Free Enables Local Privilege Escalation",
    "summary": "Microsoft identified CVE-2026-145698, a use-after-free flaw in the Windows Update Stack. The bug allows an authorized local user to gain elevated privileges, potentially enabling further exploitation, but does not provide remote code execution. A patch has been released; administrators should apply the update promptly to prevent the privilege escalation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145698",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-145698"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-update-stack-use-after-free-enables-local",
      "article-713fdf8d",
      "713fdf8d",
      "windows-update-stack-use-after-free-enables-local-1fc026",
      "windows-update-stack-use-after-free-enables-local-privilege-"
    ]
  },
  {
    "slug": "windows-storage-spaces-rce-vulnerability-cve-2026-93244e11",
    "title": "Windows Storage Spaces RCE Vulnerability CVE-2026-135314",
    "summary": "CVE-2026-135314 exposes a pointer dereference flaw in Windows Storage Spaces Controller, enabling remote code execution. The vulnerability permits unauthenticated attackers to trigger arbitrary code over the network without credentials, potentially compromising system integrity. Microsoft has issued a patch; administrators should apply the update immediately to close the RCE vector and prevent exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135314",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-135314"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-storage-spaces-rce-vulnerability-cve-2026",
      "article-93244e11",
      "93244e11",
      "windows-storage-spaces-rce-vulnerability-cve-2026-1fce4a",
      "windows-storage-spaces-rce-vulnerability-cve-2026-135314"
    ]
  },
  {
    "slug": "microsoft-patches-local-tampering-vulnerability-cv-d5a7fc7a",
    "title": "Microsoft Patches Local Tampering Vulnerability CVE-2026-145696",
    "summary": "Microsoft disclosed a local tampering security flaw affecting the Windows Host Guardian Service component. Tracked as CVE-2026-145696, the vulnerability stems from execution with unnecessary privileges, allowing an authorized local attacker to perform unauthorized system tampering. Administrators should apply Microsoft's recommended security updates to restrict elevated privilege execution and prevent local manipulation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145696",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-145696"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-patches-local-tampering-vulnerability-cv",
      "article-d5a7fc7a",
      "d5a7fc7a",
      "microsoft-patches-local-tampering-vulnerability-cv-1fc026",
      "microsoft-patches-local-tampering-vulnerability-cve-2026-145"
    ]
  },
  {
    "slug": "huntress-introduces-risk-mapping-framework-for-man-2be08068",
    "title": "Huntress Introduces Risk Mapping Framework for Managed Service Providers",
    "summary": "Huntress released an operational guidance framework introducing the Tragic Quadrant risk mapping tool for managed service providers. The analytical model maps technical threat telemetry directly to enterprise business impacts, enabling risk-informed mitigation planning across client environments. Security teams and managed service providers can utilize the framework to formulate structured recommendations and prioritized defense strategies.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/msp-tragic-quadrant-playbook",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "huntress-introduces-risk-mapping-framework-for-man",
      "article-2be08068",
      "2be08068",
      "huntress-introduces-risk-mapping-framework-for-man-6c1ad3",
      "huntress-introduces-risk-mapping-framework-for-managed-servi"
    ]
  },
  {
    "slug": "visual-studio-rce-vulnerability-cve-2026-144362-5632fddf",
    "title": "Visual Studio RCE Vulnerability CVE-2026-144362",
    "summary": "Microsoft disclosed CVE-2026-144362, a heap-based buffer overflow in Visual Studio that permits remote code execution over a network. The flaw allows an unauthorized attacker to execute arbitrary code without authentication, potentially compromising development environments and build pipelines. Microsoft recommends applying the latest Visual Studio update or applying the vendor-supplied patch to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-144362",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-144362"
    ],
    "additionalSources": [],
    "aliases": [
      "visual-studio-rce-vulnerability-cve-2026-144362",
      "article-5632fddf",
      "5632fddf",
      "visual-studio-rce-vulnerability-cve-2026-144362-1fc0a6"
    ]
  },
  {
    "slug": "vbscript-engine-rce-via-heap-overflow-07115c1c",
    "title": "VBScript Engine RCE via Heap Overflow",
    "summary": "A heap-based buffer overflow in Windows VBScript Engine permits local code execution by an unauthorized attacker. The flaw, identified as CVE-2026-144363, enables arbitrary code execution without authentication, potentially compromising system integrity if exploited. Microsoft has released a patch; administrators should apply the update immediately and consider disabling VBScript if not required.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-144363",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-144363"
    ],
    "additionalSources": [],
    "aliases": [
      "vbscript-engine-rce-via-heap-overflow",
      "article-07115c1c",
      "07115c1c",
      "vbscript-engine-rce-via-heap-overflow-1fc0a6"
    ]
  },
  {
    "slug": "windows-kernel-elevation-via-heap-overflow-58b27c55",
    "title": "Windows Kernel Elevation via Heap Overflow",
    "summary": "A heap-based buffer overflow in the Windows Kernel permits local privilege escalation by an authorized attacker. The vulnerability, CVE-2026-135308, allows an attacker with existing access to gain higher privileges, potentially enabling broader system compromise. Microsoft has issued a patch; users should update promptly and restrict privileged access where possible.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135308",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-135308"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-kernel-elevation-via-heap-overflow",
      "article-58b27c55",
      "58b27c55",
      "windows-kernel-elevation-via-heap-overflow-1fce4a"
    ]
  },
  {
    "slug": "windows-narrator-flaw-enables-privilege-elevation-9f81762b",
    "title": "Windows Narrator Flaw Enables Privilege Elevation",
    "summary": "Microsoft disclosed CVE-2026-135312, an elevation-of-privilege flaw in Windows Narrator involving an authentication bypass through an alternate path or channel. The vulnerability requires a physical attack vector, allowing an unauthorized actor with local access to elevate privileges on affected Windows systems. Security teams should monitor Microsoft's advisory for remediation and restrict physical access to sensitive endpoints.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-135312",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-135312"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-narrator-flaw-enables-privilege-elevation",
      "article-9f81762b",
      "9f81762b",
      "windows-narrator-flaw-enables-privilege-elevation-1fce4a"
    ]
  },
  {
    "slug": "exchange-online-heap-overflow-enables-remote-code-997cdc0c",
    "title": "Exchange Online Heap Overflow Enables Remote Code Execution",
    "summary": "A heap-based buffer overflow in Microsoft Exchange Online permits unauthorized attackers to execute code over a network. The flaw, identified as CVE-2026-128173, enables remote code execution without authentication, potentially allowing attackers to compromise Exchange servers and exfiltrate data. Microsoft has released a patch in the latest Exchange Online update; administrators should apply the update immediately to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-128173",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-128173"
    ],
    "additionalSources": [],
    "aliases": [
      "exchange-online-heap-overflow-enables-remote-code",
      "article-997cdc0c",
      "997cdc0c",
      "exchange-online-heap-overflow-enables-remote-code-1fdb0b",
      "exchange-online-heap-overflow-enables-remote-code-execution"
    ]
  },
  {
    "slug": "windows-iscsi-pointer-dereference-enables-remote-c-aa4deb89",
    "title": "Windows iSCSI Pointer Dereference Enables Remote Code Execution",
    "summary": "An untrusted pointer dereference in Windows iSCSI allows unauthorized attackers to execute code over a network. The vulnerability, labeled CVE-2026-70061, provides unauthenticated remote code execution, potentially compromising iSCSI target servers and exposing sensitive data. Microsoft has issued a patch in the latest Windows update; administrators should apply it promptly to close the flaw.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-70061",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-70061"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-iscsi-pointer-dereference-enables-remote-c",
      "article-aa4deb89",
      "aa4deb89",
      "windows-iscsi-pointer-dereference-enables-remote-c-745071",
      "windows-iscsi-pointer-dereference-enables-remote-code-execut"
    ]
  },
  {
    "slug": "windows-fax-service-heap-overflow-enables-remote-c-20f00b00",
    "title": "Windows Fax Service Heap Overflow Enables Remote Code Execution",
    "summary": "A heap-based buffer overflow in Windows Fax and Scan Service permits unauthorized attackers to execute code over an adjacent network. Identified as CVE-2026-145709, the flaw allows unauthenticated remote code execution, potentially compromising local machines that use the Fax and Scan Service. Microsoft has released a patch in the latest Windows update; users should install it immediately to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145709",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [
      "CVE-2026-145709"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-fax-service-heap-overflow-enables-remote-c",
      "article-20f00b00",
      "20f00b00",
      "windows-fax-service-heap-overflow-enables-remote-c-1fc023",
      "windows-fax-service-heap-overflow-enables-remote-code-execut"
    ]
  },
  {
    "slug": "food-supply-faces-refrigeration-hacks-and-ai-cyber-1cfca3df",
    "title": "Food Supply Faces Refrigeration Hacks and AI Cyber Threats",
    "summary": "The article discusses how growing connectivity in agriculture exposes refrigeration systems and other food supply components to cyberattacks. It emphasizes that cybersecurity is now a critical element of food safety, operational resilience, and national security. The piece highlights the need for integrated security measures across the agricultural supply chain to protect against refrigeration hacks and AI-driven threats.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/cyberattacks-on-our-food-supply-refrigeration-hacks-ai-agricultural-cybersecurity/",
    "publishedAt": "2026-12-08T16:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "food-supply-faces-refrigeration-hacks-and-ai-cyber",
      "article-1cfca3df",
      "1cfca3df",
      "food-supply-faces-refrigeration-hacks-and-ai-cyber-431e32",
      "food-supply-faces-refrigeration-hacks-and-ai-cyber-threats"
    ]
  },
  {
    "slug": "sap-issues-monthly-vulnerability-rollup-for-multip-74fd2288",
    "title": "SAP Issues Monthly Vulnerability Rollup for Multiple Products",
    "summary": "SAP released a monthly advisory affecting multiple products, including SAP Commerce Cloud, SAP BTP Kyma Runtime, S4CRM, and others. The advisory lists unspecified vulnerabilities that could allow unauthorized access or code execution, with potential impact on data confidentiality and system integrity. SAP recommends applying the latest patches for each affected component and reviewing configuration settings to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/sap-security-advisory-december-2026-monthly-rollup-av26-1239",
    "publishedAt": "2026-12-08T15:58:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sap-issues-monthly-vulnerability-rollup-for-multip",
      "article-74fd2288",
      "74fd2288",
      "sap-issues-monthly-vulnerability-rollup-for-multip-4408f4",
      "sap-issues-monthly-vulnerability-rollup-for-multiple-product"
    ]
  },
  {
    "slug": "arctic-wolf-tops-mdr-growth-rankings-2025-ab4c8979",
    "title": "Arctic Wolf Tops MDR Growth Rankings 2025",
    "summary": "Arctic Wolf achieved the fastest growth among top 10 MDR vendors in 2025, with a 50.9% increase in market share. The growth reflects expanding demand for managed detection and response services and Arctic Wolf’s AI-driven threat intelligence capabilities. The report highlights the vendor’s market position but does not indicate any security incident or vulnerability.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/press-releases/leading-analyst-firm-ranks-arctic-wolf-as-the-fastest-growing-vendor-in-managed-detection-and-response-worldwide-in-2025/",
    "publishedAt": "2026-12-08T15:55:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-tops-mdr-growth-rankings-2025",
      "article-ab4c8979",
      "ab4c8979",
      "arctic-wolf-tops-mdr-growth-rankings-2025-23cde9"
    ]
  },
  {
    "slug": "rhsa-2026-110584-important-gstreamer1-security-upd-020acc89",
    "title": "RHSA-2026:110584: Important: gstreamer1 security update",
    "summary": "An update for gstreamer1 is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110584",
    "publishedAt": "2026-12-08T15:50:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110584-important-gstreamer1-security-upd",
      "article-020acc89",
      "020acc89",
      "rhsa-2026-110584-important-gstreamer1-security-upd-2eee99",
      "rhsa-2026-110584-important-gstreamer1-security-update"
    ]
  },
  {
    "slug": "agco-cyberattack-disrupts-ptx-manufacturing-operat-e9586b42",
    "title": "AGCO Cyberattack Disrupts PTx Manufacturing Operations",
    "summary": "AGCO Corporation suffered a cyberattack on its PTx precision agriculture platform, disabling production lines and delaying customer orders. The breach, likely exploiting unknown vulnerabilities in the manufacturing control system, halted automated processes but did not involve data theft. AGCO notified regulators, applied vendor patches, and implemented contingency measures to restore operations while investigating the intrusion.",
    "category": "General",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/agco-agriculture-company-ptx-hacked",
    "publishedAt": "2026-12-08T15:45:00.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/agco-cyberattack-disrupts-manufacturing-delays-customer-orders/"
      }
    ],
    "aliases": [
      "agco-cyberattack-disrupts-ptx-manufacturing-operat",
      "article-e9586b42",
      "e9586b42",
      "agco-cyberattack-disrupts-ptx-manufacturing-operat-19ecc7",
      "agco-cyberattack-disrupts-ptx-manufacturing-operations"
    ]
  },
  {
    "slug": "red-hat-gstreamer1-update-for-rhel-8-6-e46fdb41",
    "title": "Red Hat gstreamer1 Update for RHEL 8.6",
    "summary": "Red Hat released an important security update for gstreamer1 on Enterprise Linux 8.6, addressing multiple vulnerabilities that could allow remote code execution. Red Hat rates the update Important and includes patches for all referenced CVEs, though identifiers are not listed. Administrators should apply the update immediately to mitigate potential exploitation of the gstreamer1 component.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110661",
    "publishedAt": "2026-12-08T15:40:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-gstreamer1-update-for-rhel-8-6",
      "article-e46fdb41",
      "e46fdb41",
      "red-hat-gstreamer1-update-for-rhel-8-6-2eee9c"
    ]
  },
  {
    "slug": "teamviewer-critical-flaw-enables-remote-code-execu-bbfea12d",
    "title": "TeamViewer Critical Flaw Enables Remote Code Execution",
    "summary": "TeamViewer disclosed a critical flaw that permits attackers to execute arbitrary code on devices running the remote support application. The vulnerability arises from insufficient input validation in the remote control protocol, enabling code execution without authentication and potentially compromising system integrity. TeamViewer urges users to install the latest patch immediately and disable remote access features until the update is applied.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/update-teamviewer-now-to-fix-a-10-out-of-10-security-flaw",
    "publishedAt": "2026-12-08T15:37:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "teamviewer-critical-flaw-enables-remote-code-execu",
      "article-bbfea12d",
      "bbfea12d",
      "teamviewer-critical-flaw-enables-remote-code-execu-3c3841",
      "teamviewer-critical-flaw-enables-remote-code-execution"
    ]
  },
  {
    "slug": "mirai-botnet-dominates-iot-ot-threat-landscape-1579e7bb",
    "title": "Mirai Botnet Dominates IoT/OT Threat Landscape",
    "summary": "Mirai, a decade-old botnet, accounted for 92.9% of unique payloads targeting edge devices in the past year, underscoring persistent security gaps. The data reveal fundamental weaknesses in IoT/OT ecosystems, including inadequate authentication, insecure firmware, and limited visibility into device traffic. Security teams should enforce strong device authentication, apply timely firmware updates, and deploy network segmentation to mitigate Mirai-style attacks.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/ics-ot-security/mirais-iot-ot-threat-dominance-security-gaps",
    "publishedAt": "2026-12-08T15:35:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mirai-botnet-dominates-iot-ot-threat-landscape",
      "article-1579e7bb",
      "1579e7bb",
      "mirai-botnet-dominates-iot-ot-threat-landscape-5aca2c"
    ]
  },
  {
    "slug": "arctic-wolf-data-explorer-tutorial-10bb91e3",
    "title": "Arctic Wolf Data Explorer Tutorial",
    "summary": "Arctic Wolf’s Data Explorer offers self-service access to enriched security data, raw logs, and visualization tools. Users can query logs, filter events, and create dashboards without relying on security analysts, streamlining incident response workflows. Arctic Wolf recommends following best practices for data retention and access controls, and provides step-by-step guidance in the video tutorial.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/technical-videos/how-to-leverage-arctic-wolfs-data-explorer/",
    "publishedAt": "2026-12-08T15:27:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-data-explorer-tutorial",
      "article-10bb91e3",
      "10bb91e3",
      "arctic-wolf-data-explorer-tutorial-640b67"
    ]
  },
  {
    "slug": "red-hat-releases-important-update-for-osbuild-comp-f18504f7",
    "title": "Red Hat Releases Important Update for osbuild-composer",
    "summary": "Red Hat issued an important security update for osbuild-composer on RHEL 10 to address multiple vulnerabilities. The advisory references CVE identifiers and a CVSS base score, indicating the severity of the flaws, though specific CVE IDs are not listed in the brief. Administrators should apply the update immediately to mitigate the identified risks and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110631",
    "publishedAt": "2026-12-08T15:24:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-important-update-for-osbuild-comp",
      "article-f18504f7",
      "f18504f7",
      "red-hat-releases-important-update-for-osbuild-comp-2eee9c",
      "red-hat-releases-important-update-for-osbuild-composer"
    ]
  },
  {
    "slug": "ivanti-announces-monthly-security-patch-cycle-e8371e6f",
    "title": "Ivanti Announces Monthly Security Patch Cycle",
    "summary": "Ivanti announces its security patch cycle, releasing updates on the second Tuesday of every month to address discovered vulnerabilities. The company emphasizes proactive vulnerability management, integrating advanced LLMs into engineering to identify issues missed by traditional tools, and commits to communication of findings. Security teams should monitor Ivanti’s release schedule and apply patches promptly to maintain protection against emerging threats.",
    "category": "General",
    "severity": "LOW",
    "source": "Ivanti Security Advisories",
    "sourceUrl": "https://www.ivanti.com/blog/december-2026-security-update",
    "publishedAt": "2026-12-08T15:11:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ivanti-announces-monthly-security-patch-cycle",
      "article-e8371e6f",
      "e8371e6f",
      "ivanti-announces-monthly-security-patch-cycle-31192e"
    ]
  },
  {
    "slug": "california-introduces-aggressive-ai-safety-bill-e86ba314",
    "title": "California Introduces Aggressive AI Safety Bill",
    "summary": "California lawmakers unveiled a new AI safety bill during the state’s legislative session. The bill mandates AI developers to publish periodic safety reports, track safety effort time, and engage independent third-party assessments to ensure compliance. The legislation aims to increase transparency and accountability in AI development, potentially influencing industry standards nationwide.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/california-lawmakers-push-ai-safety-legislation",
    "publishedAt": "2026-12-08T15:08:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "california-introduces-aggressive-ai-safety-bill",
      "article-e86ba314",
      "e86ba314",
      "california-introduces-aggressive-ai-safety-bill-1d31d3"
    ]
  },
  {
    "slug": "sap-releases-38-security-notes-for-58-vulnerabilit-4a6414be",
    "title": "SAP Releases 38 Security Notes for 58 Vulnerabilities",
    "summary": "SAP issued 38 security notes on its December 2026 Patch Day, covering 58 identified vulnerabilities across its product portfolio. The advisory does not list individual CVE identifiers in the brief, but the vulnerabilities span multiple components, indicating a broad security impact. Customers should review the SAP Security Notes and apply the recommended patches to close the exposed weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/sap-patches-critical-flaws-on-december-2026-patch-day/",
    "publishedAt": "2026-12-08T15:02:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sap-releases-38-security-notes-for-58-vulnerabilit",
      "article-4a6414be",
      "4a6414be",
      "sap-releases-38-security-notes-for-58-vulnerabilit-4e5e25",
      "sap-releases-38-security-notes-for-58-vulnerabilities"
    ]
  },
  {
    "slug": "msps-adopt-five-layer-defense-against-zero-day-att-288078ee",
    "title": "MSPs Adopt Five-Layer Defense Against Zero-Day Attacks",
    "summary": "Zero-day attacks expose managed service providers to client environment compromise when vendor patches are unavailable. Acronis outlines a five-layer defense strategy-detection, containment, impact limitation, and recovery-to mitigate exploitation risk, though no specific CVE is cited. MSPs should deploy these layers, including behavioral monitoring, network segmentation, and rapid incident response, to safeguard assets until vendor fixes appear.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/when-there-is-no-patch-five-layers-an-msp-needs-against-zero-day-attacks/",
    "publishedAt": "2026-12-08T15:01:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "msps-adopt-five-layer-defense-against-zero-day-att",
      "article-288078ee",
      "288078ee",
      "msps-adopt-five-layer-defense-against-zero-day-att-78ad72",
      "msps-adopt-five-layer-defense-against-zero-day-attacks"
    ]
  },
  {
    "slug": "transnet-port-terminals-takes-navis-offline-after-e5103619",
    "title": "Transnet Port Terminals Takes NAVIS Offline After Attack",
    "summary": "Transnet Port Terminals discovered malicious software on its NAVIS terminal operating system and took the platform offline. The malware likely leveraged a known vulnerability in the NAVIS codebase, but no evidence of data exfiltration has been reported. Transnet has implemented a temporary shutdown, plans a system audit, and recommends applying vendor security patches and monitoring for anomalous activity.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/south-africa-port-operator-declares-force-majeure-cyberattack",
    "publishedAt": "2026-12-08T14:47:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "transnet-port-terminals-takes-navis-offline-after",
      "article-e5103619",
      "e5103619",
      "transnet-port-terminals-takes-navis-offline-after-41dbee",
      "transnet-port-terminals-takes-navis-offline-after-attack"
    ]
  },
  {
    "slug": "kimsuky-hackers-use-fake-pdf-files-to-take-remote-35dc4bd0",
    "title": "Kimsuky Hackers Use Fake PDF Files to Take Remote Control of Windows PCs in Japan",
    "summary": "Kimsuky hackers targeted organizations in Japan in October 2026 with phishing emails that led recipients to Windows shortcuts disguised as PDF files. Opening one of the shortcuts started a malware infection that ultimately let the attackers control compromised PCs through AnyDesk, a legitimate remote desktop tool.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/kimsuky-hackers-use-fake-pdf-files/",
    "publishedAt": "2026-12-08T14:44:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kimsuky-hackers-use-fake-pdf-files-to-take-remote",
      "article-35dc4bd0",
      "35dc4bd0",
      "kimsuky-hackers-use-fake-pdf-files-to-take-remote-5d23be",
      "kimsuky-hackers-use-fake-pdf-files-to-take-remote-control-of"
    ]
  },
  {
    "slug": "hitachi-issues-advisory-for-multiple-hirdb-product-43281055",
    "title": "Hitachi Issues Advisory for Multiple HiRDB Product Vulnerabilities",
    "summary": "Hitachi released advisory AV26-1238 on December 8, 2026, detailing vulnerabilities affecting several HiRDB and HiRDB/Developer's Kit product versions. The advisory lists affected releases, such as HiRDB Developer's Suite 10 prior to 10-12-01 and HiRDB Server 9 prior to 09-66-22, but does not provide CVE identifiers.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/control-systems-hitachi-security-advisory-av26-1238",
    "publishedAt": "2026-12-08T14:41:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hitachi-issues-advisory-for-multiple-hirdb-product",
      "article-43281055",
      "43281055",
      "hitachi-issues-advisory-for-multiple-hirdb-product-5c7d5d",
      "hitachi-issues-advisory-for-multiple-hirdb-product-vulnerabi"
    ]
  },
  {
    "slug": "nycers-data-exposed-by-vendor-incident-55225c5d",
    "title": "NYCERS Data Exposed by Vendor Incident",
    "summary": "A vendor incident at NYCERS, the largest municipal public employee retirement system, exposed member data. The breach, confirmed after a ransomware gang claimed responsibility, shows the vendor’s controls failed to protect sensitive personal information, risking identities and financial details of thousands. NYCERS has acknowledged the exposure, is investigating with the vendor, and will notify affected members while tightening data protection.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/nyc-pension-fund-says-vendor-incident-exposed-data",
    "publishedAt": "2026-12-08T14:41:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nycers-data-exposed-by-vendor-incident",
      "article-55225c5d",
      "55225c5d",
      "nycers-data-exposed-by-vendor-incident-3a335b"
    ]
  },
  {
    "slug": "munich-re-shuts-systems-worldwide-after-cyberattac-f14a6fe7",
    "title": "Munich Re Shuts Systems Worldwide After Cyberattacks",
    "summary": "Munich Re detected cyberattacks targeting several group entities and shut down its global systems as a precaution. The attacks likely exploited unknown vulnerabilities or credential misuse, but no public exploit details or data breach were confirmed. Munich Re has initiated a controlled restart and urges customers to monitor for suspicious activity and apply any pending security updates.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/munich-re-cyber-insurance-offline",
    "publishedAt": "2026-12-08T14:40:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "munich-re-shuts-systems-worldwide-after-cyberattac",
      "article-f14a6fe7",
      "f14a6fe7",
      "munich-re-shuts-systems-worldwide-after-cyberattac-68073f",
      "munich-re-shuts-systems-worldwide-after-cyberattacks"
    ]
  },
  {
    "slug": "ai-shifts-cloud-risk-to-business-logic-flaws-221fa708",
    "title": "AI Shifts Cloud Risk to Business Logic Flaws",
    "summary": "Wiz Research’s telemetry shows AI-driven testing has shifted external risk from known CVEs to broken business logic, missing auth checks, and internal data leaks in cloud services. Many cloud applications lack proper authorization, exposing sensitive data and enabling privilege escalation without exploiting traditional CVEs. Defenders should enforce least-privilege access, review business logic, and automate policy checks to reduce exploitation surface.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/ai-offensive-security-report-key-takeaways",
    "publishedAt": "2026-12-08T14:30:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-shifts-cloud-risk-to-business-logic-flaws",
      "article-221fa708",
      "221fa708",
      "ai-shifts-cloud-risk-to-business-logic-flaws-188c49"
    ]
  },
  {
    "slug": "huntress-warns-artex-ai-linked-attacks-can-steal-p-7621c96f",
    "title": "Huntress Warns ARTEX AI-Linked Attacks Can Steal Payment Information and Compromise Business Servers",
    "summary": "An intrusion that Huntress assesses was linked to the ARTEX AI framework reached a business’s online checkout pages, where attackers planted a script designed to capture payment information. The script kept coming back after removal.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/huntress-warns-artex-ai/",
    "publishedAt": "2026-12-08T14:25:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "huntress-warns-artex-ai-linked-attacks-can-steal-p",
      "article-7621c96f",
      "7621c96f",
      "huntress-warns-artex-ai-linked-attacks-can-steal-p-39ce20",
      "huntress-warns-artex-ai-linked-attacks-can-steal-payment-inf"
    ]
  },
  {
    "slug": "teamviewer-vulnerability-affects-multiple-platform-43b760c2",
    "title": "TeamViewer Vulnerability Affects Multiple Platforms Before 15.84.7",
    "summary": "TeamViewer disclosed a vulnerability in client and host products before 15.84.7 on Windows, Linux, macOS, Android, iOS, and ARM. The flaw allows remote code execution through malformed input in remote sessions, scoring CVSS 8.2, and is documented but not yet exploited. TeamViewer recommends upgrading to 15.84.7 or later, applying the patch, and disabling remote control temporarily.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/teamviewer-security-advisory-av26-1237",
    "publishedAt": "2026-12-08T14:21:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "teamviewer-vulnerability-affects-multiple-platform",
      "article-43b760c2",
      "43b760c2",
      "teamviewer-vulnerability-affects-multiple-platform-64a44b",
      "teamviewer-vulnerability-affects-multiple-platforms-before-1"
    ]
  },
  {
    "slug": "sap-releases-critical-patches-for-commerce-cloud-a-8a67d3fd",
    "title": "SAP Releases Critical Patches for Commerce Cloud and Kyma Runtime Vulnerabilities",
    "summary": "SAP has issued critical patches for two vulnerabilities affecting its Commerce Cloud and Kyma Runtime services. The flaws, rated CVSS 10.0, allow unauthenticated attackers to execute arbitrary code via crafted requests, exposing sensitive business data. Administrators must immediately apply the updates and verify the new API Gateway and Commerce Cloud versions to mitigate the high-risk exposure.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/sap-released-security-updates/",
    "publishedAt": "2026-12-08T14:19:01.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/sap-patches-max-severity-flaws-in-commerce-cloud-api-gateway/"
      }
    ],
    "aliases": [
      "sap-releases-critical-patches-for-commerce-cloud-a",
      "article-8a67d3fd",
      "8a67d3fd",
      "sap-releases-critical-patches-for-commerce-cloud-a-1ef15f",
      "sap-releases-critical-patches-for-commerce-cloud-and-kyma-ru"
    ]
  },
  {
    "slug": "paris-clinic-canceled-150-surgeries-after-suspecte-0ad9c847",
    "title": "Paris Clinic Canceled 150 Surgeries After Suspected Ransomware",
    "summary": "A suspected ransomware attack targeted Clinique Bizet in Paris, forcing the cancellation of nearly 150 scheduled surgeries. The cryptolocker payload encrypted patient records and operational files, with no confirmed data exfiltration. Clinic administrators are advised to isolate affected systems, apply the vendor’s ransomware mitigation guidelines, and coordinate with law enforcement for incident response.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/cyberattack-forces-paris-clinic-cancel-operations",
    "publishedAt": "2026-12-08T14:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "paris-clinic-canceled-150-surgeries-after-suspecte",
      "article-0ad9c847",
      "0ad9c847",
      "paris-clinic-canceled-150-surgeries-after-suspecte-74bd68",
      "paris-clinic-canceled-150-surgeries-after-suspected-ransomwa"
    ]
  },
  {
    "slug": "arctic-wolf-launches-mobile-app-for-aurora-platfor-6fbea61f",
    "title": "Arctic Wolf Launches Mobile App for Aurora Platform",
    "summary": "Arctic Wolf released a mobile app that extends its Aurora Platform to smartphones, letting customers monitor security events on the go. The app offers secure, always-on access, providing real-time ticket visibility and incident response without a desktop. Users install it from official app stores and sync with their Aurora account; no firmware updates are needed.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/technical-videos/how-the-arctic-wolf-mobile-app-enables-customers-to-stay-informed-and-respond-faster/",
    "publishedAt": "2026-12-08T14:00:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-launches-mobile-app-for-aurora-platfor",
      "article-6fbea61f",
      "6fbea61f",
      "arctic-wolf-launches-mobile-app-for-aurora-platfor-66f75a",
      "arctic-wolf-launches-mobile-app-for-aurora-platform"
    ]
  },
  {
    "slug": "woolworths-takes-online-shopping-offline-as-hacker-1859a549",
    "title": "Woolworths Takes Online Shopping Offline as Hackers Target Additional Systems After Data Breach",
    "summary": "Woolworths Group temporarily shut down online shopping and Everyday Rewards services on December 8 after detecting possible unauthorized activity across additional systems. The shutdown affects Woolworths supermarkets in Australia and New Zealand, as well as BIG W and rapid delivery service Milkrun.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/woolworths-takes-online-shopping-offline/",
    "publishedAt": "2026-12-08T13:58:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "woolworths-takes-online-shopping-offline-as-hacker",
      "article-1859a549",
      "1859a549",
      "woolworths-takes-online-shopping-offline-as-hacker-744edc",
      "woolworths-takes-online-shopping-offline-as-hackers-target-a"
    ]
  },
  {
    "slug": "fortra-revokes-cobalt-strike-licenses-after-incide-4c3d2e24",
    "title": "Fortra Revokes Cobalt Strike Licenses After Incident",
    "summary": "Fortra revoked all Cobalt Strike licenses after an AI-driven security incident, impacting current license holders. The incident stemmed from unauthorized use of Fortra’s download server, prompting a new Cobalt Strike build that rejects old keys. Fortra has taken the server offline, issued new license keys, and released the updated build; users must install the new keys and upgrade.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/fortra-revokes-cobalt-strike-licenses-ai-driven-incident",
    "publishedAt": "2026-12-08T13:58:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortra-revokes-cobalt-strike-licenses-after-incide",
      "article-4c3d2e24",
      "4c3d2e24",
      "fortra-revokes-cobalt-strike-licenses-after-incide-944acd",
      "fortra-revokes-cobalt-strike-licenses-after-incident"
    ]
  },
  {
    "slug": "manila-misapplies-policy-controls-on-public-shares-3a653f30",
    "title": "Manila Misapplies Policy Controls on Public Shares",
    "summary": "The Manila file-sharing service was found to incorrectly enforce policy controls on public share operations, affecting multi-tenant deployments. A user could exploit the flaw to grant or revoke access, exfiltrate data via backups, or leak credentials like IP addresses, usernames, and CephFS keys. Administrators should apply the latest Manila patch and review tenant permissions to prevent unauthorized share manipulation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9726-1",
    "publishedAt": "2026-12-08T13:55:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "manila-misapplies-policy-controls-on-public-shares",
      "article-3a653f30",
      "3a653f30",
      "manila-misapplies-policy-controls-on-public-shares-7e2617"
    ]
  },
  {
    "slug": "red-hat-gstreamer1-update-for-rhel-9-2-a4b89665",
    "title": "Red Hat gstreamer1 Update for RHEL 9.2",
    "summary": "Red Hat issued an important security update for gstreamer1 on Enterprise Linux 9.2, fixing vulnerabilities that could enable remote code execution. The advisory rates the update Important and contains patches for all referenced CVEs, though specific identifiers are omitted. Administrators should install the update promptly to protect gstreamer1 from exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110585",
    "publishedAt": "2026-12-08T13:51:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-gstreamer1-update-for-rhel-9-2",
      "article-a4b89665",
      "a4b89665",
      "red-hat-gstreamer1-update-for-rhel-9-2-2eee99"
    ]
  },
  {
    "slug": "rhsa-2026-110586-important-gstreamer1-security-upd-42259d5d",
    "title": "RHSA-2026:110586: Important: gstreamer1 security update",
    "summary": "An update for gstreamer1 is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110586",
    "publishedAt": "2026-12-08T13:50:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110586-important-gstreamer1-security-upd",
      "article-42259d5d",
      "42259d5d",
      "rhsa-2026-110586-important-gstreamer1-security-upd-2eee99",
      "rhsa-2026-110586-important-gstreamer1-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-110582-important-mariadb10-11-security-u-f54287a8",
    "title": "RHSA-2026:110582: Important: mariadb10.11 security update",
    "summary": "An update for mariadb10.11 is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110582",
    "publishedAt": "2026-12-08T13:42:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110582-important-mariadb10-11-security-u",
      "article-f54287a8",
      "f54287a8",
      "rhsa-2026-110582-important-mariadb10-11-security-u-2eee99",
      "rhsa-2026-110582-important-mariadb10-11-security-update"
    ]
  },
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
    "slug": "rhsa-2026-110572-important-postgresql-16-security-31978a30",
    "title": "RHSA-2026:110572: Important: postgresql:16 security update",
    "summary": "An update for the postgresql:16 module is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110572",
    "publishedAt": "2026-12-08T13:37:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110572-important-postgresql-16-security",
      "article-31978a30",
      "31978a30",
      "rhsa-2026-110572-important-postgresql-16-security-2eee98",
      "rhsa-2026-110572-important-postgresql-16-security-update"
    ]
  },
  {
    "slug": "sssd-vulnerabilities-permit-root-privilege-escalat-2a83883d",
    "title": "SSSD Vulnerabilities Permit Root Privilege Escalation",
    "summary": "SSSD was found to contain multiple flaws, including CVE-2026-14474, CVE-2026-14476, and CVE-2026-104048, affecting Ubuntu 18.04 through 26.04 LTS. The vulnerabilities allow attackers to inject sudo rules granting root, write files outside GPO cache via '..' sequences, or bypass host-based access controls, potentially enabling full system compromise. Users should install SSSD updates and verify LDAP configurations to prevent privilege escalation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9725-1",
    "publishedAt": "2026-12-08T13:37:29.000Z",
    "cves": [
      "CVE-2026-14474",
      "CVE-2026-14476",
      "CVE-2026-104048"
    ],
    "additionalSources": [],
    "aliases": [
      "sssd-vulnerabilities-permit-root-privilege-escalat",
      "article-2a83883d",
      "2a83883d",
      "sssd-vulnerabilities-permit-root-privilege-escalat-7e261b",
      "sssd-vulnerabilities-permit-root-privilege-escalation"
    ]
  },
  {
    "slug": "fortra-revokes-all-current-cobalt-strike-license-k-df99f4e1",
    "title": "Fortra Revokes All Current Cobalt Strike License Keys After Reported AI-Driven Cyberattack",
    "summary": "Fortra has taken the step of revoking all current Cobalt Strike license keys following what it described as an artificial intelligence (AI)-driven \"cybersecurity event.\" Although an investigation into the incident is ongoing, the company said it believes customer information or Cobalt Strike download packages were not impacted.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/fortra-revokes-all-current-cobalt.html",
    "publishedAt": "2026-12-08T13:31:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortra-revokes-all-current-cobalt-strike-license-k",
      "article-df99f4e1",
      "df99f4e1",
      "fortra-revokes-all-current-cobalt-strike-license-k-69cb5b",
      "fortra-revokes-all-current-cobalt-strike-license-keys-after-"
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
    "slug": "rhsa-2026-110564-important-valkey-security-bug-fix-acb5c773",
    "title": "RHSA-2026:110564: Important: valkey security, bug fix, and enhancement update",
    "summary": "An update for valkey is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110564",
    "publishedAt": "2026-12-08T12:59:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110564-important-valkey-security-bug-fix",
      "article-acb5c773",
      "acb5c773",
      "rhsa-2026-110564-important-valkey-security-bug-fix-2eee98",
      "rhsa-2026-110564-important-valkey-security-bug-fix-and-enhan"
    ]
  },
  {
    "slug": "rhsa-2026-110569-critical-kpatch-patch-5-14-0-741-bdbe0e4a",
    "title": "RHSA-2026:110569: Critical: kpatch-patch-5_14_0-741_27_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-741_27_1 is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110569",
    "publishedAt": "2026-12-08T12:53:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110569-critical-kpatch-patch-5-14-0-741",
      "article-bdbe0e4a",
      "bdbe0e4a",
      "rhsa-2026-110569-critical-kpatch-patch-5-14-0-741-2eee98",
      "rhsa-2026-110569-critical-kpatch-patch-5-14-0-741-27-1-secur"
    ]
  },
  {
    "slug": "latitude-sh-disables-virtual-machines-following-se-627c22d9",
    "title": "Latitude.sh Disables Virtual Machines Following Security Incident",
    "summary": "Cloud infrastructure provider Latitude.sh suspended virtual machine access and taken management services offline following a severe security incident. The operational disruption impacted cloud management platforms, prompting parent company Megaport to halt trading during the ongoing forensic investigation. Customers must immediately rotate all root passwords, audit authorized SSH keys, replace stored API secrets, and monitor infrastructure for unauthorized access.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/cloud-infra-provider-latitude-shuts.html",
    "publishedAt": "2026-12-08T12:50:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "latitude-sh-disables-virtual-machines-following-se",
      "article-627c22d9",
      "627c22d9",
      "latitude-sh-disables-virtual-machines-following-se-4448cd",
      "latitude-sh-disables-virtual-machines-following-security-inc"
    ]
  },
  {
    "slug": "rhsa-2026-110568-important-mysql-8-4-security-upda-7ec3080d",
    "title": "RHSA-2026:110568: Important: mysql:8.4 security update",
    "summary": "An update for the mysql:8.4 module is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110568",
    "publishedAt": "2026-12-08T12:42:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110568-important-mysql-8-4-security-upda",
      "article-7ec3080d",
      "7ec3080d",
      "rhsa-2026-110568-important-mysql-8-4-security-upda-2eee98",
      "rhsa-2026-110568-important-mysql-8-4-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-110566-important-fence-agents-security-u-febca834",
    "title": "RHSA-2026:110566: Important: fence-agents security update",
    "summary": "An update for fence-agents is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110566",
    "publishedAt": "2026-12-08T12:39:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110566-important-fence-agents-security-u",
      "article-febca834",
      "febca834",
      "rhsa-2026-110566-important-fence-agents-security-u-2eee98",
      "rhsa-2026-110566-important-fence-agents-security-update"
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
    "slug": "siemens-mendix-runtime-session-continuation-vulner-3ab1cf90",
    "title": "Siemens Mendix Runtime Session Continuation Vulnerability",
    "summary": "A session management flaw in Siemens Mendix Runtime lets deactivated users reuse active sessions to access or modify data within their former permissions. Identified as CVE-2026-135278, the flaw permits unauthorized persistence of session tokens, potentially exposing sensitive business data; no remote code execution is reported. Siemens released patches; administrators should upgrade immediately and apply interim mitigations.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-09",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [
      "CVE-2026-135278"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-mendix-runtime-session-continuation-vulner",
      "article-3ab1cf90",
      "3ab1cf90",
      "siemens-mendix-runtime-session-continuation-vulner-419243",
      "siemens-mendix-runtime-session-continuation-vulnerability"
    ]
  },
  {
    "slug": "siemens-edge-affected-by-multiple-nginx-cves-ce171981",
    "title": "Siemens Edge Affected by Multiple NGINX CVEs",
    "summary": "Siemens Industrial Edge devices are affected by multiple NGINX2Root flaws, including CVE-2026-123007, CVE-2026-123633, CVE-2026-123634, CVE-2026-121810, and CVE-2026-113425. These remote code execution vulnerabilities threaten Industrial Edge Cloud Device, Device Kit, and Hub versions, potentially allowing attackers to seize control. Siemens is issuing fixes and recommends applying patches or mitigations where available; administrators should monitor advisories and update promptly.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-06",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [
      "CVE-2026-123007",
      "CVE-2026-123633",
      "CVE-2026-123634",
      "CVE-2026-121810",
      "CVE-2026-113425"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-edge-affected-by-multiple-nginx-cves",
      "article-ce171981",
      "ce171981",
      "siemens-edge-affected-by-multiple-nginx-cves-419243"
    ]
  },
  {
    "slug": "cve-2026-3414-enables-control-of-cefaly-connected-3016407d",
    "title": "CVE-2026-3414 Enables Control of CEFALY Connected Devices",
    "summary": "A flaw in CEFALY Connected’s Bluetooth pairing lets attackers hijack active connections or impersonate devices in healthcare settings. The CVE-2026-3414 vulnerability uses a static six-digit PIN that never changes, scoring CVSS 8.1 and enabling remote takeover. Vendors should apply the latest firmware patch and enforce dynamic PINs or additional authentication to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-01",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [
      "CVE-2026-3414"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-3414-enables-control-of-cefaly-connected",
      "article-3016407d",
      "3016407d",
      "cve-2026-3414-enables-control-of-cefaly-connected-419243",
      "cve-2026-3414-enables-control-of-cefaly-connected-devices"
    ]
  },
  {
    "slug": "siemens-assesses-java4shell-impact-on-industrial-e-b70e8728",
    "title": "Siemens Assesses Java4Shell Impact on Industrial Edge",
    "summary": "Siemens is assessing CVE-2026-114938, tracked as Java4Shell, across Industrial Edge Management Pro and Virtual deployments. Exposure requires an affected JVM, x86-64 AVX-512 VBMI hardware, untrusted Base64 input reaching decoder methods, and a JIT-compiled decoder path. Siemens released updated product versions and recommends that administrators upgrade affected Industrial Edge installations to the latest available releases.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-07",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [
      "CVE-2026-114938"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-assesses-java4shell-impact-on-industrial-e",
      "article-b70e8728",
      "b70e8728",
      "siemens-assesses-java4shell-impact-on-industrial-e-419243",
      "siemens-assesses-java4shell-impact-on-industrial-edge"
    ]
  },
  {
    "slug": "schneider-electric-investigates-java4shell-in-java-13e2506a",
    "title": "Schneider Electric Investigates Java4Shell in Java Products",
    "summary": "Schneider Electric is investigating CVE-2026-114938, known as Java4Shell, affecting Oracle Java SE and OpenJDK distributions used in its products. The flaw could let an unauthenticated network attacker take over affected Java components if remediations or mitigations are not applied. Schneider Electric is updating its advisory as impact assessments progress and urges customers to apply the prescribed remediations or mitigations.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-04",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [
      "CVE-2026-114938"
    ],
    "additionalSources": [],
    "aliases": [
      "schneider-electric-investigates-java4shell-in-java",
      "article-13e2506a",
      "13e2506a",
      "schneider-electric-investigates-java4shell-in-java-419243",
      "schneider-electric-investigates-java4shell-in-java-products"
    ]
  },
  {
    "slug": "openjdk-hotspot-base64-decoder-vulnerability-cve-2-04b46074",
    "title": "OpenJDK HotSpot Base64 Decoder Vulnerability CVE-2026-114938",
    "summary": "OpenJDK HotSpot JVM’s hardware-accelerated Base64 decoder contains a heap-based out-of-bounds write (CVE-2026-114938) that can enable remote, unauthenticated code execution. The flaw requires an affected JVM on Intel or AMD x86-64 CPUs with AVX-512 VBMI, Base64 input, and a JIT-compiled decoder to trigger. Apply the OpenJDK security update immediately and configure mitigations for products lacking the patch, following Siemens’ recommended guidance.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-05",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [
      "CVE-2026-114938"
    ],
    "additionalSources": [],
    "aliases": [
      "openjdk-hotspot-base64-decoder-vulnerability-cve-2",
      "article-04b46074",
      "04b46074",
      "openjdk-hotspot-base64-decoder-vulnerability-cve-2-419243",
      "openjdk-hotspot-base64-decoder-vulnerability-cve-2026-114938"
    ]
  },
  {
    "slug": "cisa-malcolm-7c8268a2",
    "title": "CISA Malcolm",
    "summary": "View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to read and write data, bypass login requirements, inject fabricated indicators, leak exception detail, or execute scripts. The following versions of CISA Malcolm are affected: Malcolm CVSS Vendor Equipment v3 9.3 CISA Malcolm 7 . Expand All + CVE-2026-117672 Malcolm contains an information exposure vulnerability in the dashboard export API.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-02",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [
      "CVE-2026-117672",
      "CVE-2026-129519",
      "CVE-2026-130431",
      "CVE-2026-131908",
      "CVE-2026-133559",
      "CVE-2026-133567",
      "CVE-2026-134586",
      "CVE-2026-134901",
      "CVE-2026-140180",
      "CVE-2026-140264"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-malcolm",
      "article-7c8268a2",
      "7c8268a2",
      "cisa-malcolm-419243"
    ]
  },
  {
    "slug": "siemens-fixes-oidc-token-verification-flaw-7ca3d2e3",
    "title": "Siemens Fixes OIDC Token Verification Flaw",
    "summary": "Siemens disclosed a token verification flaw in its Mendix OIDC Provider that lets attackers hijack accounts via invalid JWTs. The flaw, CVE-2026-124981, scores CVSS 8.7 and allows remote exploitation by forging signatures, endangering critical manufacturing and energy sectors worldwide. Siemens released patched versions for Mendix 9, 10, and 11 OIDC Providers; operators should upgrade immediately to mitigate risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-08",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [
      "CVE-2026-124981"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-fixes-oidc-token-verification-flaw",
      "article-7ca3d2e3",
      "7ca3d2e3",
      "siemens-fixes-oidc-token-verification-flaw-419243"
    ]
  },
  {
    "slug": "hitachi-energy-addresses-rtu500-firmware-vulnerabi-b7e5592b",
    "title": "Hitachi Energy Addresses RTU500 Firmware Vulnerabilities",
    "summary": "Hitachi Energy disclosed critical RTU500 CMU firmware flaws, including use-after-free and buffer overflows, threatening confidentiality, integrity, and availability. Scoring CVSS 8.2, these flaws allow remote exploitation via malformed firmware updates or crafted data streams, threatening critical manufacturing and energy sectors. Operators should install the latest firmware releases for affected RTU500 models and follow Hitachi’s guidance to mitigate the risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-342-03",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hitachi-energy-addresses-rtu500-firmware-vulnerabi",
      "article-b7e5592b",
      "b7e5592b",
      "hitachi-energy-addresses-rtu500-firmware-vulnerabi-419243",
      "hitachi-energy-addresses-rtu500-firmware-vulnerabilities"
    ]
  },
  {
    "slug": "south-african-port-operator-restores-terminals-fol-f6866c2d",
    "title": "South African Port Operator Restores Terminals Following Cyberattack",
    "summary": "South African port operator Transnet Port Terminals experienced a cyberattack that disrupted container terminal operations across its facility network. The intrusion forced technical teams to take a key operating system offline to mitigate further operational impact. Security and operations teams are actively working to restore the offline operating system and recover container terminal services.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/south-africas-ports-operator-races-to-restore-container-terminal-operations-after-cyberattack/",
    "publishedAt": "2026-12-08T12:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "south-african-port-operator-restores-terminals-fol",
      "article-f6866c2d",
      "f6866c2d",
      "south-african-port-operator-restores-terminals-fol-79455a",
      "south-african-port-operator-restores-terminals-following-cyb"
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
    "slug": "ubuntu-libsndfile-vulnerabilities-cause-dos-c95c877a",
    "title": "Ubuntu libsndfile Vulnerabilities Cause DoS",
    "summary": "Ubuntu 24.04, 26.04, and 26.10 LTS users face libsndfile vulnerabilities that can trigger denial of service. The flaws, CVE-2024-50613, CVE-2025-56226, and CVE-2025-52194, arise from improper sanitization, memory release, and sample-rate handling, enabling crashes or resource exhaustion. Ubuntu has issued patches; administrators should apply them promptly to avoid potential service disruption.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9220-1",
    "publishedAt": "2026-12-08T11:40:33.000Z",
    "cves": [
      "CVE-2024-50613",
      "CVE-2025-56226",
      "CVE-2025-52194"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-libsndfile-vulnerabilities-cause-dos",
      "article-c95c877a",
      "c95c877a",
      "ubuntu-libsndfile-vulnerabilities-cause-dos-7e6ca3"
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
    "slug": "rhsa-2026-110560-important-raptor2-security-update-84bcb706",
    "title": "RHSA-2026:110560: Important: raptor2 security update",
    "summary": "An update for raptor2 is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110560",
    "publishedAt": "2026-12-08T11:38:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110560-important-raptor2-security-update",
      "article-84bcb706",
      "84bcb706",
      "rhsa-2026-110560-important-raptor2-security-update-2eee98"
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
    "slug": "google-releases-chrome-dev-161-for-android-ce67a972",
    "title": "Google Releases Chrome Dev 161 for Android",
    "summary": "Google released Chrome Dev 161.0.8207.0 for Android, making the development build available through Google Play. The announcement lists no vulnerability or exploit details, directing users to the Git log for partial changes. Users should consult the Chromium blog for features and web platform updates, and file bugs for new issues encountered.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-dev-for-android-update_0703134679.html",
    "publishedAt": "2026-12-08T11:28:33.290Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-releases-chrome-dev-161-for-android",
      "article-ce67a972",
      "ce67a972",
      "google-releases-chrome-dev-161-for-android-19bf6e"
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
    "slug": "red-enterprise-linux-python-zstandard-update-fixes-e91a22a7",
    "title": "Red Enterprise Linux python-zstandard update fixes privilege escalation",
    "summary": "Red Enterprise Linux 10 receives a python-zstandard update that addresses a heap-based buffer overflow capable of local privilege escalation. The flaw is rated Important by Red Hat Product Security, with a CVSS base score in the CVE references indicating moderate to high exploitability. Apply the update immediately to patch the vulnerability and prevent privilege escalation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110562",
    "publishedAt": "2026-12-08T11:22:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-enterprise-linux-python-zstandard-update-fixes",
      "article-e91a22a7",
      "e91a22a7",
      "red-enterprise-linux-python-zstandard-update-fixes-2eee98",
      "red-enterprise-linux-python-zstandard-update-fixes-privilege"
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
    "slug": "red-enterprise-linux-sqlite-update-patches-privile-38f40089",
    "title": "Red Enterprise Linux sqlite update patches privilege escalation",
    "summary": "Red Enterprise Linux 10.0 Extended Update Support receives a sqlite update that fixes a heap-based buffer overflow enabling local privilege escalation. Red Hat rates the flaw as Important, with a CVSS base score in the CVE references indicating moderate to high exploitability. Apply the patch immediately to mitigate the risk of privilege escalation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110558",
    "publishedAt": "2026-12-08T10:55:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-enterprise-linux-sqlite-update-patches-privile",
      "article-38f40089",
      "38f40089",
      "red-enterprise-linux-sqlite-update-patches-privile-2eee98",
      "red-enterprise-linux-sqlite-update-patches-privilege-escalat"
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
    "slug": "rhsa-2026-110547-important-fence-agents-security-u-abfeb388",
    "title": "RHSA-2026:110547: Important: fence-agents security update",
    "summary": "An update for fence-agents is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110547",
    "publishedAt": "2026-12-08T10:49:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110547-important-fence-agents-security-u",
      "article-abfeb388",
      "abfeb388",
      "rhsa-2026-110547-important-fence-agents-security-u-2eee98",
      "rhsa-2026-110547-important-fence-agents-security-update"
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
    "slug": "rhsa-2026-110559-important-raptor2-security-update-cb8adc42",
    "title": "RHSA-2026:110559: Important: raptor2 security update",
    "summary": "An update for raptor2 is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110559",
    "publishedAt": "2026-12-08T10:37:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110559-important-raptor2-security-update",
      "article-cb8adc42",
      "cb8adc42",
      "rhsa-2026-110559-important-raptor2-security-update-2eee98"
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
    "slug": "rhsa-2026-110542-important-fence-agents-security-u-e564a97c",
    "title": "RHSA-2026:110542: Important: fence-agents security update",
    "summary": "An update for fence-agents is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110542",
    "publishedAt": "2026-12-08T10:16:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-110542-important-fence-agents-security-u",
      "article-e564a97c",
      "e564a97c",
      "rhsa-2026-110542-important-fence-agents-security-u-2eee98",
      "rhsa-2026-110542-important-fence-agents-security-update"
    ]
  },
  {
    "slug": "red-hat-releases-important-sqlite-security-update-fff315ad",
    "title": "Red Hat Releases Important SQLite Security Update",
    "summary": "Red Hat issued security update RHSA-2026:110544 for sqlite affecting Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security rated impact Important, with CVSS base scores available via CVE links in References section for each vulnerability addressed. Administrators should apply the available sqlite update to systems running the affected RHEL 9.4 SAP Solutions release.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110544",
    "publishedAt": "2026-12-08T10:11:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-important-sqlite-security-update",
      "article-fff315ad",
      "fff315ad",
      "red-hat-releases-important-sqlite-security-update-2eee98"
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
    "slug": "red-hat-issues-gstreamer1-plugins-base-security-up-5e4f0b21",
    "title": "Red Hat Issues gstreamer1-plugins-base Security Update",
    "summary": "Red Hat released an important security update for gstreamer1-plugins-base on RHEL 10.2 EUS, addressing multiple vulnerabilities. The advisory cites CVSS base scores for each flaw, indicating moderate to high severity, but no active exploitation has been reported. Red Hat recommends applying the update immediately and reviewing affected systems for any residual configuration issues.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110459",
    "publishedAt": "2026-12-08T08:55:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-gstreamer1-plugins-base-security-up",
      "article-5e4f0b21",
      "5e4f0b21",
      "red-hat-issues-gstreamer1-plugins-base-security-up-2eee95",
      "red-hat-issues-gstreamer1-plugins-base-security-update"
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
    "slug": "red-hat-releases-thunderbird-security-update-f72efc57",
    "title": "Red Hat Releases Thunderbird Security Update",
    "summary": "Red Hat issued an important security update for Thunderbird on RHEL 10.0 EUS, fixing several identified vulnerabilities. The advisory references CVSS base scores that range from moderate to high, yet no active exploitation has been observed. Users should apply the patch promptly and verify that their email clients are correctly configured to prevent potential compromise.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110454",
    "publishedAt": "2026-12-08T08:52:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-thunderbird-security-update",
      "article-f72efc57",
      "f72efc57",
      "red-hat-releases-thunderbird-security-update-2eee95"
    ]
  },
  {
    "slug": "arctic-wolf-announces-cloud-cyber-security-expo-4a528140",
    "title": "Arctic Wolf Announces Cloud & Cyber Security Expo",
    "summary": "Arctic Wolf announced the Cloud & Cyber Security Expo, a conference on cloud security trends and emerging threats. The event will feature keynotes, technical workshops, and vendor showcases for security professionals and cloud architects. Registration opens December 15, 2026, with virtual online daily sessions available through the Arctic Wolf platform.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/upcoming-events-and-webinars-uk/cloud-cyber-security-expo/",
    "publishedAt": "2026-12-08T08:51:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-announces-cloud-cyber-security-expo",
      "article-4a528140",
      "4a528140",
      "arctic-wolf-announces-cloud-cyber-security-expo-141bcc"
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
    "slug": "red-hat-recommends-thunderbird-update-for-rhel-9-6-3e2fafb7",
    "title": "Red Hat Recommends Thunderbird Update for RHEL 9.6",
    "summary": "Red Hat released an important security update for Thunderbird on Red Hat Enterprise Linux 9.6 Extended Update Support. The advisory references multiple CVEs that expose Thunderbird to potential remote code execution or privilege escalation, with CVSS scores indicating significant risk. Administrators should apply the available patch immediately and review system logs for any anomalous activity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110480",
    "publishedAt": "2026-12-08T07:58:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-recommends-thunderbird-update-for-rhel-9-6",
      "article-3e2fafb7",
      "3e2fafb7",
      "red-hat-recommends-thunderbird-update-for-rhel-9-6-2eee95"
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
    "slug": "red-hat-issues-flatpak-security-update-for-rhel-8-afaa5cd5",
    "title": "Red Hat Issues Flatpak Security Update for RHEL 8.8",
    "summary": "Red Hat released a Flatpak security update for RHEL 8.8 Update Services for SAP Solutions and RHEL 8.8 Telecommunications Update Service. The patch addresses several Important-rated vulnerabilities, each with a CVSS base score listed in the CVE references, indicating potential exploitation risk. Administrators should apply the update promptly and consult the CVE links for severity details and patch notes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110477",
    "publishedAt": "2026-12-08T07:33:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-flatpak-security-update-for-rhel-8",
      "article-afaa5cd5",
      "afaa5cd5",
      "red-hat-issues-flatpak-security-update-for-rhel-8-2eee95",
      "red-hat-issues-flatpak-security-update-for-rhel-8-8"
    ]
  },
  {
    "slug": "thunderbird-vulnerability-allows-code-execution-on-c35985da",
    "title": "Thunderbird Vulnerability Allows Code Execution on RHEL 9.4",
    "summary": "Red Enterprise Linux 9.4 users encounter a thunderbird flaw that could allow arbitrary code execution through crafted email attachments. Red Product Security labels the issue Important, with a CVSS base score in the CVE references and no public exploit yet. Install the thunderbird update immediately; it is available for RHEL 9.4 Update Services for SAP Solutions.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110474",
    "publishedAt": "2026-12-08T07:33:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "thunderbird-vulnerability-allows-code-execution-on",
      "article-c35985da",
      "c35985da",
      "thunderbird-vulnerability-allows-code-execution-on-2eee95",
      "thunderbird-vulnerability-allows-code-execution-on-rhel-9-4"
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
    "slug": "flatpak-flaw-enables-privilege-escalation-on-rhel-5c27ef6d",
    "title": "Flatpak Flaw Enables Privilege Escalation on RHEL 8.4",
    "summary": "Red Enterprise Linux 8.4 users face a flatpak flaw that could enable privilege escalation via malformed package metadata. Red Product Security rates it Important, with a CVSS base score in the CVE references but no public exploit. Apply the flatpak update now; it is available for RHEL 8.4 Advanced Mission Critical and Extended Update Support.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110478",
    "publishedAt": "2026-12-08T07:29:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "flatpak-flaw-enables-privilege-escalation-on-rhel",
      "article-5c27ef6d",
      "5c27ef6d",
      "flatpak-flaw-enables-privilege-escalation-on-rhel-2eee95",
      "flatpak-flaw-enables-privilege-escalation-on-rhel-8-4"
    ]
  },
  {
    "slug": "thunderbird-security-update-for-rhel-8-6-ams-and-e-ed36539d",
    "title": "Thunderbird Security Update for RHEL 8.6 AMS and EUS",
    "summary": "Red Hat released a security update for Thunderbird on RHEL 8.6 AMS and EUS LLAO, fixing local privilege escalation flaws. Each flaw carries a CVSS base score, with the highest indicating high severity, yet no active exploitation has been reported. Apply the update via the RHEL package manager to ensure Thunderbird runs the patched version.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110473",
    "publishedAt": "2026-12-08T07:16:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "thunderbird-security-update-for-rhel-8-6-ams-and-e",
      "article-ed36539d",
      "ed36539d",
      "thunderbird-security-update-for-rhel-8-6-ams-and-e-2eee95",
      "thunderbird-security-update-for-rhel-8-6-ams-and-eus"
    ]
  },
  {
    "slug": "flatpak-security-update-for-rhel-10-0-eus-c40f7b36",
    "title": "Flatpak Security Update for RHEL 10.0 EUS",
    "summary": "Red Hat released a security update for flatpak on RHEL 10.0 EUS, fixing vulnerabilities that could enable local privilege escalation or denial of service. Each flaw carries a CVSS base score, with the highest indicating high severity, though no active exploitation has been reported. Apply the update via the standard RHEL repositories to ensure flatpak runs the patched version.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:110479",
    "publishedAt": "2026-12-08T07:10:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "flatpak-security-update-for-rhel-10-0-eus",
      "article-c40f7b36",
      "c40f7b36",
      "flatpak-security-update-for-rhel-10-0-eus-2eee95"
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
    "slug": "zdi-26-1222-microsoft-windows-remote-desktop-conne-3eea4fc8",
    "title": "ZDI-26-1222: Microsoft Windows Remote Desktop Connection Client Uninitialized Memory Information Disclosure Vulnerability",
    "summary": "This vulnerability allows remote attackers to disclose sensitive information on affected installations of Microsoft Windows. User interaction is required to exploit this vulnerability in that the target must connect to a malicious server. The following CVEs are assigned: CVE-2026-135317.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1222/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [
      "CVE-2026-135317"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1222-microsoft-windows-remote-desktop-conne",
      "article-3eea4fc8",
      "3eea4fc8",
      "zdi-26-1222-microsoft-windows-remote-desktop-conne-77f428",
      "zdi-26-1222-microsoft-windows-remote-desktop-connection-clie"
    ]
  },
  {
    "slug": "zdi-26-1220-1221-microsoft-windows-emf-file-parsin-52151d8a",
    "title": "ZDI-26-1220/1221: Microsoft Windows EMF File Parsing Vulnerability Exposes NTLM Responses",
    "summary": "Microsoft Windows users are at risk from a flaw in EMF file parsing that can expose NTLM authentication responses. The vulnerability, identified as CVE-2026-121680, requires user interaction, such as opening a malicious file or visiting a compromised webpage. Microsoft has released a patch; administrators should update affected systems promptly to prevent potential credential exposure.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1221/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [
      "CVE-2026-121680"
    ],
    "additionalSources": [
      {
        "source": "ZDI Advisories",
        "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1220/"
      }
    ],
    "aliases": [
      "zdi-26-1220-1221-microsoft-windows-emf-file-parsin",
      "article-52151d8a",
      "52151d8a",
      "zdi-26-1220-1221-microsoft-windows-emf-file-parsin-77f428",
      "zdi-26-1220-1221-microsoft-windows-emf-file-parsing-vulnerab"
    ]
  },
  {
    "slug": "dlr-rm-baselines3-vecnormalize-deserialization-rce-c449a059",
    "title": "DLR-RM Baselines3 VecNormalize Deserialization RCE Vulnerability",
    "summary": "A zero-day deserialization flaw in DLR-RM Stable Baselines3’s VecNormalize component allows remote attackers to execute arbitrary code. The vulnerability requires user interaction, such as visiting a malicious page or opening a malicious file, and carries a CVSS score of 7.8. Security teams should update to the latest DLR-RM release or apply vendor-issued mitigations to prevent exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1216/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "dlr-rm-baselines3-vecnormalize-deserialization-rce",
      "article-c449a059",
      "c449a059",
      "dlr-rm-baselines3-vecnormalize-deserialization-rce-77f425",
      "dlr-rm-baselines3-vecnormalize-deserialization-rce-vulnerabi"
    ]
  },
  {
    "slug": "dlr-rm-baselines3-json-to-data-deserialization-rce-b5a0e58c",
    "title": "DLR-RM Baselines3 json_to_data Deserialization RCE Vulnerability",
    "summary": "A zero-day deserialization flaw in DLR-RM Stable Baselines3’s json_to_data component permits remote code execution. Exploitation requires user interaction, such as visiting a malicious page or opening a malicious file, and the flaw has a CVSS score of 7.8. Apply the latest DLR-RM patch or vendor-issued mitigations to eliminate the risk of remote exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1215/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "dlr-rm-baselines3-json-to-data-deserialization-rce",
      "article-b5a0e58c",
      "b5a0e58c",
      "dlr-rm-baselines3-json-to-data-deserialization-rce-77f425",
      "dlr-rm-baselines3-json-to-data-deserialization-rce-vulnerabi"
    ]
  },
  {
    "slug": "microsoft-windbg-zero-day-enables-remote-code-exec-c250a65c",
    "title": "Microsoft WinDbg Zero-Day Enables Remote Code Execution",
    "summary": "A zero-day pointer dereference flaw in Microsoft WinDbg lets network-adjacent attackers execute arbitrary code on affected installations. The flaw requires attackers to first gain high-privileged code execution on a kernel-debugging target machine and carries a CVSS score of 7.1, indicating remote code execution. Microsoft has not yet released a patch; teams should isolate debugging targets and apply updates when available.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1210/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-windbg-zero-day-enables-remote-code-exec",
      "article-c250a65c",
      "c250a65c",
      "microsoft-windbg-zero-day-enables-remote-code-exec-77f424",
      "microsoft-windbg-zero-day-enables-remote-code-execution"
    ]
  },
  {
    "slug": "zdi-26-1209-vmware-esxi-binding-record-stack-based-df726ffd",
    "title": "ZDI-26-1209: VMware ESXi Binding Record Stack-based Buffer Overflow Local Privilege Escalation Vulnerability",
    "summary": "This vulnerability allows local attackers to escalate privileges on affected installations of VMware ESXi. An attacker must first obtain the ability to execute low-privileged code on the target system in order to exploit this vulnerability. The following CVEs are assigned: CVE-2026-123913.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1209/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [
      "CVE-2026-123913"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1209-vmware-esxi-binding-record-stack-based",
      "article-df726ffd",
      "df726ffd",
      "zdi-26-1209-vmware-esxi-binding-record-stack-based-77f421",
      "zdi-26-1209-vmware-esxi-binding-record-stack-based-buffer-ov"
    ]
  },
  {
    "slug": "materialx-cgltfloader-oob-write-enables-remote-cod-591953ba",
    "title": "MaterialX CgltfLoader OOB Write Enables Remote Code Execution",
    "summary": "Academy Software Foundation MaterialX is vulnerable to an out-of-bounds write in CgltfLoader that permits remote code execution. The flaw, rated CVSS 7.8, requires user interaction to exploit and is identified as CVE-2026-57479 and CVE-2026-57478. Patches are available from the vendor; security teams should update MaterialX installations promptly to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1219/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [
      "CVE-2026-57479",
      "CVE-2026-57478"
    ],
    "additionalSources": [],
    "aliases": [
      "materialx-cgltfloader-oob-write-enables-remote-cod",
      "article-591953ba",
      "591953ba",
      "materialx-cgltfloader-oob-write-enables-remote-cod-77f425",
      "materialx-cgltfloader-oob-write-enables-remote-code-executio"
    ]
  },
  {
    "slug": "stable-baselines3-deserialization-flaw-enables-rem-971472c6",
    "title": "Stable Baselines3 Deserialization Flaw Enables Remote Code Execution",
    "summary": "DLR-RM Stable Baselines3 contains a deserialization flaw that permits remote code execution when processing untrusted BaseModel data. The vulnerability, rated CVSS 7.8, requires user interaction to trigger and has no publicly disclosed exploit yet. Vendor has released a patch; security teams should update Stable Baselines3 installations immediately to mitigate risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1218/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "stable-baselines3-deserialization-flaw-enables-rem",
      "article-971472c6",
      "971472c6",
      "stable-baselines3-deserialization-flaw-enables-rem-77f425",
      "stable-baselines3-deserialization-flaw-enables-remote-code-e"
    ]
  },
  {
    "slug": "stable-baselines3-deserialization-rce-vulnerabilit-39618afd",
    "title": "Stable Baselines3 Deserialization RCE Vulnerability",
    "summary": "A deserialization flaw in DLR-RM Stable Baselines3’s load_from_pkl lets attackers run code when a user opens a crafted file. Rated CVSS 7.8, it requires user interaction and could compromise any system using the library, though no public exploit exists. Apply the vendor patch or upgrade to the latest release, and disable load_from_pkl for untrusted data.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1217/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "stable-baselines3-deserialization-rce-vulnerabilit",
      "article-39618afd",
      "39618afd",
      "stable-baselines3-deserialization-rce-vulnerabilit-77f425",
      "stable-baselines3-deserialization-rce-vulnerability"
    ]
  },
  {
    "slug": "windows-lnk-ntlm-disclosure-vulnerability-8d754b20",
    "title": "Windows LNK NTLM Disclosure Vulnerability",
    "summary": "ZDI-26-1214 exposes a flaw in Windows LNK file handling that leaks NTLM responses. The vulnerability requires user interaction, such as opening a malicious file or visiting a page, and has a CVSS score of 3.3, indicating low exploitation risk. No vendor patch is currently available; users should avoid executing unknown LNK files and consider disabling LNK processing where feasible.",
    "category": "Vulnerability",
    "severity": "LOW",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1214/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-lnk-ntlm-disclosure-vulnerability",
      "article-8d754b20",
      "8d754b20",
      "windows-lnk-ntlm-disclosure-vulnerability-77f425"
    ]
  },
  {
    "slug": "microsoft-qlib-deserialization-rce-vulnerability-2dc407e6",
    "title": "Microsoft Qlib Deserialization RCE Vulnerability",
    "summary": "ZDI-26-1213 reveals a deserialization flaw in Microsoft Qlib that permits remote code execution. The vulnerability requires user interaction, such as opening a malicious file or visiting a page, and carries a CVSS score of 7.8, indicating high exploitation potential. Microsoft has not released a patch; administrators should disable Qlib usage or apply mitigations until an update is available.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1213/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-qlib-deserialization-rce-vulnerability",
      "article-2dc407e6",
      "2dc407e6",
      "microsoft-qlib-deserialization-rce-vulnerability-77f425"
    ]
  },
  {
    "slug": "microsoft-qlib-remote-code-execution-via-template-10c6c4c7",
    "title": "Microsoft Qlib Remote Code Execution via Template Injection",
    "summary": "A zero-day template injection flaw in Microsoft Qlib’s qrun component lets attackers run code when a victim opens a crafted file or visits a malicious page. Rated CVSS 7.8, it needs user interaction and lacks a public exploit, yet its RCE risk is high. Microsoft has not released a patch; teams should monitor advisories and apply future updates promptly.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1212/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-qlib-remote-code-execution-via-template",
      "article-10c6c4c7",
      "10c6c4c7",
      "microsoft-qlib-remote-code-execution-via-template-77f424",
      "microsoft-qlib-remote-code-execution-via-template-injection"
    ]
  },
  {
    "slug": "zdi-26-1211-0day-microsoft-qlib-expression-parser-f003e109",
    "title": "ZDI-26-1211: (0Day) Microsoft Qlib Expression Parser Code Injection Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Microsoft Qlib. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1211/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1211-0day-microsoft-qlib-expression-parser",
      "article-f003e109",
      "f003e109",
      "zdi-26-1211-0day-microsoft-qlib-expression-parser-77f424",
      "zdi-26-1211-0day-microsoft-qlib-expression-parser-code-injec"
    ]
  },
  {
    "slug": "crowdstrike-introduces-ai-agent-security-standards-3e50387d",
    "title": "CrowdStrike Introduces AI Agent Security Standards",
    "summary": "CrowdStrike announced new open standards aimed at securing AI agents across enterprise environments. The initiative seeks to formalize best practices for model integrity, data protection, and threat detection, addressing gaps in current AI security frameworks. Organizations should review the published specifications, adopt the recommended controls, and integrate them into their AI governance programs to mitigate emerging risks.",
    "category": "General",
    "severity": "LOW",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/crowdstrike-advances-open-standards-ai-agent-security/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "crowdstrike-introduces-ai-agent-security-standards",
      "article-3e50387d",
      "3e50387d",
      "crowdstrike-introduces-ai-agent-security-standards-15f266"
    ]
  },
  {
    "slug": "crowdstrike-and-cmu-cylab-partner-on-autonomous-de-166aa73e",
    "title": "CrowdStrike and CMU CyLab Partner on Autonomous Defense",
    "summary": "CrowdStrike announced a collaboration with Carnegie Mellon University’s CyLab to research autonomous cyber defense technologies. The partnership aims to develop machine-learning models that can detect, analyze, and respond to threats without human intervention, building on CyLab’s expertise in AI and security. Both organizations will share data, tools, and findings through joint workshops and publications, with no immediate product release expected.",
    "category": "General",
    "severity": "LOW",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/crowdstrike-and-carnegie-mellon-cylab-autonomous-cyber-defense/",
    "publishedAt": "2026-12-08T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "crowdstrike-and-cmu-cylab-partner-on-autonomous-de",
      "article-166aa73e",
      "166aa73e",
      "crowdstrike-and-cmu-cylab-partner-on-autonomous-de-609302",
      "crowdstrike-and-cmu-cylab-partner-on-autonomous-defense"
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
  }
];
