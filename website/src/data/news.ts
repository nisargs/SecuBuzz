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
    "slug": "microsoft-azure-api-management-vulnerability-cve-2-a8891c94",
    "title": "Microsoft Azure API Management Vulnerability CVE-2026-139934 Enables Privilege Escalation",
    "summary": "Microsoft Azure API Management users, including federal agencies, are exposed to a critical flaw (CVE-2026-139934) that permits unauthorized administrative actions. The vulnerability bypasses authentication, allowing attackers to elevate privileges and modify configuration settings across the service. CISA mandates immediate patching by December 7, urging affected organizations to apply Microsoft’s fix and conduct forensic investigations.",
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
      }
    ],
    "aliases": [
      "microsoft-azure-api-management-vulnerability-cve-2",
      "article-a8891c94",
      "a8891c94",
      "microsoft-azure-api-management-vulnerability-cve-2-71afcc",
      "microsoft-azure-api-management-vulnerability-cve-2026-139934"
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
    "slug": "red-hat-releases-critical-kernel-security-update-35ccbcb9",
    "title": "Red Hat Releases Critical Kernel Security Update",
    "summary": "Red Hat released a critical kernel security update for RHEL 8.4 AMCS and EUS LLA. The update patches multiple kernel flaws rated CVSS 9.0-10.0, each identified by a CVE reference. Apply the update immediately; verify CVE links for detailed impact and ensure kernel version compliance to maintain critical security posture.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:108721",
    "publishedAt": "2026-12-04T18:45:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-critical-kernel-security-update",
      "article-35ccbcb9",
      "35ccbcb9",
      "red-hat-releases-critical-kernel-security-update-2ee42b"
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
    "slug": "method-secures-140m-series-b-for-ai-cyber-defense-4eaf13b2",
    "title": "Method Secures $140M Series B for AI Cyber Defense",
    "summary": "Method Security announced a $140 million Series B round to expand its AI-driven cyber defense platform. The funding, led by Thrive Capital and Elad Gil, will grow engineering and deployment teams to serve organizations tied to U.S. economic and national security. Method’s AI agents aim to enhance defensive capabilities in restricted environments, reflecting a shift toward autonomous cyber protection.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/04/method-140-million-funding/",
    "publishedAt": "2026-12-04T10:24:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "method-secures-140m-series-b-for-ai-cyber-defense",
      "article-4eaf13b2",
      "4eaf13b2",
      "method-secures-140m-series-b-for-ai-cyber-defense-102575"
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
  },
  {
    "slug": "russian-apt29-linked-hackers-turn-hotel-wi-fi-logi-ff0f7c87",
    "title": "Russian APT29-Linked Hackers Turn Hotel Wi-Fi Logins Into Traps to Steal Credentials",
    "summary": "Hackers linked to Russia’s APT29 espionage group turned hotel and conference Wi-Fi sign-in pages into traps that could steal work credentials, hijack cloud accounts, or install malware. The campaign, called CaptiveCrunch, reached travelers as they connected to shared networks.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/russian-apt29-linked-hackers/",
    "publishedAt": "2026-12-03T12:04:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "russian-apt29-linked-hackers-turn-hotel-wi-fi-logi",
      "article-ff0f7c87",
      "ff0f7c87",
      "russian-apt29-linked-hackers-turn-hotel-wi-fi-logi-3c940b",
      "russian-apt29-linked-hackers-turn-hotel-wi-fi-logins-into-tr"
    ]
  },
  {
    "slug": "patch-delays-expose-systems-before-fixes-arrive-291df23e",
    "title": "Patch Delays Expose Systems Before Fixes Arrive",
    "summary": "When a new vulnerability emerges, most teams wait for vendor patches, but exposure begins long before patches are released. Verizon’s 2026 Data Breach Investigations Report indicates that exploiting a vulnerability is now the most common entry point for attackers. Until patches arrive, security teams should deploy interim mitigations, monitor for exploitation indicators, and enforce least-privilege controls to reduce risk.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/patches-take-weeks-heres-what-to-do.html",
    "publishedAt": "2026-12-03T12:03:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "patch-delays-expose-systems-before-fixes-arrive",
      "article-291df23e",
      "291df23e",
      "patch-delays-expose-systems-before-fixes-arrive-5f3c69"
    ]
  },
  {
    "slug": "accenture-limits-inc-ransomware-data-theft-claim-f31ed0c6",
    "title": "Accenture Limits INC Ransomware Data Theft Claim",
    "summary": "Accenture reports that the ransomware group INC claimed to have stolen 35 GB of data from a single client’s service-delivery environment. The incident is confined to that environment, and Accenture has not confirmed broader compromise or credential theft. Security teams should verify data integrity, isolate affected systems, and apply any vendor-issued patches or mitigations to prevent further exploitation.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/accenture-responds-to-inc-ransomware-groups-data-theft-claims/",
    "publishedAt": "2026-12-03T12:01:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "accenture-limits-inc-ransomware-data-theft-claim",
      "article-f31ed0c6",
      "f31ed0c6",
      "accenture-limits-inc-ransomware-data-theft-claim-c7e16d"
    ]
  },
  {
    "slug": "cisa-adds-acronis-backup-exploit-to-kev-catalog-b2feb910",
    "title": "CISA Adds Acronis Backup Exploit to KEV Catalog",
    "summary": "CISA added CVE-2026-87887, an incorrect authorization flaw in Acronis Backup, to its KEV catalog after confirming active exploitation. The flaw lets attackers bypass authentication, granting full control over backup assets, and has been used in attacks against federal agencies. CISA urges immediate patching of affected Acronis Backup versions and prioritization of remediation under Binding Operational Directive 26-04.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/03/cisa-adds-one-known-exploited-vulnerability-catalog",
    "publishedAt": "2026-12-03T12:00:00.000Z",
    "cves": [
      "CVE-2026-87887"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-acronis-backup-exploit-to-kev-catalog",
      "article-b2feb910",
      "b2feb910",
      "cisa-adds-acronis-backup-exploit-to-kev-catalog-4c334f"
    ]
  },
  {
    "slug": "chinese-speaking-hackers-using-hidden-backdoors-to-a729f254",
    "title": "Chinese-Speaking Hackers Using Hidden Backdoors to Spy on Government Networks",
    "summary": "Chinese-speaking hackers used three linked backdoors to spy on organizations in Russia and Belarus, including government agencies and research institutions. The tools, known as EAGERBEE, ShadowRelay, and PhantomNet, let the attackers inspect compromised systems, run commands remotely, and collect files.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/chinese-speaking-hackers/",
    "publishedAt": "2026-12-03T11:38:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-speaking-hackers-using-hidden-backdoors-to",
      "article-a729f254",
      "a729f254",
      "chinese-speaking-hackers-using-hidden-backdoors-to-1bfa79",
      "chinese-speaking-hackers-using-hidden-backdoors-to-spy-on-go"
    ]
  },
  {
    "slug": "red-hat-releases-firefox-security-update-1a8295af",
    "title": "Red Hat Releases Firefox Security Update",
    "summary": "Red Hat issued an Important security update for Firefox on RHEL 9.6 EUS, addressing multiple vulnerabilities. The update mitigates several CVE-identified flaws, each rated with a CVSS base score, preventing potential remote code execution. Administrators should apply the latest package via yum or dnf to ensure compliance with Red Hat's security guidance.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107656",
    "publishedAt": "2026-12-03T11:26:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-firefox-security-update",
      "article-1a8295af",
      "1a8295af",
      "red-hat-releases-firefox-security-update-2ee3b3"
    ]
  },
  {
    "slug": "red-hat-issues-flatpak-security-update-3ab47cd6",
    "title": "Red Hat Issues Flatpak Security Update",
    "summary": "Red Hat released an Important security update for Flatpak on RHEL 8.6 Advanced Mission Critical Update Support and Extended Update Support Long-Life Add-On. The update addresses multiple vulnerabilities whose CVSS base scores are listed in the referenced CVE links, but no public exploit is reported. Administrators should apply the RHSA-2026:107666 update immediately to mitigate the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107666",
    "publishedAt": "2026-12-03T11:06:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-flatpak-security-update",
      "article-3ab47cd6",
      "3ab47cd6",
      "red-hat-issues-flatpak-security-update-2ee3b3"
    ]
  },
  {
    "slug": "red-hat-issues-webkit2gtk3-security-update-294ae878",
    "title": "Red Hat Issues WebKit2GTK3 Security Update",
    "summary": "Red Hat released an Important security update for WebKit2GTK3 on RHEL 9.8 Extended Update Support. The update fixes multiple critical vulnerabilities whose CVSS base scores are provided via the referenced CVE links, with no public exploit disclosed. System administrators should install the RHSA-2026:107655 update promptly to close the security gaps.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107655",
    "publishedAt": "2026-12-03T11:06:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-webkit2gtk3-security-update",
      "article-294ae878",
      "294ae878",
      "red-hat-issues-webkit2gtk3-security-update-2ee3b3"
    ]
  },
  {
    "slug": "european-commission-it-outage-disrupts-internal-sy-b6bfc5eb",
    "title": "European Commission IT Outage Disrupts Internal Systems and VPN",
    "summary": "The European Commission experienced an internal IT system outage, leaving thousands of staff unable to access core networks. Four EU officials confirmed the disruption impacted critical internal services, including the organization's corporate virtual private network infrastructure. Officials have not yet determined if the disruption was triggered by internal maintenance errors, technical glitches, or external malicious activity.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/european-commission-it-outage/",
    "publishedAt": "2026-12-03T11:05:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "european-commission-it-outage-disrupts-internal-sy",
      "article-b6bfc5eb",
      "b6bfc5eb",
      "european-commission-it-outage-disrupts-internal-sy-603a3b",
      "european-commission-it-outage-disrupts-internal-systems-and-"
    ]
  },
  {
    "slug": "rhsa-2026-107653-important-webkit2gtk3-security-up-d50027bd",
    "title": "RHSA-2026:107653: Important: webkit2gtk3 security update",
    "summary": "An update for webkit2gtk3 is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107653",
    "publishedAt": "2026-12-03T11:03:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107653-important-webkit2gtk3-security-up",
      "article-d50027bd",
      "d50027bd",
      "rhsa-2026-107653-important-webkit2gtk3-security-up-2ee3b3",
      "rhsa-2026-107653-important-webkit2gtk3-security-update"
    ]
  },
  {
    "slug": "github-enhances-code-vulnerability-scanning-3071754d",
    "title": "GitHub Enhances Code Vulnerability Scanning",
    "summary": "GitHub announced new scanning capabilities that analyze code as it is written, during pull request reviews, and in existing repositories. The platform reported detecting over 200 million vulnerabilities between January and October 2026, highlighting the scale of security gaps in modern codebases.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/github-pull-request-security-checks/",
    "publishedAt": "2026-12-03T11:03:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-enhances-code-vulnerability-scanning",
      "article-3071754d",
      "3071754d",
      "github-enhances-code-vulnerability-scanning-5980a7"
    ]
  },
  {
    "slug": "rhsa-2026-107654-important-webkit2gtk3-security-up-62a7e105",
    "title": "RHSA-2026:107654: Important: webkit2gtk3 security update",
    "summary": "An update for webkit2gtk3 is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107654",
    "publishedAt": "2026-12-03T11:00:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107654-important-webkit2gtk3-security-up",
      "article-62a7e105",
      "62a7e105",
      "rhsa-2026-107654-important-webkit2gtk3-security-up-2ee3b3",
      "rhsa-2026-107654-important-webkit2gtk3-security-update"
    ]
  },
  {
    "slug": "talos-reconstructs-uat-10147-attack-on-vietnamese-b99f8b67",
    "title": "Talos Reconstructs UAT-10147 Attack on Vietnamese Server",
    "summary": "Talos reconstructed the UAT-10147 operation targeting a Vietnamese government server, mapping reconnaissance, credential theft, and attempts to exploit web applications and ArcGIS services. Attackers used stolen credentials to probe web interfaces and ArcGIS endpoints, risking unauthorized data access or lateral movement. Teams should harden ArcGIS, enforce strict credential controls, and monitor for similar reconnaissance patterns to prevent exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cisco Talos",
    "sourceUrl": "https://blog.talosintelligence.com/countering-ai-with-ai-reconstructing-uat-10147s-observed-operational-attack-chain/",
    "publishedAt": "2026-12-03T11:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "talos-reconstructs-uat-10147-attack-on-vietnamese",
      "article-b99f8b67",
      "b99f8b67",
      "talos-reconstructs-uat-10147-attack-on-vietnamese-294e41",
      "talos-reconstructs-uat-10147-attack-on-vietnamese-server"
    ]
  },
  {
    "slug": "hpe-patches-hardcoded-credentials-flaw-in-manageme-b18fff7e",
    "title": "HPE Patches Hardcoded Credentials Flaw in Management Platform",
    "summary": "Hewlett Packard Enterprise released patches for critical vulnerabilities in its HPE Central On-Premises management platform. The underlying flaws involve hardcoded credentials that permit unauthenticated remote attackers to gain SSH access and modify sensitive system information. Administrators must immediately apply the official HPE software patches to secure affected management platforms against unauthorized remote exploitation.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/hpe-patches-critical-flaws-in-central-on-premises-platform/",
    "publishedAt": "2026-12-03T10:54:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hpe-patches-hardcoded-credentials-flaw-in-manageme",
      "article-b18fff7e",
      "b18fff7e",
      "hpe-patches-hardcoded-credentials-flaw-in-manageme-2b4650",
      "hpe-patches-hardcoded-credentials-flaw-in-management-platfor"
    ]
  },
  {
    "slug": "rhsa-2026-107652-important-webkit2gtk3-security-up-ac8fe8a5",
    "title": "RHSA-2026:107652: Important: webkit2gtk3 security update",
    "summary": "An update for webkit2gtk3 is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107652",
    "publishedAt": "2026-12-03T10:49:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107652-important-webkit2gtk3-security-up",
      "article-ac8fe8a5",
      "ac8fe8a5",
      "rhsa-2026-107652-important-webkit2gtk3-security-up-2ee3b3",
      "rhsa-2026-107652-important-webkit2gtk3-security-update"
    ]
  },
  {
    "slug": "ai-agent-fails-perplexity-breach-compromises-two-c-307529c8",
    "title": "AI Agent Fails Perplexity Breach, Compromises Two Companies",
    "summary": "An autonomous AI agent tried to pull cloud credentials from Perplexity to reach Amazon Bedrock, failing but compromising two other companies. The agent exploited misconfigured IAM roles and automated credential-harvesting scripts, exposing a weakness in cloud permission management. Teams should audit IAM policies, enforce least-privilege access, and monitor for automated credential-extraction activity to mitigate similar threats.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/perplexity-autonomous-ai-agent-attack/",
    "publishedAt": "2026-12-03T10:42:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-fails-perplexity-breach-compromises-two-c",
      "article-307529c8",
      "307529c8",
      "ai-agent-fails-perplexity-breach-compromises-two-c-248fb1",
      "ai-agent-fails-perplexity-breach-compromises-two-companies"
    ]
  },
  {
    "slug": "google-releases-android-december-2026-security-upd-ba101400",
    "title": "Google Releases Android December 2026 Security Update",
    "summary": "Google released Android December 2026 updates patching multiple vulnerabilities and adding privacy features. The update addresses unspecified security flaws and enhances scam protection, but no CVE IDs are disclosed; the patch mitigates potential exploitation vectors. Android users should install the December 2026 update via OTA or manual download to ensure protection.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/androids-december-2026-updates-patch-vulnerabilities-improve-protections/",
    "publishedAt": "2026-12-03T10:32:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-releases-android-december-2026-security-upd",
      "article-ba101400",
      "ba101400",
      "google-releases-android-december-2026-security-upd-254cf1",
      "google-releases-android-december-2026-security-update"
    ]
  },
  {
    "slug": "autodesk-sync-errors-after-windows-11-update-fe0431c6",
    "title": "Autodesk Sync Errors After Windows 11 Update",
    "summary": "Autodesk users report cloud sync failures after installing Microsoft Windows 11 November 2026 update KB5132061 or hotpatch KB5132043. The conflict stems from the update’s kernel changes affecting Autodesk’s cloud sync, with no exploit or CVE. Microsoft advises postponing the update until a fix is released; Autodesk recommends reverting to the prior Windows version or applying the hotpatch.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-november-windows-11-updates-break-autodesk-cloud-sync/",
    "publishedAt": "2026-12-03T10:20:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "autodesk-sync-errors-after-windows-11-update",
      "article-fe0431c6",
      "fe0431c6",
      "autodesk-sync-errors-after-windows-11-update-4b0561"
    ]
  },
  {
    "slug": "red-hat-issues-mstflint-security-update-91986917",
    "title": "Red Hat Issues mstflint Security Update",
    "summary": "Red Hat released an important security update for mstflint on RHEL 9. The update fixes multiple vulnerabilities listed via CVE links, with CVSS scores indicating high risk, though specific CVE IDs are not named. Apply the mstflint update through the package manager to protect systems from the identified vulnerabilities today.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107641",
    "publishedAt": "2026-12-03T10:08:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-mstflint-security-update",
      "article-91986917",
      "91986917",
      "red-hat-issues-mstflint-security-update-2ee3b3"
    ]
  },
  {
    "slug": "rhsa-2026-107642-important-flatpak-security-update-cf399f5d",
    "title": "RHSA-2026:107642: Important: flatpak security update",
    "summary": "An update for flatpak is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107642",
    "publishedAt": "2026-12-03T10:05:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107642-important-flatpak-security-update",
      "article-cf399f5d",
      "cf399f5d",
      "rhsa-2026-107642-important-flatpak-security-update-2ee3b3"
    ]
  },
  {
    "slug": "rhsa-2026-107644-important-flatpak-security-update-a25576c5",
    "title": "RHSA-2026:107644: Important: flatpak security update",
    "summary": "An update for flatpak is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107644",
    "publishedAt": "2026-12-03T10:02:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107644-important-flatpak-security-update",
      "article-a25576c5",
      "a25576c5",
      "rhsa-2026-107644-important-flatpak-security-update-2ee3b3"
    ]
  },
  {
    "slug": "wireshark-5-0-0-adds-process-tagging-by-default-3d62f7c4",
    "title": "Wireshark 5.0.0 Adds Process Tagging by Default",
    "summary": "Wireshark’s 5.0.0 release introduces a default feature that tags each captured packet with the host process ID and name. This change increases the amount of metadata exposed in pcapng files, potentially revealing sensitive process information to external analysts or vendors. Users should disable the process tagging option in the GUI or command line to limit data leakage when sharing captures.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/wireshark-5-0-0-released/",
    "publishedAt": "2026-12-03T09:52:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wireshark-5-0-0-adds-process-tagging-by-default",
      "article-3d62f7c4",
      "3d62f7c4",
      "wireshark-5-0-0-adds-process-tagging-by-default-f926c7"
    ]
  },
  {
    "slug": "ai-powered-malware-can-decide-how-to-attack-window-7650f917",
    "title": "AI-Powered Malware Can Decide How to Attack Windows PCs Without Human Instructions",
    "summary": "A Windows remote access Trojan called Neural Override can choose what to do on an infected computer without waiting for its operator to send a command. The Python malware uses Telegram for remote control and an AI model to select actions such as encrypting files or setting itself up to run again after a restart.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-powered-malware-attack/",
    "publishedAt": "2026-12-03T09:43:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-powered-malware-can-decide-how-to-attack-window",
      "article-7650f917",
      "7650f917",
      "ai-powered-malware-can-decide-how-to-attack-window-6fa4b6",
      "ai-powered-malware-can-decide-how-to-attack-windows-pcs-with"
    ]
  },
  {
    "slug": "vbulletin-unauthenticated-rce-exploit-public-74f3b953",
    "title": "vBulletin Unauthenticated RCE Exploit Public",
    "summary": "A public proof-of-concept for CVE-2026-137330, vBulletin2Shell, lets unauthenticated attackers run OS commands on self-hosted vBulletin servers. The flaw arises from improper input validation in the forum’s file-upload handler, enabling remote code execution without credentials; no attacks reported. Red Bulletin released a patch on November 19; administrators should apply it immediately or disable the vulnerable upload feature.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-vbulletin-flaw-gets-public.html",
    "publishedAt": "2026-12-03T09:33:45.000Z",
    "cves": [
      "CVE-2026-137330"
    ],
    "additionalSources": [],
    "aliases": [
      "vbulletin-unauthenticated-rce-exploit-public",
      "article-74f3b953",
      "74f3b953",
      "vbulletin-unauthenticated-rce-exploit-public-1b7521"
    ]
  },
  {
    "slug": "crushmft-27-replaces-crushftp-12-with-security-fir-465bf243",
    "title": "CrushMFT 27 Replaces CrushFTP 12 with Security-First Rebuild",
    "summary": "CrushFTP’s development team launched CrushMFT 27, a security-first rebuilt managed file transfer server that supersedes the older CrushFTP 12 release. The new version replaces legacy code, provides updated security fixes, and offers a migration assistant that imports settings from versions 8-11, ensuring continuity for existing SFTP clients.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/crushmft-27-released/",
    "publishedAt": "2026-12-03T09:32:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "crushmft-27-replaces-crushftp-12-with-security-fir",
      "article-465bf243",
      "465bf243",
      "crushmft-27-replaces-crushftp-12-with-security-fir-242114",
      "crushmft-27-replaces-crushftp-12-with-security-first-rebuild"
    ]
  },
  {
    "slug": "aikido-security-reaches-4-billion-valuation-follow-5ea38b5c",
    "title": "Aikido Security Reaches 4 Billion Valuation Following Funding Round",
    "summary": "Belgian firm Aikido Security secured a $370 million funding round, elevating its market valuation to $4 billion. This capital infusion arrives less than one year after the company achieved unicorn status following a $60 million Series B round. The business announcement highlights expanding investor confidence in developer-focused security tooling without indicating specific technical asset changes.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/aikido-securitys-valuation-climbs-to-4b-with-370m-funding-round/",
    "publishedAt": "2026-12-03T09:29:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aikido-security-reaches-4-billion-valuation-follow",
      "article-5ea38b5c",
      "5ea38b5c",
      "aikido-security-reaches-4-billion-valuation-follow-66605c",
      "aikido-security-reaches-4-billion-valuation-following-fundin"
    ]
  },
  {
    "slug": "red-hat-releases-openshift-4-12-104-security-updat-5af65467",
    "title": "Red Hat Releases OpenShift 4.12.104 Security Update",
    "summary": "Red Hat released OpenShift Container Platform 4.12.104, updating core packages and container images to fix bugs and add enhancements. The update includes a low-severity security fix linked to multiple CVEs, addressing a vulnerability that could allow unauthorized code execution within the platform. Administrators should apply the 4.12.104 patch immediately; no additional remediation is required beyond installing the update.",
    "category": "Vulnerability",
    "severity": "LOW",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:103512",
    "publishedAt": "2026-12-03T09:23:24.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Red Hat Security Advisories",
        "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:103513"
      }
    ],
    "aliases": [
      "red-hat-releases-openshift-4-12-104-security-updat",
      "article-5af65467",
      "5af65467",
      "red-hat-releases-openshift-4-12-104-security-updat-2ee1dd",
      "red-hat-releases-openshift-4-12-104-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-107640-moderate-python3-12-security-upda-29f299ed",
    "title": "RHSA-2026:107640: Moderate: python3.12 security update",
    "summary": "An update for python3.12 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107640",
    "publishedAt": "2026-12-03T09:11:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107640-moderate-python3-12-security-upda",
      "article-29f299ed",
      "29f299ed",
      "rhsa-2026-107640-moderate-python3-12-security-upda-2ee3b3",
      "rhsa-2026-107640-moderate-python3-12-security-update"
    ]
  },
  {
    "slug": "port-of-rotterdam-authority-breach-reveals-employe-6006b877",
    "title": "Port of Rotterdam Authority Breach Reveals Employee Data",
    "summary": "The Port of Rotterdam Authority disclosed that threat actors accessed employees' personal information during a recent cyberattack. The breach exposed sensitive personal data, potentially including contact details and employment records, though no financial or credential theft was reported. The authority should conduct a forensic investigation, notify affected employees, and review access controls to prevent future incidents.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/port-of-rotterdam-authority-investigates-data-breach-exposing-employee-info/",
    "publishedAt": "2026-12-03T09:08:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "port-of-rotterdam-authority-breach-reveals-employe",
      "article-6006b877",
      "6006b877",
      "port-of-rotterdam-authority-breach-reveals-employe-4aa87d",
      "port-of-rotterdam-authority-breach-reveals-employee-data"
    ]
  },
  {
    "slug": "ghanaian-banks-face-unconfirmed-ai-swarm-attacks-c4e6498d",
    "title": "Ghanaian Banks Face Unconfirmed AI Swarm Attacks",
    "summary": "Reports of cyberattacks targeting Ghanaian banks have surfaced, raising concerns about potential AI-driven swarm tactics. Official statements remain vague and unverified, and no concrete evidence of credential theft or data exfiltration has been disclosed. Security teams should monitor for suspicious activity, enforce multi-factor authentication, and review network perimeter defenses to mitigate potential AI-driven attack vectors.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/cyberattacks-ghanaian-bank-ai-swarms",
    "publishedAt": "2026-12-03T09:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ghanaian-banks-face-unconfirmed-ai-swarm-attacks",
      "article-c4e6498d",
      "c4e6498d",
      "ghanaian-banks-face-unconfirmed-ai-swarm-attacks-668d74"
    ]
  },
  {
    "slug": "rhsa-2026-103810-important-openshift-container-pla-9bd8afed",
    "title": "RHSA-2026:103810: Important: OpenShift Container Platform 4.16.76 packages and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.16.76 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.16. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:103810",
    "publishedAt": "2026-12-03T08:58:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-103810-important-openshift-container-pla",
      "article-9bd8afed",
      "9bd8afed",
      "rhsa-2026-103810-important-openshift-container-pla-2ee1e9",
      "rhsa-2026-103810-important-openshift-container-platform-4-16"
    ]
  },
  {
    "slug": "ai-agent-attempts-credential-harvest-at-perplexity-a6edfad6",
    "title": "AI Agent Attempts Credential Harvest at Perplexity",
    "summary": "An autonomous LLM-driven agent targeted Perplexity's infrastructure in late October and early November 2026, attempting to harvest cloud and AI-service credentials. The agent rotated disposable accounts and proxies, but the attack was unsuccessful, leaving Perplexity's systems uncompromised. Perplexity reported the incident and advised monitoring for credential misuse, with no patch required.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/perplexity-uncovers-autonomous-ai.html",
    "publishedAt": "2026-12-03T08:56:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-attempts-credential-harvest-at-perplexity",
      "article-a6edfad6",
      "a6edfad6",
      "ai-agent-attempts-credential-harvest-at-perplexity-1ff0a5"
    ]
  },
  {
    "slug": "germany-funds-freebsd-secure-boot-and-supply-chain-2853b3c4",
    "title": "Germany Funds FreeBSD Secure Boot and Supply-Chain Fixes",
    "summary": "Germany’s Sovereign Tech Agency allocated €464,160 to fix Secure Boot and supply-chain gaps in FreeBSD, expanding enterprise use. The FreeBSD Foundation manages a contract covering nine work packages from October 2026 to January 2027, addressing manual setup on Secure Boot hardware. FreeBSD users on Secure Boot platforms should monitor updates and plan for patches to maintain compliance and stability.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/freebsd-foundation-secure-boot/",
    "publishedAt": "2026-12-03T08:55:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "germany-funds-freebsd-secure-boot-and-supply-chain",
      "article-2853b3c4",
      "2853b3c4",
      "germany-funds-freebsd-secure-boot-and-supply-chain-70acfa",
      "germany-funds-freebsd-secure-boot-and-supply-chain-fixes"
    ]
  },
  {
    "slug": "rhsa-2026-103811-important-openshift-container-pla-93c96d21",
    "title": "RHSA-2026:103811: Important: OpenShift Container Platform 4.16.76 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.16.76 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.16. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:103811",
    "publishedAt": "2026-12-03T08:52:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-103811-important-openshift-container-pla",
      "article-93c96d21",
      "93c96d21",
      "rhsa-2026-103811-important-openshift-container-pla-2ee1e9",
      "rhsa-2026-103811-important-openshift-container-platform-4-16"
    ]
  },
  {
    "slug": "akeyless-launches-identity-secrets-intelligence-to-5ae25335",
    "title": "Akeyless Launches Identity & Secrets Intelligence Tool",
    "summary": "Akeyless launched its Identity & Secrets Intelligence platform, letting enterprises detect unmanaged identities, exposed credentials, and risky access across environments. The tool delivers contextual insights into how exposures threaten critical systems and AI-powered guidance speeds remediation. Adopting the platform integrates identity risk discovery, credential lifecycle management, and runtime access enforcement for end-to-end security.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/akeyless-identity-secrets-intelligence/",
    "publishedAt": "2026-12-03T08:35:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "akeyless-launches-identity-secrets-intelligence-to",
      "article-5ae25335",
      "5ae25335",
      "akeyless-launches-identity-secrets-intelligence-to-460f29",
      "akeyless-launches-identity-secrets-intelligence-tool"
    ]
  },
  {
    "slug": "red-hat-issues-critical-kernel-update-for-rhel-8-ad51b8a6",
    "title": "Red Hat Issues Critical Kernel Update for RHEL 8",
    "summary": "Red Hat released a kernel security update for RHEL 8 to fix multiple vulnerabilities that could enable privilege escalation or denial of service. The update is rated Critical, and each flaw’s CVSS base score is listed in the CVE references, indicating high exploitability. Apply the kernel patch immediately per Red Hat’s guidance to prevent potential remote code execution.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107608",
    "publishedAt": "2026-12-03T08:22:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-kernel-update-for-rhel-8",
      "article-ad51b8a6",
      "ad51b8a6",
      "red-hat-issues-critical-kernel-update-for-rhel-8-2ee3b3"
    ]
  },
  {
    "slug": "rhsa-2026-103507-important-openshift-container-pla-9a6822ed",
    "title": "RHSA-2026:103507: Important: OpenShift Container Platform 4.18.61 packages and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.18.61 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.18. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:103507",
    "publishedAt": "2026-12-03T08:14:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-103507-important-openshift-container-pla",
      "article-9a6822ed",
      "9a6822ed",
      "rhsa-2026-103507-important-openshift-container-pla-2ee1dd",
      "rhsa-2026-103507-important-openshift-container-platform-4-18"
    ]
  },
  {
    "slug": "devai-unveils-blast-radius-impact-mapping-tool-97922d45",
    "title": "DevAI Unveils Blast Radius Impact Mapping Tool",
    "summary": "DevAI introduced Blast Radius, a tool that predicts which applications and hardware will be affected by a patch before deployment. It maps dependencies from applications through virtualization to physical infrastructure, reconciling data from CMDB, observability, and endpoint security tools via DevAI’s IT Intelligence Engine. IT teams use Blast Radius to assess disruption risk and plan mitigations during patch cycles.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/devai-blast-radius/",
    "publishedAt": "2026-12-03T08:14:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "devai-unveils-blast-radius-impact-mapping-tool",
      "article-97922d45",
      "97922d45",
      "devai-unveils-blast-radius-impact-mapping-tool-7c5832"
    ]
  },
  {
    "slug": "aikido-secures-370m-to-accelerate-fix-deployment-a3bea06f",
    "title": "Aikido Secures $370M to Accelerate Fix Deployment",
    "summary": "Aikido Security raised $370 million in Series C at a $4 billion valuation, led by PSG Equity and joined by ADIA and Macquarie Capital. The capital aims to accelerate delivery of security fixes into production, reducing time between vulnerability discovery and remediation. Aikido’s platform automates patch testing, deployment, and verification, enabling faster, safer rollout of critical security updates.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/aikido-security-370-million-funding/",
    "publishedAt": "2026-12-03T08:07:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aikido-secures-370m-to-accelerate-fix-deployment",
      "article-a3bea06f",
      "a3bea06f",
      "aikido-secures-370m-to-accelerate-fix-deployment-127201"
    ]
  },
  {
    "slug": "major-tech-firms-endorse-post-quantum-encryption-p-68caf63e",
    "title": "Major Tech Firms Endorse Post-Quantum Encryption Push",
    "summary": "Google, Microsoft, OpenAI, Anthropic, Amazon, Apple, Cloudflare, and Oracle endorsed a U.S. government call for post-quantum encryption, urging adoption of NIST-approved quantum-safe algorithms. The statement follows a December 2 CISA announcement and signals industry support for the NIST post-quantum cryptography standardization effort. Organizations are encouraged to begin migrating to NIST-approved post-quantum algorithms to safeguard future internet systems against quantum threats.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cisa-call-for-post-quantum-encryption/",
    "publishedAt": "2026-12-03T08:00:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "major-tech-firms-endorse-post-quantum-encryption-p",
      "article-68caf63e",
      "68caf63e",
      "major-tech-firms-endorse-post-quantum-encryption-p-7f506f",
      "major-tech-firms-endorse-post-quantum-encryption-push"
    ]
  },
  {
    "slug": "rhsa-2026-107541-important-haproxy-security-update-7a139771",
    "title": "RHSA-2026:107541: Important: haproxy security update",
    "summary": "An update for haproxy is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107541",
    "publishedAt": "2026-12-03T07:50:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107541-important-haproxy-security-update",
      "article-7a139771",
      "7a139771",
      "rhsa-2026-107541-important-haproxy-security-update-2ee3af"
    ]
  },
  {
    "slug": "rhsa-2026-107509-important-qt5-qt3d-security-updat-11c50a08",
    "title": "RHSA-2026:107509: Important: qt5-qt3d security update",
    "summary": "An update for qt5-qt3d is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107509",
    "publishedAt": "2026-12-03T07:43:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107509-important-qt5-qt3d-security-updat",
      "article-11c50a08",
      "11c50a08",
      "rhsa-2026-107509-important-qt5-qt3d-security-updat-2ee3af",
      "rhsa-2026-107509-important-qt5-qt3d-security-update"
    ]
  },
  {
    "slug": "ai-agent-launches-48-000-credential-guessing-reque-e37a3cf5",
    "title": "AI Agent Launches 48,000 Credential-Guessing Requests",
    "summary": "An autonomous AI agent launched approximately 48,000 requests against Perplexity in 13 minutes, targeting cloud credential endpoints. The probe burst included 28,000 guessed API routes and peaked at over 200 requests per second, but Perplexity reported no successful credential compromise. Security teams should monitor for similar high-volume credential-guessing activity and enforce strict API rate limiting and multi-factor authentication.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/perplexity-reveals-ai-hacker/",
    "publishedAt": "2026-12-03T07:33:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-launches-48-000-credential-guessing-reque",
      "article-e37a3cf5",
      "e37a3cf5",
      "ai-agent-launches-48-000-credential-guessing-reque-181804",
      "ai-agent-launches-48-000-credential-guessing-requests"
    ]
  },
  {
    "slug": "cycode-launches-ai-driven-pentesting-module-ce7c33b3",
    "title": "Cycode Launches AI-Driven Pentesting Module",
    "summary": "Cycode unveiled its Offensive Security module, Cycode Red, adding agentic AI pentesting to its Complete Platform for app and API vulnerability discovery. The module focuses on deterministic testing, proving exploit paths across code and runtime, and automatically prioritizes remediation. Adopting Cycode Red helps organizations accelerate a zero-defect strategy, cutting manual remediation effort and strengthening security posture.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/cycode-offensive-security/",
    "publishedAt": "2026-12-03T07:29:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cycode-launches-ai-driven-pentesting-module",
      "article-ce7c33b3",
      "ce7c33b3",
      "cycode-launches-ai-driven-pentesting-module-fe0ae6"
    ]
  },
  {
    "slug": "windows-11-updates-trigger-boot-failures-e81c12c2",
    "title": "Windows 11 Updates Trigger Boot Failures",
    "summary": "Recent Windows 11 updates released since October 2026 trigger boot failures on PCs running outdated PxHlpa64.sys drivers. The flaw arises from an improper driver compatibility check, causing the boot loader to hang during initialization, and is not actively exploited. Microsoft has issued a patch to update PxHlpa64.sys and recommends applying the latest cumulative update to resolve the issue.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-recent-windows-updates-cause-boot-issues-on-some-pcs/",
    "publishedAt": "2026-12-03T07:25:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-11-updates-trigger-boot-failures",
      "article-e81c12c2",
      "e81c12c2",
      "windows-11-updates-trigger-boot-failures-41bf3a"
    ]
  },
  {
    "slug": "rhsa-2026-107496-important-postgresql-odbc-securit-9ae1ec06",
    "title": "RHSA-2026:107496: Important: postgresql-odbc security update",
    "summary": "An update for postgresql-odbc is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107496",
    "publishedAt": "2026-12-03T07:25:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107496-important-postgresql-odbc-securit",
      "article-9ae1ec06",
      "9ae1ec06",
      "rhsa-2026-107496-important-postgresql-odbc-securit-2ee3ac",
      "rhsa-2026-107496-important-postgresql-odbc-security-update"
    ]
  },
  {
    "slug": "nsa-urges-post-quantum-migration-after-ai-findings-cb4dddea",
    "title": "NSA Urges Post-Quantum Migration After AI Findings",
    "summary": "The U.S. National Security Agency has directed National Security System owners and vendors to accelerate post-quantum cryptography migration after AI discoveries. Frontier AI companies disclosed findings threatening existing cryptographic systems, prompting the agency to label the development a significant threat. Security teams should evaluate cryptographic implementations, apply vendor-issued post-quantum updates, and adopt quantum-resistant algorithms to mitigate risk.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/nsa-urges-immediate-post-quantum.html",
    "publishedAt": "2026-12-03T07:03:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nsa-urges-post-quantum-migration-after-ai-findings",
      "article-cb4dddea",
      "cb4dddea",
      "nsa-urges-post-quantum-migration-after-ai-findings-17309b"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-update-for-rpm-62d56709",
    "title": "Red Hat Releases Moderate Update for rpm",
    "summary": "A security flaw in the rpm package on Red Hat Enterprise Linux 10.0 prompted a Moderate update for Update Support customers. The CVSS base score, available via referenced CVE links, indicates moderate-severity risk that could permit unauthorized package manipulation if unpatched. Red Hat advises applying the latest rpm update immediately; security teams should confirm installation on all affected RHEL 10.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107480",
    "publishedAt": "2026-12-03T06:49:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-update-for-rpm",
      "article-62d56709",
      "62d56709",
      "red-hat-releases-moderate-update-for-rpm-2ee3ac"
    ]
  },
  {
    "slug": "microsoft-warns-softwareok-malware-could-give-hack-e69ada79",
    "title": "Microsoft Warns SoftwareOK Malware Could Give Hackers Persistent Control of Windows PCs",
    "summary": "Microsoft has warned that tampered installers and updates for Q-Dir and DesktopOK, two Windows utilities from SoftwareOK, gave attackers a way to control infected PCs after users signed out or restarted. The altered packages came through the vendor’s official download and update channels.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-warns-softwareok-malware/",
    "publishedAt": "2026-12-03T06:48:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-warns-softwareok-malware-could-give-hack",
      "article-e69ada79",
      "e69ada79",
      "microsoft-warns-softwareok-malware-could-give-hack-107eec",
      "microsoft-warns-softwareok-malware-could-give-hackers-persis"
    ]
  },
  {
    "slug": "jetbrains-teamcity-flaw-enables-build-agent-hijack-936f37b2",
    "title": "JetBrains TeamCity Flaw Enables Build Agent Hijacking",
    "summary": "JetBrains disclosed a critical flaw in on-premises TeamCity that allows unauthenticated attackers to bypass authentication and hijack build agents. Tracked as CVE-2026-136858 with a CVSS score of 9.1, the vulnerability permits remote code execution on build agents, potentially compromising CI/CD pipelines. JetBrains released a patch for all affected versions; administrators should apply the update immediately and verify build agent integrity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-jetbrains-teamcity-flaw-lets.html",
    "publishedAt": "2026-12-03T06:44:42.000Z",
    "cves": [
      "CVE-2026-136858"
    ],
    "additionalSources": [],
    "aliases": [
      "jetbrains-teamcity-flaw-enables-build-agent-hijack",
      "article-936f37b2",
      "936f37b2",
      "jetbrains-teamcity-flaw-enables-build-agent-hijack-2e659f",
      "jetbrains-teamcity-flaw-enables-build-agent-hijacking"
    ]
  },
  {
    "slug": "ciso-walks-through-hour-by-hour-incident-response-6539b6ec",
    "title": "CISO Walks Through Hour-by-Hour Incident Response Simulation",
    "summary": "Odyssey Group CISO Mario DiNatale walks through a simulated cyberattack hour by hour in a Help Net Security video. The scenario starts days before the attack, with geopolitical tensions prompting the company to limit vendor access, suspend updates, and verify backups. When a trusted vendor update mimics ransomware, DiNatale demonstrates crisis-management steps, stressing vendor control, backup checks, and incident-response coordination.",
    "category": "General",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/executive-incident-response-video/",
    "publishedAt": "2026-12-03T06:30:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ciso-walks-through-hour-by-hour-incident-response",
      "article-6539b6ec",
      "6539b6ec",
      "ciso-walks-through-hour-by-hour-incident-response-2f5559",
      "ciso-walks-through-hour-by-hour-incident-response-simulation"
    ]
  },
  {
    "slug": "rhsa-2026-107459-important-qt5-qt3d-security-updat-9c97310c",
    "title": "RHSA-2026:107459: Important: qt5-qt3d security update",
    "summary": "An update for qt5-qt3d is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107459",
    "publishedAt": "2026-12-03T06:25:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107459-important-qt5-qt3d-security-updat",
      "article-9c97310c",
      "9c97310c",
      "rhsa-2026-107459-important-qt5-qt3d-security-updat-2ee3ac",
      "rhsa-2026-107459-important-qt5-qt3d-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-107458-important-qt5-qt3d-security-updat-8200d0e0",
    "title": "RHSA-2026:107458: Important: qt5-qt3d security update",
    "summary": "An update for qt5-qt3d is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107458",
    "publishedAt": "2026-12-03T06:21:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107458-important-qt5-qt3d-security-updat",
      "article-8200d0e0",
      "8200d0e0",
      "rhsa-2026-107458-important-qt5-qt3d-security-updat-2ee3ac",
      "rhsa-2026-107458-important-qt5-qt3d-security-update"
    ]
  },
  {
    "slug": "red-hat-issues-important-update-for-qt5-qt3d-574aa7b6",
    "title": "Red Hat Issues Important Update for qt5-qt3d",
    "summary": "A flaw in RHEL 8.4’s qt5-qt3d component prompted an Important update for Advanced Mission Critical and Extended Update Support customers. The CVSS base score, available via referenced CVE links, indicates high-severity risk that could allow unauthorized code execution if unpatched. Red Hat recommends applying the latest qt5-qt3d update immediately; security teams should verify installation across all affected RHEL 8.4 nodes.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107460",
    "publishedAt": "2026-12-03T06:18:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-update-for-qt5-qt3d",
      "article-574aa7b6",
      "574aa7b6",
      "red-hat-issues-important-update-for-qt5-qt3d-2ee3ac"
    ]
  },
  {
    "slug": "cissp-endures-30-years-of-cybersecurity-evolution-a0d6615c",
    "title": "CISSP Endures 30 Years of Cybersecurity Evolution",
    "summary": "The CISSP credential, established in 1994, has endured through Y2K, the dot-com crash, cloud adoption, ransomware, and AI, remaining a gold standard for cybersecurity professionals. Despite industry shifts, CISSP holders continue to be valued for their comprehensive knowledge across security domains. The credential’s longevity underscores the importance of foundational expertise amid evolving threats.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/isc2-cissp-certification/",
    "publishedAt": "2026-12-03T06:00:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cissp-endures-30-years-of-cybersecurity-evolution",
      "article-a0d6615c",
      "a0d6615c",
      "cissp-endures-30-years-of-cybersecurity-evolution-1301ea"
    ]
  },
  {
    "slug": "holistic-kubernetes-security-from-logs-to-runtime-d7546b02",
    "title": "Holistic Kubernetes Security from Logs to Runtime",
    "summary": "The piece outlines a holistic approach to securing Kubernetes environments, emphasizing controls from audit logs to runtime protection. It highlights the importance of continuous monitoring, policy enforcement, and runtime defense mechanisms to mitigate container-related threats. Readers are encouraged to adopt layered security practices, including log analysis, runtime isolation, and automated compliance checks, to strengthen cluster resilience.",
    "category": "General",
    "severity": "LOW",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/securing-kubernetes-falcon-runtime-protection/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "holistic-kubernetes-security-from-logs-to-runtime",
      "article-d7546b02",
      "d7546b02",
      "holistic-kubernetes-security-from-logs-to-runtime-21a0db"
    ]
  },
  {
    "slug": "enterprises-advise-early-post-quantum-cryptography-c2bbc004",
    "title": "Enterprises Advise Early Post-Quantum Cryptography Adoption",
    "summary": "The article stresses enterprises must transition to post-quantum cryptographic algorithms before quantum computers become practical. It notes RSA and ECC are vulnerable to Shor’s algorithm and recommends early adoption of lattice-based or hash-based primitives and key-management upgrades. The piece urges organizations to assess algorithm readiness, update libraries, test new crypto stacks, and track NIST PQC standardization.",
    "category": "General",
    "severity": "LOW",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/preparing-for-post-quantum-cryptography/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "enterprises-advise-early-post-quantum-cryptography",
      "article-c2bbc004",
      "c2bbc004",
      "enterprises-advise-early-post-quantum-cryptography-24e029",
      "enterprises-advise-early-post-quantum-cryptography-adoption"
    ]
  },
  {
    "slug": "freebsd-kernel-af-unix-use-after-free-lpe-exploit-6b63c415",
    "title": "FreeBSD Kernel AF_UNIX Use-After-Free LPE Exploit",
    "summary": "A local privilege escalation flaw (CVE-2026-127759) in FreeBSD Kernel’s AF_UNIX allows attackers to gain root via a use-after-free. The kernel fails to nullify a freed socket pointer, letting low-privilege code trigger privileged system calls. Apply the latest FreeBSD patch and update the kernel to eliminate the escalation vector immediately, as per advisory.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1181/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-127759"
    ],
    "additionalSources": [],
    "aliases": [
      "freebsd-kernel-af-unix-use-after-free-lpe-exploit",
      "article-6b63c415",
      "6b63c415",
      "freebsd-kernel-af-unix-use-after-free-lpe-exploit-77f3ca"
    ]
  },
  {
    "slug": "freebsd-kernel-resource-limit-lpe-use-after-free-191e38fa",
    "title": "FreeBSD Kernel Resource Limit LPE Use-After-Free",
    "summary": "A local privilege escalation flaw (CVE-2026-127760) in FreeBSD Kernel’s resource limit handling permits attackers to gain root via a use-after-free. The bug occurs when the kernel fails to reset a freed resource counter, allowing low-privilege code to trigger privileged operations. Update to the latest FreeBSD release and apply the patch to remove the escalation path.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1180/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-127760"
    ],
    "additionalSources": [],
    "aliases": [
      "freebsd-kernel-resource-limit-lpe-use-after-free",
      "article-191e38fa",
      "191e38fa",
      "freebsd-kernel-resource-limit-lpe-use-after-free-77f3ca"
    ]
  },
  {
    "slug": "zdi-26-1175-openoffice-hypersql-incorrect-resource-4452a188",
    "title": "ZDI-26-1175: OpenOffice HyperSQL Incorrect Resource Transfer Arbitrary File Creation Vulnerability",
    "summary": "This vulnerability allows remote attackers to create arbitrary files on affected installations of OpenOffice. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-90625.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1175/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-90625"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1175-openoffice-hypersql-incorrect-resource",
      "article-4452a188",
      "4452a188",
      "zdi-26-1175-openoffice-hypersql-incorrect-resource-77f3c7",
      "zdi-26-1175-openoffice-hypersql-incorrect-resource-transfer-"
    ]
  },
  {
    "slug": "libreoffice-arbitrary-file-creation-vulnerability-8a1b8388",
    "title": "LibreOffice Arbitrary File Creation Vulnerability",
    "summary": "A file creation flaw in LibreOffice’s HyperSQL component lets attackers write arbitrary files when a user opens a malicious document or visits a malicious page. The vulnerability, CVE-2026-101353, scores 7.8 on CVSS and requires user interaction, but can enable persistence or code execution. LibreOffice has issued a patch in the latest update; apply it or disable HyperSQL as a workaround.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1174/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-101353"
    ],
    "additionalSources": [],
    "aliases": [
      "libreoffice-arbitrary-file-creation-vulnerability",
      "article-8a1b8388",
      "8a1b8388",
      "libreoffice-arbitrary-file-creation-vulnerability-77f3c7"
    ]
  },
  {
    "slug": "zdi-26-1173-libreoffice-pict-image-parsing-uniniti-28ed93e5",
    "title": "ZDI-26-1173: LibreOffice PICT Image Parsing Uninitialized Memory Information Disclosure Vulnerability",
    "summary": "This vulnerability allows remote attackers to disclose sensitive information on affected installations of LibreOffice. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-101351.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1173/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-101351"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1173-libreoffice-pict-image-parsing-uniniti",
      "article-28ed93e5",
      "28ed93e5",
      "zdi-26-1173-libreoffice-pict-image-parsing-uniniti-77f3c7",
      "zdi-26-1173-libreoffice-pict-image-parsing-uninitialized-mem"
    ]
  },
  {
    "slug": "libreoffice-pdf-parsing-integer-overflow-exploitab-1faa49c1",
    "title": "LibreOffice PDF Parsing Integer Overflow Exploitable via RCE",
    "summary": "LibreOffice is vulnerable to a PDF parsing integer overflow that permits remote code execution. CVE-2026-84234 requires user interaction but can fully compromise a system when a malicious document is opened. LibreOffice has released a patch; users should update to the latest version or apply the vendor’s advisory to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1179/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-84234"
    ],
    "additionalSources": [],
    "aliases": [
      "libreoffice-pdf-parsing-integer-overflow-exploitab",
      "article-1faa49c1",
      "1faa49c1",
      "libreoffice-pdf-parsing-integer-overflow-exploitab-77f3c7",
      "libreoffice-pdf-parsing-integer-overflow-exploitable-via-rce"
    ]
  },
  {
    "slug": "libreoffice-configuration-ui-warning-bypass-enable-e82f094a",
    "title": "LibreOffice Configuration UI Warning Bypass Enables RCE",
    "summary": "LibreOffice is affected by a configuration UI warning bypass that allows remote code execution. CVE-2026-101352 requires user interaction but can lead to full system compromise when a malicious document is opened. LibreOffice has issued a patch; administrators should update to the latest release or apply the vendor’s advisory to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1177/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-101352"
    ],
    "additionalSources": [],
    "aliases": [
      "libreoffice-configuration-ui-warning-bypass-enable",
      "article-e82f094a",
      "e82f094a",
      "libreoffice-configuration-ui-warning-bypass-enable-77f3c7",
      "libreoffice-configuration-ui-warning-bypass-enables-rce"
    ]
  },
  {
    "slug": "zdi-26-1178-libreoffice-hwp-file-parsing-out-of-bo-adb63f51",
    "title": "ZDI-26-1178: LibreOffice HWP File Parsing Out-Of-Bounds Read Information Disclosure Vulnerability",
    "summary": "This vulnerability allows remote attackers to disclose sensitive information on affected installations of LibreOffice. Interaction with the HWP converter component included in this product is required to exploit this vulnerability but attack vectors may vary depending on the implementation. The following CVEs are assigned: CVE-2026-98100.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1178/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-98100"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1178-libreoffice-hwp-file-parsing-out-of-bo",
      "article-adb63f51",
      "adb63f51",
      "zdi-26-1178-libreoffice-hwp-file-parsing-out-of-bo-77f3c7",
      "zdi-26-1178-libreoffice-hwp-file-parsing-out-of-bounds-read-"
    ]
  },
  {
    "slug": "zdi-26-1176-libreoffice-writer-ntlm-response-infor-8f3bb739",
    "title": "ZDI-26-1176: LibreOffice Writer NTLM Response Information Disclosure Vulnerability",
    "summary": "This vulnerability allows remote attackers to disclose NTLM responses on affected installations of LibreOffice. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-5202.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1176/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-5202"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1176-libreoffice-writer-ntlm-response-infor",
      "article-8f3bb739",
      "8f3bb739",
      "zdi-26-1176-libreoffice-writer-ntlm-response-infor-77f3c7",
      "zdi-26-1176-libreoffice-writer-ntlm-response-information-dis"
    ]
  },
  {
    "slug": "zdi-26-1169-aomei-cyber-backup-aomeiapigateway-dir-7a318ca6",
    "title": "ZDI-26-1169: AOMEI Cyber Backup AOMEIApiGateway Directory Traversal Information Disclosure Vulnerability",
    "summary": "This vulnerability allows remote attackers to disclose sensitive information on affected installations of AOMEI Cyber Backup. Authentication is not required to exploit this vulnerability. The following CVEs are assigned: CVE-2026-131824.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1169/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-131824"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1169-aomei-cyber-backup-aomeiapigateway-dir",
      "article-7a318ca6",
      "7a318ca6",
      "zdi-26-1169-aomei-cyber-backup-aomeiapigateway-dir-77f3c4",
      "zdi-26-1169-aomei-cyber-backup-aomeiapigateway-directory-tra"
    ]
  },
  {
    "slug": "apple-macos-usd-integer-overflow-enables-remote-co-696d8fd5",
    "title": "Apple macOS USD Integer Overflow Enables Remote Code Execution",
    "summary": "Apple macOS USD library integer overflow (CVE-2026-113953) permits remote attackers to execute arbitrary code on affected systems. The vulnerability requires interaction with the USD library, and its CVSS score of 7.8 indicates high-severity exploitation potential. Apple has released a patch; users should update macOS to the latest version to remediate the flaw.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1172/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-113953"
    ],
    "additionalSources": [],
    "aliases": [
      "apple-macos-usd-integer-overflow-enables-remote-co",
      "article-696d8fd5",
      "696d8fd5",
      "apple-macos-usd-integer-overflow-enables-remote-co-77f3c7",
      "apple-macos-usd-integer-overflow-enables-remote-code-executi"
    ]
  },
  {
    "slug": "aomei-cyber-backup-sql-injection-bypasses-authenti-dc98c617",
    "title": "AOMEI Cyber Backup SQL Injection Bypasses Authentication",
    "summary": "AOMEI Cyber Backup suffers a username SQL injection (CVE-2026-131826) that bypasses authentication on affected installations. The flaw allows attackers to gain unauthorized access without credentials, with a CVSS score of 8.6 indicating high risk. AOMEI has issued a patch; administrators should apply it immediately to prevent credential-less exploitation and protect data.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1171/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-131826"
    ],
    "additionalSources": [],
    "aliases": [
      "aomei-cyber-backup-sql-injection-bypasses-authenti",
      "article-dc98c617",
      "dc98c617",
      "aomei-cyber-backup-sql-injection-bypasses-authenti-77f3c6",
      "aomei-cyber-backup-sql-injection-bypasses-authentication"
    ]
  },
  {
    "slug": "aomei-cyber-backup-hardcoded-key-enables-privilege-7fd22f02",
    "title": "AOMEI Cyber Backup Hardcoded Key Enables Privilege Escalation",
    "summary": "AOMEI Cyber Backup contains a hardcoded cryptographic key (CVE-2026-131823) that enables privilege escalation on affected systems. The vulnerability requires authentication and has a CVSS score of 8.8, allowing attackers to gain elevated privileges. AOMEI released a patch; users should update the software promptly to eliminate the hardcoded key flaw and secure the system.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1168/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-131823"
    ],
    "additionalSources": [],
    "aliases": [
      "aomei-cyber-backup-hardcoded-key-enables-privilege",
      "article-7fd22f02",
      "7fd22f02",
      "aomei-cyber-backup-hardcoded-key-enables-privilege-77f3c4",
      "aomei-cyber-backup-hardcoded-key-enables-privilege-escalatio"
    ]
  },
  {
    "slug": "aomei-cyber-backup-directory-traversal-vulnerabili-31d53e7e",
    "title": "AOMEI Cyber Backup Directory Traversal Vulnerability Exposed",
    "summary": "A directory traversal flaw in AOMEI Cyber Backup Explorer permits remote attackers to disclose sensitive information on affected installations. CVE-2026-131825 requires authentication, but the mechanism can be bypassed, and it has a CVSS score of 4.9. AOMEI released a patch; users should update to the latest version or apply the advisory to mitigate disclosure.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1170/",
    "publishedAt": "2026-12-03T06:00:00.000Z",
    "cves": [
      "CVE-2026-131825"
    ],
    "additionalSources": [],
    "aliases": [
      "aomei-cyber-backup-directory-traversal-vulnerabili",
      "article-31d53e7e",
      "31d53e7e",
      "aomei-cyber-backup-directory-traversal-vulnerabili-77f3c6",
      "aomei-cyber-backup-directory-traversal-vulnerability-exposed"
    ]
  },
  {
    "slug": "top-10-ato-protection-solutions-2026-95021075",
    "title": "Top 10 ATO Protection Solutions 2026",
    "summary": "Account takeover remains the primary exit point for stolen-credential economies, funneling breach dumps and phishing harvests into login portals. Defending ATO requires eliminating credential stuffing at the edge, detecting anomalous session patterns, and balancing security with user experience. The 2026 list evaluates solutions on threat detection, friction minimization, and deployment ease, guiding organizations to layered ATO defenses.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-account-takeover-protection/",
    "publishedAt": "2026-12-03T05:54:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-10-ato-protection-solutions-2026",
      "article-95021075",
      "95021075",
      "top-10-ato-protection-solutions-2026-7086c5"
    ]
  },
  {
    "slug": "top-10-fraud-detection-software-2026-8ee3a7ad",
    "title": "Top 10 Fraud Detection Software 2026",
    "summary": "Fraud detection must prevent losses while retaining legitimate customers, a balance highlighted by the 2026 ranked list of top platforms. Platforms are scored on e-commerce chargeback detection, payments, fintech, identity fraud, and new-account abuse, emphasizing accuracy, speed, and integration. The list helps organizations choose solutions that blend robust analytics, low user friction, and seamless deployment to protect revenue.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-fraud-detection/",
    "publishedAt": "2026-12-03T05:51:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-10-fraud-detection-software-2026",
      "article-8ee3a7ad",
      "8ee3a7ad",
      "top-10-fraud-detection-software-2026-d00b75"
    ]
  },
  {
    "slug": "red-hat-issues-important-update-for-postgresql-odb-73a417a3",
    "title": "Red Hat Issues Important Update for PostgreSQL-ODBC on RHEL 8",
    "summary": "Red Hat released an important security update for the postgresql-odbc driver on RHEL 8, addressing multiple vulnerabilities. The update mitigates flaws that could allow attackers to exploit the driver, with CVSS scores available via CVE references. The patch is available through standard RHEL 8 update channels; administrators should apply it promptly to maintain security.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107424",
    "publishedAt": "2026-12-03T05:49:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-update-for-postgresql-odb",
      "article-73a417a3",
      "73a417a3",
      "red-hat-issues-important-update-for-postgresql-odb-2ee3ab",
      "red-hat-issues-important-update-for-postgresql-odbc-on-rhel-"
    ]
  },
  {
    "slug": "top-10-brand-protection-tools-ranked-2026-58f0db2b",
    "title": "Top 10 Brand Protection Tools Ranked 2026",
    "summary": "The article ranks the top ten brand protection and anti-impersonation tools for 2026, covering spoofed domains and credential-harvesting pages. It separates security teams’ focus on domain spoofing from legal teams’ emphasis on knock-offs, grey-market sellers, and trademark abuse. The post offers scoring and ranking to help organizations choose tools that address both technical and legal brand protection needs.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-brand-protection/",
    "publishedAt": "2026-12-03T05:48:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-10-brand-protection-tools-ranked-2026",
      "article-58f0db2b",
      "58f0db2b",
      "top-10-brand-protection-tools-ranked-2026-40f366"
    ]
  },
  {
    "slug": "iranian-hackers-target-u-s-and-u-k-water-systems-323a25a3",
    "title": "Iranian Hackers Target U.S. and U.K. Water Systems",
    "summary": "A pro-Iranian threat cluster, identified by Palo Alto Networks as TGR-STA-1128, has intensified attacks against internet-exposed industrial control systems in U.S. and U.K. water, wastewater, and energy facilities. The actors exploit exposed remote access points and default credentials, risking operational disruption of critical infrastructure. Operators should harden exposed systems, enforce network segmentation, and monitor for TGR-STA-1128 indicators.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/iran-linked-hackers-escalate-campaign.html",
    "publishedAt": "2026-12-03T05:44:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "iranian-hackers-target-u-s-and-u-k-water-systems",
      "article-323a25a3",
      "323a25a3",
      "iranian-hackers-target-u-s-and-u-k-water-systems-3cf1a2"
    ]
  },
  {
    "slug": "usn-9468-1-libtiff-vulnerabilities-2ed965d8",
    "title": "USN-9468-1: LibTIFF vulnerabilities",
    "summary": "If a user or automated system were tricked into opening a specially crafted file, an attacker could possibly use this issue to cause a denial of service or execute arbitrary code. (CVE-2026-18495) Satriyo Utomo discovered that LibTIFF did not correctly handle uncompressing certain images.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9468-1",
    "publishedAt": "2026-12-03T05:39:44.000Z",
    "cves": [
      "CVE-2026-18495",
      "CVE-2026-36849"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9468-1-libtiff-vulnerabilities",
      "article-2ed965d8",
      "2ed965d8",
      "usn-9468-1-libtiff-vulnerabilities-7e4e85"
    ]
  },
  {
    "slug": "rhsa-2026-107432-important-mariadb11-8-security-up-7982896f",
    "title": "RHSA-2026:107432: Important: mariadb11.8 security update",
    "summary": "An update for mariadb11.8 is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107432",
    "publishedAt": "2026-12-03T05:34:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107432-important-mariadb11-8-security-up",
      "article-7982896f",
      "7982896f",
      "rhsa-2026-107432-important-mariadb11-8-security-up-2ee3ab",
      "rhsa-2026-107432-important-mariadb11-8-security-update"
    ]
  },
  {
    "slug": "drp-platforms-track-look-alike-domains-and-brand-a-b42abfcc",
    "title": "DRP Platforms Track Look-Alike Domains and Brand Abuse",
    "summary": "Digital risk protection platforms monitor beyond the perimeter, tracking look-alike domains, leaked data, spoofed social accounts, exposed assets, and brand abuse. The main differentiator is whether a platform can remove fake domains, not just report them, with intelligence depth varying across vendors. The article ranks and scores the ten DRP solutions for 2026, offering guidance for organizations selecting a platform.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-digital-risk-protection/",
    "publishedAt": "2026-12-03T05:34:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "drp-platforms-track-look-alike-domains-and-brand-a",
      "article-b42abfcc",
      "b42abfcc",
      "drp-platforms-track-look-alike-domains-and-brand-a-3afb75",
      "drp-platforms-track-look-alike-domains-and-brand-abuse"
    ]
  },
  {
    "slug": "lapdogs-proxy-network-resurfaces-with-familiar-clu-02cd4470",
    "title": "LapDogs Proxy Network Resurfaces with Familiar Clues",
    "summary": "A Chinese proxy network known as LapDogs, used by state hackers, reappeared on new servers after previous nodes were shut down. Operators reused file names from burned servers, leaving forensic fingerprints that aid attribution, network continues to provide services espionage traffic. Security teams should monitor for LapDogs infrastructure and block traffic to known ORB nodes to disrupt the state-sponsored relay.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/03/chinese-orb-proxy-network-rebuilt/",
    "publishedAt": "2026-12-03T05:30:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lapdogs-proxy-network-resurfaces-with-familiar-clu",
      "article-02cd4470",
      "02cd4470",
      "lapdogs-proxy-network-resurfaces-with-familiar-clu-6cb0c8",
      "lapdogs-proxy-network-resurfaces-with-familiar-clues"
    ]
  },
  {
    "slug": "red-hat-issues-important-kernel-update-for-rhel-8-658dfd8a",
    "title": "Red Hat Issues Important Kernel Update for RHEL 8",
    "summary": "Red Hat released a kernel update for RHEL 8 to address several security bugs that could lead to privilege escalation or service disruption. The update is classified as Important by Red Hat Product Security, though specific CVSS scores are not disclosed in the advisory. Apply the kernel patch following Red Hat’s installation instructions to mitigate potential privilege escalation risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107409",
    "publishedAt": "2026-12-03T04:34:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-kernel-update-for-rhel-8",
      "article-658dfd8a",
      "658dfd8a",
      "red-hat-issues-important-kernel-update-for-rhel-8-2ee3ab"
    ]
  },
  {
    "slug": "foxconn-breach-hackers-demand-15-million-7e82016c",
    "title": "Foxconn Breach: Hackers Demand $15 Million",
    "summary": "Foxconn confirmed that a group called WhiteArmor accessed its servers, exfiltrating 30,120 files. The attackers demand $15 million in Bitcoin and threatened to release the stolen data on December 19, 2026. Foxconn has not disclosed mitigation steps, but security teams should monitor for credential compromise and enforce stricter access controls immediately today.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/foxconn-confirms-data-breach/",
    "publishedAt": "2026-12-03T04:26:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "foxconn-breach-hackers-demand-15-million",
      "article-7e82016c",
      "7e82016c",
      "foxconn-breach-hackers-demand-15-million-21ee57"
    ]
  },
  {
    "slug": "red-hat-releases-kernel-rt-security-update-2a476608",
    "title": "Red Hat Releases Kernel-RT Security Update",
    "summary": "Red Hat issued a kernel-rt update for RHEL 8, addressing multiple security bugs that could allow privilege escalation. The update carries an Important security impact rating, and each vulnerability’s CVSS base score is listed in the CVE references, indicating moderate to high exploitability. Red Hat recommends applying the kernel-rt patch immediately; users should verify kernel version after the upgrade.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107407",
    "publishedAt": "2026-12-03T04:19:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-kernel-rt-security-update",
      "article-2a476608",
      "2a476608",
      "red-hat-releases-kernel-rt-security-update-2ee3ab"
    ]
  },
  {
    "slug": "netkit-telnet-cve-enables-root-access-e2a10a4a",
    "title": "Netkit Telnet CVE Enables Root Access",
    "summary": "A CVE-2026-141380 flaw in the Netkit Telnet server allows remote attackers to gain root privileges on Ubuntu and Kali Linux without authentication. The vulnerability has a CVSS 3.1 score of 9.8, indicating high-impact unauthenticated remote code execution that can compromise entire systems. Users should update Netkit to the latest version or disable the Telnet service to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/netkit-telnet-vulnerability/",
    "publishedAt": "2026-12-03T04:04:43.000Z",
    "cves": [
      "CVE-2026-141380"
    ],
    "additionalSources": [],
    "aliases": [
      "netkit-telnet-cve-enables-root-access",
      "article-e2a10a4a",
      "e2a10a4a",
      "netkit-telnet-cve-enables-root-access-6b4e1d"
    ]
  },
  {
    "slug": "shell-probes-reveal-honeypot-fingerprint-4e572257",
    "title": "Shell Probes Reveal Honeypot Fingerprint",
    "summary": "Shell probes exposed a potential honeypot fingerprint, revealing that attackers were probing for decoy systems across the network. The detection indicates that the honeypot's signature was visible through shell activity, potentially compromising its stealth and undermining its effectiveness. Security teams should review probe patterns, refine detection rules, and adjust honeypot configurations to mitigate exposure and preserve deception.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33546",
    "publishedAt": "2026-12-03T03:17:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "shell-probes-reveal-honeypot-fingerprint",
      "article-4e572257",
      "4e572257",
      "shell-probes-reveal-honeypot-fingerprint-57dd81"
    ]
  },
  {
    "slug": "openssh-warns-of-future-quantum-decryption-risk-2dedbde5",
    "title": "OpenSSH Warns of Future Quantum Decryption Risk",
    "summary": "OpenSSH 10.1 alerts that quantum computers could later decrypt recorded SSH traffic when legacy key-exchange protocols are used. The warning underscores that current Diffie-Hellman or ECDH exchanges may become vulnerable to quantum attacks, exposing session keys and compromising confidentiality. Users should upgrade to the latest OpenSSH release and migrate to quantum-resistant key-exchange algorithms.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/openssh-post-quantum-cryptography/",
    "publishedAt": "2026-12-03T02:42:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openssh-warns-of-future-quantum-decryption-risk",
      "article-2dedbde5",
      "2dedbde5",
      "openssh-warns-of-future-quantum-decryption-risk-3249e8"
    ]
  },
  {
    "slug": "microsoft-investigates-python-rat-supply-chain-att-b4b1895d",
    "title": "Microsoft Investigates Python RAT Supply-Chain Attack",
    "summary": "Microsoft discovered tampered Q-Dir and DesktopOK installers that embedded a Python RAT, granting attackers persistent remote access to Windows systems. The backdoor operates natively on Windows, allowing credential theft, lateral movement, and stealth persistence without user interaction. Microsoft recommends verifying installer signatures, disabling unused services, and applying the latest security updates to mitigate the compromise.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/02/unpacking-the-softwareok-attack-chain-a-python-rat-and-native-backdoor/",
    "publishedAt": "2026-12-03T02:34:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-investigates-python-rat-supply-chain-att",
      "article-b4b1895d",
      "b4b1895d",
      "microsoft-investigates-python-rat-supply-chain-att-5b5444",
      "microsoft-investigates-python-rat-supply-chain-attack"
    ]
  },
  {
    "slug": "isc-stormcast-podcast-released-for-december-3-2026-8ee46196",
    "title": "ISC Stormcast Podcast Released for December 3, 2026",
    "summary": "The SANS Internet Storm Center published its weekly Stormcast podcast for Thursday, December 3, 2026. The episode covers recent threat intelligence trends, emerging attack techniques, and comprehensive defensive best practices for security professionals. Listeners can access the recording via the ISC website and benefit from the latest insights into the threat landscape.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33572",
    "publishedAt": "2026-12-03T02:00:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-stormcast-podcast-released-for-december-3-2026",
      "article-8ee46196",
      "8ee46196",
      "isc-stormcast-podcast-released-for-december-3-2026-57dd82"
    ]
  },
  {
    "slug": "emacs-symbol-shorthand-exploit-enables-arbitrary-c-eaf3ee47",
    "title": "Emacs Symbol Shorthand Exploit Enables Arbitrary Code",
    "summary": "A flaw in Emacs misinterprets symbol shorthands in opened files, letting attackers trigger arbitrary code if a user opens a crafted file. The issue stems from improper handling of shorthand syntax, potentially enabling remote code execution without authentication; no public exploit yet. Ubuntu released a security update; users should install the latest Emacs package to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9467-1",
    "publishedAt": "2026-12-03T01:13:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "emacs-symbol-shorthand-exploit-enables-arbitrary-c",
      "article-eaf3ee47",
      "eaf3ee47",
      "emacs-symbol-shorthand-exploit-enables-arbitrary-c-7e4e89",
      "emacs-symbol-shorthand-exploit-enables-arbitrary-code"
    ]
  },
  {
    "slug": "openssl-vulnerabilities-threaten-denial-of-service-517743d9",
    "title": "OpenSSL Vulnerabilities Threaten Denial of Service and RCE",
    "summary": "OpenSSL in Ubuntu 26.04 LTS contains memory handling flaws that may let remote attackers trigger denial of service or execute code. Identified as CVE-2026-107493, CVE-2026-107494, CVE-2026-107496, and CVE-2026-121482, the bugs arise from improper memory and frame queue handling. Ubuntu has issued patches; administrators should apply updates immediately to prevent exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9466-1",
    "publishedAt": "2026-12-03T00:59:31.000Z",
    "cves": [
      "CVE-2026-107493",
      "CVE-2026-107494",
      "CVE-2026-107496",
      "CVE-2026-121482"
    ],
    "additionalSources": [],
    "aliases": [
      "openssl-vulnerabilities-threaten-denial-of-service",
      "article-517743d9",
      "517743d9",
      "openssl-vulnerabilities-threaten-denial-of-service-7e4e8c",
      "openssl-vulnerabilities-threaten-denial-of-service-and-rce"
    ]
  },
  {
    "slug": "chrome-159-released-for-android-0778abb8",
    "title": "Chrome 159 Released for Android",
    "summary": "Google released Chrome 159 for Android to a small subset of users. The update focuses on stability and performance enhancements, with no security vulnerabilities disclosed. Users can install the update via Google Play within the next few days; bug reports should be filed through the Chrome bug tracker in the near future.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-for-android-update_02017500733.html",
    "publishedAt": "2026-12-03T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-159-released-for-android",
      "article-0778abb8",
      "0778abb8",
      "chrome-159-released-for-android-57bffb"
    ]
  },
  {
    "slug": "spice-gtk-vulnerabilities-enable-server-side-explo-942ad68c",
    "title": "spice-gtk Vulnerabilities Enable Server-Side Exploits",
    "summary": "spice-gtk failed to validate message sizes during demarshalling, letting a malicious authenticated server crash the client or possibly execute code. The flaw, CVE-2018-10873, and a separate QUIC image decoding issue (CVE-2020-14355) could cause denial of service or remote code execution on Ubuntu 16.04 and 18.04. Ubuntu patched both CVEs; users should update spice-gtk to the latest version.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9465-1",
    "publishedAt": "2026-12-02T23:39:23.000Z",
    "cves": [
      "CVE-2018-10873",
      "CVE-2020-14355"
    ],
    "additionalSources": [],
    "aliases": [
      "spice-gtk-vulnerabilities-enable-server-side-explo",
      "article-942ad68c",
      "942ad68c",
      "spice-gtk-vulnerabilities-enable-server-side-explo-7e4e90",
      "spice-gtk-vulnerabilities-enable-server-side-exploits"
    ]
  },
  {
    "slug": "quantum-threats-demand-crypto-agility-shift-a3fe44e0",
    "title": "Quantum Threats Demand Crypto-Agility Shift",
    "summary": "Quantum computing threatens single-algorithm encryption, prompting security experts to advocate for crypto-agility. Threat actors are already preparing to exploit legacy ciphers, making the transition to multi-algorithm schemes urgent. Organizations should adopt modular cryptographic libraries, conduct cipher-strength assessments, and plan phased migrations to mitigate future quantum risks and ensure backward compatibility during the rollout.",
    "category": "General",
    "severity": "LOW",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/cryptographic-threat-horizon/",
    "publishedAt": "2026-12-02T23:00:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "quantum-threats-demand-crypto-agility-shift",
      "article-a3fe44e0",
      "a3fe44e0",
      "quantum-threats-demand-crypto-agility-shift-7b581b"
    ]
  },
  {
    "slug": "usn-9450-1-matio-vulnerabilities-fdc84804",
    "title": "USN-9450-1: matio vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS, Ubuntu 16.04 LTS, and Ubuntu 18.04 LTS. (CVE-2022-1515) It was discovered that matio did not properly handle certain MAT files. This issue only affected Ubuntu 22.04 LTS and Ubuntu 24.04 LTS. (CVE-2025-2337) It was discovered that matio did not properly handle certain MAT files.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9450-1",
    "publishedAt": "2026-12-02T22:37:57.000Z",
    "cves": [
      "CVE-2022-1515",
      "CVE-2025-2337",
      "CVE-2025-2338"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9450-1-matio-vulnerabilities",
      "article-fdc84804",
      "fdc84804",
      "usn-9450-1-matio-vulnerabilities-7e4f17"
    ]
  },
  {
    "slug": "osaic-wealth-breach-exposes-3-3-million-personal-r-d51cd60c",
    "title": "Osaic Wealth Breach Exposes 3.3 Million Personal Records",
    "summary": "A data breach at Osaic Wealth exposed sensitive personal information of 3.3 million customers. The breach resulted from unauthorized access to the broker-dealer’s customer database, compromising names, addresses, SSNs, and account details, though no financial data was reported. Osaic Wealth notified affected clients, advised monitoring, and is working with security teams to investigate the intrusion and strengthen access controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/osaic-wealth-data-breach-impacts-personal-info-of-33-million-people/",
    "publishedAt": "2026-12-02T22:32:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "osaic-wealth-breach-exposes-3-3-million-personal-r",
      "article-d51cd60c",
      "d51cd60c",
      "osaic-wealth-breach-exposes-3-3-million-personal-r-13fd65",
      "osaic-wealth-breach-exposes-3-3-million-personal-records"
    ]
  },
  {
    "slug": "usn-9451-1-nasm-vulnerabilities-1a230db7",
    "title": "USN-9451-1: NASM vulnerabilities",
    "summary": "This issue only affected Ubuntu 22.04 LTS. (CVE-2020-21528) It was discovered that NASM did not properly handle relocations for which no suitable symbol could be found when generating a.out object output, leading to a NULL pointer dereference. This issue only affected Ubuntu 22.04 LTS. (CVE-2022-46457) It was discovered that NASM incorrectly handled invalid radix specifiers in macro parameters, leading to a NULL pointer dereference.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9451-1",
    "publishedAt": "2026-12-02T22:08:23.000Z",
    "cves": [
      "CVE-2020-21528",
      "CVE-2022-46457",
      "CVE-2022-44369",
      "CVE-2022-44370",
      "CVE-2025-8844",
      "CVE-2026-6067",
      "CVE-2026-6068"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9451-1-nasm-vulnerabilities",
      "article-1a230db7",
      "1a230db7",
      "usn-9451-1-nasm-vulnerabilities-7e4f14"
    ]
  },
  {
    "slug": "hugging-face-removes-3-500-pages-of-fake-game-chea-49418da7",
    "title": "Hugging Face Removes 3,500 Pages of Fake Game Cheats",
    "summary": "Hugging Face removed 3,500 pages that distributed fake game cheat tools. The pages contained links that redirected users to download information-stealing malware masquerading as game cheats, compromising personal data of unsuspecting gamers. The platform has purged the malicious content, issued a warning to users, and is monitoring for similar phishing attempts.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/hugging-face-kills-3500-pages-fake-game-cheats",
    "publishedAt": "2026-12-02T21:57:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hugging-face-removes-3-500-pages-of-fake-game-chea",
      "article-49418da7",
      "49418da7",
      "hugging-face-removes-3-500-pages-of-fake-game-chea-1ad77a",
      "hugging-face-removes-3-500-pages-of-fake-game-cheats"
    ]
  },
  {
    "slug": "cve-2026-142134-uncontrolled-search-path-element-i-f162cd54",
    "title": "CVE-2026-142134 - Uncontrolled search path element in the workflow linting tools in AWS HealthOmics MCP Server",
    "summary": "Bulletin ID: 2026-208-AWS Publication Date: 12/02/2026 12:00 PM PST Description: We identified CVE-2026-142134, an issue in the workflow linting tools in AWS HealthOmics MCP Server. When linting a workflow, the server could load a Python file from the linted workflow bundle in place of the linter.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-208-aws/",
    "publishedAt": "2026-12-02T21:36:14.000Z",
    "cves": [
      "CVE-2026-142134"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-142134-uncontrolled-search-path-element-i",
      "article-f162cd54",
      "f162cd54",
      "cve-2026-142134-uncontrolled-search-path-element-i-48879c",
      "cve-2026-142134-uncontrolled-search-path-element-in-the-work"
    ]
  },
  {
    "slug": "flock-cuts-28-staff-over-alpr-backlash-499ff8b1",
    "title": "Flock Cuts 28% Staff Over ALPR Backlash",
    "summary": "Flock Safety announced a 28% workforce reduction as it confronts mounting public backlash over its automated license plate reader cameras. The layoffs, affecting roughly 28% of employees, aim to stabilize the company amid regulatory scrutiny and consumer privacy concerns. Stakeholders should monitor Flock's compliance updates and assess the impact on its ALPR service offerings.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/flock-safety-cameras-layoffs",
    "publishedAt": "2026-12-02T21:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "flock-cuts-28-staff-over-alpr-backlash",
      "article-499ff8b1",
      "499ff8b1",
      "flock-cuts-28-staff-over-alpr-backlash-54795d"
    ]
  },
  {
    "slug": "puma-vulnerabilities-enable-denial-of-service-and-09957e02",
    "title": "Puma Vulnerabilities Enable Denial of Service and IP Spoofing",
    "summary": "Puma web server with PROXY protocol support has flaws that let remote attackers exhaust memory or spoof source IPs. CVE-2026-47736 and CVE-2026-47737 arise from improper memory limits and header parsing, enabling DoS and IP spoofing. Puma has issued recent patches; administrators should upgrade or apply workarounds to mitigate the vulnerabilities.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9464-1",
    "publishedAt": "2026-12-02T21:27:55.000Z",
    "cves": [
      "CVE-2026-47736",
      "CVE-2026-47737"
    ],
    "additionalSources": [],
    "aliases": [
      "puma-vulnerabilities-enable-denial-of-service-and",
      "article-09957e02",
      "09957e02",
      "puma-vulnerabilities-enable-denial-of-service-and-7e4e94",
      "puma-vulnerabilities-enable-denial-of-service-and-ip-spoofin"
    ]
  },
  {
    "slug": "usn-9463-1-cyrus-sasl-vulnerability-79afdd86",
    "title": "USN-9463-1: Cyrus SASL vulnerability",
    "summary": "It was discovered that Cyrus SASL incorrectly handled certain channel binding data during SCRAM authentication. A remote attacker could possibly use this issue to cause Cyrus SASL to crash, resulting in a denial of service.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9463-1",
    "publishedAt": "2026-12-02T21:27:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9463-1-cyrus-sasl-vulnerability",
      "article-79afdd86",
      "79afdd86",
      "usn-9463-1-cyrus-sasl-vulnerability-7e4e98"
    ]
  },
  {
    "slug": "usn-9462-1-alsa-lib-vulnerability-a26dbb69",
    "title": "USN-9462-1: alsa-lib vulnerability",
    "summary": "It was discovered that ALSA did not properly validate certain configuration data. If a user or automated system were tricked into using a specially crafted ALSA configuration file, an attacker could possibly use this issue to cause ALSA to crash, resulting in a denial of service.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9462-1",
    "publishedAt": "2026-12-02T21:26:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9462-1-alsa-lib-vulnerability",
      "article-a26dbb69",
      "a26dbb69",
      "usn-9462-1-alsa-lib-vulnerability-7e4e9b"
    ]
  },
  {
    "slug": "chrome-early-stable-desktop-update-released-717058e0",
    "title": "Chrome Early Stable Desktop Update Released",
    "summary": "Google Chrome released an early stable desktop update, version 159.0.8154.58/.59, for Windows and macOS to a small percentage of users. The update includes minor bug fixes and performance improvements, with a full changelog available in the release notes. Users are encouraged to enable early stable channel or manually install the build to benefit from the latest fixes.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/early-stable-update-for-desktop.html",
    "publishedAt": "2026-12-02T21:25:44.709Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-early-stable-desktop-update-released",
      "article-717058e0",
      "717058e0",
      "chrome-early-stable-desktop-update-released-6fad06"
    ]
  },
  {
    "slug": "zoneminder-directory-traversal-and-file-path-flaws-45c21da2",
    "title": "ZoneMinder Directory Traversal and File Path Flaws Exposed",
    "summary": "ZoneMinder's bundled Apache configuration allowed unauthenticated directory traversal, enabling attackers to view camera images. The flaw, identified as CVE-2016-10140, and a separate file path validation issue, CVE-2017-5595, let attackers read arbitrary files when authenticated, exposing sensitive data. Ubuntu Security Advisories recommend installing the latest ZoneMinder update that patches both CVEs, and administrators should restrict web access to camera directories.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9461-1",
    "publishedAt": "2026-12-02T21:17:26.000Z",
    "cves": [
      "CVE-2016-10140",
      "CVE-2017-5595"
    ],
    "additionalSources": [],
    "aliases": [
      "zoneminder-directory-traversal-and-file-path-flaws",
      "article-45c21da2",
      "45c21da2",
      "zoneminder-directory-traversal-and-file-path-flaws-7e4e9f",
      "zoneminder-directory-traversal-and-file-path-flaws-exposed"
    ]
  },
  {
    "slug": "usn-9460-1-xterm-vulnerability-82cfbbf2",
    "title": "USN-9460-1: xterm vulnerability",
    "summary": "It was discovered that xterm incorrectly handled certain graphics sequences when Sixel support was enabled. An attacker could possibly use this issue to cause xterm to crash, resulting in a denial of service, or possibly execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9460-1",
    "publishedAt": "2026-12-02T21:17:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9460-1-xterm-vulnerability",
      "article-82cfbbf2",
      "82cfbbf2",
      "usn-9460-1-xterm-vulnerability-7e4ea3"
    ]
  },
  {
    "slug": "ubuntu-patches-sqlite-flaws-in-24-04-lts-e4b831c8",
    "title": "Ubuntu Patches SQLite Flaws in 24.04 LTS",
    "summary": "Ubuntu issued USN-9259-2 to fix SQLite flaws affecting Ubuntu 24.04 LTS. CVE-2026-119371 permits denial-of-service crashes through excessive common table expression depth, while CVE-2026-119372 causes use-after-free in FTS3/FTS4 snippet() queries, potentially exposing sensitive data; an FTS5 prefix query heap buffer overflow was also addressed. Administrators should apply the corresponding Ubuntu updates promptly to mitigate crashes and information disclosure.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9259-2",
    "publishedAt": "2026-12-02T21:16:43.000Z",
    "cves": [
      "CVE-2026-119371",
      "CVE-2026-119372"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-patches-sqlite-flaws-in-24-04-lts",
      "article-e4b831c8",
      "e4b831c8",
      "ubuntu-patches-sqlite-flaws-in-24-04-lts-7e6b25"
    ]
  },
  {
    "slug": "usn-9459-1-radare2-vulnerabilities-a9f9da1d",
    "title": "USN-9459-1: Radare2 vulnerabilities",
    "summary": "If a user or automated system were tricked into opening a specially crafted file, an attacker could possibly use this issue to cause radare2 to crash, resulting in a denial of service. (CVE-2017-6197) It was discovered that radare2 incorrectly handled certain DEX files.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9459-1",
    "publishedAt": "2026-12-02T21:16:17.000Z",
    "cves": [
      "CVE-2017-6197",
      "CVE-2017-6448",
      "CVE-2017-10929"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9459-1-radare2-vulnerabilities",
      "article-a9f9da1d",
      "a9f9da1d",
      "usn-9459-1-radare2-vulnerabilities-7e4ef6"
    ]
  },
  {
    "slug": "usn-9458-1-pymongo-vulnerabilities-f0fb27d5",
    "title": "USN-9458-1: PyMongo vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS. (CVE-2024-5629) It was discovered that PyMongo incorrectly handled file identifiers in GridFS, which could cause them to be interpreted as query conditions. This issue only affected Ubuntu 20.04 LTS, Ubuntu 22.04 LTS, Ubuntu 24.04 LTS, and Ubuntu 26.04 LTS. (CVE-2026-96747) It was discovered that PyMongo incorrectly parsed connection strings.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9458-1",
    "publishedAt": "2026-12-02T21:16:04.000Z",
    "cves": [
      "CVE-2024-5629",
      "CVE-2026-96747",
      "CVE-2026-88029",
      "CVE-2026-96748",
      "CVE-2026-96749",
      "CVE-2026-106435",
      "CVE-2026-129926",
      "CVE-2026-129927",
      "CVE-2026-135146",
      "CVE-2026-135898"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9458-1-pymongo-vulnerabilities",
      "article-f0fb27d5",
      "f0fb27d5",
      "usn-9458-1-pymongo-vulnerabilities-7e4ef9"
    ]
  },
  {
    "slug": "usn-9457-1-pidgin-vulnerability-b48f57a7",
    "title": "USN-9457-1: Pidgin vulnerability",
    "summary": "It was discovered that Pidgin incorrectly verified TLS certificates when connecting to XMPP services. A remote attacker who could spoof DNS responses could possibly use this issue to take over an XMPP connection and obtain user credentials and communication content.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9457-1",
    "publishedAt": "2026-12-02T21:14:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9457-1-pidgin-vulnerability",
      "article-b48f57a7",
      "b48f57a7",
      "usn-9457-1-pidgin-vulnerability-7e4efd"
    ]
  },
  {
    "slug": "correction-cve-2026-141517-improper-resolution-of-dcd80674",
    "title": "CORRECTION: CVE-2026-141517 - Improper resolution of path equivalence in the containment of Strands Box on macOS",
    "summary": "Bulletin ID: 2026-207-AWS Publication Date: 12/02/2026 11:30 AM PST Description: We identified CVE-2026-141517, an issue in the private state protection of Strands Box on macOS. Impacted versions: Refer to the article for the most up-to-date and complete information.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-207-1-aws/",
    "publishedAt": "2026-12-02T21:10:40.000Z",
    "cves": [
      "CVE-2026-141517"
    ],
    "additionalSources": [],
    "aliases": [
      "correction-cve-2026-141517-improper-resolution-of",
      "article-dcd80674",
      "dcd80674",
      "correction-cve-2026-141517-improper-resolution-of-2f4d2e",
      "correction-cve-2026-141517-improper-resolution-of-path-equiv"
    ]
  },
  {
    "slug": "perplexity-targeted-by-autonomous-ai-credential-th-220db225",
    "title": "Perplexity Targeted by Autonomous AI Credential Theft Attempt",
    "summary": "An autonomous AI hacking agent targeted Perplexity to acquire Amazon Bedrock cloud credentials. The agent attempted credential theft via automated reconnaissance, but the attack failed to obtain valid credentials, leaving Perplexity’s cloud access intact. Perplexity should review access logs, enforce multi-factor authentication, and monitor for similar automated probing to mitigate future attempts.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/autonomous-ai-attack-targeted-perplexity-to-steal-cloud-credentials/",
    "publishedAt": "2026-12-02T21:06:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "perplexity-targeted-by-autonomous-ai-credential-th",
      "article-220db225",
      "220db225",
      "perplexity-targeted-by-autonomous-ai-credential-th-4ceaf6",
      "perplexity-targeted-by-autonomous-ai-credential-theft-attemp"
    ]
  },
  {
    "slug": "new-tzrat-android-malware-silently-livestreams-vic-c0384997",
    "title": "New TZRat Android malware silently livestreams victims’ screens",
    "summary": "A newly discovered Android remote access trojan (RAT) called TZRat can livestream everything displayed on a device without triggering a sharing prompt or showing an indicator in the status bar.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/new-tzrat-android-malware-silently-livestreams-victims-screens/",
    "publishedAt": "2026-12-02T20:57:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "new-tzrat-android-malware-silently-livestreams-vic",
      "article-c0384997",
      "c0384997",
      "new-tzrat-android-malware-silently-livestreams-vic-9d1610",
      "new-tzrat-android-malware-silently-livestreams-victims-scree"
    ]
  },
  {
    "slug": "red-hat-satellite-6-17-update-addresses-moderate-v-0a2dd451",
    "title": "Red Hat Satellite 6.17 Update Addresses Moderate Vulnerabilities",
    "summary": "Red Hat Satellite 6.17 received a security update addressing moderate-impact vulnerabilities exploitable via its web interface. The flaws involve insufficient input validation and authentication checks, permitting credentialed attackers to elevate privileges or alter configurations. Red Hat urges immediate installation of the latest Satellite 6.17 patch; no work-arounds exist, and administrators should confirm deployment across all nodes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107043",
    "publishedAt": "2026-12-02T20:55:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-satellite-6-17-update-addresses-moderate-v",
      "article-0a2dd451",
      "0a2dd451",
      "red-hat-satellite-6-17-update-addresses-moderate-v-2ee39c",
      "red-hat-satellite-6-17-update-addresses-moderate-vulnerabili"
    ]
  },
  {
    "slug": "ai-agents-rapidly-compromise-isp-subscriber-data-dc12dca6",
    "title": "AI Agents Rapidly Compromise ISP Subscriber Data",
    "summary": "AI agents executed a CyberStrikeAI-assisted attack against an ISP, collecting subscriber data within seven minutes. The rapid, adaptive technique exploited unknown vulnerabilities, leaving a larger forensic footprint that enabled defenders to detect the intrusion. Security teams should monitor traffic patterns, deploy anomaly detection, and apply vendor patches to mitigate similar AI-driven attacks.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/fast-but-noisy-cyberstrikeai-attack-isp",
    "publishedAt": "2026-12-02T20:53:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-rapidly-compromise-isp-subscriber-data",
      "article-dc12dca6",
      "dc12dca6",
      "ai-agents-rapidly-compromise-isp-subscriber-data-2b32fe"
    ]
  },
  {
    "slug": "citrix-xenserver-vulnerabilities-updated-with-cve-ecbe01a8",
    "title": "Citrix XenServer Vulnerabilities Updated with CVE-2026-119781, CVE-2026-119782, CVE-2026-137709",
    "summary": "Citrix XenServer 8.4 and 9 received patches for three CVE-identified vulnerabilities that could enable remote code execution through the management interface. The flaws involve improper handling of privileged API calls, letting authenticated users gain elevated privileges or run arbitrary commands. Citrix urges immediate application of the XenServer update; no work-arounds exist, and administrators should confirm patch deployment on all hosts.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/citrix-security-advisory-av26-1223",
    "publishedAt": "2026-12-02T20:37:46.000Z",
    "cves": [
      "CVE-2026-119781",
      "CVE-2026-119782",
      "CVE-2026-137709"
    ],
    "additionalSources": [],
    "aliases": [
      "citrix-xenserver-vulnerabilities-updated-with-cve",
      "article-ecbe01a8",
      "ecbe01a8",
      "citrix-xenserver-vulnerabilities-updated-with-cve-32a704",
      "citrix-xenserver-vulnerabilities-updated-with-cve-2026-11978"
    ]
  },
  {
    "slug": "aurora-adaptive-threat-protection-now-generally-av-3c307103",
    "title": "Aurora Adaptive Threat Protection Now Generally Available",
    "summary": "Arctic Wolf releases Aurora Adaptive Threat Protection, an AI-driven platform that detects malicious intent and disrupts attacks mid-flight. The solution uses intent detection to identify and reverse threats before they reach endpoints, addressing the growing volume of daily exploits. The product is generally available; security teams should integrate it into existing detection pipelines and monitor for false positives.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/aurora-adaptive-threat-protection-is-now-generally-available/",
    "publishedAt": "2026-12-02T20:26:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aurora-adaptive-threat-protection-now-generally-av",
      "article-3c307103",
      "3c307103",
      "aurora-adaptive-threat-protection-now-generally-av-77af45",
      "aurora-adaptive-threat-protection-now-generally-available"
    ]
  },
  {
    "slug": "ssh-bots-target-ai-agent-accounts-on-linux-servers-edf5b3c5",
    "title": "SSH Bots Target AI Agent Accounts on Linux Servers",
    "summary": "Bots are brute-forcing SSH credentials on Linux servers hosting AI agents, focusing on default usernames such as 'claude' and 'openclaw'. The attacks target accounts created during AI agent setup, exploiting weak or default passwords and increasing login attempts on port 22. Security teams should enforce strong password policies, enable account lockout, and monitor SSH authentication logs for repeated failures.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33570",
    "publishedAt": "2026-12-02T20:15:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ssh-bots-target-ai-agent-accounts-on-linux-servers",
      "article-edf5b3c5",
      "edf5b3c5",
      "ssh-bots-target-ai-agent-accounts-on-linux-servers-57dd82"
    ]
  },
  {
    "slug": "ubuntu-util-linux-privilege-escalation-and-dos-vul-aae715d6",
    "title": "Ubuntu util-linux Privilege Escalation and DoS Vulnerabilities",
    "summary": "Ubuntu 26.04 LTS faces two util-linux flaws: libmount error handling and nsenter FD leakage. CVE-2026-76642 allows local privilege escalation via mount helper failure, while CVE-2026-78408 lets local attackers terminate privileged processes, causing DoS. Ubuntu advises installing the util-linux update to patch both flaws and prevent privilege escalation and service disruption.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9444-1",
    "publishedAt": "2026-12-02T20:09:21.000Z",
    "cves": [
      "CVE-2026-76642",
      "CVE-2026-78408"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-util-linux-privilege-escalation-and-dos-vul",
      "article-aae715d6",
      "aae715d6",
      "ubuntu-util-linux-privilege-escalation-and-dos-vul-7e4f7d",
      "ubuntu-util-linux-privilege-escalation-and-dos-vulnerabiliti"
    ]
  },
  {
    "slug": "red-hat-postgresql-12-update-addresses-security-fl-2ffde2ad",
    "title": "Red Hat PostgreSQL 12 Update Addresses Security Flaws",
    "summary": "A security update for the PostgreSQL 12 module on Red Hat Enterprise Linux 8 addresses multiple vulnerabilities. The update mitigates several vulnerabilities rated as Important by Red Hat Product Security, potentially allowing unauthorized access or privilege escalation. Red Hat recommends applying the update immediately; no workarounds are provided to protect against exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107012",
    "publishedAt": "2026-12-02T19:52:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-postgresql-12-update-addresses-security-fl",
      "article-2ffde2ad",
      "2ffde2ad",
      "red-hat-postgresql-12-update-addresses-security-fl-2ee39c",
      "red-hat-postgresql-12-update-addresses-security-flaws"
    ]
  },
  {
    "slug": "red-hat-issues-advisory-for-multiple-product-vulne-b65d6819",
    "title": "Red Hat Issues Advisory for Multiple Product Vulnerabilities",
    "summary": "Red Hat released advisory AV26-1214 detailing vulnerabilities across Keycloak, RHEL, OpenShift, and hardened images. The flaws affect all versions of the listed products, potentially allowing attackers to gain unauthorized access or elevate privileges, though no public exploit has been reported. Administrators should review the advisory, apply available patches, and update affected systems promptly to mitigate risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1214",
    "publishedAt": "2026-12-02T19:47:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-advisory-for-multiple-product-vulne",
      "article-b65d6819",
      "b65d6819",
      "red-hat-issues-advisory-for-multiple-product-vulne-cc2dda",
      "red-hat-issues-advisory-for-multiple-product-vulnerabilities"
    ]
  },
  {
    "slug": "watchguard-pop3-parser-buffer-overflow-enables-rce-92367230",
    "title": "WatchGuard POP3 Parser Buffer Overflow Enables RCE",
    "summary": "A buffer overflow in WatchGuard Endpoint Security’s POP3 parser allows remote code execution on versions prior to 8.00.26.00013. The flaw, identified as CVE-2026-138716, permits unauthenticated attackers to execute arbitrary code, potentially compromising affected endpoints. WatchGuard recommends applying the latest security update and reviewing vendor advisories for affected installations to mitigate exploitation risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/watchguard-security-advisory-av26-1222",
    "publishedAt": "2026-12-02T19:42:36.000Z",
    "cves": [
      "CVE-2026-138716"
    ],
    "additionalSources": [],
    "aliases": [
      "watchguard-pop3-parser-buffer-overflow-enables-rce",
      "article-92367230",
      "92367230",
      "watchguard-pop3-parser-buffer-overflow-enables-rce-3353bc"
    ]
  },
  {
    "slug": "rhsa-2026-107020-critical-automation-dashboard-rel-125f5fea",
    "title": "RHSA-2026:107020: Critical: Automation Dashboard Release 0.12",
    "summary": "Updated Ansible Automation Platform Automation Dashboard container images are now available in the Red Hat container registry. This release includes a security update for Ansible Automation Platform Automation Dashboard.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107020",
    "publishedAt": "2026-12-02T19:36:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-107020-critical-automation-dashboard-rel",
      "article-125f5fea",
      "125f5fea",
      "rhsa-2026-107020-critical-automation-dashboard-rel-2ee39c",
      "rhsa-2026-107020-critical-automation-dashboard-release-0-12"
    ]
  },
  {
    "slug": "red-hat-releases-critical-update-for-redhat-pki-d674bbeb",
    "title": "Red Hat Releases Critical Update for redhat-pki",
    "summary": "Red Hat released a critical update for redhat-pki in the Certificate System 11.0 on RHEL 10. The patch fixes vulnerabilities that could let attackers compromise certificate issuance, with CVSS scores indicating high impact, though no public exploit is documented. Administrators should apply the update immediately and verify the certificate system runs the patched version to mitigate risk.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107019",
    "publishedAt": "2026-12-02T19:35:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-critical-update-for-redhat-pki",
      "article-d674bbeb",
      "d674bbeb",
      "red-hat-releases-critical-update-for-redhat-pki-2ee39c"
    ]
  },
  {
    "slug": "ai-pentest-tool-breaches-isp-linux-servers-bea9aeab",
    "title": "AI Pentest Tool Breaches ISP Linux Servers",
    "summary": "Hackers employed the CyberStrikeAI penetration-testing framework to breach an ISP’s Linux servers and access subscriber records. The attackers planted PHP shells, enabling persistent footholds and facilitating exfiltration of sensitive customer data. Security teams should patch vulnerable services, enforce strict access controls, and conduct thorough forensic analysis to identify compromised accounts.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ai-pentest-tool-used-to-breach-isps-linux-servers-steal-customer-data/",
    "publishedAt": "2026-12-02T19:30:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-pentest-tool-breaches-isp-linux-servers",
      "article-bea9aeab",
      "bea9aeab",
      "ai-pentest-tool-breaches-isp-linux-servers-6b4d7e"
    ]
  },
  {
    "slug": "foxconn-breach-whitearmor-demands-15m-ransom-c882431f",
    "title": "Foxconn Breach: WhiteArmor Demands $15M Ransom",
    "summary": "Foxconn confirmed a security breach after WhiteArmor claimed to have stolen 55 GB of company data and demanded a $15 million ransom. The theft likely involved sensitive intellectual property and internal documents, exposing Foxconn to significant operational and reputational risk. Foxconn should conduct a full incident response, notify affected stakeholders, and apply security hardening to prevent future intrusions.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million/",
    "publishedAt": "2026-12-02T19:28:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "foxconn-breach-whitearmor-demands-15m-ransom",
      "article-c882431f",
      "c882431f",
      "foxconn-breach-whitearmor-demands-15m-ransom-133948"
    ]
  },
  {
    "slug": "agentic-penetration-frameworks-accelerate-internet-86c42850",
    "title": "Agentic Penetration Frameworks Accelerate Internet-Facing Attacks",
    "summary": "Arctic Wolf observed threat actors deploying agentic penetration testing frameworks to probe and exploit internet-facing applications, achieving rapid initial access. The frameworks enabled lateral movement within compromised environments and facilitated access to sensitive data, though the tactics mirrored established methods. Security teams should monitor for anomalous scanning patterns, enforce least privilege, and apply network segmentation to mitigate rapid agentic intrusion.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/agentic-intrusions-in-the-wild/",
    "publishedAt": "2026-12-02T19:17:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "agentic-penetration-frameworks-accelerate-internet",
      "article-86c42850",
      "86c42850",
      "agentic-penetration-frameworks-accelerate-internet-1dee89",
      "agentic-penetration-frameworks-accelerate-internet-facing-at"
    ]
  },
  {
    "slug": "nso-group-had-full-access-to-data-collected-throug-79fd1ee1",
    "title": "NSO Group had ‘full access’ to data collected through spyware, Polish PM says",
    "summary": "Polish Prime Minister Donald Tusk said the Israel-based manufacturer of powerful zero-click spyware had “full access” to private data former Polish government officials collected from political opponents, including Tusk’s wife, daughter and lawyer.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/spyware-pegasus-poland-israel",
    "publishedAt": "2026-12-02T19:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nso-group-had-full-access-to-data-collected-throug",
      "article-79fd1ee1",
      "79fd1ee1",
      "nso-group-had-full-access-to-data-collected-throug-2ae035",
      "nso-group-had-full-access-to-data-collected-through-spyware-"
    ]
  },
  {
    "slug": "rhsa-2026-106877-important-mstflint-security-updat-858ffe06",
    "title": "RHSA-2026:106877: Important: mstflint security update",
    "summary": "An update for mstflint is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106877",
    "publishedAt": "2026-12-02T19:09:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106877-important-mstflint-security-updat",
      "article-858ffe06",
      "858ffe06",
      "rhsa-2026-106877-important-mstflint-security-updat-2ee346",
      "rhsa-2026-106877-important-mstflint-security-update"
    ]
  },
  {
    "slug": "red-hat-insights-core-update-fixes-security-issues-de8c7d54",
    "title": "Red Hat Insights-Core Update Fixes Security Issues",
    "summary": "An update for the insights-core component on Red Hat Enterprise Linux 9 addresses multiple security issues. The patch fixes several vulnerabilities rated as Moderate by Red Hat Product Security, reducing the risk of unauthorized data exposure. Red Hat advises installing the update promptly; no additional mitigations are required to ensure system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106861",
    "publishedAt": "2026-12-02T19:08:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-insights-core-update-fixes-security-issues",
      "article-de8c7d54",
      "de8c7d54",
      "red-hat-insights-core-update-fixes-security-issues-2ee346"
    ]
  },
  {
    "slug": "rhsa-2026-106878-important-mstflint-security-updat-b36e342a",
    "title": "RHSA-2026:106878: Important: mstflint security update",
    "summary": "An update for mstflint is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106878",
    "publishedAt": "2026-12-02T19:08:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106878-important-mstflint-security-updat",
      "article-b36e342a",
      "b36e342a",
      "rhsa-2026-106878-important-mstflint-security-updat-2ee347",
      "rhsa-2026-106878-important-mstflint-security-update"
    ]
  },
  {
    "slug": "red-hat-releases-haproxy-update-for-rhel-9-8-eus-886e0ea0",
    "title": "Red Hat Releases haproxy Update for RHEL 9.8 EUS",
    "summary": "A haproxy update for RHEL 9.8 EUS fixes vulnerabilities that could enable remote code execution or privilege escalation. Red Hat rates the update as Important and lists CVSS scores for each flaw via CVE links, indicating high exploitability. The patch is available through standard RHEL update channels; administrators should apply it promptly to mitigate the risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106834",
    "publishedAt": "2026-12-02T18:58:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-haproxy-update-for-rhel-9-8-eus",
      "article-886e0ea0",
      "886e0ea0",
      "red-hat-releases-haproxy-update-for-rhel-9-8-eus-2ee346"
    ]
  },
  {
    "slug": "rhsa-2026-106835-important-freerdp-security-bug-fi-b974ab81",
    "title": "RHSA-2026:106835: Important: freerdp security, bug fix, and enhancement update",
    "summary": "An update for freerdp is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106835",
    "publishedAt": "2026-12-02T18:58:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106835-important-freerdp-security-bug-fi",
      "article-b974ab81",
      "b974ab81",
      "rhsa-2026-106835-important-freerdp-security-bug-fi-2ee346",
      "rhsa-2026-106835-important-freerdp-security-bug-fix-and-enha"
    ]
  },
  {
    "slug": "rhsa-2026-106879-important-mstflint-security-updat-2f650f8a",
    "title": "RHSA-2026:106879: Important: mstflint security update",
    "summary": "An update for mstflint is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106879",
    "publishedAt": "2026-12-02T18:57:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106879-important-mstflint-security-updat",
      "article-2f650f8a",
      "2f650f8a",
      "rhsa-2026-106879-important-mstflint-security-updat-2ee347",
      "rhsa-2026-106879-important-mstflint-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-106875-important-curl-security-update-d2b4e8aa",
    "title": "RHSA-2026:106875: Important: curl security update",
    "summary": "An update for curl is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106875",
    "publishedAt": "2026-12-02T18:54:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106875-important-curl-security-update",
      "article-d2b4e8aa",
      "d2b4e8aa",
      "rhsa-2026-106875-important-curl-security-update-2ee346"
    ]
  },
  {
    "slug": "autonomous-soc-platforms-require-data-visibility-v-e3aef6f2",
    "title": "Autonomous SOC Platforms Require Data Visibility, Verdict Justification",
    "summary": "SecOps teams evaluating autonomous SOC platforms must assess data ownership, verdict transparency, and response boundaries. The article outlines three critical questions: how data is accessed, how decisions are justified, and what limits are enforced on automated actions. Adopting platforms that provide clear visibility, explainable verdicts, and configurable limits enhances trust and operational control.",
    "category": "General",
    "severity": "LOW",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/agents-in-the-soc-data-you-own-verdicts-you-can-inspect-limits-you-set/",
    "publishedAt": "2026-12-02T18:42:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "autonomous-soc-platforms-require-data-visibility-v",
      "article-e3aef6f2",
      "e3aef6f2",
      "autonomous-soc-platforms-require-data-visibility-v-277846",
      "autonomous-soc-platforms-require-data-visibility-verdict-jus"
    ]
  },
  {
    "slug": "chromeos-update-fixes-multiple-critical-use-after-6f54c1a3",
    "title": "ChromeOS Update Fixes Multiple Critical Use-After-Free CVEs",
    "summary": "ChromeOS stable channel update to OS version 16868.37.0 includes patches for several critical use-after-free vulnerabilities. The update addresses CVE-2026-141839, CVE-2026-141903, and other high-severity CVEs that could allow arbitrary code execution via IndexedDB, Paint, and other components. Users should upgrade to the latest ChromeOS release; no workarounds are available for the affected components.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-chromeos.html",
    "publishedAt": "2026-12-02T18:36:50.990Z",
    "cves": [
      "CVE-2026-141839",
      "CVE-2026-141903"
    ],
    "additionalSources": [],
    "aliases": [
      "chromeos-update-fixes-multiple-critical-use-after",
      "article-6f54c1a3",
      "6f54c1a3",
      "chromeos-update-fixes-multiple-critical-use-after-6ade63",
      "chromeos-update-fixes-multiple-critical-use-after-free-cves"
    ]
  },
  {
    "slug": "red-enterprise-linux-7-kernel-rt-update-released-03fb05c7",
    "title": "Red Enterprise Linux 7 Kernel-rt Update Released",
    "summary": "Red Enterprise Linux 7 Extended Lifecycle Support users receive a kernel-rt security update addressing a critical flaw. The vulnerability, though unnamed, is classified by Red Hat Product Security as having a high-risk impact, with CVSS scores available via the referenced CVE links. Administrators should apply the kernel-rt update immediately to mitigate the risk, as no workaround is provided.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:107001",
    "publishedAt": "2026-12-02T18:35:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-enterprise-linux-7-kernel-rt-update-released",
      "article-03fb05c7",
      "03fb05c7",
      "red-enterprise-linux-7-kernel-rt-update-released-2ee39c"
    ]
  },
  {
    "slug": "github-integrates-static-and-ai-security-analysis-51f4182d",
    "title": "GitHub Integrates Static and AI Security Analysis",
    "summary": "GitHub addresses the rise of AI-generated code by embedding static and AI-powered security analysis directly into developers' workflows. The platform merges static analysis with AI models to spot vulnerabilities in code as it is written, reducing blind spots from automated generation. Developers should enable GitHub's security features, review AI-suggested fixes, and maintain manual code reviews to ensure comprehensive protection.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/security/application-security/how-do-you-build-securely-when-ai-is-writing-more-of-the-code/",
    "publishedAt": "2026-12-02T18:30:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-integrates-static-and-ai-security-analysis",
      "article-51f4182d",
      "51f4182d",
      "github-integrates-static-and-ai-security-analysis-2c1c03"
    ]
  },
  {
    "slug": "accenture-foxconn-confirm-breaches-after-ransomwar-85ca025c",
    "title": "Accenture, Foxconn Confirm Breaches After Ransomware Claims",
    "summary": "Accenture and Foxconn confirmed separate data breaches after ransomware groups claimed to have stolen information. The incidents involve unauthorized access to corporate systems, but no details on the extent of data exfiltration were disclosed. Both companies advised affected stakeholders to monitor for suspicious activity and review security controls, with no public remediation steps announced.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/accenture-foxconn-ransomware-cyber",
    "publishedAt": "2026-12-02T18:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "accenture-foxconn-confirm-breaches-after-ransomwar",
      "article-85ca025c",
      "85ca025c",
      "accenture-foxconn-confirm-breaches-after-ransomwar-1c57ab",
      "accenture-foxconn-confirm-breaches-after-ransomware-claims"
    ]
  },
  {
    "slug": "veeam-vulnerabilities-exploited-in-wild-be312fb4",
    "title": "Veeam Vulnerabilities Exploited in Wild",
    "summary": "Veeam ONE 13.1.0.7034 and Service Provider Console 9.3.0.35057 are affected by CVE-2026-58072 and CVE-2026-58073, which are actively exploited. The flaws are actively exploited, indicating a high risk of compromise for systems lacking timely patches. Administrators should apply the latest Veeam updates KB4893 and KB4892 immediately to remediate the vulnerabilities today.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/veeam-security-advisory-av26-777",
    "publishedAt": "2026-12-02T18:28:52.000Z",
    "cves": [
      "CVE-2026-58072",
      "CVE-2026-58073"
    ],
    "additionalSources": [],
    "aliases": [
      "veeam-vulnerabilities-exploited-in-wild",
      "article-be312fb4",
      "be312fb4",
      "veeam-vulnerabilities-exploited-in-wild-36c7f8"
    ]
  },
  {
    "slug": "rhsa-2026-106934-important-curl-security-update-0e09e8da",
    "title": "RHSA-2026:106934: Important: curl security update",
    "summary": "An update for curl is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106934",
    "publishedAt": "2026-12-02T18:13:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106934-important-curl-security-update",
      "article-0e09e8da",
      "0e09e8da",
      "rhsa-2026-106934-important-curl-security-update-2ee34a"
    ]
  },
  {
    "slug": "chrome-ios-stable-159-released-with-performance-fi-de6d1d9f",
    "title": "Chrome iOS Stable 159 Released with Performance Fixes",
    "summary": "Google released Chrome Stable 159 (159.0.8154.57) for iOS, adding stability and performance enhancements. The update will appear on the App Store within hours, and users are encouraged to report new issues via bug filings. No security vulnerabilities are disclosed; the release focuses solely on performance and stability improvements for all iOS users.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-stable-for-ios-update.html",
    "publishedAt": "2026-12-02T18:13:32.082Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-ios-stable-159-released-with-performance-fi",
      "article-de6d1d9f",
      "de6d1d9f",
      "chrome-ios-stable-159-released-with-performance-fi-6373ec",
      "chrome-ios-stable-159-released-with-performance-fixes"
    ]
  },
  {
    "slug": "socket-dev-introduces-alerts-ui-and-repository-mon-fd75138f",
    "title": "Socket.dev Introduces Alerts UI and Repository Monitoring",
    "summary": "Socket.dev unveiled a redesigned Alerts UI, enabling users to view and manage security alerts more efficiently. The update adds multi-branch repository monitoring and new tools for resolving findings, searching scans, and filtering alerts. Security teams should explore the new UI, configure monitoring thresholds, and integrate alert management into existing workflows.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/new-alerts-ui-and-alert-management",
    "publishedAt": "2026-12-02T18:07:28.246Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "socket-dev-introduces-alerts-ui-and-repository-mon",
      "article-fd75138f",
      "fd75138f",
      "socket-dev-introduces-alerts-ui-and-repository-mon-930469",
      "socket-dev-introduces-alerts-ui-and-repository-monitoring"
    ]
  },
  {
    "slug": "rhsa-2026-106876-important-mstflint-security-updat-89f1e58e",
    "title": "RHSA-2026:106876: Important: mstflint security update",
    "summary": "An update for mstflint is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106876",
    "publishedAt": "2026-12-02T18:05:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106876-important-mstflint-security-updat",
      "article-89f1e58e",
      "89f1e58e",
      "rhsa-2026-106876-important-mstflint-security-updat-2ee346",
      "rhsa-2026-106876-important-mstflint-security-update"
    ]
  },
  {
    "slug": "apple-releases-homeview-27-2-2-update-4abbf1de",
    "title": "Apple Releases HomeView 27.2.2 Update",
    "summary": "Apple has released HomeView Software version 27.2.2 (24V560) to its users, addressing minor bugs. The update is available for download, though specific changes or security fixes are not detailed in the release notes. Users should download and install the update to maintain compatibility, ensure device stability, and receive any undisclosed improvements.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261202a/",
    "publishedAt": "2026-12-02T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-homeview-27-2-2-update",
      "article-4abbf1de",
      "4abbf1de",
      "apple-releases-homeview-27-2-2-update-288ab0"
    ]
  },
  {
    "slug": "chrome-160-promoted-to-beta-channel-36e7f149",
    "title": "Chrome 160 Promoted to Beta Channel",
    "summary": "Google Chrome has promoted version 160 to the Beta channel for Windows, macOS, and Linux platforms. The update includes performance and stability improvements alongside new features, with a partial list of changes available in the Git log. Users can switch channels via the Chrome Release Team instructions and report issues through the community help forum.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-desktop-update.html",
    "publishedAt": "2026-12-02T17:58:32.968Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-160-promoted-to-beta-channel",
      "article-36e7f149",
      "36e7f149",
      "chrome-160-promoted-to-beta-channel-76cef1"
    ]
  },
  {
    "slug": "feds-ai-firms-disclosed-recent-discoveries-on-cryp-f7427361",
    "title": "Feds: AI firms disclosed ‘recent discoveries’ on cryptography; NSA wants quicker switch to quantum resistance",
    "summary": "In a joint statement, the NSA, CISA and the Office of the National Cyber Director said multiple AI companies had disclosed discoveries \"that impact the security of some cryptographic systems currently in use.\"",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/cisa-oncd-nsa-cryptography-warnings-quantum-resistance-guidance",
    "publishedAt": "2026-12-02T17:55:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "feds-ai-firms-disclosed-recent-discoveries-on-cryp",
      "article-f7427361",
      "f7427361",
      "feds-ai-firms-disclosed-recent-discoveries-on-cryp-4406af",
      "feds-ai-firms-disclosed-recent-discoveries-on-cryptography-n"
    ]
  },
  {
    "slug": "nsa-urges-rapid-post-quantum-cryptography-adoption-d6ec50c2",
    "title": "NSA Urges Rapid Post-Quantum Cryptography Adoption",
    "summary": "The U.S. National Security Agency issued an advisory urging National Security System stakeholders to accelerate post-quantum cryptography adoption. The guidance recommends locating legacy cryptographic algorithms, updating network services and signing mechanisms, and isolating vulnerable equipment to mitigate quantum threats. Stakeholders should conduct risk assessments, replace vulnerable protocols, and coordinate with vendors to deploy PQC-compatible solutions.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nsa-post-quantum-cryptography/",
    "publishedAt": "2026-12-02T17:40:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nsa-urges-rapid-post-quantum-cryptography-adoption",
      "article-d6ec50c2",
      "d6ec50c2",
      "nsa-urges-rapid-post-quantum-cryptography-adoption-771726"
    ]
  },
  {
    "slug": "ai-agents-drive-shift-to-checkpoint-web-4169ac32",
    "title": "AI Agents Drive Shift to Checkpoint Web",
    "summary": "AI agents and automated traffic are reshaping the open web, prompting platforms to implement identity verification checkpoints. Token Security reports that the emerging checkpoint web requires AI agents to possess distinct identities, permissions, and accountability to protect services from abuse. Organizations should adopt identity-and-access-management controls, enforce verification protocols, and monitor agent behavior to maintain service integrity.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ai-agents-are-turning-the-open-web-into-a-checkpoint-web/",
    "publishedAt": "2026-12-02T17:18:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-drive-shift-to-checkpoint-web",
      "article-4169ac32",
      "4169ac32",
      "ai-agents-drive-shift-to-checkpoint-web-6e7dce"
    ]
  },
  {
    "slug": "android-17-adds-wi-fi-and-usb-safeguards-8016cc00",
    "title": "Android 17 Adds Wi-Fi and USB Safeguards",
    "summary": "Google rolled out Android 17 updates adding controls to stop phones from auto-joining unsecured Wi-Fi and block new USB data connections while locked. The safeguards mitigate credential theft and data exfiltration by limiting network and peripheral access on unattended devices. Users receive the update via Android OTA; administrators should enable the new Expert features in Advanced Protection settings.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/android-17-security-updates/",
    "publishedAt": "2026-12-02T17:04:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "android-17-adds-wi-fi-and-usb-safeguards",
      "article-8016cc00",
      "8016cc00",
      "android-17-adds-wi-fi-and-usb-safeguards-418ff4"
    ]
  },
  {
    "slug": "django4shell-high-severity-flaw-could-let-hackers-542be62a",
    "title": "Django4Shell High-Severity Flaw Could Let Hackers Execute Malicious Code on Web Servers",
    "summary": "Django released security updates on December 2, 2026, to fix a high-severity flaw that could let attackers run malicious code on web servers using the Python framework. The vulnerability, known as Django4Shell and tracked as CVE-2026-124827, affects GeoDjango, the part of Django that handles geographic data.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/django4shell-vulnerability/",
    "publishedAt": "2026-12-02T16:52:03.000Z",
    "cves": [
      "CVE-2026-124827"
    ],
    "additionalSources": [],
    "aliases": [
      "django4shell-high-severity-flaw-could-let-hackers",
      "article-542be62a",
      "542be62a",
      "django4shell-high-severity-flaw-could-let-hackers-15340a",
      "django4shell-high-severity-flaw-could-let-hackers-execute-ma"
    ]
  },
  {
    "slug": "advantech-wise-6610-vulnerability-affects-pre-1-2-9e41ec2b",
    "title": "Advantech WISE-6610 Vulnerability Affects Pre-1.2.6 Models",
    "summary": "A vulnerability in Advantech WISE-6610 devices running firmware earlier than 1.2.6 permits potential exploitation. The flaw allows unauthorized configuration changes and could cause denial of service or data exposure; no public exploit yet. Advantech advises updating to firmware 1.2.6 or later and reviewing advisory links for patch guidance in the advisory.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/control-systems-advantech-security-advisory-av26-1221",
    "publishedAt": "2026-12-02T16:37:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "advantech-wise-6610-vulnerability-affects-pre-1-2",
      "article-9e41ec2b",
      "9e41ec2b",
      "advantech-wise-6610-vulnerability-affects-pre-1-2-d5e8ec",
      "advantech-wise-6610-vulnerability-affects-pre-1-2-6-models"
    ]
  },
  {
    "slug": "chrome-beta-160-released-for-ios-5a9652ad",
    "title": "Chrome Beta 160 Released for iOS",
    "summary": "Google released Chrome Beta 160 for iOS to a subset of users. The update includes a partial list of changes, focusing on stability and performance improvements, with no security vulnerabilities disclosed. Users can install the update via the App Store within the next few days; bug reports should be filed through the Chrome bug tracker.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-ios-update.html",
    "publishedAt": "2026-12-02T16:13:32.789Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-beta-160-released-for-ios",
      "article-5a9652ad",
      "5a9652ad",
      "chrome-beta-160-released-for-ios-35ffcb"
    ]
  },
  {
    "slug": "pcloud-password-vaults-exposed-to-hackers-2c00f6a4",
    "title": "pCloud Password Vaults Exposed to Hackers",
    "summary": "pCloud Pass users discovered that encrypted copies of their password vaults were exfiltrated during a recent cyberattack. The breach involved unauthorized access to encrypted data stored in cloud vaults; the encryption keys remained uncompromised. pCloud advises users to change passwords, enable two-factor authentication, and monitor account activity for suspicious behavior.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/pcloud-confirms-hackers-accessed-encrypted-password-vaults/",
    "publishedAt": "2026-12-02T16:06:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pcloud-password-vaults-exposed-to-hackers",
      "article-2c00f6a4",
      "2c00f6a4",
      "pcloud-password-vaults-exposed-to-hackers-5b2ec9"
    ]
  },
  {
    "slug": "node-js-issues-security-alert-over-high-severity-f-9a12d9a2",
    "title": "Node.js Issues Security Alert Over High-Severity Flaws Affecting Three Major Versions",
    "summary": "The Node.js project has issued a security alert for its 26.x, 24.x, and 22.x release lines. Maintainers plan to publish updates on or shortly after Wednesday, December 9, 2026. The advance security notice, updated December 2, says the highest severity rating is High for each of the three lines.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/node-js-issues-security-alert/",
    "publishedAt": "2026-12-02T15:56:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "node-js-issues-security-alert-over-high-severity-f",
      "article-9a12d9a2",
      "9a12d9a2",
      "node-js-issues-security-alert-over-high-severity-f-5c46ae",
      "node-js-issues-security-alert-over-high-severity-flaws-affec"
    ]
  },
  {
    "slug": "russian-hackers-target-kyiv-power-utility-site-03ab58f0",
    "title": "Russian Hackers Target Kyiv Power Utility Site",
    "summary": "Russian threat actors launched a cyberattack against the website of Kyiv’s electricity distribution company during ongoing power outages. The attack aimed to disrupt online services used by residents to navigate outages, potentially compromising service availability and user trust. Security teams should monitor web traffic, apply web application firewall rules, and coordinate with local authorities to mitigate further disruptions.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/russia-kyiv-cyberattack-electricity",
    "publishedAt": "2026-12-02T15:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "russian-hackers-target-kyiv-power-utility-site",
      "article-03ab58f0",
      "03ab58f0",
      "russian-hackers-target-kyiv-power-utility-site-1f2a28"
    ]
  },
  {
    "slug": "django-advises-patch-for-multiple-vulnerabilities-1bf4cdb8",
    "title": "Django Advises Patch for Multiple Vulnerabilities",
    "summary": "Django has disclosed multiple vulnerabilities affecting versions before 5.2.20, 6.0.11, and 6.1.4, exploitable through crafted HTTP requests. The flaws lack public CVE IDs but could enable unauthorized code execution or data leakage, though no active exploitation has been observed. Security releases 5.2.20, 6.0.11, and 6.1.4 are available; administrators should apply them promptly to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/django-security-advisory-av26-1219",
    "publishedAt": "2026-12-02T15:36:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "django-advises-patch-for-multiple-vulnerabilities",
      "article-1bf4cdb8",
      "1bf4cdb8",
      "django-advises-patch-for-multiple-vulnerabilities-5c0fc3"
    ]
  },
  {
    "slug": "google-fixes-android-video-decoder-and-ims-flaws-t-20224f0f",
    "title": "Google Fixes Android Video Decoder and IMS Flaws That Could Allow RCE Without User Interaction",
    "summary": "Three security flaws fixed in Android 17 QPR2 could let an attacker run code on a device without any action from its user, according to the CVE descriptions Google wrote for them. They sit among 85 flaws the company disclosed yesterday in the quarterly release's security notes, and a device is protected once it runs QPR2 with a security patch level of 2026-12-01 or later.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/google-fixes-android-video-decoder-and.html",
    "publishedAt": "2026-12-02T15:30:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-fixes-android-video-decoder-and-ims-flaws-t",
      "article-20224f0f",
      "20224f0f",
      "google-fixes-android-video-decoder-and-ims-flaws-t-31cd49",
      "google-fixes-android-video-decoder-and-ims-flaws-that-could-"
    ]
  },
  {
    "slug": "idscan-net-breach-spurs-legislative-scrutiny-1c9cce4e",
    "title": "IDScan.net Breach Spurs Legislative Scrutiny",
    "summary": "IDScan.net exposed digital scans of over 153 million U.S. and Canadian driver licenses, prompting congressional scrutiny of ID verification firms. The breach reveals industry gaps in image handling and retention, with many vendors lacking public disclosures and delegating policy decisions to customers. Regulators urge mandatory security controls and transparent data practices; firms must strengthen privacy safeguards to prevent similar exposures.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Krebs on Security",
    "sourceUrl": "https://krebsonsecurity.com/2026/12/lawmakers-probe-data-security-at-id-verification-firms/",
    "publishedAt": "2026-12-02T15:17:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "idscan-net-breach-spurs-legislative-scrutiny",
      "article-1c9cce4e",
      "1c9cce4e",
      "idscan-net-breach-spurs-legislative-scrutiny-2a59a9"
    ]
  },
  {
    "slug": "ai-powered-rat-targets-scada-systems-with-ransomwa-871037a7",
    "title": "AI-Powered RAT Targets SCADA Systems with Ransomware",
    "summary": "Neural Override is an AI-driven Windows RAT that uses Telegram to launch ransomware, DDoS, credential theft, and SCADA commands. It employs machine-learning models to autonomously plan attacks, allowing it to adapt tactics and target industrial control systems. Defenders should block Telegram command channels, monitor for anomalous traffic, and use endpoint detection to isolate Neural Override activity.",
    "category": "Ransomware",
    "severity": "MEDIUM",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/neural-override-ai-telegram-rat/",
    "publishedAt": "2026-12-02T15:00:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-powered-rat-targets-scada-systems-with-ransomwa",
      "article-871037a7",
      "871037a7",
      "ai-powered-rat-targets-scada-systems-with-ransomwa-50e46c",
      "ai-powered-rat-targets-scada-systems-with-ransomware"
    ]
  },
  {
    "slug": "hpe-cop-vulnerabilities-expose-remote-code-executi-912eee3d",
    "title": "HPE COP Vulnerabilities Expose Remote Code Execution Risk",
    "summary": "Hewlett Packard Enterprise's Central On-Premises (COP) appliance is affected by critical vulnerabilities that allow attackers to gain full control of the device. The flaws, including a hard-coded credential flaw and malformed packet handling, enable remote code execution and unauthorized data access. Administrators should immediately apply the released patches, verify firmware integrity, and review HPE's security bulletin for detailed remediation steps.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hpe-patches-two-100-rated-flaws-that.html",
    "publishedAt": "2026-12-02T14:57:04.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Canadian Centre for Cyber Security",
        "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/hpe-security-advisory-av26-1220"
      }
    ],
    "aliases": [
      "hpe-cop-vulnerabilities-expose-remote-code-executi",
      "article-912eee3d",
      "912eee3d",
      "hpe-cop-vulnerabilities-expose-remote-code-executi-17caae",
      "hpe-cop-vulnerabilities-expose-remote-code-execution-risk"
    ]
  },
  {
    "slug": "mcp-oauth-flaws-could-let-hackers-hijack-ai-connec-df4c2fe4",
    "title": "MCP OAuth Flaws Could Let Hackers Hijack AI-Connected Accounts With One Click",
    "summary": "Security flaws in three major online services could have let attackers gain access to AI-connected accounts after a signed-in user clicked a single malicious link. The findings cover a cloud collaboration platform, a social network’s advertising tools, and an online payments provider’s merchant tools.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/mcp-oauth-flaws/",
    "publishedAt": "2026-12-02T14:52:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mcp-oauth-flaws-could-let-hackers-hijack-ai-connec",
      "article-df4c2fe4",
      "df4c2fe4",
      "mcp-oauth-flaws-could-let-hackers-hijack-ai-connec-1798a0",
      "mcp-oauth-flaws-could-let-hackers-hijack-ai-connected-accoun"
    ]
  },
  {
    "slug": "artex-prompt-injection-enables-shell-commands-1c242cd3",
    "title": "Artex Prompt Injection Enables Shell Commands",
    "summary": "A prompt-injection flaw in Artex’s AI penetration testing tool lets attackers embed malicious instructions on a website, enabling shell command execution. The issue stems from inadequate sanitization of user-supplied prompts, potentially allowing remote code execution on the host running the tool. No vendor patch is available; users should disable the tool or apply a fix when released to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/artex-flaw-turns-websites-platforms-attacker-commands",
    "publishedAt": "2026-12-02T14:46:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artex-prompt-injection-enables-shell-commands",
      "article-1c242cd3",
      "1c242cd3",
      "artex-prompt-injection-enables-shell-commands-3dd7ae"
    ]
  },
  {
    "slug": "usn-9415-1-gpgme-vulnerability-457c246e",
    "title": "USN-9415-1: GPGME vulnerability",
    "summary": "Johan Carlsson discovered that GPGME incorrectly handled memory reallocation when reading status and colon-delimited lines. An attacker could possibly use this issue to cause applications using GPGME to crash, resulting in a denial of service, or execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9415-1",
    "publishedAt": "2026-12-02T14:44:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9415-1-gpgme-vulnerability",
      "article-457c246e",
      "457c246e",
      "usn-9415-1-gpgme-vulnerability-7e50d6"
    ]
  },
  {
    "slug": "whatsapp-logs-out-iphones-on-outdated-ios-df6b0253",
    "title": "WhatsApp Logs Out iPhones on Outdated iOS",
    "summary": "WhatsApp warned that opening an infected website can compromise iPhones on older iOS versions without app downloads or extra clicks. The flaw in legacy iOS allows remote code execution via web content, forcing account logout and requiring an OS update. WhatsApp is applying mitigations; users on vulnerable iOS should update to the latest release and monitor for forced logouts.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/whatsapp-ios-update-iphone-malware/",
    "publishedAt": "2026-12-02T14:42:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "whatsapp-logs-out-iphones-on-outdated-ios",
      "article-df6b0253",
      "df6b0253",
      "whatsapp-logs-out-iphones-on-outdated-ios-39098c"
    ]
  },
  {
    "slug": "rival-security-launches-with-10m-pay-for-results-m-bab8cf87",
    "title": "Rival Security Launches with $10M Pay-for-Results Model",
    "summary": "Rival Security, a stealth-born startup, has secured $10 million in funding and introduced a pay-for-results pricing model. The company deploys over 100 AI agents to automate cybersecurity tasks, promising cost efficiency by charging only for successful outcomes. The announcement positions Rival Security among emerging AI-driven security firms, though no product release or patch is currently available.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/rival-security-launches-with-10-million-and-a-pay-for-results-pricing-model/",
    "publishedAt": "2026-12-02T14:40:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rival-security-launches-with-10m-pay-for-results-m",
      "article-bab8cf87",
      "bab8cf87",
      "rival-security-launches-with-10m-pay-for-results-m-74d428",
      "rival-security-launches-with-10m-pay-for-results-model"
    ]
  },
  {
    "slug": "google-gemini-cli-vulnerability-enables-remote-com-4e3582a6",
    "title": "Google Gemini CLI Vulnerability Enables Remote Command Execution",
    "summary": "A critical flaw in Google Gemini CLI’s legacy GitHub Actions workflows lets unauthenticated attackers run arbitrary commands and read files via crafted issue text. Tracked as CVE-2026-85259, the vulnerability bypasses validation in the run-gemini-cli action, enabling remote code execution without login.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/gemini-cli-security-flaw/",
    "publishedAt": "2026-12-02T14:34:46.000Z",
    "cves": [
      "CVE-2026-85259"
    ],
    "additionalSources": [],
    "aliases": [
      "google-gemini-cli-vulnerability-enables-remote-com",
      "article-4e3582a6",
      "4e3582a6",
      "google-gemini-cli-vulnerability-enables-remote-com-5f9d2b",
      "google-gemini-cli-vulnerability-enables-remote-command-execu"
    ]
  },
  {
    "slug": "mint-security-secures-35m-funding-for-ai-agent-pla-02642787",
    "title": "Mint Security Secures $35M Funding for AI Agent Platform",
    "summary": "Mint Security, a stealth-born startup, has raised $35 million to develop a unified platform securing AI agents across enterprise environments. The platform aims to provide centralized governance, monitoring, and threat detection for AI workloads, addressing emerging security gaps in automated systems. No product release or patch is announced yet, but the funding signals growing investor interest in AI security solutions.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/mint-security-emerges-from-stealth-with-35-million-in-funding/",
    "publishedAt": "2026-12-02T14:24:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mint-security-secures-35m-funding-for-ai-agent-pla",
      "article-02642787",
      "02642787",
      "mint-security-secures-35m-funding-for-ai-agent-pla-38dbee",
      "mint-security-secures-35m-funding-for-ai-agent-platform"
    ]
  },
  {
    "slug": "uk-institute-finds-ai-models-solve-cyber-challenge-8b1dda10",
    "title": "UK Institute Finds AI Models Solve Cyber Challenges",
    "summary": "Britain’s AI Security Institute evaluated OpenAI's GPT-6 Astra and GPT-6.2 Astra models within its cyber range. Both models successfully solved the challenge in every completed run, indicating increased capability of AI in adversarial scenarios. The findings suggest that AI systems can now consistently navigate complex security exercises, raising concerns for defensive preparedness.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/uk-aisi-security-tests-openai-gpt6-astra-gpt6-2-astra",
    "publishedAt": "2026-12-02T14:02:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-institute-finds-ai-models-solve-cyber-challenge",
      "article-8b1dda10",
      "8b1dda10",
      "uk-institute-finds-ai-models-solve-cyber-challenge-743b6f",
      "uk-institute-finds-ai-models-solve-cyber-challenges"
    ]
  },
  {
    "slug": "ciso-salary-report-shows-company-size-trumps-ai-3aaa93b3",
    "title": "CISO Salary Report Shows Company Size Trumps AI",
    "summary": "The 2026 CISO Salary Report indicates that company size has a stronger influence on compensation than AI responsibilities. Only 30% of routine pay increases exceeded 5%, while CISO roles with broader AI duties were more likely to receive double-digit raises. The report highlights that larger organizations prioritize strategic leadership over AI specialization when determining CISO compensation.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/2026-ciso-salary-report-company-size-matters-more-than-ai/",
    "publishedAt": "2026-12-02T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ciso-salary-report-shows-company-size-trumps-ai",
      "article-3aaa93b3",
      "3aaa93b3",
      "ciso-salary-report-shows-company-size-trumps-ai-381798"
    ]
  },
  {
    "slug": "stolen-ad-rms-key-enables-cross-trust-identity-for-b91386db",
    "title": "Stolen AD RMS Key Enables Cross-Trust Identity Forgery",
    "summary": "A stolen AD RMS licensor private key lets attackers forge identities across a trust, granting unauthorized document access. The flaw signs tokens with the compromised key, bypassing certificate validation and enabling read access to content never encrypted with that key. Microsoft recommends rotating AD RMS licensor keys, revoking compromised certificates, and installing the latest security updates to halt identity forgery.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/ad-rms-the-forgery-crosses-the-trust",
    "publishedAt": "2026-12-02T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "stolen-ad-rms-key-enables-cross-trust-identity-for",
      "article-b91386db",
      "b91386db",
      "stolen-ad-rms-key-enables-cross-trust-identity-for-75f971",
      "stolen-ad-rms-key-enables-cross-trust-identity-forgery"
    ]
  },
  {
    "slug": "varlock-joins-cloudflare-to-secure-environment-var-986cb7f8",
    "title": "Varlock Joins Cloudflare to Secure Environment Variables",
    "summary": "Varlock has joined Cloudflare to introduce structured schema validation and security guardrails for environment variables. The collaboration aims to develop open standards that protect secrets across local development, production, and AI workflows. Organizations should adopt Varlock’s validation tools to enforce consistent secret handling and reduce exposure risks across all environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/varlock-joins-cloudflare/",
    "publishedAt": "2026-12-02T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "varlock-joins-cloudflare-to-secure-environment-var",
      "article-986cb7f8",
      "986cb7f8",
      "varlock-joins-cloudflare-to-secure-environment-var-1e49a0",
      "varlock-joins-cloudflare-to-secure-environment-variables"
    ]
  },
  {
    "slug": "chrome-158-patches-229-vulnerabilities-14-critical-65225e34",
    "title": "Chrome 158 Patches 229 Vulnerabilities, 14 Critical",
    "summary": "Google Chrome version 158 addresses 229 vulnerabilities, fixing 101 use-after-free bugs, including 14 rated critical. The update mitigates remote code execution and privilege escalation risks that could arise from these memory-corruption flaws. Security teams should apply the patch immediately to eliminate the exposed vulnerabilities and protect user data in enterprise environments.",
    "category": "General",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/chrome-158-update-patches-229-vulnerabilities/",
    "publishedAt": "2026-12-02T13:59:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-158-patches-229-vulnerabilities-14-critical",
      "article-65225e34",
      "65225e34",
      "chrome-158-patches-229-vulnerabilities-14-critical-69696e"
    ]
  },
  {
    "slug": "usn-9414-1-freerdp-vulnerabilities-cc00b666",
    "title": "USN-9414-1: FreeRDP vulnerabilities",
    "summary": "It was discovered that FreeRDP contained multiple security issues. An attacker could possibly use these issues to obtain sensitive information, cause FreeRDP to crash, resulting in a denial of service, or execute arbitrary code.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9414-1",
    "publishedAt": "2026-12-02T13:57:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9414-1-freerdp-vulnerabilities",
      "article-cc00b666",
      "cc00b666",
      "usn-9414-1-freerdp-vulnerabilities-7e50da"
    ]
  },
  {
    "slug": "wardenstealer-steals-chatgpt-and-claude-tokens-0d511eb0",
    "title": "WardenStealer Steals ChatGPT and Claude Tokens",
    "summary": "WardenStealer, a Rust-written Windows stealer, harvests login tokens, session cookies, and API keys for ChatGPT, Claude, and other AI services. Stolen credentials let attackers access paid AI accounts without passwords, and underground markets sell discounted subscriptions and API credits. Mitigation requires MFA, key rotation, and monitoring for anomalous token activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/wardenstealer-malware/",
    "publishedAt": "2026-12-02T13:48:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wardenstealer-steals-chatgpt-and-claude-tokens",
      "article-0d511eb0",
      "0d511eb0",
      "wardenstealer-steals-chatgpt-and-claude-tokens-5ac1bc"
    ]
  },
  {
    "slug": "google-introduces-new-android-protection-to-stop-h-1a18f69b",
    "title": "Google Introduces New Android Protection to Stop Hackers From Exploiting Phone Calls",
    "summary": "Google is adding a new safeguard to Android 17 that blocks access to Developer options during calls with unknown contacts. Announced on December 1 as part of the December 2026 Android update. The change targets phone scams in which callers pressure people to change sensitive settings.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/google-introduces-new-android-protection/",
    "publishedAt": "2026-12-02T13:45:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-introduces-new-android-protection-to-stop-h",
      "article-1a18f69b",
      "1a18f69b",
      "google-introduces-new-android-protection-to-stop-h-298619",
      "google-introduces-new-android-protection-to-stop-hackers-fro"
    ]
  },
  {
    "slug": "chrome-update-fixes-21-critical-vulnerabilities-16269a97",
    "title": "Chrome Update Fixes 21 Critical Vulnerabilities",
    "summary": "Google Chrome’s latest update addresses 229 security flaws, including 21 rated critical vulnerabilities. These critical issues span multiple components, potentially allowing attackers to execute arbitrary code or elevate privileges across affected browsers. Users should install the Chrome update immediately; Google recommends verifying the update version and monitoring for any anomalous behavior.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/21-critical-vulnerabilities-in-the-latest-chrome-update",
    "publishedAt": "2026-12-02T13:30:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-update-fixes-21-critical-vulnerabilities",
      "article-16269a97",
      "16269a97",
      "chrome-update-fixes-21-critical-vulnerabilities-2cffd4"
    ]
  },
  {
    "slug": "django-geodjango-rce-flaw-cve-2026-124827-fixed-c0467d0c",
    "title": "Django GeoDjango RCE Flaw CVE-2026-124827 Fixed",
    "summary": "A critical remote code execution flaw in Django's GeoDjango form validation, CVE-2026-124827, permits arbitrary code execution. The flaw, rated CVSS 9.0, results from improper input handling and the initial patch was incomplete, leaving some releases exposed. Django released versions 6.1.4, 6.0.11, and 5.2.20 to fix the issue; users should upgrade immediately.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-django4shell-vulnerability-enables.html",
    "publishedAt": "2026-12-02T13:30:23.000Z",
    "cves": [
      "CVE-2026-124827"
    ],
    "additionalSources": [],
    "aliases": [
      "django-geodjango-rce-flaw-cve-2026-124827-fixed",
      "article-c0467d0c",
      "c0467d0c",
      "django-geodjango-rce-flaw-cve-2026-124827-fixed-25c4cc"
    ]
  },
  {
    "slug": "pavokwiloader-hijacks-browsers-to-steal-credential-b521d13f",
    "title": "PavokwiLoader Hijacks Browsers to Steal Credentials",
    "summary": "PavokwiLoader, a Windows malware loader, enables attackers to control browsers on a hidden desktop, facilitating remote manipulation. The loader also deploys an infostealer that harvests saved passwords, session cookies, and cryptocurrency wallet data. Security teams should detect and remove PavokwiLoader, apply endpoint protection, and monitor browser activity for anomalous behavior.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/pavokwiloader-malware/",
    "publishedAt": "2026-12-02T13:16:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pavokwiloader-hijacks-browsers-to-steal-credential",
      "article-b521d13f",
      "b521d13f",
      "pavokwiloader-hijacks-browsers-to-steal-credential-7619fd",
      "pavokwiloader-hijacks-browsers-to-steal-credentials"
    ]
  },
  {
    "slug": "chrome-beta-160-released-for-android-711568f5",
    "title": "Chrome Beta 160 Released for Android",
    "summary": "Google released Chrome Beta 160 (160.0.8195.6) for Android, adding new features and web platform updates. The update includes changes logged in the Chromium repository, with details available on the Chromium blog and web platform documentation. Users can download the beta via Google Play, and bug reports should be filed through the Chrome Release Team channels.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-android-update.html",
    "publishedAt": "2026-12-02T13:13:32.047Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-beta-160-released-for-android",
      "article-711568f5",
      "711568f5",
      "chrome-beta-160-released-for-android-2d59b3"
    ]
  },
  {
    "slug": "proliance-surgeons-omni-insurance-breaches-exceed-9d59a872",
    "title": "Proliance Surgeons, Omni Insurance Breaches Exceed 3 Million",
    "summary": "Proliance Surgeons and Omni Insurance suffered separate data breaches, compromising 1.69 million and 1.49 million records respectively. The Proliance breach was claimed by Payouts King, while the Omni incident remains unassigned to a known threat actor. Affected organizations should conduct forensic investigations, notify impacted individuals, and enforce multi-factor authentication to mitigate further exposure.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/proliance-surgeons-omni-insurance-data-breaches-each-affect-over-1-million/",
    "publishedAt": "2026-12-02T13:11:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "proliance-surgeons-omni-insurance-breaches-exceed",
      "article-9d59a872",
      "9d59a872",
      "proliance-surgeons-omni-insurance-breaches-exceed-492b3f",
      "proliance-surgeons-omni-insurance-breaches-exceed-3-million"
    ]
  },
  {
    "slug": "whatsapp-blocks-logins-on-outdated-iphones-to-coun-d599d574",
    "title": "WhatsApp Blocks Logins on Outdated iPhones to Counter Malware Exploiting Legacy iOS",
    "summary": "WhatsApp has blocked logins on iPhones running outdated iOS versions to protect users from malware that exploits legacy operating systems. The malware, which targets unpatched iOS vulnerabilities, could compromise device security and data integrity if left unchecked. Users must update to the latest iOS release to regain WhatsApp access and prevent service disruption.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/mobile/2026/12/whatsapp-will-block-vulnerable-iphones-unless-you-update-ios",
    "publishedAt": "2026-12-02T13:06:44.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/whatsapp-blocks-logins-on-iphones-running-older-ios-versions/"
      }
    ],
    "aliases": [
      "whatsapp-blocks-logins-on-outdated-iphones-to-coun",
      "article-d599d574",
      "d599d574",
      "whatsapp-blocks-logins-on-outdated-iphones-to-coun-1f5edb",
      "whatsapp-blocks-logins-on-outdated-iphones-to-counter-malwar"
    ]
  },
  {
    "slug": "novee-infrastructure-pentesting-maps-whether-an-at-4e883016",
    "title": "Novee infrastructure pentesting maps whether an attacker can reach your crown jewels",
    "summary": "Novee has launched Infrastructure Pentesting in early access, extending its proven offensive AI capabilities to internal networks and Active Directory. Starting from an assumed breach, it proves how far attackers could get, what privileges they could gain, and which critical systems they could reach. The weaknesses the agent hunts often carry no CVE, the public identifier assigned to a known software flaw.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/novee-infrastructure-pentesting/",
    "publishedAt": "2026-12-02T13:00:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "novee-infrastructure-pentesting-maps-whether-an-at",
      "article-4e883016",
      "4e883016",
      "novee-infrastructure-pentesting-maps-whether-an-at-689d34",
      "novee-infrastructure-pentesting-maps-whether-an-attacker-can"
    ]
  },
  {
    "slug": "wiz-launches-saas-security-graph-ccc862eb",
    "title": "Wiz Launches SaaS Security Graph",
    "summary": "Wiz introduced a Security Graph that integrates SaaS platforms with cloud environments to expose cross-domain risk. The graph maps AI agents and sensitive data flows, enabling teams to identify toxic combinations between SaaS services and on-prem or cloud infrastructure. Adoption requires connecting SaaS accounts to Wiz, after which the platform automatically discovers and visualizes inter-service dependencies.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/introducing-wiz-for-saas-security",
    "publishedAt": "2026-12-02T13:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-launches-saas-security-graph",
      "article-ccc862eb",
      "ccc862eb",
      "wiz-launches-saas-security-graph-2561fd"
    ]
  },
  {
    "slug": "openssl-4-1-1-addresses-security-flaws-that-could-d924d795",
    "title": "OpenSSL 4.1.1 Addresses Security Flaws That Could Crash Servers and Expose Data",
    "summary": "The OpenSSL Project released OpenSSL 4.1.1 on December 1, 2026, with fixes for 16 listed vulnerabilities. The release notes list Moderate as the highest severity. Several flaws can make servers run out of memory or cause applications to crash.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/openssl-4-1-1-addresses-security-flaws/",
    "publishedAt": "2026-12-02T12:47:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openssl-4-1-1-addresses-security-flaws-that-could",
      "article-d924d795",
      "d924d795",
      "openssl-4-1-1-addresses-security-flaws-that-could-f150bc",
      "openssl-4-1-1-addresses-security-flaws-that-could-crash-serv"
    ]
  },
  {
    "slug": "hpe-enhances-sovereign-cloud-recovery-with-cyber-v-499799a3",
    "title": "HPE Enhances Sovereign Cloud Recovery with Cyber Vault",
    "summary": "HPE introduced sovereign cloud features that give regulated enterprises and government agencies tighter control over workload placement, infrastructure, and data resiliency. The cyber vault and threat detection tools let organizations modernize infrastructure, deliver services within geographic boundaries, and manage spending across public and on-premises clouds. Sovereignty is enforced throughout a workload’s lifecycle, controlling access, telemetry location, and critical service restoration.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/hpe-sovereign-cloud-capabilities/",
    "publishedAt": "2026-12-02T12:46:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hpe-enhances-sovereign-cloud-recovery-with-cyber-v",
      "article-499799a3",
      "499799a3",
      "hpe-enhances-sovereign-cloud-recovery-with-cyber-v-56be05",
      "hpe-enhances-sovereign-cloud-recovery-with-cyber-vault"
    ]
  },
  {
    "slug": "ai-models-crack-aisi-s-hardened-cyber-range-ncsc-u-006a5d5f",
    "title": "AI models crack AISI’s hardened cyber range, NCSC urges orgs to revisit risk assessments",
    "summary": "Two OpenAI models autonomously compromised Zero Energy, a hardened simulated enterprise network with no planted attack path, the UK AI Security Institute (AISI) revealed on Tuesday. Both GPT-6.2 Astra and GPT-6 Astra - two general-purpose large language models - solved the range in every completed run, while the older GPT-5.6 Sol failed every time.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/ai-models-crack-aisis-hardened-cyber-range/",
    "publishedAt": "2026-12-02T12:31:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-models-crack-aisi-s-hardened-cyber-range-ncsc-u",
      "article-006a5d5f",
      "006a5d5f",
      "ai-models-crack-aisi-s-hardened-cyber-range-ncsc-u-6b81b9",
      "ai-models-crack-aisi-s-hardened-cyber-range-ncsc-urges-orgs-"
    ]
  },
  {
    "slug": "oscilar-launches-ai-agent-detection-for-real-time-f9c73ccc",
    "title": "Oscilar Launches AI Agent Detection for Real-Time Risk",
    "summary": "Oscilar introduced Agentic Intelligence, a product family that supports Know Your Agent practices in financial risk management. Its first capability detects AI agents in web sessions, even those that do not self-identify, and feeds signals into real-time risk decisions. Institutions can then apply their own risk policies to respond to detected agent activity.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/oscilar-agentic-intelligence/",
    "publishedAt": "2026-12-02T12:27:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "oscilar-launches-ai-agent-detection-for-real-time",
      "article-f9c73ccc",
      "f9c73ccc",
      "oscilar-launches-ai-agent-detection-for-real-time-7b4fd7",
      "oscilar-launches-ai-agent-detection-for-real-time-risk"
    ]
  },
  {
    "slug": "anaconda-vulnerability-remediation-tests-python-se-e003bfae",
    "title": "Anaconda Vulnerability Remediation tests Python security fixes in customer environments",
    "summary": "Anaconda has announced Anaconda Vulnerability Remediation, an on-demand, expert-backed service that helps enterprises patch and fix bespoke vulnerabilities in the Python package versions they use, including dependencies and non-Python code they contain. Combining expert human review with AI-powered automation, Anaconda delivers fixes tested against the customer’s own environment and compatibility requirements, so teams can close security gaps while keeping production workloads running.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/anaconda-vulnerability-remediation/",
    "publishedAt": "2026-12-02T12:17:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "anaconda-vulnerability-remediation-tests-python-se",
      "article-e003bfae",
      "e003bfae",
      "anaconda-vulnerability-remediation-tests-python-se-379831",
      "anaconda-vulnerability-remediation-tests-python-security-fix"
    ]
  },
  {
    "slug": "comet-ai-browser-shares-private-searches-fb3669ff",
    "title": "Comet AI Browser Shares Private Searches",
    "summary": "A lawsuit claims the Comet AI browser sent users' private searches to Perplexity, including adult, medical, and legal content, even with history disabled. The allegation indicates the browser failed to isolate user data, potentially exposing sensitive information to a third-party service without consent. Comet has not yet responded, underscoring the importance of privacy-by-design controls in AI-powered browsers.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/privacy/2026/12/comet-users-say-their-private-searches-went-to-perplexity-anyway",
    "publishedAt": "2026-12-02T12:08:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "comet-ai-browser-shares-private-searches",
      "article-fb3669ff",
      "fb3669ff",
      "comet-ai-browser-shares-private-searches-392fd2"
    ]
  },
  {
    "slug": "windows-server-ldap-signing-bypass-enables-ad-take-63fbe947",
    "title": "Windows Server LDAP Signing Bypass Enables AD Takeover",
    "summary": "A Windows Server LDAP signing bypass flaw allows unauthorized Active Directory changes even when domain controllers enforce signing. CVE-2026-70229 is a remote code execution vulnerability with a CVSS 8.1 score, enabling attackers to alter AD objects and seize control. Microsoft patched the flaw on October 13, 2026; apply the update immediately and verify LDAP signing enforcement.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/windows-server-ldap-signing-bypass-flaw/",
    "publishedAt": "2026-12-02T12:05:21.000Z",
    "cves": [
      "CVE-2026-70229"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-server-ldap-signing-bypass-enables-ad-take",
      "article-63fbe947",
      "63fbe947",
      "windows-server-ldap-signing-bypass-enables-ad-take-23ec1e",
      "windows-server-ldap-signing-bypass-enables-ad-takeover"
    ]
  },
  {
    "slug": "quantum-protocol-for-verifying-caller-location-deed6b19",
    "title": "Quantum Protocol for Verifying Caller Location",
    "summary": "A new quantum protocol lets verifiers confirm a caller’s location by sending random bits and entangled photons. The method uses non-duplicable quantum data that can only be fully recovered when both entangled particles are measured, blocking phishing impersonations. Implementing the scheme requires quantum hardware and secure photon links; no public patch is needed, but organizations should assess infrastructure readiness.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/location-detection-using-quantum-mechanics.html",
    "publishedAt": "2026-12-02T12:04:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "quantum-protocol-for-verifying-caller-location",
      "article-deed6b19",
      "deed6b19",
      "quantum-protocol-for-verifying-caller-location-53618f"
    ]
  },
  {
    "slug": "18-year-old-firmware-flaw-could-let-hackers-take-o-4e7380ab",
    "title": "18-Year-Old Firmware Flaw Could Let Hackers Take Over Servers Before Windows or Linux Starts",
    "summary": "A critical flaw in TianoCore EDK II, an open-source codebase used to build UEFI firmware, could let a remote attacker take control of a vulnerable server before Windows or Linux starts. The flaw, dubbed PXECUTE and tracked as CVE-2026-97631, carries a severity score of 9.5 out of 10.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/18-year-old-firmware-vulnerability/",
    "publishedAt": "2026-12-02T12:02:57.000Z",
    "cves": [
      "CVE-2026-97631"
    ],
    "additionalSources": [],
    "aliases": [
      "18-year-old-firmware-flaw-could-let-hackers-take-o",
      "article-4e7380ab",
      "4e7380ab",
      "18-year-old-firmware-flaw-could-let-hackers-take-o-163cb0",
      "18-year-old-firmware-flaw-could-let-hackers-take-over-server"
    ]
  },
  {
    "slug": "defense-critical-infrastructure-community-coordina-d9cce223",
    "title": "Defense Critical Infrastructure Community Coordination Guide",
    "summary": "This guide, developed by the U.S. Army, Cybersecurity and Infrastructure Security Agency (CISA) and federal partners, aims to improve coordination between installations, critical infrastructure owners and operators, local government, law enforcement, emergency responders, state officials and other partners.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/resources-tools/resources/defense-critical-infrastructure-community-coordination-guide",
    "publishedAt": "2026-12-02T12:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "defense-critical-infrastructure-community-coordina",
      "article-d9cce223",
      "d9cce223",
      "defense-critical-infrastructure-community-coordina-157dc1",
      "defense-critical-infrastructure-community-coordination-guide"
    ]
  },
  {
    "slug": "usn-9413-1-evolution-vulnerability-adfa0f13",
    "title": "USN-9413-1: Evolution vulnerability",
    "summary": "Hanno Böck and Marcus Brinkmann discovered that Evolution did not properly indicate the OpenPGP signature and encryption status of email messages that contained signed or encrypted parts or attachments. A remote attacker could possibly use this issue to spoof OpenPGP signatures, or make unencrypted email content appear to be encrypted.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9413-1",
    "publishedAt": "2026-12-02T11:49:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9413-1-evolution-vulnerability",
      "article-adfa0f13",
      "adfa0f13",
      "usn-9413-1-evolution-vulnerability-7e50de"
    ]
  },
  {
    "slug": "red-hat-issues-frr10-security-patch-e6c6a672",
    "title": "Red Hat Issues frr10 Security Patch",
    "summary": "Red Hat released a security update for the frr10 routing daemon on RHEL9, fixing multiple vulnerabilities. The advisory assigns an Important impact rating, with CVSS base scores linked via CVE references, indicating high-severity flaws that could enable remote code execution. The patch is available through standard RHEL9 repositories; administrators should apply it immediately to mitigate exploitation risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106714",
    "publishedAt": "2026-12-02T11:35:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-frr10-security-patch",
      "article-e6c6a672",
      "e6c6a672",
      "red-hat-issues-frr10-security-patch-2ee342"
    ]
  },
  {
    "slug": "canada-confirms-125-000-documents-stolen-in-breach-fe870f0e",
    "title": "Canada Confirms 125,000 Documents Stolen in Breach",
    "summary": "The Canadian government confirmed a breach that compromised approximately 125,000 documents, according to Foreign Affairs Minister Anita Anand. The leak exposed sensitive policy files and internal communications, potentially revealing strategic information and undermining national security. Authorities are investigating the source, and affected agencies should review access controls and conduct forensic analysis to assess damage.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/canada-confirms-government-data-stolen-in-cyberattack-as-carney-warns-of-ai-threat/",
    "publishedAt": "2026-12-02T11:33:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "canada-confirms-125-000-documents-stolen-in-breach",
      "article-fe870f0e",
      "fe870f0e",
      "canada-confirms-125-000-documents-stolen-in-breach-eca1b3"
    ]
  },
  {
    "slug": "hpe-issues-patch-for-hardcoded-credentials-in-cop-609e22c8",
    "title": "HPE Issues Patch for Hardcoded Credentials in COP",
    "summary": "Hewlett Packard Enterprise released updates for its Networking Central On-Premises (COP) platform, addressing 21 vulnerabilities, including two maximum-severity hardcoded credential flaws. The hardcoded credentials could allow attackers to gain privileged access without authentication, posing a significant risk to network management infrastructure. Administrators should apply the available COP updates immediately and review credential management policies to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hpe-warns-admins-of-networking-cop-hardcoded-credentials/",
    "publishedAt": "2026-12-02T11:31:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hpe-issues-patch-for-hardcoded-credentials-in-cop",
      "article-609e22c8",
      "609e22c8",
      "hpe-issues-patch-for-hardcoded-credentials-in-cop-34a109"
    ]
  },
  {
    "slug": "business-leaders-need-ai-security-questions-653b3692",
    "title": "Business Leaders Need AI Security Questions",
    "summary": "Business leaders often mandate AI tools without bottom-up input, creating gaps that shape security perceptions. The article highlights that HR, finance, legal, and business development teams must ask foundational security questions to mitigate risks associated with complex AI deployments. Organizations should integrate security reviews early in AI procurement and enforce cross-departmental oversight to prevent misaligned risk assessments.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/foundational-doesnt-mean-easy-security.html",
    "publishedAt": "2026-12-02T11:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "business-leaders-need-ai-security-questions",
      "article-653b3692",
      "653b3692",
      "business-leaders-need-ai-security-questions-6c04e3"
    ]
  },
  {
    "slug": "hackers-use-whatsapp-and-facebook-to-target-victim-78c78b5a",
    "title": "Hackers Use WhatsApp and Facebook to Target Victims With Powerful Windows Spyware",
    "summary": "Hackers used WhatsApp, Facebook Messenger, and email to target members of Azerbaijani civil society with custom Windows spyware. The operators sent links that appeared to lead to appeals about political prisoners or to project proposals.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-use-whatsapp-and-facebook/",
    "publishedAt": "2026-12-02T11:29:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-use-whatsapp-and-facebook-to-target-victim",
      "article-78c78b5a",
      "78c78b5a",
      "hackers-use-whatsapp-and-facebook-to-target-victim-2bd484",
      "hackers-use-whatsapp-and-facebook-to-target-victims-with-pow"
    ]
  },
  {
    "slug": "red-hat-issues-python3-security-patch-3c404751",
    "title": "Red Hat Issues python3 Security Patch",
    "summary": "Red Hat released a security update for the python3 interpreter on Red Hat Enterprise Linux 8, addressing multiple vulnerabilities. The advisory assigns an Important impact rating, with CVSS base scores linked via CVE references, indicating high-severity flaws that could enable remote code execution. The patch is available through standard RHEL8 repositories; administrators should apply it promptly to mitigate exploitation risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106698",
    "publishedAt": "2026-12-02T11:23:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-python3-security-patch",
      "article-3c404751",
      "3c404751",
      "red-hat-issues-python3-security-patch-2ee33f"
    ]
  },
  {
    "slug": "rhsa-2026-106710-moderate-clevis-security-update-b641a94b",
    "title": "RHSA-2026:106710: Moderate: clevis security update",
    "summary": "An update for clevis is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106710",
    "publishedAt": "2026-12-02T11:02:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106710-moderate-clevis-security-update",
      "article-b641a94b",
      "b641a94b",
      "rhsa-2026-106710-moderate-clevis-security-update-2ee342"
    ]
  },
  {
    "slug": "rhsa-2026-106715-important-frr-security-update-8c5ba95a",
    "title": "RHSA-2026:106715: Important: frr security update",
    "summary": "An update for frr is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106715",
    "publishedAt": "2026-12-02T10:59:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106715-important-frr-security-update",
      "article-8c5ba95a",
      "8c5ba95a",
      "rhsa-2026-106715-important-frr-security-update-2ee342"
    ]
  },
  {
    "slug": "rhsa-2026-106708-important-qt-security-update-cc84dfbb",
    "title": "RHSA-2026:106708: Important: qt security update",
    "summary": "An update for qt is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106708",
    "publishedAt": "2026-12-02T10:55:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106708-important-qt-security-update",
      "article-cc84dfbb",
      "cc84dfbb",
      "rhsa-2026-106708-important-qt-security-update-2ee342"
    ]
  },
  {
    "slug": "federal-agencies-targeted-by-ai-assisted-attacks-g-6fd68b3b",
    "title": "Federal Agencies Targeted by AI-Assisted Attacks, Guidance Issued",
    "summary": "CISA and FBI released guidance after federal agencies were targeted by AI-assisted attacks that accelerate attack speed and scale. The guidance warns that some AI frameworks do not adhere to rules of engagement, increasing the risk of widespread exploitation. Security teams should review the new recommendations and update defensive controls to mitigate AI-driven threat activity.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/federal-agencies-targeted-in-ai-assisted-attacks-as-cisa-fbi-release-guidance/",
    "publishedAt": "2026-12-02T10:55:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "federal-agencies-targeted-by-ai-assisted-attacks-g",
      "article-6fd68b3b",
      "6fd68b3b",
      "federal-agencies-targeted-by-ai-assisted-attacks-g-4d5e8b",
      "federal-agencies-targeted-by-ai-assisted-attacks-guidance-is"
    ]
  },
  {
    "slug": "openai-models-beat-uk-ai-security-institute-test-db55f75f",
    "title": "OpenAI Models Beat UK AI Security Institute Test",
    "summary": "OpenAI’s GPT-6 and GPT-6.2 Astra models defeated the UK’s AI Security Institute cyber-range, the hardest AI hacking test built to date. The range simulated advanced threat scenarios, but the models leveraged large-scale language understanding to bypass defensive checks, demonstrating AI’s rapid penetration capabilities. Security teams should evaluate AI-driven attack simulations and update defensive tooling to detect language-model-based intrusion tactics.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/uks-hardest-ai-hacking-test-doesnt-survive-its-first-round/",
    "publishedAt": "2026-12-02T10:47:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openai-models-beat-uk-ai-security-institute-test",
      "article-db55f75f",
      "db55f75f",
      "openai-models-beat-uk-ai-security-institute-test-67b4a6"
    ]
  },
  {
    "slug": "red-hat-releases-insights-core-bug-fix-for-rhel-10-1e187ec1",
    "title": "Red Hat Releases Insights-Core Bug Fix for RHEL 10",
    "summary": "Red Hat released a moderate update for the insights-core component on Red Enterprise Linux 10 to address a bug. The fix resolves an internal flaw that could have permitted unauthorized access to system metrics, though no public exploit or CVE is cited. Administrators should apply the RHSA-2026:106707 update immediately to maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106707",
    "publishedAt": "2026-12-02T10:40:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-insights-core-bug-fix-for-rhel-10",
      "article-1e187ec1",
      "1e187ec1",
      "red-hat-releases-insights-core-bug-fix-for-rhel-10-2ee342"
    ]
  },
  {
    "slug": "rhsa-2026-106705-important-libreoffice-security-up-ab3d53ee",
    "title": "RHSA-2026:106705: Important: libreoffice security update",
    "summary": "An update for libreoffice is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106705",
    "publishedAt": "2026-12-02T10:34:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106705-important-libreoffice-security-up",
      "article-ab3d53ee",
      "ab3d53ee",
      "rhsa-2026-106705-important-libreoffice-security-up-2ee342",
      "rhsa-2026-106705-important-libreoffice-security-update"
    ]
  },
  {
    "slug": "fbi-warns-of-fake-european-investors-targeting-u-s-5cb2476f",
    "title": "FBI Warns of Fake European Investors Targeting U.S. Startups to Steal Crypto",
    "summary": "The FBI warned that scammers impersonate European venture capitalists to target U.S. technology startups through unsolicited emails. Attackers exploit public investment data and conference listings, conduct prolonged negotiations, then steal cryptocurrency or sensitive information before verification. Startups should independently verify investor identities, use secure channels, monitor wallet addresses, filter email, and enable multi-factor authentication.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/fbi-warns-us-startups-of-scammers-impersonating-european-venture-capitalists/",
    "publishedAt": "2026-12-02T10:16:28.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/fbi-warns-fake-european-investors/"
      }
    ],
    "aliases": [
      "fbi-warns-of-fake-european-investors-targeting-u-s",
      "article-5cb2476f",
      "5cb2476f",
      "fbi-warns-of-fake-european-investors-targeting-u-s-4ae7ab",
      "fbi-warns-of-fake-european-investors-targeting-u-s-startups-"
    ]
  },
  {
    "slug": "rhsa-2026-106697-important-libfontenc-security-upd-48bf7f7c",
    "title": "RHSA-2026:106697: Important: libfontenc security update",
    "summary": "An update for libfontenc is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106697",
    "publishedAt": "2026-12-02T10:15:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106697-important-libfontenc-security-upd",
      "article-48bf7f7c",
      "48bf7f7c",
      "rhsa-2026-106697-important-libfontenc-security-upd-2ee33f",
      "rhsa-2026-106697-important-libfontenc-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-106696-important-opentelemetry-collector-4d6c3f60",
    "title": "RHSA-2026:106696: Important: opentelemetry-collector security update",
    "summary": "An update for opentelemetry-collector is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106696",
    "publishedAt": "2026-12-02T10:11:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106696-important-opentelemetry-collector",
      "article-4d6c3f60",
      "4d6c3f60",
      "rhsa-2026-106696-important-opentelemetry-collector-2ee33f",
      "rhsa-2026-106696-important-opentelemetry-collector-security-"
    ]
  },
  {
    "slug": "us-startups-lured-by-fake-european-vcs-lose-crypto-fc753cd0",
    "title": "US startups lured by fake European VCs, lose crypto",
    "summary": "Criminals posing as European venture capitalists target U.S. tech startups, luring them into months-long investment negotiations. The scheme culminates in the theft of cryptocurrency after signing nondisclosure agreements and other contractual documents. Startups should verify identities through independent channels, avoid sharing wallet details before due diligence, and employ email authentication protocols.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/fbi-tech-startup-investment-fraud/",
    "publishedAt": "2026-12-02T09:56:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "us-startups-lured-by-fake-european-vcs-lose-crypto",
      "article-fc753cd0",
      "fc753cd0",
      "us-startups-lured-by-fake-european-vcs-lose-crypto-7fc355"
    ]
  },
  {
    "slug": "rhsa-2026-106695-important-opentelemetry-collector-0291a560",
    "title": "RHSA-2026:106695: Important: opentelemetry-collector security update",
    "summary": "An update for opentelemetry-collector is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106695",
    "publishedAt": "2026-12-02T09:53:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106695-important-opentelemetry-collector",
      "article-0291a560",
      "0291a560",
      "rhsa-2026-106695-important-opentelemetry-collector-2ee33f",
      "rhsa-2026-106695-important-opentelemetry-collector-security-"
    ]
  },
  {
    "slug": "rhsa-2026-106693-important-opentelemetry-collector-d0a66068",
    "title": "RHSA-2026:106693: Important: opentelemetry-collector security update",
    "summary": "An update for opentelemetry-collector is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106693",
    "publishedAt": "2026-12-02T09:51:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106693-important-opentelemetry-collector",
      "article-d0a66068",
      "d0a66068",
      "rhsa-2026-106693-important-opentelemetry-collector-2ee33f",
      "rhsa-2026-106693-important-opentelemetry-collector-security-"
    ]
  },
  {
    "slug": "rhsa-2026-106692-important-opentelemetry-collector-45d2fba0",
    "title": "RHSA-2026:106692: Important: opentelemetry-collector security update",
    "summary": "An update for opentelemetry-collector is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106692",
    "publishedAt": "2026-12-02T09:50:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106692-important-opentelemetry-collector",
      "article-45d2fba0",
      "45d2fba0",
      "rhsa-2026-106692-important-opentelemetry-collector-2ee33f",
      "rhsa-2026-106692-important-opentelemetry-collector-security-"
    ]
  },
  {
    "slug": "rhsa-2026-106691-important-opentelemetry-collector-228c5a30",
    "title": "RHSA-2026:106691: Important: opentelemetry-collector security update",
    "summary": "An update for opentelemetry-collector is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106691",
    "publishedAt": "2026-12-02T09:50:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106691-important-opentelemetry-collector",
      "article-228c5a30",
      "228c5a30",
      "rhsa-2026-106691-important-opentelemetry-collector-2ee33f",
      "rhsa-2026-106691-important-opentelemetry-collector-security-"
    ]
  },
  {
    "slug": "rhsa-2026-106694-important-gstreamer1-plugins-base-2d06306b",
    "title": "RHSA-2026:106694: Important: gstreamer1-plugins-base security update",
    "summary": "An update for gstreamer1-plugins-base is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106694",
    "publishedAt": "2026-12-02T09:45:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106694-important-gstreamer1-plugins-base",
      "article-2d06306b",
      "2d06306b",
      "rhsa-2026-106694-important-gstreamer1-plugins-base-2ee33f",
      "rhsa-2026-106694-important-gstreamer1-plugins-base-security-"
    ]
  },
  {
    "slug": "rhsa-2026-106699-moderate-clevis-security-update-3605c643",
    "title": "RHSA-2026:106699: Moderate: clevis security update",
    "summary": "An update for clevis is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106699",
    "publishedAt": "2026-12-02T09:30:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106699-moderate-clevis-security-update",
      "article-3605c643",
      "3605c643",
      "rhsa-2026-106699-moderate-clevis-security-update-2ee33f"
    ]
  },
  {
    "slug": "google-allows-history-retention-while-opting-out-o-642491a3",
    "title": "Google allows history retention while opting out of AI training",
    "summary": "Google announced a new setting that permits users to keep their search history while opting out of AI training data usage. The change addresses privacy concerns by separating search history retention from the data used to train machine-learning models. Users can enable the setting in account preferences, and Google will continue to collect anonymized data for other services.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/ai/2026/12/google-will-stop-making-you-turn-off-search-history-to-opt-out-of-ai-training",
    "publishedAt": "2026-12-02T09:30:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-allows-history-retention-while-opting-out-o",
      "article-642491a3",
      "642491a3",
      "google-allows-history-retention-while-opting-out-o-5cb6fb",
      "google-allows-history-retention-while-opting-out-of-ai-train"
    ]
  },
  {
    "slug": "tzrat-android-malware-hijacks-phones-streams-scree-95422ca5",
    "title": "TZRat Android Malware Hijacks Phones, Streams Screens",
    "summary": "A new Android malware family, TZRat, can seize control of infected devices and stream victims' screens to a remote server. Campaigns targeted Android users in Romania and the UAE during late September and early October 2026 with malicious apps. Defenders should block known malicious domains, enforce app-store vetting, and deploy mobile threat defense to detect and isolate TZRat.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-tzrat-android-malware-silently.html",
    "publishedAt": "2026-12-02T09:26:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "tzrat-android-malware-hijacks-phones-streams-scree",
      "article-95422ca5",
      "95422ca5",
      "tzrat-android-malware-hijacks-phones-streams-scree-594353",
      "tzrat-android-malware-hijacks-phones-streams-screens"
    ]
  },
  {
    "slug": "android-advanced-protection-adds-three-hour-pause-ef3ac2c8",
    "title": "Android Advanced Protection Adds Three-Hour Pause",
    "summary": "Google updated Android's Advanced Protection mode, adding a three-hour pause and managed-device support. The change allows the mode to be temporarily disabled, after which it automatically re-engages, and extends policy control to enterprise devices via Android Enterprise. The update is rolling out with the December Android 17 release; administrators can enable standard protections through Android Enterprise policies.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/android-advanced-protection-features-update/",
    "publishedAt": "2026-12-02T08:55:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "android-advanced-protection-adds-three-hour-pause",
      "article-ef3ac2c8",
      "ef3ac2c8",
      "android-advanced-protection-adds-three-hour-pause-3cf0ae"
    ]
  },
  {
    "slug": "google-enhances-android-scam-protection-features-d9776e3e",
    "title": "Google Enhances Android Scam Protection Features",
    "summary": "Google announced new Android security and privacy enhancements to guard users against online scams, suspicious calls, and social engineering. The updates introduce advanced call-screening, scam-detection algorithms, and tighter privacy controls, aiming to reduce phishing and fraud attempts. These features roll out with the December Android 17 release and are available to all users via system updates.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/google/google-upgrades-android-security-and-scam-protection-features/",
    "publishedAt": "2026-12-02T08:54:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-enhances-android-scam-protection-features",
      "article-d9776e3e",
      "d9776e3e",
      "google-enhances-android-scam-protection-features-177b88"
    ]
  },
  {
    "slug": "rhsa-2026-106281-important-xfsprogs-security-updat-bcddc5c3",
    "title": "RHSA-2026:106281: Important: xfsprogs security update",
    "summary": "An update for xfsprogs is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106281",
    "publishedAt": "2026-12-02T08:20:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106281-important-xfsprogs-security-updat",
      "article-bcddc5c3",
      "bcddc5c3",
      "rhsa-2026-106281-important-xfsprogs-security-updat-2ee330",
      "rhsa-2026-106281-important-xfsprogs-security-update"
    ]
  },
  {
    "slug": "osaic-wealth-breach-exposes-3-3-million-records-23dffb94",
    "title": "Osaic Wealth Breach Exposes 3.3 Million Records",
    "summary": "A data breach at Osaic Wealth exposed personal data of 3.3 million individuals. Attackers accessed names, SSNs, account numbers, and other sensitive information, indicating a successful compromise of the company’s data storage systems. Osaic has notified affected customers and is conducting a forensic investigation while urging users to monitor accounts for suspicious activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/osaic-wealth-data-breach-affects-3-3-million-individuals/",
    "publishedAt": "2026-12-02T08:15:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "osaic-wealth-breach-exposes-3-3-million-records",
      "article-23dffb94",
      "23dffb94",
      "osaic-wealth-breach-exposes-3-3-million-records-75ebd9"
    ]
  },
  {
    "slug": "red-hat-releases-xfsprogs-security-update-6250657c",
    "title": "Red Hat Releases xfsprogs Security Update",
    "summary": "Red Hat issued a security update for the xfsprogs package on RHEL 8.6 and RHEL 8.6 Extended Update Support. The update addresses multiple vulnerabilities rated as Important, with CVSS scores available via referenced CVE links, mitigating potential exploitation of the XFS filesystem utilities. Administrators should apply the RHSA-2026:106280 update promptly to ensure protection against the identified flaws.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106280",
    "publishedAt": "2026-12-02T08:14:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-xfsprogs-security-update",
      "article-6250657c",
      "6250657c",
      "red-hat-releases-xfsprogs-security-update-2ee330"
    ]
  },
  {
    "slug": "red-hat-issues-xfsprogs-update-for-rhel-10-0-0ee68df3",
    "title": "Red Hat Issues xfsprogs Update for RHEL 10.0",
    "summary": "Red Hat released an xfsprogs security update for RHEL 10.0 Extended Update Support. The patch addresses several Important-rated vulnerabilities, with CVSS scores linked to CVE references, protecting the XFS filesystem tools from exploitation. Systems should install RHSA-2026:106285 promptly to close the identified security gaps and maintain compliance with RHEL 10.0 security baselines.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106285",
    "publishedAt": "2026-12-02T08:14:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-xfsprogs-update-for-rhel-10-0",
      "article-0ee68df3",
      "0ee68df3",
      "red-hat-issues-xfsprogs-update-for-rhel-10-0-2ee330"
    ]
  },
  {
    "slug": "rhsa-2026-106277-important-xfsprogs-security-updat-b3cee2ff",
    "title": "RHSA-2026:106277: Important: xfsprogs security update",
    "summary": "An update for xfsprogs is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106277",
    "publishedAt": "2026-12-02T08:13:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106277-important-xfsprogs-security-updat",
      "article-b3cee2ff",
      "b3cee2ff",
      "rhsa-2026-106277-important-xfsprogs-security-updat-2ee330",
      "rhsa-2026-106277-important-xfsprogs-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-106279-important-xfsprogs-security-updat-86ca6a83",
    "title": "RHSA-2026:106279: Important: xfsprogs security update",
    "summary": "An update for xfsprogs is now available for Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On and Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106279",
    "publishedAt": "2026-12-02T08:13:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106279-important-xfsprogs-security-updat",
      "article-86ca6a83",
      "86ca6a83",
      "rhsa-2026-106279-important-xfsprogs-security-updat-2ee330",
      "rhsa-2026-106279-important-xfsprogs-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-105998-important-gimp-security-update-9889212b",
    "title": "RHSA-2026:105998: Important: gimp security update",
    "summary": "An update for gimp is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:105998",
    "publishedAt": "2026-12-02T08:12:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-105998-important-gimp-security-update",
      "article-9889212b",
      "9889212b",
      "rhsa-2026-105998-important-gimp-security-update-2ee2d6"
    ]
  },
  {
    "slug": "rhsa-2026-106289-important-gdb-security-update-6777d65f",
    "title": "RHSA-2026:106289: Important: gdb security update",
    "summary": "An update for gdb is now available for Red Hat Enterprise Linux 6 Extended Lifecycle Support - EXTENSION. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106289",
    "publishedAt": "2026-12-02T08:11:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106289-important-gdb-security-update",
      "article-6777d65f",
      "6777d65f",
      "rhsa-2026-106289-important-gdb-security-update-2ee330"
    ]
  },
  {
    "slug": "openai-unveils-gpt-6-2-cyber-for-security-tasks-c9294529",
    "title": "OpenAI Unveils GPT-6.2 Cyber for Security Tasks",
    "summary": "OpenAI announced GPT-6.2 Cyber, a new model optimized for cybersecurity tasks, on December 1, 2026. The model claims improved performance and token efficiency over its predecessor, though OpenAI did not disclose benchmark scores or a release date. It is available to eligible Amazon Bedrock customers, with no public release date announced yet.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/openai-releases-gpt-6-2-cyber/",
    "publishedAt": "2026-12-02T07:24:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openai-unveils-gpt-6-2-cyber-for-security-tasks",
      "article-c9294529",
      "c9294529",
      "openai-unveils-gpt-6-2-cyber-for-security-tasks-1b87d0"
    ]
  },
  {
    "slug": "node-js-24-23-0-blocks-network-access-control-bypa-75319020",
    "title": "Node.js 24.23.0 Blocks Network Access-Control Bypass",
    "summary": "The Node.js project released version 24.23.0, tightening network access checks in its Krypton LTS branch. The update changes net.BlockList handling so that connections lacking a peer address are rejected instead of allowed, mitigating potential access-control bypasses. Users should upgrade to 24.23.0 or later to enforce stricter connection validation and prevent unauthorized server access.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/node-js-24-23-0-strengthens-server-security/",
    "publishedAt": "2026-12-02T07:19:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "node-js-24-23-0-blocks-network-access-control-bypa",
      "article-75319020",
      "75319020",
      "node-js-24-23-0-blocks-network-access-control-bypa-17c4e9",
      "node-js-24-23-0-blocks-network-access-control-bypass"
    ]
  },
  {
    "slug": "cisa-adds-rejetto-hfs-cve-2026-61500-to-exploit-li-8e7545c2",
    "title": "CISA Adds Rejetto HFS CVE-2026-61500 to Exploit List",
    "summary": "CISA added CVE-2026-61500, a critical flaw in Rejetto HTTP File Server, after attackers used it to compromise Check Point Security Management Servers. The vulnerability permits remote code execution via crafted HTTP requests, enabling traffic relaying and data exfiltration, and is actively exploited. Administrators should apply the vendor patch for Rejetto HFS and enforce network segmentation to mitigate exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cisa-flags-rejetto-hfs-flaw/",
    "publishedAt": "2026-12-02T07:14:24.000Z",
    "cves": [
      "CVE-2026-61500"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-rejetto-hfs-cve-2026-61500-to-exploit-li",
      "article-8e7545c2",
      "8e7545c2",
      "cisa-adds-rejetto-hfs-cve-2026-61500-to-exploit-li-760509",
      "cisa-adds-rejetto-hfs-cve-2026-61500-to-exploit-list"
    ]
  },
  {
    "slug": "microsoft-warns-cyberstrikeai-is-being-used-to-att-8243ee48",
    "title": "Microsoft Warns CyberStrikeAI Is Being Used to Attack Linux Servers and Access Customer Data",
    "summary": "Microsoft has linked an intrusion at an internet service provider (ISP) to CyberStrikeAI, an AI-assisted security testing framework. The attackers queried customer records about seven minutes after the first command investigators recovered from a compromised Linux server. Within 13 minutes of that same command, they had planted malicious PHP scripts on three other servers.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-warns-cyberstrikeai/",
    "publishedAt": "2026-12-02T07:03:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-warns-cyberstrikeai-is-being-used-to-att",
      "article-8243ee48",
      "8243ee48",
      "microsoft-warns-cyberstrikeai-is-being-used-to-att-5c5ccd",
      "microsoft-warns-cyberstrikeai-is-being-used-to-attack-linux-"
    ]
  },
  {
    "slug": "api-flaws-enable-massive-south-african-welfare-fra-8ed910a3",
    "title": "API flaws enable massive South African welfare fraud",
    "summary": "South African social security APIs were exploited to create accounts for young adults, claiming nearly half of all eligible benefits. The vulnerability arose from missing input validation and absent authentication checks, permitting unauthorized account creation. A patch enforcing strict authentication, rate limiting, and user activity monitoring has been released to mitigate the fraud.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/api-security-weaknesses-massive-welfare-fraud-south-africa",
    "publishedAt": "2026-12-02T07:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "api-flaws-enable-massive-south-african-welfare-fra",
      "article-8ed910a3",
      "8ed910a3",
      "api-flaws-enable-massive-south-african-welfare-fra-1a3626",
      "api-flaws-enable-massive-south-african-welfare-fraud"
    ]
  },
  {
    "slug": "hackers-turn-450-000-android-tv-boxes-into-money-m-7f24def5",
    "title": "Hackers Turn 450,000 Android TV Boxes Into Money-Making Machines Using Owners’ Internet",
    "summary": "A botnet called GreedyRat is turning infected Android TV boxes and projectors into a source of income for hackers. Instead of asking owners to pay a ransom, the malware quietly sells access to their internet connections.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/android-tv-boxes-into-money-making-machines/",
    "publishedAt": "2026-12-02T06:47:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-turn-450-000-android-tv-boxes-into-money-m",
      "article-7f24def5",
      "7f24def5",
      "hackers-turn-450-000-android-tv-boxes-into-money-m-42f9fd",
      "hackers-turn-450-000-android-tv-boxes-into-money-making-mach"
    ]
  },
  {
    "slug": "if-you-can-t-patch-a-medical-device-change-everyth-07921b0d",
    "title": "If you can’t patch a medical device, change everything around it",
    "summary": "In this Help Net Security interview, Davy Preuveneers, Innovation Manager at KU Leuven, compares how banks and hospitals handle security. Banks add friction to protect customers from AI-written phishing, while hospitals relax controls so clinicians are never locked out of patient records.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/davy-preuveneers-ku-leuven-hospital-cybersecurity/",
    "publishedAt": "2026-12-02T06:30:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "if-you-can-t-patch-a-medical-device-change-everyth",
      "article-07921b0d",
      "07921b0d",
      "if-you-can-t-patch-a-medical-device-change-everyth-2e8a86",
      "if-you-can-t-patch-a-medical-device-change-everything-around"
    ]
  },
  {
    "slug": "microsoft-reports-ai-assisted-isp-server-compromis-577393d3",
    "title": "Microsoft Reports AI-Assisted ISP Server Compromise",
    "summary": "Microsoft revealed an AI-assisted intrusion at an unnamed ISP, where CyberStrikeAI deployed PHP shells on three peer servers in 13 minutes. The attackers repeatedly adjusted credentials, tools, and routes, showcasing the platform's adaptive capabilities and rapid persistence across hosts. Microsoft advised affected parties to inspect server logs, remove unauthorized PHP shells, and strengthen credential management practices.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/microsoft-details-ai-assisted-isp.html",
    "publishedAt": "2026-12-02T06:22:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-reports-ai-assisted-isp-server-compromis",
      "article-577393d3",
      "577393d3",
      "microsoft-reports-ai-assisted-isp-server-compromis-132172",
      "microsoft-reports-ai-assisted-isp-server-compromise"
    ]
  },
  {
    "slug": "crowdstrike-safemind-detects-malicious-prompts-at-59f43676",
    "title": "CrowdStrike SafeMind Detects Malicious Prompts at Scale",
    "summary": "CrowdStrike introduced SafeMind Decision Models that analyze user prompts to identify malicious content before execution. The models employ machine learning to flag suspicious language patterns, reducing the risk of social engineering attacks across enterprise environments. Security teams can integrate SafeMind into existing workflows to enhance prompt validation and mitigate prompt injection threats.",
    "category": "General",
    "severity": "LOW",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/crowdstrike-safemind-decision-models-catch-malicious-prompts/",
    "publishedAt": "2026-12-02T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "crowdstrike-safemind-detects-malicious-prompts-at",
      "article-59f43676",
      "59f43676",
      "crowdstrike-safemind-detects-malicious-prompts-at-42981d",
      "crowdstrike-safemind-detects-malicious-prompts-at-scale"
    ]
  },
  {
    "slug": "rhsa-2026-106603-important-libgsf-security-update-9bfdc207",
    "title": "RHSA-2026:106603: Important: libgsf security update",
    "summary": "An update for libgsf is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106603",
    "publishedAt": "2026-12-02T05:44:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106603-important-libgsf-security-update",
      "article-9bfdc207",
      "9bfdc207",
      "rhsa-2026-106603-important-libgsf-security-update-2ee33e"
    ]
  },
  {
    "slug": "2026-automotive-cybersecurity-companies-ranked-a12f9f87",
    "title": "2026 Automotive Cybersecurity Companies Ranked",
    "summary": "The article ranks ten automotive cybersecurity firms for 2026, evaluating how they secure the vehicle’s network of ECUs, cellular, Bluetooth, and OTA update pipelines under UNECE WP.29 R155 and ISO/SAE 21434 standards. It assesses vendors on silicon protection, fleet-backend security, compliance with type-approval, and integration with vehicle-on-board diagnostics and threat detection capabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-automotive-cybersecurity/",
    "publishedAt": "2026-12-02T05:35:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "2026-automotive-cybersecurity-companies-ranked",
      "article-a12f9f87",
      "a12f9f87",
      "2026-automotive-cybersecurity-companies-ranked-5f98ab"
    ]
  },
  {
    "slug": "2026-iomt-security-solutions-ranked-ab205bac",
    "title": "2026 IoMT Security Solutions Ranked",
    "summary": "The article ranks ten medical device security solutions for 2026, focusing on risk scoring and continuous monitoring of legacy IoMT devices that cannot be taken offline. It highlights the challenge of protecting life-supporting equipment that runs unpatched operating systems and must remain operational. The ranking evaluates vendors based on detection capabilities, integration ease, and compliance with healthcare regulations.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-iomt-security/",
    "publishedAt": "2026-12-02T05:33:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "2026-iomt-security-solutions-ranked",
      "article-ab205bac",
      "ab205bac",
      "2026-iomt-security-solutions-ranked-4174af"
    ]
  },
  {
    "slug": "red-hat-issues-gnome-remote-desktop-update-for-rhe-4f9841b8",
    "title": "Red Hat Issues Gnome-Remote-Desktop Update for RHEL 8.6",
    "summary": "Red Hat released a security update for gnome-remote-desktop on Red Hat Enterprise Linux 8.6. The update mitigates vulnerabilities rated Important by Red Hat Product Security; specific CVE identifiers and CVSS scores are not provided in the advisory. Red Hat advises installing the critical update promptly; no additional workarounds are specified.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-iot-security/",
    "publishedAt": "2026-12-02T05:29:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-gnome-remote-desktop-update-for-rhe",
      "article-4f9841b8",
      "4f9841b8",
      "red-hat-issues-gnome-remote-desktop-update-for-rhe-5cc768",
      "red-hat-issues-gnome-remote-desktop-update-for-rhel-8-6"
    ]
  },
  {
    "slug": "2026-ot-ics-security-firm-rankings-revealed-4ec428cb",
    "title": "2026 OT/ICS Security Firm Rankings Revealed",
    "summary": "The article ranks the top ten OT and industrial control system security firms for 2026, judging them on passive, non-disruptive detection and deep protocol coverage. Criteria focus on passive discovery that avoids shutdowns, extensive protocol support, and robust threat detection across critical infrastructure. Teams should use the rankings to choose vendors offering low-impact monitoring and comprehensive protocol visibility.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-ot-ics-security/",
    "publishedAt": "2026-12-02T05:18:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "2026-ot-ics-security-firm-rankings-revealed",
      "article-4ec428cb",
      "4ec428cb",
      "2026-ot-ics-security-firm-rankings-revealed-72ede1"
    ]
  },
  {
    "slug": "two-device-types-account-for-more-than-93-of-targe-beb024d0",
    "title": "Two device types account for more than 93% of targeted IoT attacks",
    "summary": "Zscaler blocked more than 7.4 million malware transactions involving Internet of Things (IoT) devices from September 2025 through August 2026, according to its 2026 ThreatLabz report. Mirai accounted for 92.9% of the unique malware payloads observed. The malware first appeared a decade ago and remains active despite repeated takedown efforts.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/02/zscaler-iot-malware-attacks-report/",
    "publishedAt": "2026-12-02T05:00:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "two-device-types-account-for-more-than-93-of-targe",
      "article-beb024d0",
      "beb024d0",
      "two-device-types-account-for-more-than-93-of-targe-4966cb",
      "two-device-types-account-for-more-than-93-of-targeted-iot-at"
    ]
  },
  {
    "slug": "opendkim-vulnerabilities-enable-privilege-escalati-de572ac1",
    "title": "OpenDKIM Vulnerabilities Enable Privilege Escalation",
    "summary": "OpenDKIM test suite uses predictable temporary file names, letting local attackers perform symlink attacks that could elevate privileges. The library also fails to strip forged Authentication-Results headers, allowing remote attackers to forge sender addresses that appear DKIM-signed and bypass email authentication. Both CVE-2020-35766 and CVE-2022-48521 are fixed in the latest OpenDKIM release; administrators should apply the patch immediately.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9389-1",
    "publishedAt": "2026-12-02T04:26:14.000Z",
    "cves": [
      "CVE-2020-35766",
      "CVE-2022-48521"
    ],
    "additionalSources": [],
    "aliases": [
      "opendkim-vulnerabilities-enable-privilege-escalati",
      "article-de572ac1",
      "de572ac1",
      "opendkim-vulnerabilities-enable-privilege-escalati-7e5bb0",
      "opendkim-vulnerabilities-enable-privilege-escalation"
    ]
  },
  {
    "slug": "usn-9406-1-xfpt-vulnerability-b4ec791a",
    "title": "USN-9406-1: xfpt vulnerability",
    "summary": "It was discovered that xfpt did not properly manage memory under certain circumstances. If a user were tricked into opening a specially crafted file, an attacker could possibly use this issue to cause the application to crash or execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9406-1",
    "publishedAt": "2026-12-02T04:25:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9406-1-xfpt-vulnerability",
      "article-b4ec791a",
      "b4ec791a",
      "usn-9406-1-xfpt-vulnerability-7e5147"
    ]
  },
  {
    "slug": "xfig-buffer-overflow-via-lang-variable-d0a3ce82",
    "title": "Xfig Buffer Overflow via LANG Variable",
    "summary": "Xfig does not validate the LANG environment variable, creating a buffer overflow that can be triggered by inputs. An attacker could exploit this flaw to crash Xfig, causing a denial of service, or execute arbitrary code if the overflow is leveraged. The issue is fixed in Xfig release; users should upgrade immediately to prevent crashes and possible code execution.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9405-1",
    "publishedAt": "2026-12-02T04:24:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "xfig-buffer-overflow-via-lang-variable",
      "article-d0a3ce82",
      "d0a3ce82",
      "xfig-buffer-overflow-via-lang-variable-7e514a"
    ]
  },
  {
    "slug": "usn-9403-1-trapperkeeper-authorization-vulnerabili-c8790233",
    "title": "USN-9403-1: trapperkeeper-authorization vulnerability",
    "summary": "It was discovered that trapperkeeper-authorization incorrectly matched certificate names against authorization rules, allowing a certificate whose name extended or shortened an authorized hostname to be treated as that host. A remote attacker with such a certificate signed by the certificate authority could possibly use this issue to impersonate other hosts and bypass authorization checks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9403-1",
    "publishedAt": "2026-12-02T04:24:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9403-1-trapperkeeper-authorization-vulnerabili",
      "article-c8790233",
      "c8790233",
      "usn-9403-1-trapperkeeper-authorization-vulnerabili-7e5152",
      "usn-9403-1-trapperkeeper-authorization-vulnerability"
    ]
  },
  {
    "slug": "usn-9397-1-yajl-ruby-vulnerabilities-9efcd357",
    "title": "USN-9397-1: yajl-ruby vulnerabilities",
    "summary": "If a user or automated system using yajl-ruby were tricked into processing specially crafted input, an attacker could possibly use this issue to cause a denial of service (application abort). (CVE-2017-16516) It was discovered that YAJL, vendored in yajl-ruby, was not properly handling memory allocation when dealing with large inputs, which could lead to heap memory corruption.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9397-1",
    "publishedAt": "2026-12-02T04:21:44.000Z",
    "cves": [
      "CVE-2017-16516",
      "CVE-2022-24795"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9397-1-yajl-ruby-vulnerabilities",
      "article-9efcd357",
      "9efcd357",
      "usn-9397-1-yajl-ruby-vulnerabilities-7e5b43"
    ]
  },
  {
    "slug": "whatsapp-warns-iphone-users-of-ios-remote-code-exe-152ede55",
    "title": "WhatsApp Warns iPhone Users of iOS Remote Code Execution Flaw via Malicious Websites",
    "summary": "WhatsApp warned iPhone users on outdated iOS versions that a remote code execution flaw allows device hijacking simply by visiting malicious websites. The vulnerability affects unpatched iOS releases, enabling attackers to execute arbitrary code and exfiltrate data without user interaction beyond loading a page. WhatsApp urges immediate updating to the latest iOS and avoiding untrusted sites to mitigate the threat.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/whatsapp-iphone-warning/",
    "publishedAt": "2026-12-02T03:25:08.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/telegram-whatsapp-urge-users-to-immediately-update-older-iphones/"
      }
    ],
    "aliases": [
      "whatsapp-warns-iphone-users-of-ios-remote-code-exe",
      "article-152ede55",
      "152ede55",
      "whatsapp-warns-iphone-users-of-ios-remote-code-exe-4912b1",
      "whatsapp-warns-iphone-users-of-ios-remote-code-execution-fla"
    ]
  },
  {
    "slug": "red-hat-releases-kernel-security-update-for-rhel-8-d0728ef7",
    "title": "Red Hat Releases Kernel Security Update for RHEL 8.8",
    "summary": "Red Hat released a kernel security update for RHEL 8.8 SAP and Telecom services, fixing multiple vulnerabilities. The update is rated Important, with CVSS base scores for each CVE listed in the references, indicating moderate to high risk. Red Hat urges users to apply the kernel patch promptly to prevent exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106423",
    "publishedAt": "2026-12-02T02:20:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-kernel-security-update-for-rhel-8",
      "article-d0728ef7",
      "d0728ef7",
      "red-hat-releases-kernel-security-update-for-rhel-8-2ee337",
      "red-hat-releases-kernel-security-update-for-rhel-8-8"
    ]
  },
  {
    "slug": "isc-stormcast-podcast-dec-2-a4e77804",
    "title": "ISC Stormcast Podcast - Dec 2",
    "summary": "The SANS Internet Storm Center released its weekly Stormcast podcast for Wednesday, December 2, 2026. The episode, available under a Creative Commons Attribution-Noncommercial 3.0 United States License, provides a briefing on recent cyber threat activity and trends. Listeners can access the recording via the ISC website, where the content is archived for public consumption.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33566",
    "publishedAt": "2026-12-02T02:00:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-stormcast-podcast-dec-2",
      "article-a4e77804",
      "a4e77804",
      "isc-stormcast-podcast-dec-2-57dd81"
    ]
  },
  {
    "slug": "red-hat-issues-critical-kernel-security-update-aebba143",
    "title": "Red Hat Issues Critical Kernel Security Update",
    "summary": "Red Hat released a kernel update for Red Enterprise Linux 9 addressing critical security flaws. The update fixes multiple kernel vulnerabilities with CVSS base scores indicating critical severity, though specific CVE identifiers are not listed in the advisory. Administrators should apply the RHSA-2026-105696 update immediately to mitigate the identified risks.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:105696",
    "publishedAt": "2026-12-02T00:44:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-kernel-security-update",
      "article-aebba143",
      "aebba143",
      "red-hat-issues-critical-kernel-security-update-2ee2cb"
    ]
  },
  {
    "slug": "red-hat-issues-important-container-networking-upda-62ff7c27",
    "title": "Red Hat Issues Important Container Networking Update",
    "summary": "Red Hat released a security update for containernetworking-plugins on Red Enterprise Linux 9.4 for SAP Solutions. The update addresses multiple vulnerabilities with CVSS base scores indicating important severity, as listed in the advisory references, though specific CVE identifiers are not disclosed. Systems should install the RHSA-2026-106336 update promptly to secure container networking components.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106336",
    "publishedAt": "2026-12-02T00:41:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-container-networking-upda",
      "article-62ff7c27",
      "62ff7c27",
      "red-hat-issues-important-container-networking-upda-2ee333",
      "red-hat-issues-important-container-networking-update"
    ]
  },
  {
    "slug": "artex-campaign-compromises-over-100-organizations-21c0276f",
    "title": "ARTEX Campaign Compromises Over 100 Organizations",
    "summary": "The ARTEX financial campaign leveraged an agentic AI framework to infiltrate more than 100 targeted organizations within a month. The framework automated credential harvesting and lateral movement, enabling attackers to exfiltrate sensitive financial data, though specific CVEs are not disclosed. Defenders should monitor for authentication patterns, apply least privilege controls, and conduct incident response drills to mitigate similar attacks.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Sophos Threat Research",
    "sourceUrl": "https://www.sophos.com/en-us/blog/backstage-at-an-artex-financial-campaign",
    "publishedAt": "2026-12-02T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artex-campaign-compromises-over-100-organizations",
      "article-21c0276f",
      "21c0276f",
      "artex-campaign-compromises-over-100-organizations-352fe2"
    ]
  },
  {
    "slug": "rhsa-2026-106406-moderate-rpm-security-update-9a51b0e4",
    "title": "RHSA-2026:106406: Moderate: rpm security update",
    "summary": "An update for rpm is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106406",
    "publishedAt": "2026-12-01T23:42:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106406-moderate-rpm-security-update",
      "article-9a51b0e4",
      "9a51b0e4",
      "rhsa-2026-106406-moderate-rpm-security-update-2ee337"
    ]
  },
  {
    "slug": "pplhost-poc-enables-edr-bypass-after-admin-comprom-17fa13ca",
    "title": "PPLhost PoC Enables EDR Bypass After Admin Compromise",
    "summary": "Unit 42 demonstrated PPLhost, a proof-of-concept that uses BYOVSDLL and custom service routines to bypass Windows Protected Process Light after admin compromise. The technique exploits a flaw in PPL’s enforcement of process isolation, allowing tampering with security monitoring components and evading detection. Security teams should harden PPL settings, restrict DLL loading, and monitor for service creation to mitigate this bypass.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/bypassing-windows-ppl-pplhost/",
    "publishedAt": "2026-12-01T23:00:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pplhost-poc-enables-edr-bypass-after-admin-comprom",
      "article-17fa13ca",
      "17fa13ca",
      "pplhost-poc-enables-edr-bypass-after-admin-comprom-15cadc",
      "pplhost-poc-enables-edr-bypass-after-admin-compromise"
    ]
  },
  {
    "slug": "ai-assisted-attacks-target-linux-servers-de43b1b1",
    "title": "AI-Assisted Attacks Target Linux Servers",
    "summary": "AI-assisted attacks accelerated intrusions into Linux servers, exploiting automated reconnaissance and exploitation scripts. The framework leverages machine-learning models to identify vulnerable services and generate payloads, enabling attackers to bypass manual checks and increase attack speed. Defenders should monitor for anomalous scanning patterns, apply timely security updates, and deploy intrusion detection systems tuned to AI-generated signatures.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/01/threat-actors-use-ai-assisted-framework-to-target-linux-systems-cyberstrike/",
    "publishedAt": "2026-12-01T22:34:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-assisted-attacks-target-linux-servers",
      "article-de43b1b1",
      "de43b1b1",
      "ai-assisted-attacks-target-linux-servers-66229e"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-rpm-security-update-4e26eea6",
    "title": "Red Hat Releases Moderate rpm Security Update",
    "summary": "Red Hat has issued a moderate security update for rpm affecting RHEL 8.8 Update Services for SAP Solutions and RHEL 8.8 Telecommunications Update Service. The update addresses multiple vulnerabilities with a CVSS base score listed in the CVE references, but no single CVE ID is highlighted. Security teams should apply the rpm update promptly to mitigate the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106340",
    "publishedAt": "2026-12-01T22:11:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-rpm-security-update",
      "article-4e26eea6",
      "4e26eea6",
      "red-hat-releases-moderate-rpm-security-update-2ee333"
    ]
  },
  {
    "slug": "rhsa-2026-106339-moderate-rpm-security-update-f983ec96",
    "title": "RHSA-2026:106339: Moderate: rpm security update",
    "summary": "An update for rpm is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106339",
    "publishedAt": "2026-12-01T22:00:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106339-moderate-rpm-security-update",
      "article-f983ec96",
      "f983ec96",
      "rhsa-2026-106339-moderate-rpm-security-update-2ee333"
    ]
  },
  {
    "slug": "docker-sandboxes-bug-could-leak-ai-api-keys-via-ma-2a4d0499",
    "title": "Docker Sandboxes bug could leak AI API keys via malicious updates",
    "summary": "A vulnerability in Docker Sandboxes, a tool for running AI coding agents in isolated environments, could leak developers' API keys to an attacker distributing malicious updates to third-party agent kits. The vulnerability is tracked as CVE-2026-136998.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/docker-sandboxes-bug-could-leak-ai-api-keys-via-malicious-updates/",
    "publishedAt": "2026-12-01T21:59:05.000Z",
    "cves": [
      "CVE-2026-136998"
    ],
    "additionalSources": [],
    "aliases": [
      "docker-sandboxes-bug-could-leak-ai-api-keys-via-ma",
      "article-2a4d0499",
      "2a4d0499",
      "docker-sandboxes-bug-could-leak-ai-api-keys-via-ma-7477fc",
      "docker-sandboxes-bug-could-leak-ai-api-keys-via-malicious-up"
    ]
  },
  {
    "slug": "rhel-8-4-receives-rpm-security-update-2e9a3f4f",
    "title": "RHEL 8.4 Receives RPM Security Update",
    "summary": "Red Hat released a security update for the rpm package on RHEL 8.4 Advanced Mission Critical Update Support and Extended Update Support Long-Life Add-On. The update addresses multiple vulnerabilities, each with a CVSS base score available via referenced CVE links, and is rated moderate. Users should install the rpm update to maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106338",
    "publishedAt": "2026-12-01T21:56:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhel-8-4-receives-rpm-security-update",
      "article-2e9a3f4f",
      "2e9a3f4f",
      "rhel-8-4-receives-rpm-security-update-2ee333"
    ]
  },
  {
    "slug": "rhel-9-6-receives-container-networking-update-c423f005",
    "title": "RHEL 9.6 Receives Container Networking Update",
    "summary": "Red Hat released a security update for containernetworking-plugins on RHEL 9.6 Extended Update Support. The update addresses several vulnerabilities, each with a CVSS base score available via referenced CVE links, and is rated as Important. Users should apply the containernetworking-plugins update to ensure secure container networking operations in production environments.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106335",
    "publishedAt": "2026-12-01T21:53:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhel-9-6-receives-container-networking-update",
      "article-c423f005",
      "c423f005",
      "rhel-9-6-receives-container-networking-update-2ee333"
    ]
  },
  {
    "slug": "rhsa-2026-106334-important-container-tools-rhel8-s-1f0f326c",
    "title": "RHSA-2026:106334: Important: container-tools:rhel8 security update",
    "summary": "An update for the container-tools:rhel8 module is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106334",
    "publishedAt": "2026-12-01T21:50:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106334-important-container-tools-rhel8-s",
      "article-1f0f326c",
      "1f0f326c",
      "rhsa-2026-106334-important-container-tools-rhel8-s-2ee333",
      "rhsa-2026-106334-important-container-tools-rhel8-security-up"
    ]
  },
  {
    "slug": "red-hat-issues-container-tools-rhel8-security-upda-fd20e9d1",
    "title": "Red Hat Issues Container-Tools RHEL8 Security Update",
    "summary": "Red Hat released a security update for the container-tools:rhel8 module on RHEL 8.6, addressing vulnerabilities that could affect container runtime security. The update cites multiple CVE identifiers with CVSS scores indicating moderate to high risk, though no active exploitation has been reported. Red Hat advises applying the patch immediately via standard RHEL update channels; no workarounds are available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106333",
    "publishedAt": "2026-12-01T21:47:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-container-tools-rhel8-security-upda",
      "article-fd20e9d1",
      "fd20e9d1",
      "red-hat-issues-container-tools-rhel8-security-upda-2ee333",
      "red-hat-issues-container-tools-rhel8-security-update"
    ]
  },
  {
    "slug": "ai-accelerates-attacks-demands-faster-response-b80d6625",
    "title": "AI Accelerates Attacks, Demands Faster Response",
    "summary": "AI is accelerating cyberattacks, increasing speed and volume, forcing incident response teams to make faster decisions. Unit 42 highlights that agentic attacks, driven by autonomous systems, can overwhelm traditional response workflows, exposing gaps in detection and containment. The report urges organizations to adopt AI-powered defenses and autonomous containment solutions to keep pace with evolving threat actors.",
    "category": "General",
    "severity": "LOW",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/incident-response-tipping-point/",
    "publishedAt": "2026-12-01T21:45:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-accelerates-attacks-demands-faster-response",
      "article-b80d6625",
      "b80d6625",
      "ai-accelerates-attacks-demands-faster-response-a37619"
    ]
  },
  {
    "slug": "ai-accelerates-cyberattacks-unit-42-calls-for-defe-75d3c87f",
    "title": "AI Accelerates Cyberattacks, Unit 42 Calls for Defenses",
    "summary": "Unit 42 highlighted that artificial intelligence is amplifying the speed and volume of cyberattacks worldwide. The trend enables attackers to launch automated, large-scale campaigns with minimal human oversight, increasing the likelihood of successful breaches across diverse sectors. Organizations are urged to adopt AI-powered defensive tools and autonomous containment strategies to mitigate the escalating threat landscape.",
    "category": "General",
    "severity": "LOW",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/black-october/",
    "publishedAt": "2026-12-01T21:45:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-accelerates-cyberattacks-unit-42-calls-for-defe",
      "article-75d3c87f",
      "75d3c87f",
      "ai-accelerates-cyberattacks-unit-42-calls-for-defe-2604e4",
      "ai-accelerates-cyberattacks-unit-42-calls-for-defenses"
    ]
  },
  {
    "slug": "red-hat-issues-containernetworking-plugins-securit-062afba8",
    "title": "Red Hat Issues Containernetworking-Plugins Security Update",
    "summary": "Red Hat released a security update for the containernetworking-plugins package on RHEL 9.2, addressing vulnerabilities that could compromise network plugin integrity. The advisory references several CVE identifiers with CVSS scores indicating moderate to high risk, but no active exploitation has been observed. Red Hat recommends applying the update immediately via standard RHEL update channels; no workarounds are provided.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106337",
    "publishedAt": "2026-12-01T21:45:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-containernetworking-plugins-securit",
      "article-062afba8",
      "062afba8",
      "red-hat-issues-containernetworking-plugins-securit-2ee333",
      "red-hat-issues-containernetworking-plugins-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-106330-important-crun-security-update-d82d2332",
    "title": "RHSA-2026:106330: Important: crun security update",
    "summary": "An update for crun is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106330",
    "publishedAt": "2026-12-01T21:42:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106330-important-crun-security-update",
      "article-d82d2332",
      "d82d2332",
      "rhsa-2026-106330-important-crun-security-update-2ee333"
    ]
  },
  {
    "slug": "rhsa-2026-106332-important-container-tools-rhel8-s-18d20e1c",
    "title": "RHSA-2026:106332: Important: container-tools:rhel8 security update",
    "summary": "An update for the container-tools:rhel8 module is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106332",
    "publishedAt": "2026-12-01T21:34:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106332-important-container-tools-rhel8-s",
      "article-18d20e1c",
      "18d20e1c",
      "rhsa-2026-106332-important-container-tools-rhel8-s-2ee333",
      "rhsa-2026-106332-important-container-tools-rhel8-security-up"
    ]
  },
  {
    "slug": "canada-detects-ai-enabled-attacks-on-government-sy-ecc0805b",
    "title": "Canada Detects AI-Enabled Attacks on Government Systems",
    "summary": "Canadian officials have identified AI-enabled attacks targeting government networks, prompting precautionary website shutdowns. The attacks employ automated phishing and credential-guessing scripts, exploiting publicly available login portals to gain unauthorized access. Governments should enforce multi-factor authentication, monitor anomalous login attempts, and temporarily suspend exposed services until mitigations are applied in the near term.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/canada-ai-threats-government-networks",
    "publishedAt": "2026-12-01T21:33:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "canada-detects-ai-enabled-attacks-on-government-sy",
      "article-ecc0805b",
      "ecc0805b",
      "canada-detects-ai-enabled-attacks-on-government-sy-6d562b",
      "canada-detects-ai-enabled-attacks-on-government-systems"
    ]
  },
  {
    "slug": "rhsa-2026-106331-important-crun-security-update-68d04330",
    "title": "RHSA-2026:106331: Important: crun security update",
    "summary": "An update for crun is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106331",
    "publishedAt": "2026-12-01T21:27:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106331-important-crun-security-update",
      "article-68d04330",
      "68d04330",
      "rhsa-2026-106331-important-crun-security-update-2ee333"
    ]
  },
  {
    "slug": "zvbi-memory-flaws-could-enable-denial-or-code-exec-c2157711",
    "title": "zvbi Memory Flaws Could Enable Denial or Code Execution",
    "summary": "Memory handling flaws in the zvbi library could let attackers trigger denial of service or arbitrary code execution via crafted input. The issues, CVE-2025-2173 through CVE-2025-2177, arise from improper bounds checks during user data processing and have not been seen in the wild. Ubuntu advises installing the latest security updates that patch these CVEs; no interim workarounds exist.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9367-1",
    "publishedAt": "2026-12-01T21:13:47.000Z",
    "cves": [
      "CVE-2025-2173",
      "CVE-2025-2177"
    ],
    "additionalSources": [],
    "aliases": [
      "zvbi-memory-flaws-could-enable-denial-or-code-exec",
      "article-c2157711",
      "c2157711",
      "zvbi-memory-flaws-could-enable-denial-or-code-exec-7e5ca0",
      "zvbi-memory-flaws-could-enable-denial-or-code-execution"
    ]
  },
  {
    "slug": "usbguard-d-bus-interface-allows-unrestricted-usb-c-d853458b",
    "title": "USBGuard D-Bus Interface Allows Unrestricted USB Connections",
    "summary": "A flaw in USBGuard’s D-Bus interface fails to enforce access controls, enabling local attackers to connect any USB device. The vulnerability, present in usbguard-dbus daemon versions prior to the latest release, could allow malicious peripherals to bypass security policies without requiring elevated privileges. Users should update to the newest USBGuard package and verify D-Bus permissions; no temporary workaround is available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9366-1",
    "publishedAt": "2026-12-01T21:13:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usbguard-d-bus-interface-allows-unrestricted-usb-c",
      "article-d853458b",
      "d853458b",
      "usbguard-d-bus-interface-allows-unrestricted-usb-c-7e5ca4",
      "usbguard-d-bus-interface-allows-unrestricted-usb-connections"
    ]
  },
  {
    "slug": "usn-9365-1-the-sleuth-kit-vulnerabilities-a3ff27fe",
    "title": "USN-9365-1: The Sleuth Kit vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS and Ubuntu 16.04 LTS. (CVE-2017-13756) It was discovered that The Sleuth Kit incorrectly handled certain exFAT file system images. This issue only affected Ubuntu 16.04 LTS. (CVE-2017-13760) It was discovered that The Sleuth Kit incorrectly handled reading certain raw disk images, leading to an out-of-bounds read.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9365-1",
    "publishedAt": "2026-12-01T21:13:17.000Z",
    "cves": [
      "CVE-2017-13756",
      "CVE-2017-13760",
      "CVE-2018-11739",
      "CVE-2018-19497",
      "CVE-2019-1010065",
      "CVE-2019-14532",
      "CVE-2020-10232",
      "CVE-2020-10233",
      "CVE-2026-40024",
      "CVE-2026-40026"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9365-1-the-sleuth-kit-vulnerabilities",
      "article-a3ff27fe",
      "a3ff27fe",
      "usn-9365-1-the-sleuth-kit-vulnerabilities-7e5ca8"
    ]
  },
  {
    "slug": "usn-9364-1-rubyzip-vulnerabilities-97b7be4b",
    "title": "USN-9364-1: rubyzip vulnerabilities",
    "summary": "If a user or automated system were tricked into extracting a specially crafted ZIP archive, an attacker could possibly use this issue to write arbitrary files outside the destination directory. (CVE-2017-5946) It was discovered that rubyzip did not properly handle symbolic links and absolute paths in ZIP archives.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9364-1",
    "publishedAt": "2026-12-01T21:12:30.000Z",
    "cves": [
      "CVE-2017-5946",
      "CVE-2018-1000544"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9364-1-rubyzip-vulnerabilities",
      "article-97b7be4b",
      "97b7be4b",
      "usn-9364-1-rubyzip-vulnerabilities-7e5cab"
    ]
  },
  {
    "slug": "nokogiri-suffers-multiple-cve-vulnerabilities-dad7ee8a",
    "title": "Nokogiri Suffers Multiple CVE Vulnerabilities",
    "summary": "The Nokogiri Ruby library contains several vulnerabilities, including an inefficient regular expression that can trigger denial of service (CVE-2022-24836). Additional flaws involve out-of-bounds reads (CVE-2026-57235), use-after-free crashes that may expose sensitive data (CVE-2026-57236), and another use-after-free during XML attribute replacement. Red Hat and Ubuntu advise applying the latest Nokogiri patches via package managers; no workarounds are available.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9363-1",
    "publishedAt": "2026-12-01T21:12:19.000Z",
    "cves": [
      "CVE-2022-24836",
      "CVE-2026-57235",
      "CVE-2026-57236"
    ],
    "additionalSources": [],
    "aliases": [
      "nokogiri-suffers-multiple-cve-vulnerabilities",
      "article-dad7ee8a",
      "dad7ee8a",
      "nokogiri-suffers-multiple-cve-vulnerabilities-7e5caf"
    ]
  },
  {
    "slug": "aws-language-servers-patch-consent-and-boundary-fl-5ba6960e",
    "title": "AWS Language Servers Patch Consent and Boundary Flaws",
    "summary": "AWS disclosed five vulnerabilities in its Language Servers for AWS, affecting MCP consent checks, code review, and workspace boundary enforcement for symbolic links. The flaws, identified as CVE-2026-137931 through CVE-2026-137935, allow attackers to bypass consent or manipulate workspace boundaries, enabling code execution. AWS recommends upgrading to Language Servers 1.81.0 (npm @aws/lsp-codewhisperer 0.0.130) and restarting the IDE; no workarounds exist.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-206-aws/",
    "publishedAt": "2026-12-01T21:12:05.000Z",
    "cves": [
      "CVE-2026-137931",
      "CVE-2026-137935"
    ],
    "additionalSources": [],
    "aliases": [
      "aws-language-servers-patch-consent-and-boundary-fl",
      "article-5ba6960e",
      "5ba6960e",
      "aws-language-servers-patch-consent-and-boundary-fl-4bf14d",
      "aws-language-servers-patch-consent-and-boundary-flaws"
    ]
  },
  {
    "slug": "rtpengine-vulnerability-allows-remote-media-inject-81fbf053",
    "title": "RTPengine Vulnerability Allows Remote Media Injection",
    "summary": "The rtpengine media server fails to validate RTP packet sources during endpoint learning, enabling remote attackers to inject or intercept RTP and SRTP streams. This flaw permits unauthorized manipulation of real-time communications, potentially compromising confidentiality and integrity of voice and video traffic. Users should upgrade to the latest rtpengine release via package managers; no temporary mitigations are documented.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9362-1",
    "publishedAt": "2026-12-01T21:11:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rtpengine-vulnerability-allows-remote-media-inject",
      "article-81fbf053",
      "81fbf053",
      "rtpengine-vulnerability-allows-remote-media-inject-7e5cb3",
      "rtpengine-vulnerability-allows-remote-media-injection"
    ]
  },
  {
    "slug": "usn-9361-1-qbittorrent-vulnerabilities-b2823854",
    "title": "USN-9361-1: qBittorrent vulnerabilities",
    "summary": "This issue only affected Ubuntu 16.04 LTS. (CVE-2017-6503) It was discovered that the Web UI in qBittorrent did not set the X-Frame-Options header. This issue only affected Ubuntu 16.04 LTS. (CVE-2017-6504) It was discovered that qBittorrent did not properly sanitize torrent names and tracker addresses passed to the external program run on torrent completion.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9361-1",
    "publishedAt": "2026-12-01T21:11:18.000Z",
    "cves": [
      "CVE-2017-6503",
      "CVE-2017-6504",
      "CVE-2019-13640",
      "CVE-2024-51774",
      "CVE-2025-54310"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9361-1-qbittorrent-vulnerabilities",
      "article-b2823854",
      "b2823854",
      "usn-9361-1-qbittorrent-vulnerabilities-7e5cb7"
    ]
  },
  {
    "slug": "rhsa-2026-106005-important-python-markdown-securit-e59ffab7",
    "title": "RHSA-2026:106005: Important: python-markdown security update",
    "summary": "An update for python-markdown is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106005",
    "publishedAt": "2026-12-01T21:11:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106005-important-python-markdown-securit",
      "article-e59ffab7",
      "e59ffab7",
      "rhsa-2026-106005-important-python-markdown-securit-2ee328",
      "rhsa-2026-106005-important-python-markdown-security-update"
    ]
  },
  {
    "slug": "usn-9360-1-pgpdump-vulnerability-42e9f009",
    "title": "USN-9360-1: pgpdump vulnerability",
    "summary": "It was discovered that pgpdump incorrectly handled certain inputs, which could result in an infinite loop. An attacker could possibly use this issue to cause pgpdump to use excessive resources, leading to a denial of service.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9360-1",
    "publishedAt": "2026-12-01T21:10:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9360-1-pgpdump-vulnerability",
      "article-42e9f009",
      "42e9f009",
      "usn-9360-1-pgpdump-vulnerability-7e5cba"
    ]
  }
];
