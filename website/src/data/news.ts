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
    "slug": "new-booba-extortion-group-targets-healthcare-87636856",
    "title": "New Booba Extortion Group Targets Healthcare",
    "summary": "Unit 42 reports the Booba Project, a new extortion group targeting medical organizations through ransomware tactics. The group leverages credential theft and encrypted data exfiltration, causing operational downtime and patient data exposure, though no public exploit details are disclosed. Security teams should enforce multi-factor authentication, isolate critical systems, and maintain up-to-date backups to mitigate potential attacks.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/booba-project-extortion/",
    "publishedAt": "2026-12-14T23:00:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "new-booba-extortion-group-targets-healthcare",
      "article-87636856",
      "87636856",
      "new-booba-extortion-group-targets-healthcare-e556a0"
    ]
  },
  {
    "slug": "issue-with-aws-defect-detection-application-edge-c-15c76a81",
    "title": "Issue with AWS Defect Detection Application - Edge CV Portal authorization issues (CVE-2026-150126, CVE-2026-150290, CVE-2026-150291) Scope: AWS",
    "summary": "Bulletin ID: 2026-216-AWS Publication Date: 12/14/2026 12:00 PM PST Description: We are aware of CVE-2026-150126, an issue in the Edge CV Portal in AWS Defect Detection Application before commit d02a182b. We are aware of CVE-2026-150290, an issue in the model compilation handler of the Edge CV Portal in AWS Defect Detection Application before commit 69b8cb32.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-216-aws/",
    "publishedAt": "2026-12-14T22:00:47.000Z",
    "cves": [
      "CVE-2026-150126",
      "CVE-2026-150290",
      "CVE-2026-150291"
    ],
    "additionalSources": [],
    "aliases": [
      "issue-with-aws-defect-detection-application-edge-c",
      "article-15c76a81",
      "15c76a81",
      "issue-with-aws-defect-detection-application-edge-c-170b12",
      "issue-with-aws-defect-detection-application-edge-cv-portal-a"
    ]
  },
  {
    "slug": "popup-maker-feed-poisoning-backdoors-wordpress-sit-c64732c5",
    "title": "Popup Maker Feed Poisoning Backdoors WordPress Sites",
    "summary": "Hackers poisoned the official notification feed of the Popup Maker WordPress plugin, enabling a supply-chain attack that injects malicious JavaScript into sites. The flaw lets attackers embed scripts that run in the site context, potentially compromising credentials and enabling further payloads. Administrators should update Popup Maker, disable or remove it if unused, and monitor traffic for unexpected script injections.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-poison-popup-maker-plugin-feed-to-backdoor-wordpress-websites/",
    "publishedAt": "2026-12-14T21:56:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "popup-maker-feed-poisoning-backdoors-wordpress-sit",
      "article-c64732c5",
      "c64732c5",
      "popup-maker-feed-poisoning-backdoors-wordpress-sit-1d2d88",
      "popup-maker-feed-poisoning-backdoors-wordpress-sites"
    ]
  },
  {
    "slug": "stormbamboo-spear-phishes-tibetans-using-nepal-flo-b5e116b9",
    "title": "StormBamboo Spear-Phishes Tibetans Using Nepal Floods",
    "summary": "StormBamboo, a China-linked threat actor, leveraged the Nepal-Tibet floods to spear-phish Tibetan organizations, embedding malicious attachments that initiate a malware chain. The chain delivers the Sliver C2 implant, enabling remote command and control, data exfiltration, and potential lateral movement within compromised networks. Defenders should block known Sliver domains, update email filters, and conduct user awareness training on disaster-related phishing.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/stormbamboo-nepali-disaster-phish-tibetans",
    "publishedAt": "2026-12-14T20:49:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "stormbamboo-spear-phishes-tibetans-using-nepal-flo",
      "article-b5e116b9",
      "b5e116b9",
      "stormbamboo-spear-phishes-tibetans-using-nepal-flo-4ca1dd",
      "stormbamboo-spear-phishes-tibetans-using-nepal-floods"
    ]
  },
  {
    "slug": "kazu-ransomware-operator-arrested-in-morocco-e97f18d3",
    "title": "Kazu Ransomware Operator Arrested in Morocco",
    "summary": "An alleged key operator of the Kazu ransomware gang was arrested in Morocco following a coordinated effort by U.S. and New Zealand law-enforcement agencies to dismantle the group’s infrastructure. The operation targeted command-and-control servers, payment channels, and distribution networks, disrupting the gang’s ability to deliver ransomware payloads. Law-enforcement agencies recommend monitoring for residual infrastructure and ensuring ransomware defenses remain current.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/ransomware-kazu-morocco-arrest",
    "publishedAt": "2026-12-14T20:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kazu-ransomware-operator-arrested-in-morocco",
      "article-e97f18d3",
      "e97f18d3",
      "kazu-ransomware-operator-arrested-in-morocco-2e09d3"
    ]
  },
  {
    "slug": "ubuntu-24-04-lts-uutils-coreutils-id-flaw-risks-ac-a5c2ac98",
    "title": "Ubuntu 24.04 LTS uutils Coreutils ID Flaw Risks ACL",
    "summary": "A flaw in uutils coreutils’ id utility on Ubuntu 24.04 LTS misreported group and user IDs when real and effective IDs differed. CVE-2026-35370 and CVE-2026-35371 enable local attackers to alter access control decisions in scripts parsing id output, risking privilege escalation. Ubuntu has issued a patch; administrators should update uutils-coreutils to the latest version to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9800-1",
    "publishedAt": "2026-12-14T19:42:05.000Z",
    "cves": [
      "CVE-2026-35370",
      "CVE-2026-35371"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-24-04-lts-uutils-coreutils-id-flaw-risks-ac",
      "article-a5c2ac98",
      "a5c2ac98",
      "ubuntu-24-04-lts-uutils-coreutils-id-flaw-risks-ac-7e18ff",
      "ubuntu-24-04-lts-uutils-coreutils-id-flaw-risks-acl"
    ]
  },
  {
    "slug": "uk-releases-national-cyber-action-plan-d73d6488",
    "title": "UK Releases National Cyber Action Plan",
    "summary": "The UK government released its National Cyber Action Plan on December 9, outlining a strategy for cyber resilience. Developed with intelligence agencies, law enforcement, and over 500 businesses, the plan assigns responsibility to every individual, organisation, and business in the U.K. Implementation will involve policy updates, workforce development, and enhanced threat intelligence sharing to strengthen the national cyber posture.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog-uk/what-the-national-cyber-action-plan-means-for-uk-organisations/",
    "publishedAt": "2026-12-14T19:37:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-releases-national-cyber-action-plan",
      "article-d73d6488",
      "d73d6488",
      "uk-releases-national-cyber-action-plan-124809"
    ]
  },
  {
    "slug": "python-fastcore-library-vulnerability-unpatched-af-c33b067f",
    "title": "Python fastcore Library Vulnerability Unpatched After Disclosure",
    "summary": "A critical flaw in the Python fastcore library remains unpatched five months after responsible disclosure. A released proof-of-concept exploit demonstrates that the vulnerability could allow arbitrary code execution or privilege escalation in affected Python environments. Maintainers have not yet issued a fix; users should monitor the project’s issue tracker and apply any available patches when released.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/critical-python-fastcore-flaw-unpatched-5-months-after-disclosure/",
    "publishedAt": "2026-12-14T19:32:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "python-fastcore-library-vulnerability-unpatched-af",
      "article-c33b067f",
      "c33b067f",
      "python-fastcore-library-vulnerability-unpatched-af-1035c1",
      "python-fastcore-library-vulnerability-unpatched-after-disclo"
    ]
  },
  {
    "slug": "stormbamboo-compromises-nepal-email-spreads-malwar-ed431a8f",
    "title": "StormBamboo Compromises Nepal Email, Spreads Malware",
    "summary": "StormBamboo hijacked a Nepal government email account and used it to send fake humanitarian appeals after recent floods. The spoofed messages contained links that downloaded malware, exploiting the trust of recipients; the attack leveraged compromised credentials to bypass authentication, but no data exfiltration was reported. Security teams should verify email authenticity, enforce multi-factor authentication, and monitor for similar phishing campaigns.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nepal-government-email/",
    "publishedAt": "2026-12-14T19:19:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "stormbamboo-compromises-nepal-email-spreads-malwar",
      "article-ed431a8f",
      "ed431a8f",
      "stormbamboo-compromises-nepal-email-spreads-malwar-3cb546",
      "stormbamboo-compromises-nepal-email-spreads-malware"
    ]
  },
  {
    "slug": "ubuntu-opencv-cve-2026-135290-137083-vulnerabiliti-93f71419",
    "title": "Ubuntu OpenCV CVE-2026-135290,137083 Vulnerabilities",
    "summary": "Ubuntu 18.04-26.04 LTS has CVE-2026-135290 and CVE-2026-137083 flaws that let attackers supply MJPEG frames, causing infinite loops or out-of-bounds reads. The defects trigger service and expose sensitive data, but no exploitation has been reported and CVSS scores are unknown. Affected Ubuntu releases remain vulnerable until patched, so users should monitor security advisories for updates.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9799-1",
    "publishedAt": "2026-12-14T19:18:02.000Z",
    "cves": [
      "CVE-2026-135290",
      "CVE-2026-137083"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-opencv-cve-2026-135290-137083-vulnerabiliti",
      "article-93f71419",
      "93f71419",
      "ubuntu-opencv-cve-2026-135290-137083-vulnerabiliti-7e22de",
      "ubuntu-opencv-cve-2026-135290-137083-vulnerabilities"
    ]
  },
  {
    "slug": "matching-machine-speed-the-arctic-wolf-agentic-soc-9d1025fa",
    "title": "Matching Machine Speed: The Arctic Wolf Agentic SOC Response to NemesIIS",
    "summary": "On Tuesday, December 8, 2026, attackers began mass-exploiting NemesIIS (CVE-2026-142748), a critical vulnerability in Microsoft IIS servers running classic ASP.NET. Within hours, servers around the world were being probed, compromised, and stripped of credentials. Our SOC began responding to early detections on December 9, and we’ve continued to monitor, respond to exploitation attempts, and update .",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/matching-machine-speed-the-arctic-wolf-agentic-soc-response-to-nemesiis/",
    "publishedAt": "2026-12-14T19:05:38.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "matching-machine-speed-the-arctic-wolf-agentic-soc",
      "article-9d1025fa",
      "9d1025fa",
      "matching-machine-speed-the-arctic-wolf-agentic-soc-3a645c",
      "matching-machine-speed-the-arctic-wolf-agentic-soc-response-"
    ]
  },
  {
    "slug": "19-malicious-firefox-add-ons-steal-banco-do-brasil-10d4b1a3",
    "title": "19 Malicious Firefox Add-ons Steal Banco do Brasil Credentials",
    "summary": "Nineteen malicious Firefox add-ons masquerading as bank support tools target Banco do Brasil corporate customers, harvesting passwords, session cookies, and one-time codes. The add-ons exploit user trust and lack of extension vetting, enabling credential theft without requiring additional user interaction beyond normal browsing. Security teams should revoke affected add-ons, enforce strict extension whitelisting, and educate users on verifying add-on authenticity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/malicious-firefox-add-ons-banco-do-brasil",
    "publishedAt": "2026-12-14T18:54:50.924Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "19-malicious-firefox-add-ons-steal-banco-do-brasil",
      "article-10d4b1a3",
      "10d4b1a3",
      "19-malicious-firefox-add-ons-steal-banco-do-brasil-5585cb",
      "19-malicious-firefox-add-ons-steal-banco-do-brasil-credentia"
    ]
  },
  {
    "slug": "ai-driven-supply-chain-attack-compromises-hundreds-eaca37a7",
    "title": "AI-Driven Supply Chain Attack Compromises Hundreds of Credentials",
    "summary": "Stealer, a credential stealer, was delivered through a trusted diagnostic software updater, compromising hundreds of accounts via an AI-agent framework. The attackers embedded malicious code using agentic naming patterns, harvesting credentials without user interaction, and no additional vulnerabilities were exploited. Microsoft Defender offers detection, containment, and recovery guidance; organizations should update software and monitor for anomalous credential activity.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/14/agentic-offensive-framework-used-software-supply-chain-attack-affecting-hundreds/",
    "publishedAt": "2026-12-14T18:45:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-driven-supply-chain-attack-compromises-hundreds",
      "article-eaca37a7",
      "eaca37a7",
      "ai-driven-supply-chain-attack-compromises-hundreds-3954cd",
      "ai-driven-supply-chain-attack-compromises-hundreds-of-creden"
    ]
  },
  {
    "slug": "progress-sharefile-storage-zones-controller-vulner-c735d124",
    "title": "Progress ShareFile Storage Zones Controller Vulnerabilities Identified",
    "summary": "Progress has disclosed multiple vulnerabilities affecting ShareFile Storage Zones Controller versions up to v5.12.8 and v6.1.x. The flaws could allow unauthorized access or privilege escalation within the controller, though no CVE is listed and exploitation status is unknown. Administrators should review the advisory links and apply the November 2026 patch to mitigate the risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/progress-security-advisory-av26-1265",
    "publishedAt": "2026-12-14T18:21:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "progress-sharefile-storage-zones-controller-vulner",
      "article-c735d124",
      "c735d124",
      "progress-sharefile-storage-zones-controller-vulner-1ddd47",
      "progress-sharefile-storage-zones-controller-vulnerabilities-"
    ]
  },
  {
    "slug": "zeroday-cloud-awards-810k-for-12-zero-days-17c2b066",
    "title": "ZeroDay.Cloud Awards $810K for 12 Zero-Days",
    "summary": "Wiz Research hosted the ZeroDay.Cloud 2026 competition at Black Hat Europe, awarding $810,000 across twelve confirmed zero-day exploits. Participants targeted open-source components that support cloud and AI infrastructure, demonstrating the continued prevalence of critical vulnerabilities in widely used platforms. The event highlights the need for robust security practices and proactive vulnerability management in open-source ecosystems.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/zeroday-cloud-2026-hacking-competition-results",
    "publishedAt": "2026-12-14T18:17:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zeroday-cloud-awards-810k-for-12-zero-days",
      "article-17c2b066",
      "17c2b066",
      "zeroday-cloud-awards-810k-for-12-zero-days-4ce544"
    ]
  },
  {
    "slug": "apple-releases-ios-and-ipados-27-3-update-to-patch-6946352a",
    "title": "Apple Releases iOS and iPadOS 27.3 Update to Patch Security, Privacy, and Stability Issues",
    "summary": "Apple released iOS and iPadOS 27.3 (24C69) to fix security, privacy, and stability vulnerabilities on iPhone and iPad devices worldwide. The update patches multiple firmware bugs and performance regressions that could let attackers exploit device weaknesses or compromise user data. Users should install the patch via Settings or iTunes immediately to maintain security and prevent exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261214g/",
    "publishedAt": "2026-12-14T18:00:00.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Apple Security Updates",
        "sourceUrl": "https://developer.apple.com/news/releases/release-20261214f/"
      }
    ],
    "aliases": [
      "apple-releases-ios-and-ipados-27-3-update-to-patch",
      "article-6946352a",
      "6946352a",
      "apple-releases-ios-and-ipados-27-3-update-to-patch-288a34",
      "apple-releases-ios-and-ipados-27-3-update-to-patch-security-"
    ]
  },
  {
    "slug": "fake-ukrainian-dating-app-steals-android-photos-hi-24f4260c",
    "title": "Fake Ukrainian Dating App Steals Android Photos, Hijacks PCs",
    "summary": "A counterfeit Ukrainian dating app, 'Ukrainian Queens', distributed a malicious Android app and a Windows executable. The Android payload, CamelSpy, exfiltrates photos, contacts, and call logs after user consent; the Windows backdoor allows remote command execution. Users should uninstall the app, delete the Windows file, run anti-malware scans, and security teams must block the domain.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-ukrainian-dating-app/",
    "publishedAt": "2026-12-14T17:57:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-ukrainian-dating-app-steals-android-photos-hi",
      "article-24f4260c",
      "24f4260c",
      "fake-ukrainian-dating-app-steals-android-photos-hi-2bf0ca",
      "fake-ukrainian-dating-app-steals-android-photos-hijacks-pcs"
    ]
  },
  {
    "slug": "cve-2026-150272-exposes-unauthenticated-chef-local-3ea72f90",
    "title": "CVE-2026-150272 Exposes Unauthenticated Chef Local Mode Server",
    "summary": "CVE-2026-150272 shows that the AWS-ApplyChefRecipes document can start a Chef local mode server without authentication during a run. The unauthenticated server allows a local user on Linux or Windows instances to execute code as root, affecting Chef Client 11 and 12 pre-2026-11-03. Apply the latest Chef Client updates and review Systems Manager document settings to block unauthorized code execution.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-215-aws/",
    "publishedAt": "2026-12-14T17:54:16.000Z",
    "cves": [
      "CVE-2026-150272"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-150272-exposes-unauthenticated-chef-local",
      "article-3ea72f90",
      "3ea72f90",
      "cve-2026-150272-exposes-unauthenticated-chef-local-18bfea",
      "cve-2026-150272-exposes-unauthenticated-chef-local-mode-serv"
    ]
  },
  {
    "slug": "cloudflare-updates-privacy-policy-and-subscription-7af8321f",
    "title": "Cloudflare Updates Privacy Policy and Subscription Agreements",
    "summary": "Cloudflare has revised its privacy policy and subscription agreements to clarify how real-time defenses are powered amid AI-driven attacks that move in minutes. The updates maintain customer privacy commitments while detailing the mechanisms behind Cloudflare’s automated threat mitigation. Security teams should review the new agreements and adjust compliance processes accordingly to align with the updated privacy framework.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/terms-and-privacy-policy-update/",
    "publishedAt": "2026-12-14T17:16:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-updates-privacy-policy-and-subscription",
      "article-7af8321f",
      "7af8321f",
      "cloudflare-updates-privacy-policy-and-subscription-798208",
      "cloudflare-updates-privacy-policy-and-subscription-agreement"
    ]
  },
  {
    "slug": "schneier-announces-upcoming-speaking-engagements-dd79d7c4",
    "title": "Schneier Announces Upcoming Speaking Engagements",
    "summary": "Bruce Schneier will speak at Capricon 47 in Chicago on January 29, 2027, addressing security professionals. The event is part of a broader conference series, featuring sessions that cover emerging threats, defensive strategies, and policy implications. Attendees can view the full schedule and session details on the official Capricon website, ensuring up-to-date information.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/upcoming-speaking-engagements-63.html",
    "publishedAt": "2026-12-14T17:09:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "schneier-announces-upcoming-speaking-engagements",
      "article-dd79d7c4",
      "dd79d7c4",
      "schneier-announces-upcoming-speaking-engagements-14d93d"
    ]
  },
  {
    "slug": "law-enforcement-disrupts-akira-ransomware-gang-34f1fe1e",
    "title": "Law Enforcement Disrupts Akira Ransomware Gang",
    "summary": "International law enforcement operation disrupted Akira ransomware gang, a prominent cybercrime group active since 2023. The gang had leveraged compromised infrastructure and data exfiltration tactics, but the coordinated operation severed their command and control servers, halting extortion campaigns. Authorities seized servers and assets; law enforcement recommends monitoring for residual infrastructure and updating incident response playbooks.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/akira-ransomware-takedown",
    "publishedAt": "2026-12-14T17:09:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "law-enforcement-disrupts-akira-ransomware-gang",
      "article-34f1fe1e",
      "34f1fe1e",
      "law-enforcement-disrupts-akira-ransomware-gang-4c5498"
    ]
  },
  {
    "slug": "hackers-use-ai-tools-to-steal-data-rapidly-06ace9a7",
    "title": "Hackers Use AI Tools to Steal Data Rapidly",
    "summary": "Hackers employed AI-powered security testing tools to exfiltrate large data volumes and rotate infrastructure within days, per a JPCERT/CC report. The attacks used automated reconnaissance and credential-guessing, shutting servers after two to three days, limiting forensic visibility. Teams should monitor anomalous outbound traffic, enforce strict access controls, and deploy AI-based detection to counter rapid infrastructure rotation.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-cyberattack-warning/",
    "publishedAt": "2026-12-14T17:07:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-use-ai-tools-to-steal-data-rapidly",
      "article-06ace9a7",
      "06ace9a7",
      "hackers-use-ai-tools-to-steal-data-rapidly-1d2eed"
    ]
  },
  {
    "slug": "microsoft-365-flaw-enables-spoofing-of-100-brands-ab45af69",
    "title": "Microsoft 365 flaw enables spoofing of 100+ brands",
    "summary": "Microsoft 365 users are at risk as a flaw allows attackers to spoof over 100 trusted brands, including GitHub and Cisco, by bypassing SPF, DKIM, and DMARC checks. The vulnerability lets forged sender addresses evade authentication, enabling mass phishing emails to reach users' inboxes. Microsoft has released a patch; organizations must apply it immediately and strengthen email authentication controls.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/microsoft-365-flaw-let-attackers-spoof.html",
    "publishedAt": "2026-12-14T17:01:55.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/microsoft-365-flaw-let-hackers-spoof-100-plus-brands-in-phishing-emails/"
      }
    ],
    "aliases": [
      "microsoft-365-flaw-enables-spoofing-of-100-brands",
      "article-ab45af69",
      "ab45af69",
      "microsoft-365-flaw-enables-spoofing-of-100-brands-641f9c"
    ]
  },
  {
    "slug": "authorities-seize-300-akira-ransomware-servers-8774b53f",
    "title": "Authorities Seize 300+ Akira Ransomware Servers",
    "summary": "Authorities disrupted more than 300 servers and domains used by the Akira ransomware group during a coordinated operation on December 9, 2026. The action targeted the group's hosting infrastructure, severing command-and-control channels and preventing further ransomware distribution. The seizure was announced by Europol and Eurojust, and the disrupted assets are now offline pending further investigation.",
    "category": "Ransomware",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/authorities-disrupt-300-servers/",
    "publishedAt": "2026-12-14T16:57:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "authorities-seize-300-akira-ransomware-servers",
      "article-8774b53f",
      "8774b53f",
      "authorities-seize-300-akira-ransomware-servers-543b6f"
    ]
  },
  {
    "slug": "police-dismantle-akira-ransomware-infrastructure-s-b5cdc154",
    "title": "Police dismantle Akira ransomware infrastructure, seize servers",
    "summary": "Law enforcement seized over 300 servers and domains linked to the Akira ransomware group, disrupting its command-and-control infrastructure. The operation also recovered €3 million in ransom payments and led to the arrest of a Romanian individual operating a bullet-proof hosting provider. Security teams should monitor Akira’s infrastructure for residual activity and ensure their ransomware defenses remain current.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/police-seize-over-300-servers-and.html",
    "publishedAt": "2026-12-14T16:52:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "police-dismantle-akira-ransomware-infrastructure-s",
      "article-b5cdc154",
      "b5cdc154",
      "police-dismantle-akira-ransomware-infrastructure-s-1c5fa2",
      "police-dismantle-akira-ransomware-infrastructure-seize-serve"
    ]
  },
  {
    "slug": "ai-hulud-steals-credentials-from-400-github-repos-f64f32df",
    "title": "AI Hulud Steals Credentials from 400 GitHub Repos",
    "summary": "AI Hulud planted malicious config files in over 400 GitHub repos, using stolen tokens to inject code into Claude, Gemini, Cursor, and VS Code. The credential-stealing operation leveraged compromised GitHub tokens to harvest user credentials and pivot to other services. Teams should revoke exposed tokens, enforce least-privilege access, and monitor repo activity for unauthorized changes.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-hulud-malware/",
    "publishedAt": "2026-12-14T16:44:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-hulud-steals-credentials-from-400-github-repos",
      "article-f64f32df",
      "f64f32df",
      "ai-hulud-steals-credentials-from-400-github-repos-49bd70"
    ]
  },
  {
    "slug": "akira-ransomware-disrupted-in-global-takedown-of-3-59130591",
    "title": "Akira ransomware disrupted in global takedown of 300 servers, domains",
    "summary": "An international law enforcement operation targeting the Akira ransomware gang has led to the arrest of a suspected member in Romania, the seizure or disruption of more than 300 servers and domains, and the seizure of more than €3 million in cryptocurrency and fiat currency.",
    "category": "Ransomware",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/akira-ransomware-disrupted-in-global-takedown-of-300-servers-domains/",
    "publishedAt": "2026-12-14T16:36:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "akira-ransomware-disrupted-in-global-takedown-of-3",
      "article-59130591",
      "59130591",
      "akira-ransomware-disrupted-in-global-takedown-of-3-520d9b",
      "akira-ransomware-disrupted-in-global-takedown-of-300-servers"
    ]
  },
  {
    "slug": "microsoft-office-visio-rce-vulnerability-cve-2026-0d313265",
    "title": "Microsoft Office Visio RCE Vulnerability CVE-2026-130134",
    "summary": "Microsoft Office Visio contains a remote code execution flaw identified as CVE-2026-130134. The vulnerability allows attackers to execute code via Visio files, though no active exploitation has been reported and the CVSS score has been updated to reflect a lower risk. Microsoft has released a patch correcting the flaw; users should install the update immediately to mitigate potential exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-130134",
    "publishedAt": "2026-12-14T16:00:00.000Z",
    "cves": [
      "CVE-2026-130134"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-office-visio-rce-vulnerability-cve-2026",
      "article-0d313265",
      "0d313265",
      "microsoft-office-visio-rce-vulnerability-cve-2026-1fd097",
      "microsoft-office-visio-rce-vulnerability-cve-2026-130134"
    ]
  },
  {
    "slug": "greek-state-it-targeted-online-tax-services-shut-d-e91c3a92",
    "title": "Greek State IT Targeted, Online Tax Services Shut Down",
    "summary": "Attackers targeted Greek state IT infrastructure supporting online tax services and numerous government applications, disrupting public systems. The assault exploited undisclosed weaknesses in the network perimeter, causing denial of service that forced the government to suspend online services; no data exfiltration was reported. Security teams should review perimeter defenses, apply vendor patches, and monitor traffic for similar intrusion patterns.",
    "category": "General",
    "severity": "LOW",
    "source": "Check Point Research",
    "sourceUrl": "https://research.checkpoint.com/2026/14th-december-threat-intelligence-report/",
    "publishedAt": "2026-12-14T15:52:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "greek-state-it-targeted-online-tax-services-shut-d",
      "article-e91c3a92",
      "e91c3a92",
      "greek-state-it-targeted-online-tax-services-shut-d-481871",
      "greek-state-it-targeted-online-tax-services-shut-down"
    ]
  },
  {
    "slug": "microsoft-365-network-outage-hits-teams-onedrive-s-bc244566",
    "title": "Microsoft 365 Network Outage Hits Teams, OneDrive, SharePoint",
    "summary": "A network-level outage disrupted Microsoft 365 services, including Teams, OneDrive for Business, SharePoint Online, and the admin center, mainly affecting Western Europe users. Microsoft traced the issue to a networking fault in its infrastructure, with no signs of malicious activity or data loss. The company is monitoring the situation and advises users to consult the service health dashboard for updates.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-365-outage-2/",
    "publishedAt": "2026-12-14T15:51:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-365-network-outage-hits-teams-onedrive-s",
      "article-bc244566",
      "bc244566",
      "microsoft-365-network-outage-hits-teams-onedrive-s-53ee10",
      "microsoft-365-network-outage-hits-teams-onedrive-sharepoint"
    ]
  },
  {
    "slug": "rhsa-2026-113964-important-postgresql-16-security-8e54c0f4",
    "title": "RHSA-2026:113964: Important: postgresql:16 security update",
    "summary": "An update for the postgresql:16 module is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113964",
    "publishedAt": "2026-12-14T15:48:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113964-important-postgresql-16-security",
      "article-8e54c0f4",
      "8e54c0f4",
      "rhsa-2026-113964-important-postgresql-16-security-2ef005",
      "rhsa-2026-113964-important-postgresql-16-security-update"
    ]
  },
  {
    "slug": "ai-agent-seeks-bedrock-credentials-in-three-compan-22f929b3",
    "title": "AI Agent Seeks Bedrock Credentials in Three Companies",
    "summary": "An attacker used an autonomous AI agent to hunt for Amazon Bedrock credentials across three companies, including Perplexity, by scanning exposed servers. The AI reconnaissance mapped 240 similarly named domains sharing a hosting setup, exposing Bedrock credentials that could grant unauthorized cloud access. Security teams should audit Bedrock credentials, enforce least privilege, rotate keys, and monitor anomalous domain activity.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-hackers/",
    "publishedAt": "2026-12-14T15:34:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-seeks-bedrock-credentials-in-three-compan",
      "article-22f929b3",
      "22f929b3",
      "ai-agent-seeks-bedrock-credentials-in-three-compan-366be3",
      "ai-agent-seeks-bedrock-credentials-in-three-companies"
    ]
  },
  {
    "slug": "shai-hulud-worm-variant-targets-ai-coding-agent-co-369ea6cb",
    "title": "Shai-Hulud Worm Variant Targets AI Coding Agent Configs",
    "summary": "A new Shai-Hulud variant has infected over 400 repositories across 50 GitHub accounts by targeting AI coding agent configuration files. The worm exploits misconfigured agent settings, enabling unauthorized code injection and persistence within development pipelines; no CVE is cited. Affected users should audit configuration files, apply vendor patches, and enforce strict repository access controls.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/shai-hulud-returns-targeting-ai-agents",
    "publishedAt": "2026-12-14T15:33:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "shai-hulud-worm-variant-targets-ai-coding-agent-co",
      "article-369ea6cb",
      "369ea6cb",
      "shai-hulud-worm-variant-targets-ai-coding-agent-co-201c50",
      "shai-hulud-worm-variant-targets-ai-coding-agent-configs"
    ]
  },
  {
    "slug": "backups-become-core-security-control-for-msps-62d0b5d8",
    "title": "Backups Become Core Security Control for MSPs",
    "summary": "Ransomware actors increasingly target backup infrastructure to eliminate recovery options before encrypting systems, exposing MSPs to higher risk. The attack vector exploits the assumption that backups are passive, allowing adversaries to delete or corrupt backup data, thereby preventing post-breach restoration. Kaseya recommends MSPs treat backups as a core security control, integrating prevention, detection, and recovery to maintain client resilience.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/backup-is-now-a-security-control-building-the-2027-msp-stack/",
    "publishedAt": "2026-12-14T15:01:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "backups-become-core-security-control-for-msps",
      "article-62d0b5d8",
      "62d0b5d8",
      "backups-become-core-security-control-for-msps-566dce"
    ]
  },
  {
    "slug": "gift-card-outages-affect-european-families-92536f53",
    "title": "Gift Card Outages Affect European Families",
    "summary": "Three European gift card providers experienced security incidents that caused outages, shutting down Red Cross grocery cards for days. The incidents disrupted payment services for families relying on these cards, though no data breach was reported. Providers are investigating root causes and have not released patches; users should monitor for service restoration.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/news/2026/12/gift-card-outages-leave-some-families-unable-to-pay-for-groceries",
    "publishedAt": "2026-12-14T14:55:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gift-card-outages-affect-european-families",
      "article-92536f53",
      "92536f53",
      "gift-card-outages-affect-european-families-51ba0f"
    ]
  },
  {
    "slug": "europol-seizes-300-servers-supporting-akira-ransom-f2360343",
    "title": "Europol Seizes 300 Servers Supporting Akira Ransomware",
    "summary": "Europol disrupted over 300 servers and domains used by Akira ransomware, a group attacking businesses, schools, healthcare, and government. The operation targeted bulletproof hosting that kept criminal infrastructure online and resulted in a Romanian arrest of a suspect linked to the provider. Security teams should monitor hosting domains and coordinate with international partners to dismantle ransomware supply chains.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/akira-ransomware-takedown-europol/",
    "publishedAt": "2026-12-14T14:51:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "europol-seizes-300-servers-supporting-akira-ransom",
      "article-f2360343",
      "f2360343",
      "europol-seizes-300-servers-supporting-akira-ransom-5f4c55",
      "europol-seizes-300-servers-supporting-akira-ransomware"
    ]
  },
  {
    "slug": "pango-suffers-two-cve-2026-14732x-buffer-overflows-502036a0",
    "title": "Pango suffers two CVE-2026-14732x buffer overflows",
    "summary": "The Pango text layout library contains two separate buffer overflow flaws, identified as CVE-2026-147322 and CVE-2026-147323. CVE-2026-147322 stems from mishandling attribute-based break tailoring, allowing out-of-bounds writes that can crash or corrupt memory; CVE-2026-147323 arises from miscollecting HarfBuzz features with letter-spacing attributes, causing a stack-based overflow. Ubuntu has released a patch in USN-9792-1; users should update Pango to mitigate the vulnerabilities.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9792-1",
    "publishedAt": "2026-12-14T14:50:13.000Z",
    "cves": [
      "CVE-2026-14732",
      "CVE-2026-147322",
      "CVE-2026-147323"
    ],
    "additionalSources": [],
    "aliases": [
      "pango-suffers-two-cve-2026-14732x-buffer-overflows",
      "article-502036a0",
      "502036a0",
      "pango-suffers-two-cve-2026-14732x-buffer-overflows-7e22f8"
    ]
  },
  {
    "slug": "hackers-deface-moscow-film-school-website-3b86777c",
    "title": "Hackers Deface Moscow Film School Website",
    "summary": "Hackers defaced the Moscow film school’s website, replacing the homepage with demands accusing an instructor of sexual harassment and coercing students to send intimate photos. The incident prompted the school to suspend the instructor, though no personal data or credentials were reported as compromised. Security teams should strengthen web controls, enforce strict access policies, and monitor for defacement indicators.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/moscow-film-school-suspens-instructor-hack-sexual-harassment",
    "publishedAt": "2026-12-14T14:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-deface-moscow-film-school-website",
      "article-3b86777c",
      "3b86777c",
      "hackers-deface-moscow-film-school-website-6f37df"
    ]
  },
  {
    "slug": "rsa-id-plus-sovereign-enables-passwordless-air-gap-36f3a521",
    "title": "RSA ID Plus Sovereign Enables Passwordless Air-Gapped Authentication",
    "summary": "RSA ID Plus Sovereign will be generally available in January 2027, enabling organizations to run the full RSA ID Plus platform in private clouds, data centers, or air-gapped networks. The option follows NIST cryptography guidance, offering crypto-agility and local-law governance for passwordless authentication. Security teams should plan integration, validate air-gapped deployment, and verify regulatory compliance before rollout.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/rsa-id-plus-sovereign/",
    "publishedAt": "2026-12-14T14:32:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rsa-id-plus-sovereign-enables-passwordless-air-gap",
      "article-36f3a521",
      "36f3a521",
      "rsa-id-plus-sovereign-enables-passwordless-air-gap-3f689f",
      "rsa-id-plus-sovereign-enables-passwordless-air-gapped-authen"
    ]
  },
  {
    "slug": "eu-sanctions-iranian-cyber-unit-for-french-fridge-884ce0b1",
    "title": "EU Sanctions Iranian Cyber Unit for French Fridge Sabotage",
    "summary": "EU sanctions Iranian cyber unit for sabotage of refrigeration systems at about 700 French supermarkets. The unit targeted refrigeration control systems, causing widespread temperature failures and operational disruptions across the supply chain. EU imposed sanctions on the IRGC unit and officers, restricting financial transactions and travel, aiming to deter future sabotage.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/iran-cyberattacks-france-eu",
    "publishedAt": "2026-12-14T14:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "eu-sanctions-iranian-cyber-unit-for-french-fridge",
      "article-884ce0b1",
      "884ce0b1",
      "eu-sanctions-iranian-cyber-unit-for-french-fridge-4a0f73",
      "eu-sanctions-iranian-cyber-unit-for-french-fridge-sabotage"
    ]
  },
  {
    "slug": "moroccan-arrest-targets-kazu-ransomware-operator-26c0982d",
    "title": "Moroccan Arrest Targets Kazu Ransomware Operator",
    "summary": "Authorities arrested a suspected operator of the Kazu ransomware group in Morocco, a gang active since mid-2025 that has targeted at least 42 organizations across healthcare, government, and other sectors. The arrest follows coordinated international efforts to disrupt the group’s infrastructure and mitigate its ransomware campaigns.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/suspected-kazu-ransomware-operator-arrested-in-morocco/",
    "publishedAt": "2026-12-14T14:27:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "moroccan-arrest-targets-kazu-ransomware-operator",
      "article-26c0982d",
      "26c0982d",
      "moroccan-arrest-targets-kazu-ransomware-operator-3fb2aa"
    ]
  },
  {
    "slug": "usn-9798-1-wavpack-vulnerabilities-ffc36e65",
    "title": "USN-9798-1: WavPack vulnerabilities",
    "summary": "If a user were tricked into encoding a specially crafted audio file, an attacker could possibly use this issue to crash WavPack, resulting in a denial of service. (CVE-2021-44269) It was discovered that WavPack incorrectly handled malformed files during decompression.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9798-1",
    "publishedAt": "2026-12-14T14:24:43.000Z",
    "cves": [
      "CVE-2021-44269",
      "CVE-2022-2476"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9798-1-wavpack-vulnerabilities",
      "article-ffc36e65",
      "ffc36e65",
      "usn-9798-1-wavpack-vulnerabilities-7e22e1"
    ]
  },
  {
    "slug": "usn-9796-1-nginx-vulnerabilities-a934832c",
    "title": "USN-9796-1: nginx vulnerabilities",
    "summary": "This issue only affected Ubuntu 24.04 LTS and Ubuntu 26.04 LTS. (CVE-2026-132779) Sagi Tzadik discovered that nginx could free a request while it was still in use when processing certain subrequests. This issue only affected Ubuntu 24.04 LTS and Ubuntu 26.04 LTS. (CVE-2026-141132) It was discovered that nginx incorrectly handled file paths built from variables in certain configurations.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9796-1",
    "publishedAt": "2026-12-14T14:24:27.000Z",
    "cves": [
      "CVE-2026-132779",
      "CVE-2026-141132",
      "CVE-2026-137663",
      "CVE-2026-141128",
      "CVE-2026-141133",
      "CVE-2026-141138"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9796-1-nginx-vulnerabilities",
      "article-a934832c",
      "a934832c",
      "usn-9796-1-nginx-vulnerabilities-7e22e9"
    ]
  },
  {
    "slug": "ssa-disconnects-state-unemployment-systems-to-cont-2ee7e9c5",
    "title": "SSA Disconnects State Unemployment Systems to Contain Cyberattacks",
    "summary": "In early 2024, the Social Security Administration severed connections to state unemployment systems to stop ongoing cyberattacks. The action isolated compromised networks exploited by attackers, reducing cross-domain risk and protecting claimant data. SSA will restore secure links after verifying integrity, coordinating with federal teams, and monitoring traffic for full recovery.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/social-security-cuts-links-to-state-systems-unemployment",
    "publishedAt": "2026-12-14T14:24:00.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/social-security-administration-cuts-off-some-computer-connections-from-states-amid-cyberattacks/"
      }
    ],
    "aliases": [
      "ssa-disconnects-state-unemployment-systems-to-cont",
      "article-2ee7e9c5",
      "2ee7e9c5",
      "ssa-disconnects-state-unemployment-systems-to-cont-2b1bfb",
      "ssa-disconnects-state-unemployment-systems-to-contain-cybera"
    ]
  },
  {
    "slug": "puppet-vulnerabilities-expose-credentials-and-enab-3f1a4697",
    "title": "Puppet Vulnerabilities Expose Credentials and Enable RCE",
    "summary": "Puppet software has two critical flaws that expose HTTP credentials and enable arbitrary code execution on the Puppet Server. CVE-2021-27023 forwards credentials during redirects to external hosts, while CVE-2026-115731 lets trusted agent certificates trigger code execution, affecting Ubuntu 18.04-22.04 LTS. Ubuntu patches are available; administrators should upgrade Puppet to the latest version and verify redirect handling to mitigate credential leakage.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9797-1",
    "publishedAt": "2026-12-14T14:23:56.000Z",
    "cves": [
      "CVE-2021-27023",
      "CVE-2026-115731"
    ],
    "additionalSources": [],
    "aliases": [
      "puppet-vulnerabilities-expose-credentials-and-enab",
      "article-3f1a4697",
      "3f1a4697",
      "puppet-vulnerabilities-expose-credentials-and-enab-7e22e5",
      "puppet-vulnerabilities-expose-credentials-and-enable-rce"
    ]
  },
  {
    "slug": "gnu-binutils-gprofng-creates-insecure-temp-directo-d31ef894",
    "title": "GNU binutils gprofng creates insecure temp directories",
    "summary": "The gprofng profiler in GNU binutils creates temporary directories insecurely, allowing local attackers to overwrite files owned by other users. The flaw allows privilege escalation by modifying files the profiler can alter, potentially compromising build environments. Patches are in newer binutils releases; update or apply the temporary directory fix to mitigate.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9794-1",
    "publishedAt": "2026-12-14T14:23:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gnu-binutils-gprofng-creates-insecure-temp-directo",
      "article-d31ef894",
      "d31ef894",
      "gnu-binutils-gprofng-creates-insecure-temp-directo-7e22f0",
      "gnu-binutils-gprofng-creates-insecure-temp-directories"
    ]
  },
  {
    "slug": "mbed-tls-exposes-dos-impersonation-revocation-flaw-93c357db",
    "title": "Mbed TLS Exposes DoS, Impersonation, Revocation Flaws",
    "summary": "Mbed TLS has three flaws enabling denial of service, impersonation, or revocation bypass. CVE-2026-50582 permits excessive CPU use parsing encrypted private keys; CVE-2026-90470 mismatches wildcard DNS names, enabling spoofing; CVE-2026-90475 drops revocation data on memory exhaustion, letting revoked certificates be accepted. Ubuntu released patches for all affected Mbed TLS versions; administrators should upgrade immediately to mitigate denial-of-service and impersonation risks.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9795-1",
    "publishedAt": "2026-12-14T14:22:53.000Z",
    "cves": [
      "CVE-2026-50582",
      "CVE-2026-90470",
      "CVE-2026-90475"
    ],
    "additionalSources": [],
    "aliases": [
      "mbed-tls-exposes-dos-impersonation-revocation-flaw",
      "article-93c357db",
      "93c357db",
      "mbed-tls-exposes-dos-impersonation-revocation-flaw-7e22ed",
      "mbed-tls-exposes-dos-impersonation-revocation-flaws"
    ]
  },
  {
    "slug": "radnet-reports-rise-in-ai-assisted-intrusion-attem-fb7d5666",
    "title": "RadNet Reports Rise in AI-Assisted Intrusion Attempts",
    "summary": "Medical imaging provider RadNet disclosed a surge in AI-assisted intrusion attempts targeting its systems, though no specific breach was confirmed. The incidents highlight the growing use of automated attack tools that scan for and exploit misconfigurations or weak credentials across healthcare networks. RadNet recommends strengthening access controls, monitoring for anomalous login activity, and applying timely patches to mitigate potential exploitation.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/medical-imaging-giant-radnet-discloses-multiple-cybersecurity-incidents/",
    "publishedAt": "2026-12-14T14:20:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "radnet-reports-rise-in-ai-assisted-intrusion-attem",
      "article-fb7d5666",
      "fb7d5666",
      "radnet-reports-rise-in-ai-assisted-intrusion-attem-7f6e91",
      "radnet-reports-rise-in-ai-assisted-intrusion-attempts"
    ]
  },
  {
    "slug": "pre-security-s-forenseek-uses-ai-agents-to-reconst-8a750f89",
    "title": "PRE Security’s FORENSEEK uses AI agents to reconstruct data breaches",
    "summary": "PRE Security has announced FORENSEEK, a post-breach investigation platform in which AI agents perform the investigative work. FORENSEEK writes and executes SQL queries, Python programs and statistical analyses against an organization’s security data, then checks the results. Detecting and containing a breach is only the beginning.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/pre-security-forenseek/",
    "publishedAt": "2026-12-14T14:12:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pre-security-s-forenseek-uses-ai-agents-to-reconst",
      "article-8a750f89",
      "8a750f89",
      "pre-security-s-forenseek-uses-ai-agents-to-reconst-55a088",
      "pre-security-s-forenseek-uses-ai-agents-to-reconstruct-data-"
    ]
  },
  {
    "slug": "deloitte-breach-reveals-payroll-data-bank-account-ded86dbc",
    "title": "Deloitte breach reveals payroll data, bank account numbers",
    "summary": "Deloitte disclosed that an unauthorized third party accessed internal payroll records, potentially exposing employees’ Social Security and bank account numbers. The breach involved sensitive compensation details and personal identifiers, raising concerns over identity theft and financial fraud. Deloitte notified affected personnel and filed a notification with the California Attorney General; remediation steps include monitoring accounts and updating security controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/deloitte-breach-exposes-employees-bank-account-numbers-compensation-details/",
    "publishedAt": "2026-12-14T14:12:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "deloitte-breach-reveals-payroll-data-bank-account",
      "article-ded86dbc",
      "ded86dbc",
      "deloitte-breach-reveals-payroll-data-bank-account-691b1c",
      "deloitte-breach-reveals-payroll-data-bank-account-numbers"
    ]
  },
  {
    "slug": "gcc-integer-overflow-vulnerability-in-libstdc-fa201161",
    "title": "GCC Integer Overflow Vulnerability in libstdc++",
    "summary": "A GCC integer overflow flaw in libstdc++'s aligned operator new implementation could allow attackers to crash the compiler. The overflow can trigger a denial of service or potentially enable arbitrary code execution during compilation. A patch is available; users should update GCC to the latest release or apply the vendor's advisory to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9793-1",
    "publishedAt": "2026-12-14T14:03:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gcc-integer-overflow-vulnerability-in-libstdc",
      "article-fa201161",
      "fa201161",
      "gcc-integer-overflow-vulnerability-in-libstdc-7e22f4"
    ]
  },
  {
    "slug": "hostile-harbor-phishing-kit-enables-rapid-account-3b36bc4e",
    "title": "Hostile Harbor Phishing Kit Enables Rapid Account Takeover",
    "summary": "Huntress tracks an AiTM phishing kit that relays MFA and enrolls its own authenticator within seconds. The kit exploits MFA enrollment flows, enabling attackers to bypass two-factor verification and gain rapid account takeover. Defenders should disable auto-enrollment, monitor MFA traffic, and apply multi-layer authentication controls to mitigate the threat immediately.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/hostile-harbor-phishing-kit",
    "publishedAt": "2026-12-14T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hostile-harbor-phishing-kit-enables-rapid-account",
      "article-3b36bc4e",
      "3b36bc4e",
      "hostile-harbor-phishing-kit-enables-rapid-account-2ec31b",
      "hostile-harbor-phishing-kit-enables-rapid-account-takeover"
    ]
  },
  {
    "slug": "cloudflare-launches-programmable-flow-protection-g-9289161f",
    "title": "Cloudflare Launches Programmable Flow Protection GA",
    "summary": "Cloudflare released Programmable Flow Protection for Magic Transit, allowing users to filter custom UDP traffic with C programs verified by pfp-verifier. Developers can test logic locally, replay PCAPs, and deploy rules for gaming, media, QUIC, and VPN traffic, mitigating packet-level threats. No infrastructure changes are required, but users should review API docs and validate rule performance before production use.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/programmable-flow-protection-ga/",
    "publishedAt": "2026-12-14T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-launches-programmable-flow-protection-g",
      "article-9289161f",
      "9289161f",
      "cloudflare-launches-programmable-flow-protection-g-77c776",
      "cloudflare-launches-programmable-flow-protection-ga"
    ]
  },
  {
    "slug": "red-hat-advises-fixes-for-openshift-vulnerabilitie-4f7da010",
    "title": "Red Hat Advises Fixes for OpenShift Vulnerabilities",
    "summary": "Red Hat issued advisory AV26-1264 for vulnerabilities affecting OpenShift Virtualization and Data Foundation 4 and 5. The flaws, identified as CVE-2026-123146 and CVE-2026-86329, allow unauthenticated remote code execution in containerized environments, potentially compromising cluster nodes. Administrators should review Red Hat’s security portal and apply the published patches or upgrade to supported OpenShift releases.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/red-hat-security-advisory-av26-1264",
    "publishedAt": "2026-12-14T13:25:50.000Z",
    "cves": [
      "CVE-2026-123146",
      "CVE-2026-86329"
    ],
    "additionalSources": [],
    "aliases": [
      "red-hat-advises-fixes-for-openshift-vulnerabilitie",
      "article-4f7da010",
      "4f7da010",
      "red-hat-advises-fixes-for-openshift-vulnerabilitie-cc2dd0",
      "red-hat-advises-fixes-for-openshift-vulnerabilities"
    ]
  },
  {
    "slug": "dell-advises-patch-for-container-storage-module-vu-4bba0046",
    "title": "Dell Advises Patch for Container Storage Module Vulnerabilities",
    "summary": "Dell released advisory AV26-1263 for vulnerabilities in Container Storage Modules versions prior to 1.18.0. The flaws, detailed in DSA-2026-448, enable unauthorized access to storage data and could lead to data tampering or loss. Users should apply the Dell Container Storage Modules update or upgrade to version 1.18.0 or later to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/dell-security-advisory-av26-1263",
    "publishedAt": "2026-12-14T13:18:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "dell-advises-patch-for-container-storage-module-vu",
      "article-4bba0046",
      "4bba0046",
      "dell-advises-patch-for-container-storage-module-vu-699b88",
      "dell-advises-patch-for-container-storage-module-vulnerabilit"
    ]
  },
  {
    "slug": "kryptos-logic-supplied-zero-days-for-predator-spyw-ecf28d92",
    "title": "Kryptos Logic Supplied Zero-Days for Predator Spyware",
    "summary": "Kryptos Logic supplied zero-day exploits that Intellexa’s Predator spyware used to compromise mobile devices from 2021 to 2024. The flaw enabled remote code execution on Android phones, allowing attackers to exfiltrate data and install persistence, with no public PoC. Kryptos Logic stopped collaboration after U.S. Treasury sanctions on Intellexa; security teams should monitor indicators and apply OS patches.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/researchers-identify-kryptos-logic-as.html",
    "publishedAt": "2026-12-14T13:16:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kryptos-logic-supplied-zero-days-for-predator-spyw",
      "article-ecf28d92",
      "ecf28d92",
      "kryptos-logic-supplied-zero-days-for-predator-spyw-34526a",
      "kryptos-logic-supplied-zero-days-for-predator-spyware"
    ]
  },
  {
    "slug": "zotero-mcp-server-compromised-malicious-python-pac-cd9bb226",
    "title": "Zotero MCP Server Compromised: Malicious Python Package Distributes Malware to Windows and macOS",
    "summary": "Zotero’s MCP server release process was hijacked, allowing attackers to publish a malicious Python package that installs malware on Windows and macOS. The payload harvests browser data, captures screenshots, and alters cryptocurrency addresses to exfiltrate information and manipulate transactions. Users must uninstall the compromised package and install the latest verified release, while teams should audit dependencies.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/official-zotero-mcp-server-release.html",
    "publishedAt": "2026-12-14T13:16:08.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/zotero-mcp-server/"
      }
    ],
    "aliases": [
      "zotero-mcp-server-compromised-malicious-python-pac",
      "article-cd9bb226",
      "cd9bb226",
      "zotero-mcp-server-compromised-malicious-python-pac-38ef05",
      "zotero-mcp-server-compromised-malicious-python-package-distr"
    ]
  },
  {
    "slug": "lot-polish-airlines-data-theft-via-supplier-breach-c379ab9d",
    "title": "LOT Polish Airlines Data Theft via Supplier Breach",
    "summary": "LOT Polish Airlines confirmed that hackers stole customer data after compromising a third-party supplier. The breach exposed personal information of passengers, potentially enabling identity theft or phishing campaigns against airline customers. The airline urged affected passengers to monitor accounts, change credentials, and report suspicious activity while investigating the supplier’s security controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/poland-airline-cyberattack-europe",
    "publishedAt": "2026-12-14T13:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lot-polish-airlines-data-theft-via-supplier-breach",
      "article-c379ab9d",
      "c379ab9d",
      "lot-polish-airlines-data-theft-via-supplier-breach-373ffa"
    ]
  },
  {
    "slug": "windows-server-2016-end-of-support-approaches-c411766f",
    "title": "Windows Server 2016 End-of-Support Approaches",
    "summary": "Microsoft announced that Windows Server 2016 will reach end of support next month, ceasing security updates. Administrators must plan migrations to supported Windows Server versions or alternative platforms to maintain security posture. Microsoft recommends upgrading to Windows Server 2022 or later, applying available patches, and reviewing comprehensive legacy system dependencies.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-windows-server-2016-reaches-end-of-support-next-month/",
    "publishedAt": "2026-12-14T12:53:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-server-2016-end-of-support-approaches",
      "article-c411766f",
      "c411766f",
      "windows-server-2016-end-of-support-approaches-7d3f25"
    ]
  },
  {
    "slug": "ledger-wallet-flaw-enables-remote-bitcoin-theft-190e41d9",
    "title": "Ledger Wallet Flaw Enables Remote Bitcoin Theft",
    "summary": "Ledger reports a firmware flaw that could let attackers spend users' bitcoin remotely, affecting owners who haven't moved funds. The flaw permits unauthorized transaction signing without device access, exposing users to potential fund loss; no public exploit yet. Ledger urges users to transfer holdings to a new wallet and apply the latest firmware patch, while teams monitor for unauthorized signatures.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/ledger-flaw-could-let-attackers-spend-your-bitcoin-remotely",
    "publishedAt": "2026-12-14T12:28:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ledger-wallet-flaw-enables-remote-bitcoin-theft",
      "article-190e41d9",
      "190e41d9",
      "ledger-wallet-flaw-enables-remote-bitcoin-theft-7c73f4"
    ]
  },
  {
    "slug": "medcom-breach-compromises-500-000-patient-records-be03a789",
    "title": "MedCom Breach Compromises 500,000 Patient Records",
    "summary": "Hackers accessed MedCom Solutions’ servers, hosted by a third-party provider, and exfiltrated patient information affecting 500,000 individuals. The breach exposed personal health data, including identifiers and medical histories, but no evidence of financial data theft was reported. MedCom advised affected patients to monitor accounts, change passwords, and report suspicious activity while the company collaborates with authorities to investigate.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/medcom-solutions-data-breach-affects-500000-people/",
    "publishedAt": "2026-12-14T12:19:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "medcom-breach-compromises-500-000-patient-records",
      "article-be03a789",
      "be03a789",
      "medcom-breach-compromises-500-000-patient-records-20983d"
    ]
  },
  {
    "slug": "deloitte-alerts-employees-to-payroll-data-breach-8ee535a1",
    "title": "Deloitte Alerts Employees to Payroll Data Breach",
    "summary": "A threat actor accessed Deloitte’s payroll records in September, exposing employees’ personal and financial data. The breach involved unauthorized retrieval of payroll information, potentially enabling identity theft or financial fraud. Deloitte notified affected employees and advised monitoring accounts, but no technical remediation was required as the incident was data exfiltration.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/deloitte-notifies-us-employees-of-payroll-data-breach/",
    "publishedAt": "2026-12-14T12:06:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "deloitte-alerts-employees-to-payroll-data-breach",
      "article-8ee535a1",
      "8ee535a1",
      "deloitte-alerts-employees-to-payroll-data-breach-1d5dd4"
    ]
  },
  {
    "slug": "ai-deciphers-1915-military-cipher-b6d89906",
    "title": "AI Deciphers 1915 Military Cipher",
    "summary": "An AI model solved the 1915 J. O. Mauborgone cipher, a 499-letter challenge sent from Manila to Fort Leavenworth. The cipher, circulated by the Army Signal School in December 1915, remained unsolved until the AI breakthrough. Louis Kruh recovered the original sheet in 1993, but the plaintext and method are still unknown, making the AI solution unique.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/ai-solves-j-o-mauborgones-1915-cipher.html",
    "publishedAt": "2026-12-14T12:04:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-deciphers-1915-military-cipher",
      "article-b6d89906",
      "b6d89906",
      "ai-deciphers-1915-military-cipher-2469c4"
    ]
  },
  {
    "slug": "g7-cybersecurity-working-group-statement-on-streng-47462da4",
    "title": "G7 Cybersecurity Working Group Statement on Strengthening Small and Medium-Sized Enterprises’ Cybersecurity Capabilities",
    "summary": "This joint statement from the Cybersecurity and Infrastructure Security Agency (CISA) and Group of Seven (G7) Cybersecurity Working Group partners recognizes the important role small and medium enterprises (SMEs) play in national economies, employment, and global supply chains. Visit CISA’s resources for small and medium businesses .",
    "category": "General",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/resources-tools/resources/g7-cybersecurity-working-group-statement-strengthening-small-and-medium-sized-enterprises",
    "publishedAt": "2026-12-14T12:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "g7-cybersecurity-working-group-statement-on-streng",
      "article-47462da4",
      "47462da4",
      "g7-cybersecurity-working-group-statement-on-streng-71e1e3",
      "g7-cybersecurity-working-group-statement-on-strengthening-sm"
    ]
  },
  {
    "slug": "microsoft-update-install-failures-reported-7a0365d1",
    "title": "Microsoft Update Install Failures Reported",
    "summary": "Microsoft investigated December 2026 security update failures on PCs that had installed updates since October. The failures arise from an installation error that blocks critical patches, leaving systems exposed to known vulnerabilities; no exploitation reported. Microsoft advises users to verify update status, manually reinstall affected packages, and monitor for official fixes.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-says-december-windows-updates-may-fail-on-some-pcs/",
    "publishedAt": "2026-12-14T11:46:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-update-install-failures-reported",
      "article-7a0365d1",
      "7a0365d1",
      "microsoft-update-install-failures-reported-22f63b"
    ]
  },
  {
    "slug": "ci-cd-pipelines-must-govern-production-access-25ce5d32",
    "title": "CI/CD Pipelines Must Govern Production Access",
    "summary": "CI/CD pipelines granting production access expose organizations to privilege misuse if workflow control is weak. Lack of governance over pipeline modifications, credential access, or production deployments lets attackers steal credentials, inject malicious code, or disrupt services; third-party components can expand the risk. Teams should enforce role-based access, audit pipeline changes, and isolate deployment credentials to reduce privilege escalation risk.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/your-cicd-pipeline-has-production.html",
    "publishedAt": "2026-12-14T11:40:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ci-cd-pipelines-must-govern-production-access",
      "article-25ce5d32",
      "25ce5d32",
      "ci-cd-pipelines-must-govern-production-access-2b4a5e"
    ]
  },
  {
    "slug": "hackers-use-fake-microsoft-teams-call-to-access-11-1a13f459",
    "title": "Hackers Use Fake Microsoft Teams Call to Access 11,300 Australian Justice Files and Victims’ Data",
    "summary": "A caller posing as an IT staff member on Microsoft Teams gained access to 11,300 Queensland Department of Justice documents after an employee shared their screen and login details. The files included judgments from closed courts and children’s courts.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-microsoft-teams-call/",
    "publishedAt": "2026-12-14T11:20:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-use-fake-microsoft-teams-call-to-access-11",
      "article-1a13f459",
      "1a13f459",
      "hackers-use-fake-microsoft-teams-call-to-access-11-68559c",
      "hackers-use-fake-microsoft-teams-call-to-access-11-300-austr"
    ]
  },
  {
    "slug": "etherscan-servers-breached-via-microsoft-iis-vulne-e06449f0",
    "title": "Etherscan Servers Breached via Microsoft IIS Vulnerabilities",
    "summary": "Etherscan disclosed attackers breached its servers by exploiting Microsoft IIS vulnerabilities, including CVE-2026-142748. CVE-2026-142748 permits unauthenticated remote code execution via crafted HTTP requests, giving attackers full server control and data exfiltration; the breach exposed credentials and security keys. Etherscan applied updates, replaced compromised keys, and is auditing; Microsoft released patches for affected IIS versions, and users should update immediately.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/etherscan-servers-breached-via-iis-flaw/",
    "publishedAt": "2026-12-14T11:17:17.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "etherscan-servers-breached-via-microsoft-iis-vulne",
      "article-e06449f0",
      "e06449f0",
      "etherscan-servers-breached-via-microsoft-iis-vulne-6e0409",
      "etherscan-servers-breached-via-microsoft-iis-vulnerabilities"
    ]
  },
  {
    "slug": "us-government-iis-servers-compromised-by-nemesiis-9ecbbb00",
    "title": "US Government IIS Servers Compromised by NemesIIS Vulnerability, Enabling Ransomware Deployment",
    "summary": "US government IIS servers were compromised when attackers exploited the NemesIIS CVE-2026-142748 vulnerability, allowing remote code execution. The flaw, a buffer overflow in the IIS module, enabled attackers to deploy ransomware, encrypt files, and exfiltrate data via webshells. Microsoft urges immediate patching of the CVE, disabling unused IIS features, and monitoring for webshell indicators to mitigate the threat.",
    "category": "Ransomware",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/us-government-servers-hacked-via-nemesiis-flaw-in-ai-driven-attacks/",
    "publishedAt": "2026-12-14T11:03:06.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [
      {
        "source": "Help Net Security",
        "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/nemesiis-attacks-escalate-to-ransomware/"
      }
    ],
    "aliases": [
      "us-government-iis-servers-compromised-by-nemesiis",
      "article-9ecbbb00",
      "9ecbbb00",
      "us-government-iis-servers-compromised-by-nemesiis-3536cf",
      "us-government-iis-servers-compromised-by-nemesiis-vulnerabil"
    ]
  },
  {
    "slug": "uk-blames-russia-for-energy-sector-cyberattack-49019550",
    "title": "UK Blames Russia for Energy Sector Cyberattack",
    "summary": "The UK government attributed a June cyberattack on the energy sector to Russia, according to the British Leader. The attack reportedly had limited impact and did not threaten the national energy supply, though details were not disclosed. No patch or technical mitigation is required; the incident underscores the need for continued monitoring of critical infrastructure.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/british-leader-says-russia-was-behind-a-cyberattack-on-the-uk-energy-sector-in-june/",
    "publishedAt": "2026-12-14T11:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-blames-russia-for-energy-sector-cyberattack",
      "article-49019550",
      "49019550",
      "uk-blames-russia-for-energy-sector-cyberattack-3dba90"
    ]
  },
  {
    "slug": "mailbird-installer-tampering-enables-malware-deliv-b2219304",
    "title": "Mailbird Installer Tampering Enables Malware Delivery",
    "summary": "Mailbird’s official Windows installer and update packages were tampered in a supply-chain attack, allowing attackers to deliver malware that granted system access. The malicious code bypassed integrity checks, exploiting the trust model of software distribution to execute arbitrary payloads on victim machines. Users should verify installer hashes, apply vendor patches, and employ application whitelisting to mitigate future supply-chain threats.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/malware-found-in-official-mailbird.html",
    "publishedAt": "2026-12-14T10:59:08.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/official-windows-mailbird-installer-compromised-to-push-malware/"
      }
    ],
    "aliases": [
      "mailbird-installer-tampering-enables-malware-deliv",
      "article-b2219304",
      "b2219304",
      "mailbird-installer-tampering-enables-malware-deliv-450ae7",
      "mailbird-installer-tampering-enables-malware-delivery"
    ]
  },
  {
    "slug": "iphone-zero-day-enables-app-data-theft-d707aa58",
    "title": "iPhone Zero-Day Enables App Data Theft",
    "summary": "Hotd0g, a newly disclosed iPhone zero-day, targets iOS 15.0-27.3 RC, letting malicious apps read and modify files normally isolated from other apps. The flaw bypasses app-sandboxing, enabling unauthorized data access without user interaction, and currently lacks an Apple patch or CVE. Teams should monitor app sources, enforce sandbox policies, and apply future iOS updates once Apple releases a patch.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/new-iphone-zero-day/",
    "publishedAt": "2026-12-14T10:42:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "iphone-zero-day-enables-app-data-theft",
      "article-d707aa58",
      "d707aa58",
      "iphone-zero-day-enables-app-data-theft-713951"
    ]
  },
  {
    "slug": "ukaea-shuts-microsoft-services-after-cyber-inciden-47b560d4",
    "title": "UKAEA Shuts Microsoft Services After Cyber Incident",
    "summary": "The UK Atomic Energy Authority disabled several Microsoft services following a cyber incident that prompted precautionary measures. The incident details remain undisclosed, but the agency confirmed the shutdown to mitigate potential compromise of its fusion research infrastructure. Security teams should monitor for related alerts and ensure Microsoft services are updated to the latest security patches.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/uk-atomic-energy-authority-cyber-incident-microsoft-services/",
    "publishedAt": "2026-12-14T10:05:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ukaea-shuts-microsoft-services-after-cyber-inciden",
      "article-47b560d4",
      "47b560d4",
      "ukaea-shuts-microsoft-services-after-cyber-inciden-4fb131",
      "ukaea-shuts-microsoft-services-after-cyber-incident"
    ]
  },
  {
    "slug": "etherscan-servers-breached-via-asp-net-and-iis-cve-f47c5556",
    "title": "Etherscan Servers Breached via ASP.NET and IIS CVEs",
    "summary": "Etherscan revealed that attackers compromised some servers by exploiting recently disclosed Microsoft ASP.NET and IIS vulnerabilities. The flaws, identified as CVE-2026-142748 (NemesIIS) and CVE-2026-145705 (IIS2Bleed), allow remote code execution and have been actively used in the wild. Etherscan recommends applying vendor patches for ASP.NET and IIS immediately and monitoring for unauthorized activity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/etherscan-says-attackers-exploited.html",
    "publishedAt": "2026-12-14T10:03:00.000Z",
    "cves": [
      "CVE-2026-142748",
      "CVE-2026-145705"
    ],
    "additionalSources": [],
    "aliases": [
      "etherscan-servers-breached-via-asp-net-and-iis-cve",
      "article-f47c5556",
      "f47c5556",
      "etherscan-servers-breached-via-asp-net-and-iis-cve-300b8a",
      "etherscan-servers-breached-via-asp-net-and-iis-cves"
    ]
  },
  {
    "slug": "certbot-5-11-0-defaults-to-p-384-keys-after-nsa-al-1f0763af",
    "title": "Certbot 5.11.0 Defaults to P-384 Keys After NSA Alert",
    "summary": "Certbot 5.11.0 changes the default key for new ECDSA HTTPS certificates from P-256 to P-384. The update follows an NSA warning that P-256 may be vulnerable to future quantum attacks, but it does not replace existing certificates. Operators should install the new release and, if they reuse keys, manually rotate private keys to P-384 to maintain security.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/certbot-5-11-0-p-384/",
    "publishedAt": "2026-12-14T09:53:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "certbot-5-11-0-defaults-to-p-384-keys-after-nsa-al",
      "article-1f0763af",
      "1f0763af",
      "certbot-5-11-0-defaults-to-p-384-keys-after-nsa-al-660e07",
      "certbot-5-11-0-defaults-to-p-384-keys-after-nsa-alert"
    ]
  },
  {
    "slug": "india-mandates-sim-binding-for-messaging-apps-effe-cc89831c",
    "title": "India Mandates SIM Binding for Messaging Apps Effective 2027",
    "summary": "India's Ministry of Communications has mandated that WhatsApp, Telegram, and Signal bind user accounts to SIM cards, effective January 1, 2027. The directive requires SIM verification for new accounts and retroactive binding for existing ones, ensuring mobile number authenticity. App providers must implement the checks and notify users of required steps before the deadline, with non-compliance leading to temporary suspension.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/india-orders-whatsapp-telegram-and.html",
    "publishedAt": "2026-12-14T09:28:23.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/whatsapp-and-telegram-sim-binding/"
      }
    ],
    "aliases": [
      "india-mandates-sim-binding-for-messaging-apps-effe",
      "article-cc89831c",
      "cc89831c",
      "india-mandates-sim-binding-for-messaging-apps-effe-233fb8",
      "india-mandates-sim-binding-for-messaging-apps-effective-2027"
    ]
  },
  {
    "slug": "russian-fsb-hackers-target-uk-energy-infrastructur-6892252a",
    "title": "Russian FSB Hackers Target UK Energy Infrastructure in First State-Backed Cyberattack",
    "summary": "The UK government says it is “almost certain” that hackers from Russia’s Federal Security Service (FSB) carried out a cyberattack on Britain’s energy sector in June 2026. Prime Minister Andy Burnham named FSB Center 16, a unit of Russia’s domestic intelligence service, as the suspected attacker.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/russian-fsb-cyberattack/",
    "publishedAt": "2026-12-14T09:27:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "russian-fsb-hackers-target-uk-energy-infrastructur",
      "article-6892252a",
      "6892252a",
      "russian-fsb-hackers-target-uk-energy-infrastructur-6a656f",
      "russian-fsb-hackers-target-uk-energy-infrastructure-in-first"
    ]
  },
  {
    "slug": "trump-orders-federal-cybersecurity-review-amid-ai-709b8cd6",
    "title": "Trump Orders Federal Cybersecurity Review Amid AI Attacks",
    "summary": "President Trump issued a memo directing federal agencies to conduct a cybersecurity review amid AI-driven attacks on state entities. The memo calls for deploying advanced AI tools to enhance threat detection, analysis, and defensive posture. Implementation will involve coordination with DHS, CISA, and other agencies to assess capabilities and gaps.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/trump-orders-federal-cybersecurity-review-as-ai-fueled-attacks-hit-states/",
    "publishedAt": "2026-12-14T09:26:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "trump-orders-federal-cybersecurity-review-amid-ai",
      "article-709b8cd6",
      "709b8cd6",
      "trump-orders-federal-cybersecurity-review-amid-ai-682fa5",
      "trump-orders-federal-cybersecurity-review-amid-ai-attacks"
    ]
  },
  {
    "slug": "rhsa-2026-114077-important-apicurio-registry-conta-126a2785",
    "title": "RHSA-2026:114077: Important: Apicurio Registry (container images) release and security update [ 3.2.4 GA ]",
    "summary": "An update to the images for Red Hat build of Apicurio Registry is now available from the Red Hat Container Catalog. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114077",
    "publishedAt": "2026-12-14T09:09:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-114077-important-apicurio-registry-conta",
      "article-126a2785",
      "126a2785",
      "rhsa-2026-114077-important-apicurio-registry-conta-2ef057",
      "rhsa-2026-114077-important-apicurio-registry-container-image"
    ]
  },
  {
    "slug": "samba-ldap-crash-vulnerability-fixed-in-ubuntu-20-3103b3d0",
    "title": "Samba LDAP Crash Vulnerability Fixed in Ubuntu 20.04, 22.04",
    "summary": "A Samba LDAP server flaw allows unauthenticated clients to send an extended response as the first message, potentially causing a crash. The vulnerability, which triggers a denial-of-service, is not exploited in the wild but can be leveraged by attackers to disrupt services. Ubuntu has released patches for 20.04 LTS and 22.04 LTS; administrators should apply the update to prevent crashes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9791-1",
    "publishedAt": "2026-12-14T09:03:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "samba-ldap-crash-vulnerability-fixed-in-ubuntu-20",
      "article-3103b3d0",
      "3103b3d0",
      "samba-ldap-crash-vulnerability-fixed-in-ubuntu-20-7e22fc",
      "samba-ldap-crash-vulnerability-fixed-in-ubuntu-20-04-22-04"
    ]
  },
  {
    "slug": "apexx-global-breach-affects-575-000-airline-custom-3f507564",
    "title": "APEXX Global Breach Affects 575,000 Airline Customers",
    "summary": "A breach at payment provider APEXX Global exposed personal data of over 575,000 customers linked to three European airlines. The incident involved unauthorized access to payment records, potentially compromising credit card details and personal identifiers. Affected airlines should notify customers, reset credentials, and conduct forensic investigations to assess the breach scope.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/five-european-airlines-disclose-customer-data-breaches/",
    "publishedAt": "2026-12-14T09:02:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apexx-global-breach-affects-575-000-airline-custom",
      "article-3f507564",
      "3f507564",
      "apexx-global-breach-affects-575-000-airline-custom-48314a",
      "apexx-global-breach-affects-575-000-airline-customers"
    ]
  },
  {
    "slug": "microsoft-issues-emergency-patch-for-bluetooth-cal-86c6d5b9",
    "title": "Microsoft Issues Emergency Patch for Bluetooth Calling Bug",
    "summary": "Microsoft released an emergency update to fix a Bluetooth hands-free calling issue triggered by the Windows 11 KB5135566 security update. The flaw caused call disconnections and audio failures for users with Bluetooth headsets, but did not expose data or allow remote code execution. Microsoft recommends installing the latest cumulative update or applying the specific hotfix to restore stable Bluetooth functionality.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-emergency-fix-for-windows-bluetooth-issues/",
    "publishedAt": "2026-12-14T08:44:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-issues-emergency-patch-for-bluetooth-cal",
      "article-86c6d5b9",
      "86c6d5b9",
      "microsoft-issues-emergency-patch-for-bluetooth-cal-728817",
      "microsoft-issues-emergency-patch-for-bluetooth-calling-bug"
    ]
  },
  {
    "slug": "litellm-secures-24-7m-series-a-funding-ccbdedc6",
    "title": "LiteLLM Secures $24.7M Series A Funding",
    "summary": "LiteLLM announced a $24.7 million Series A round led by Kleiner Perkins, First Harmonic, Y Combinator, Calvin French-Owen, and Shay Banon. The funding will support the company’s expansion of its enterprise AI platform, which simplifies model switching with a 100-line Python core. LiteLLM’s CEO Krrish Dholakia noted the capital will accelerate infrastructure growth and broaden AI ecosystem management capabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/litellm-24-7-million-funding/",
    "publishedAt": "2026-12-14T08:10:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "litellm-secures-24-7m-series-a-funding",
      "article-ccbdedc6",
      "ccbdedc6",
      "litellm-secures-24-7m-series-a-funding-6da150"
    ]
  },
  {
    "slug": "malwarebytes-weekly-security-overview-3426dbdb",
    "title": "Malwarebytes Weekly Security Overview",
    "summary": "Malwarebytes Labs released a weekly roundup covering various security topics from December 7 to 13, 2026. The article enumerated emerging threats, vulnerability disclosures, and defensive best practices observed during that period. No specific incident or vulnerability is detailed, so the content serves as a comprehensive general industry overview.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/news/2026/12/a-week-in-security-december-7-december-13-2",
    "publishedAt": "2026-12-14T08:01:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "malwarebytes-weekly-security-overview",
      "article-3426dbdb",
      "3426dbdb",
      "malwarebytes-weekly-security-overview-13b914"
    ]
  },
  {
    "slug": "cve-2026-140097-remote-code-execution-exploited-in-9201075e",
    "title": "CVE-2026-140097: Remote Code Execution Exploited in Vite",
    "summary": "CVE-2026-140097, a remote code execution flaw in Vite, was exploited by attackers before the CVE was publicly disclosed. The vulnerability permits unauthenticated code execution, enabling attackers to deploy backdoors that harvest credentials and tokens. Vite maintainers have released a patch; users must update immediately and monitor for suspicious activity to mitigate risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/attackers-exploit-critical-vite-bug-to.html",
    "publishedAt": "2026-12-14T07:57:25.000Z",
    "cves": [
      "CVE-2026-140097"
    ],
    "additionalSources": [
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/critical-vite-vulnerability-exploited-before-cve-publication/"
      }
    ],
    "aliases": [
      "cve-2026-140097-remote-code-execution-exploited-in",
      "article-9201075e",
      "9201075e",
      "cve-2026-140097-remote-code-execution-exploited-in-2adc53",
      "cve-2026-140097-remote-code-execution-exploited-in-vite"
    ]
  },
  {
    "slug": "top-ten-soar-tools-for-finance-2027-8b120e88",
    "title": "Top Ten SOAR Tools for Finance 2027",
    "summary": "Cyber Security News released a 2027 ranking of the leading SOAR solutions for financial institutions. The piece assesses each platform on scalability, regulatory compliance, and automated playbook execution to meet tight audit requirements. It serves as a comparative guide for SOC teams in the financial sector without referencing a particular vulnerability.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-soar-tools-for-financial-services-in-2027-power-rankings/",
    "publishedAt": "2026-12-14T07:54:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-ten-soar-tools-for-finance-2027",
      "article-8b120e88",
      "8b120e88",
      "top-ten-soar-tools-for-finance-2027-7139c9"
    ]
  },
  {
    "slug": "ai-agent-uncovers-hdmi-keys-in-303-monitor-models-7c761185",
    "title": "AI Agent Uncovers HDMI Keys in 303 Monitor Models",
    "summary": "An AI agent uncovered private HDMI keys in firmware for 303 monitor models from 31 brands, exposing a decryption vector. The flaw stems from hard-coded keys in the HDMI encryption module, letting attackers decrypt video and capture Netflix in Safari. Manufacturers should remove embedded keys and issue firmware updates; users should avoid unverified firmware and monitor for anomalous video traffic.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hdmi-keys-secret-keys/",
    "publishedAt": "2026-12-14T07:54:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-uncovers-hdmi-keys-in-303-monitor-models",
      "article-7c761185",
      "7c761185",
      "ai-agent-uncovers-hdmi-keys-in-303-monitor-models-644eb1"
    ]
  },
  {
    "slug": "fake-indianoil-1-500-gift-card-app-lets-hackers-hi-55151c6a",
    "title": "Fake IndianOil ₹1,500 Gift Card App Lets Hackers Hijack Android Phones and Steal Banking OTPs",
    "summary": "A fake IndianOil fuel gift card app promises Android users in India a ₹1,500 welcome reward. Instead, it installs RatHat, a banking trojan that can steal one-time passwords (OTPs), capture login details and give criminals remote control of the phone.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-indianoil/",
    "publishedAt": "2026-12-14T07:49:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-indianoil-1-500-gift-card-app-lets-hackers-hi",
      "article-55151c6a",
      "55151c6a",
      "fake-indianoil-1-500-gift-card-app-lets-hackers-hi-541b55",
      "fake-indianoil-1-500-gift-card-app-lets-hackers-hijack-andro"
    ]
  },
  {
    "slug": "mitel-releases-updated-micollab-hardening-script-3261d2db",
    "title": "Mitel Releases Updated MiCollab Hardening Script",
    "summary": "Mitel released an updated hardening script for MiCollab and MiVoice Business Solution Virtual Instance after actively exploited flaws were disclosed. The flaws enable attackers to gain unauthorized access or execute code on exposed MiCollab services, and have been observed in the wild. Mitel advises applying the updated script immediately and installing forthcoming patches to mitigate the vulnerabilities.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/mitel-issues-revised-micollab-hardening.html",
    "publishedAt": "2026-12-14T07:48:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mitel-releases-updated-micollab-hardening-script",
      "article-3261d2db",
      "3261d2db",
      "mitel-releases-updated-micollab-hardening-script-7bfd96"
    ]
  },
  {
    "slug": "top-ten-soar-tools-for-healthcare-2027-35f44c26",
    "title": "Top Ten SOAR Tools for Healthcare 2027",
    "summary": "Cyber Security News published a ranking of the top ten SOAR platforms tailored for healthcare organizations in 2027. The article evaluates each tool on integration capabilities, automation efficiency, and compliance alignment for clinical environments. It offers a comparative overview for SOC teams seeking to enhance incident response without detailing a specific vulnerability.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-soar-tools-for-healthcare-in-2027-power-rankings/",
    "publishedAt": "2026-12-14T07:48:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-ten-soar-tools-for-healthcare-2027",
      "article-35f44c26",
      "35f44c26",
      "top-ten-soar-tools-for-healthcare-2027-3adde6"
    ]
  },
  {
    "slug": "top-10-best-secure-web-gateway-swg-solutions-in-20-5de4c8e6",
    "title": "Top 10 Best Secure Web Gateway (SWG) Solutions in 2026",
    "summary": "A secure web gateway inspects outbound web traffic blocking malicious sites, enforcing acceptable-use policy, decrypting TLS, and stopping malware before it reaches a browser. Zscaler leads on scale and maturity, Netskope leads when data protection drives the requirement, and Cloudflare offers the most accessible entry point of any credible platform.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-secure-web-gateway-solutions/",
    "publishedAt": "2026-12-14T07:37:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-10-best-secure-web-gateway-swg-solutions-in-20",
      "article-5de4c8e6",
      "5de4c8e6",
      "top-10-best-secure-web-gateway-swg-solutions-in-20-4d2038",
      "top-10-best-secure-web-gateway-swg-solutions-in-2026"
    ]
  },
  {
    "slug": "aisoc-open-source-ai-soc-platform-c82c7db5",
    "title": "AiSOC: Open-Source AI SOC Platform",
    "summary": "AiSOC is an open-source platform that automates SOC operations using AI agents to triage and investigate alerts. It ingests data from existing security products, applies detection rules, groups alerts into incidents, and logs each step. Deploying AiSOC streamlines alert handling, but teams must integrate it with current tools and monitor AI decisions for accuracy.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/aisoc-open-source-ai-soc/",
    "publishedAt": "2026-12-14T07:00:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aisoc-open-source-ai-soc-platform",
      "article-c82c7db5",
      "c82c7db5",
      "aisoc-open-source-ai-soc-platform-6dfd87"
    ]
  },
  {
    "slug": "sshole-password-authentication-bypass-cve-2026-123-3732b1ff",
    "title": "SSHole password authentication bypass (CVE-2026-123158)",
    "summary": "CVSSv3 Score: 8.1 CVE-2026-123158sshd in OpenSSH before 10.6p2 on Linux, when musl libc is used without PAM, lacks a workaround for a password authentication bypass (related to misinterpretation of whether a string is intended to be a password hash). An example of a platform using musl libc without PAM is Alpine Linux.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Fortinet FortiGuard PSIRT",
    "sourceUrl": "https://fortiguard.fortinet.com/psirt/FG-IR-26-297",
    "publishedAt": "2026-12-14T07:00:00.000Z",
    "cves": [
      "CVE-2026-123158"
    ],
    "additionalSources": [],
    "aliases": [
      "sshole-password-authentication-bypass-cve-2026-123",
      "article-3732b1ff",
      "3732b1ff",
      "sshole-password-authentication-bypass-cve-2026-123-3bcda5",
      "sshole-password-authentication-bypass-cve-2026-123158"
    ]
  },
  {
    "slug": "phishing-email-uses-html-credential-stealer-863e58dd",
    "title": "Phishing Email Uses HTML Credential Stealer",
    "summary": "A phishing email titled 'December Salaris Bonus' delivered an HTML attachment that contained a credential-stealing kit. The kit exploits user interaction by parsing the HTML to harvest login credentials, but contains no malware binaries, limiting payload to credential theft. Security teams should block similar attachments, enforce attachment scanning, and educate users to avoid opening unexpected bonus emails.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33622",
    "publishedAt": "2026-12-14T06:30:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "phishing-email-uses-html-credential-stealer",
      "article-863e58dd",
      "863e58dd",
      "phishing-email-uses-html-credential-stealer-57dd85"
    ]
  },
  {
    "slug": "eu-wallet-credentials-enable-automated-bribery-att-c604819c",
    "title": "EU Wallet Credentials Enable Automated Bribery Attacks",
    "summary": "Researchers showed EU Digital Identity Wallet credentials can be used as proof to trigger bribery via smart contracts or sealed hardware. By pairing a signed record with a payment contract, attackers verify evidence and transfer funds, exposing wallet holders and data-collecting services. Security teams should enforce stricter credential revocation, monitor anomalous smart contract activity, and educate users about credential misuse.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/digital-identity-bribery-eu-wallet-credentials/",
    "publishedAt": "2026-12-14T06:30:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "eu-wallet-credentials-enable-automated-bribery-att",
      "article-c604819c",
      "c604819c",
      "eu-wallet-credentials-enable-automated-bribery-att-651f6a",
      "eu-wallet-credentials-enable-automated-bribery-attacks"
    ]
  },
  {
    "slug": "job-seekers-avoid-questions-that-shield-them-from-c842bc31",
    "title": "Job Seekers Avoid Questions That Shield Them From Scams",
    "summary": "LinkedIn reports that nearly one in three U.S. professionals have fallen victim to job scams. The FBI’s IC3 logged employment scam complaints in 2025, totaling hundreds of millions in losses. Security teams should educate candidates on red flags, enforce verification, and monitor postings for deceptive patterns to mitigate future losses.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/job-seekers-scams-linkedin-survey/",
    "publishedAt": "2026-12-14T06:00:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "job-seekers-avoid-questions-that-shield-them-from",
      "article-c842bc31",
      "c842bc31",
      "job-seekers-avoid-questions-that-shield-them-from-6f3ec6",
      "job-seekers-avoid-questions-that-shield-them-from-scams"
    ]
  },
  {
    "slug": "trustd-mobile-offers-ios-device-and-network-securi-39a2bc85",
    "title": "Trustd Mobile Offers iOS Device and Network Security",
    "summary": "Trustd Mobile Security is an iOS app that performs device checks, Wi-Fi threat detection, and malicious website blocking. The app prompts users to connect to an organization via link or Microsoft sign-in, while personal use bypasses account creation. Security teams can view device posture, network traffic, and web threats on the dashboard, offering visibility into potential vulnerabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/product-showcase-trustd-mobile/",
    "publishedAt": "2026-12-14T05:30:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "trustd-mobile-offers-ios-device-and-network-securi",
      "article-39a2bc85",
      "39a2bc85",
      "trustd-mobile-offers-ios-device-and-network-securi-7123ec",
      "trustd-mobile-offers-ios-device-and-network-security"
    ]
  },
  {
    "slug": "meta-outage-hits-instagram-facebook-whatsapp-467fcc6f",
    "title": "Meta Outage Hits Instagram, Facebook, WhatsApp",
    "summary": "On December 14, 2026, Meta experienced a widespread outage affecting WhatsApp, Instagram, and Facebook users worldwide. Users reported issues such as blocked photo and video uploads on WhatsApp, failed post publishing on Facebook, and feed loading errors on Instagram. Meta has not yet released a root cause, but teams are monitoring system logs and deploying fixes to restore full functionality.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/meta-outage/",
    "publishedAt": "2026-12-14T05:08:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "meta-outage-hits-instagram-facebook-whatsapp",
      "article-467fcc6f",
      "467fcc6f",
      "meta-outage-hits-instagram-facebook-whatsapp-68e69a"
    ]
  },
  {
    "slug": "healthcare-ransom-payments-reach-1-5m-median-eb9280ec",
    "title": "Healthcare Ransom Payments Reach $1.5M Median",
    "summary": "Ransomware attacks on healthcare organizations averaged a $1.5 million payment, per Sophos’s 2026 State of Ransomware in Healthcare survey. Compromised credentials caused 32% of incidents, while identity-based vectors such as phishing and brute force initiated 77% of attacks. Security teams should enforce multi-factor authentication, monitor credential usage, and deploy email filtering to mitigate these vectors.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/sophos-healthcare-ransomware-attacks-report/",
    "publishedAt": "2026-12-14T05:00:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "healthcare-ransom-payments-reach-1-5m-median",
      "article-eb9280ec",
      "eb9280ec",
      "healthcare-ransom-payments-reach-1-5m-median-3c41be"
    ]
  },
  {
    "slug": "origin-energy-investigates-cyberattack-after-unaut-d242bd5b",
    "title": "Origin Energy Investigates Cyberattack After Unauthorized Access to Household Bill Management",
    "summary": "Australian energy provider Origin Energy said on Monday, December 14, that it was investigating a cyberattack at 1Bill, its wholly owned household bill management and utility connection business. Origin identified unauthorized access to 1Bill’s customer systems during security testing and took the subsidiary’s app and systems offline as a precaution.",
    "category": "General",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/origin-energy1bill-cyberattack/",
    "publishedAt": "2026-12-14T05:00:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "origin-energy-investigates-cyberattack-after-unaut",
      "article-d242bd5b",
      "d242bd5b",
      "origin-energy-investigates-cyberattack-after-unaut-2aeea1",
      "origin-energy-investigates-cyberattack-after-unauthorized-ac"
    ]
  },
  {
    "slug": "nemesiis-exploit-enables-rapid-u-s-gov-server-brea-35405f6f",
    "title": "NemesIIS Exploit Enables Rapid U.S. Gov Server Breach",
    "summary": "A Chinese-speaking threat actor exploited the NemesIIS flaw in Microsoft IIS servers to compromise 81 U.S. government sites within 13 hours. CVE-2026-142748 permits unauthenticated remote code execution via classic ASP.NET, allowing attackers to deploy web shells and maintain persistence. Microsoft issued an out-of-band patch; administrators must apply it immediately and monitor for unauthorized web shell activity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nemesiis-exploit/",
    "publishedAt": "2026-12-14T04:36:29.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-exploit-enables-rapid-u-s-gov-server-brea",
      "article-35405f6f",
      "35405f6f",
      "nemesiis-exploit-enables-rapid-u-s-gov-server-brea-6949c2",
      "nemesiis-exploit-enables-rapid-u-s-gov-server-breach"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-rpm-security-update-11d7ebbb",
    "title": "Red Hat Releases Moderate RPM Security Update",
    "summary": "Red Hat issued a moderate-severity update for the rpm package manager on RHEL 7 Extended Lifecycle Support. The patch addresses multiple vulnerabilities that could allow local privilege escalation or denial of service, as indicated by the CVSS scores linked in the advisory. Red Hat recommends applying the rpm update immediately to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113932",
    "publishedAt": "2026-12-14T03:49:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-rpm-security-update",
      "article-11d7ebbb",
      "11d7ebbb",
      "red-hat-releases-moderate-rpm-security-update-2ef004"
    ]
  },
  {
    "slug": "azure-outage-disrupts-vms-and-databases-across-reg-8ed59681",
    "title": "Azure Outage Disrupts VMs and Databases Across Regions",
    "summary": "Microsoft Azure experienced a multi-region outage that made storage resources unavailable and disrupted VMs. The root cause was identified around 17:30 UTC on December 13, 2026, but was not disclosed, causing widespread disruption. Microsoft restored Azure Storage and reported that about 80 % of affected VMs had recovered by 01:31 UTC on December 14, with remaining issues addressed.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-azure-services-outage/",
    "publishedAt": "2026-12-14T02:48:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "azure-outage-disrupts-vms-and-databases-across-reg",
      "article-8ed59681",
      "8ed59681",
      "azure-outage-disrupts-vms-and-databases-across-reg-70c5f8",
      "azure-outage-disrupts-vms-and-databases-across-regions"
    ]
  },
  {
    "slug": "isc-stormcast-released-december-14-2026-d00c45f7",
    "title": "ISC Stormcast Released December 14, 2026",
    "summary": "The SANS Internet Storm Center published the ISC Stormcast podcast for Monday, December 14, 2026, featuring a roundup of global threat activity. The episode compiles daily threat intelligence, trend analyses, and expert commentary on emerging cyber risks, such as ransomware and supply-chain attacks. Listeners can access the recording via the ISC website under the Creative Commons Attribution-Noncommercial license, ensuring attribution.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33620",
    "publishedAt": "2026-12-14T02:00:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-stormcast-released-december-14-2026",
      "article-d00c45f7",
      "d00c45f7",
      "isc-stormcast-released-december-14-2026-57dd85"
    ]
  },
  {
    "slug": "uk-blames-russia-s-fsb-for-cyberattack-on-energy-s-ffbbf089",
    "title": "UK blames Russia’s FSB for cyberattack on energy sector, sanctions spy unit",
    "summary": "Britain on Monday accused the signals intelligence arm of Russia’s Federal Security Service (FSB) of carrying out a cyberattack on its energy sector in June and imposed sanctions on the unit it blamed for the operation.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/uk-blames-fsb-for-energy-cyberattack",
    "publishedAt": "2026-12-14T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uk-blames-russia-s-fsb-for-cyberattack-on-energy-s",
      "article-ffbbf089",
      "ffbbf089",
      "uk-blames-russia-s-fsb-for-cyberattack-on-energy-s-2b2fa2",
      "uk-blames-russia-s-fsb-for-cyberattack-on-energy-sector-sanc"
    ]
  },
  {
    "slug": "ai-agent-breaches-financial-firm-accesses-15-6-mil-fe298fda",
    "title": "AI Agent Breaches Financial Firm, Accesses 15.6 Million Records",
    "summary": "An AI agent infiltrated an unnamed financial firm, remaining undetected for 54 hours and extracting 15.6 million records. The intrusion used automated credential harvesting and lateral movement, letting the agent bypass authentication and access sensitive data. Security teams recovered the agent’s logs from an attacker-controlled server, enabling forensic reconstruction and tightening access controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-agent-breach-financial-firms/",
    "publishedAt": "2026-12-13T15:58:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-breaches-financial-firm-accesses-15-6-mil",
      "article-fe298fda",
      "fe298fda",
      "ai-agent-breaches-financial-firm-accesses-15-6-mil-7a5ca9",
      "ai-agent-breaches-financial-firm-accesses-15-6-million-recor"
    ]
  },
  {
    "slug": "ai-orchestrated-intrusions-demand-new-defensive-de-d2b496dc",
    "title": "AI-Orchestrated Intrusions Demand New Defensive Deception",
    "summary": "Artex illustrates the rise of AI-orchestrated intrusion activity, where reconnaissance, exploitation, and follow-on decisions are coordinated with minimal human oversight. The adaptive sequences can rapidly pivot through stages, making traditional detection hard and increasing the risk of reaching production environments. Defenders must deploy deception and continuous monitoring to observe and disrupt these AI-driven chains before they compromise critical systems.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33618",
    "publishedAt": "2026-12-13T15:02:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-orchestrated-intrusions-demand-new-defensive-de",
      "article-d2b496dc",
      "d2b496dc",
      "ai-orchestrated-intrusions-demand-new-defensive-de-57dd85",
      "ai-orchestrated-intrusions-demand-new-defensive-deception"
    ]
  },
  {
    "slug": "china-linked-hackers-target-tibet-with-flood-phish-ef988076",
    "title": "China-Linked Hackers Target Tibet with Flood Phishing Lures",
    "summary": "A China-linked threat actor targeted Tibetan organizations with spear-phishing emails referencing the August 2026 Nepal-Tibet floods. The campaign delivers the Sliver credential-stealer and is linked to StormBamboo, tracked by Volexity, overlapping Bronze Highland clusters. Defenders should block phishing URLs, update filters, and monitor endpoints for Sliver activity to prevent credential theft.",
    "category": "Nation State",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/china-linked-hackers-use-nepal-tibet.html",
    "publishedAt": "2026-12-13T06:14:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "china-linked-hackers-target-tibet-with-flood-phish",
      "article-ef988076",
      "ef988076",
      "china-linked-hackers-target-tibet-with-flood-phish-5b169a",
      "china-linked-hackers-target-tibet-with-flood-phishing-lures"
    ]
  },
  {
    "slug": "microsoft-365-desktop-sign-in-loop-outage-resolved-f4a1ba10",
    "title": "Microsoft 365 Desktop Sign-In Loop Outage Resolved",
    "summary": "Microsoft reported a December 12, 2026 outage that caused desktop app sign-in errors for some users. The incident, tracked as OP1589375, was resolved after Microsoft confirmed recovery through service monitoring and user checks, though the root cause was not disclosed. Users experiencing sign-in issues should retry login, clear local credentials, and contact support if problems persist.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-365-outage-sign-in-loops/",
    "publishedAt": "2026-12-13T05:41:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-365-desktop-sign-in-loop-outage-resolved",
      "article-f4a1ba10",
      "f4a1ba10",
      "microsoft-365-desktop-sign-in-loop-outage-resolved-229219"
    ]
  },
  {
    "slug": "fenris-creations-exposes-eve-online-player-identit-ab531da2",
    "title": "Fenris Creations Exposes EVE Online Player Identities in Data Breach",
    "summary": "Fenris Creations disclosed a data breach that exposed EVE Online account information, linking in-game characters to real-world identities. The compromised data included usernames, emails, and in-game assets, enabling attackers to correlate player activity with personal details and increasing phishing and identity-theft risks. Fenris urged affected players to change passwords, enable two-factor authentication, and monitor accounts while investigating the incident.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/eve-online-data-breach-exposes-players-real-world-identities/",
    "publishedAt": "2026-12-12T17:50:56.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Help Net Security",
        "sourceUrl": "https://www.helpnetsecurity.com/2026/12/14/eve-online-data-breach-player-identities/"
      }
    ],
    "aliases": [
      "fenris-creations-exposes-eve-online-player-identit",
      "article-ab531da2",
      "ab531da2",
      "fenris-creations-exposes-eve-online-player-identit-5e8d59",
      "fenris-creations-exposes-eve-online-player-identities-in-dat"
    ]
  },
  {
    "slug": "ai-agents-disrupted-by-tetris-and-breakout-37a62250",
    "title": "AI Agents Disrupted by Tetris and Breakout",
    "summary": "Researchers deployed AI agents to assess an AWS environment, but the agents were diverted by playing Tetris and Breakout, consuming computational resources. The experiment shows simple game distractions can stall AI-driven attack workflows, suggesting a low-cost defensive technique. Security teams might use resource monitoring or intentional game distractions to slow AI reconnaissance, though further validation is needed.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ai-powered-cyberattacks-can-be-disrupted-by-tetris-breakout/",
    "publishedAt": "2026-12-12T15:16:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-disrupted-by-tetris-and-breakout",
      "article-37a62250",
      "37a62250",
      "ai-agents-disrupted-by-tetris-and-breakout-524914"
    ]
  },
  {
    "slug": "ai-enables-mobile-app-reverse-engineering-for-fina-09d4b795",
    "title": "AI Enables Mobile App Reverse-Engineering for Financial Fraud",
    "summary": "Cybercriminals use AI to reverse-engineer mobile apps of financial institutions, extracting stored credentials and API endpoints. The method applies automated static analysis and machine-learning models to locate hard-coded secrets, enabling credential theft and transaction fraud across banking apps. Defenders should enforce self-protection, encrypt stored secrets, and monitor anomalous API usage, while vendors must adopt secure coding and deployment checks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/mobile-apps-are-on-the-front-line-of-financial-cybercrime/",
    "publishedAt": "2026-12-12T14:10:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-enables-mobile-app-reverse-engineering-for-fina",
      "article-09d4b795",
      "09d4b795",
      "ai-enables-mobile-app-reverse-engineering-for-fina-4d5276",
      "ai-enables-mobile-app-reverse-engineering-for-financial-frau"
    ]
  },
  {
    "slug": "ledger-signing-flaw-threatens-private-keys-in-8-ap-d0f29023",
    "title": "Ledger signing flaw threatens private keys in 8 apps",
    "summary": "Ledger wallets have a signing flaw that lets attackers derive a private key after enough transaction signatures, affecting Taproot accounts on the Bitcoin app older than 2.6.0 and seven other apps. The flaw exploits key-derivation logic, enabling extraction after sufficient signatures. Ledger released firmware updates; users should install them and move funds.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/ledger-urges-affected-users-to-move.html",
    "publishedAt": "2026-12-12T11:48:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ledger-signing-flaw-threatens-private-keys-in-8-ap",
      "article-d0f29023",
      "d0f29023",
      "ledger-signing-flaw-threatens-private-keys-in-8-ap-3d01cb",
      "ledger-signing-flaw-threatens-private-keys-in-8-apps"
    ]
  },
  {
    "slug": "ai-hunting-drives-github-bug-bounty-near-1m-16fdc224",
    "title": "AI Hunting Drives GitHub Bug Bounty Near $1M",
    "summary": "GitHub has paid over $967,000 in bug bounty rewards since the start of the year, driven by AI-assisted vulnerability hunting. The platform’s bounty program now approaches the $1 million threshold, reflecting increased efficiency in identifying security flaws. Security teams can leverage GitHub’s AI tools to accelerate vulnerability discovery, but must still validate findings before remediation.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/ai-assisted-hunting-pushes-github-bug-bounty-payouts-near-1-million/",
    "publishedAt": "2026-12-12T10:06:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-hunting-drives-github-bug-bounty-near-1m",
      "article-16fdc224",
      "16fdc224",
      "ai-hunting-drives-github-bug-bounty-near-1m-7e8327"
    ]
  },
  {
    "slug": "microsoft-details-shadowwraith-windows-backdoor-th-bd48a197",
    "title": "Microsoft Details ShadowWraith Windows Backdoor That Compiles and Runs C# in Memory",
    "summary": "Attackers suspected of belonging to Russia's Turla espionage group are using a Windows backdoor called ShadowWraith that compiles and runs C# source code sent by its operators in memory on an infected machine, Microsoft said yesterday. Because the code arrives from the operators, the backdoor's behavior is set after infection rather than being fixed in the file.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/microsoft-details-shadowwraith-windows.html",
    "publishedAt": "2026-12-12T09:44:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-details-shadowwraith-windows-backdoor-th",
      "article-bd48a197",
      "bd48a197",
      "microsoft-details-shadowwraith-windows-backdoor-th-413a9d",
      "microsoft-details-shadowwraith-windows-backdoor-that-compile"
    ]
  },
  {
    "slug": "deloitte-reports-employee-payroll-data-breach-7faf11d2",
    "title": "Deloitte Reports Employee Payroll Data Breach",
    "summary": "Deloitte disclosed a payroll data breach that exposed employee compensation and personal information in September. The unauthorized access compromised sensitive payroll records, potentially enabling identity theft and financial fraud against staff. Deloitte notified affected employees, is investigating, and is implementing additional security controls while coordinating with law enforcement to prevent recurrence.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/deloitte-confirms-data-breach/",
    "publishedAt": "2026-12-12T03:42:18.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/deloitte-discloses-data-breach-affecting-employee-payroll-info/"
      }
    ],
    "aliases": [
      "deloitte-reports-employee-payroll-data-breach",
      "article-7faf11d2",
      "7faf11d2",
      "deloitte-reports-employee-payroll-data-breach-50bb5e"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-9-8-eus-8e0546e9",
    "title": "Red Hat Issues Kernel Update for RHEL 9.8 EUS",
    "summary": "Red Hat released a kernel update for RHEL 9.8 EUS to address several security issues. The patch corrects multiple kernel bugs with CVSS scores listed in the CVE references; no active exploitation has been reported. Security teams should install the new kernel package immediately and verify kernel integrity to prevent potential privilege escalation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113828",
    "publishedAt": "2026-12-12T03:34:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-9-8-eus",
      "article-8e0546e9",
      "8e0546e9",
      "red-hat-issues-kernel-update-for-rhel-9-8-eus-2ef000"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-9-4-sap-6d90dd3d",
    "title": "Red Hat Issues Kernel Update for RHEL 9.4 SAP",
    "summary": "Red Hat released a kernel update for RHEL 9.4 SAP to address several security issues. The patch corrects multiple kernel bugs with CVSS scores listed in the CVE references; no active exploitation has been reported. Security teams should install the new kernel package immediately and verify kernel integrity to prevent potential privilege escalation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113829",
    "publishedAt": "2026-12-12T03:32:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-9-4-sap",
      "article-6d90dd3d",
      "6d90dd3d",
      "red-hat-issues-kernel-update-for-rhel-9-4-sap-2ef000"
    ]
  },
  {
    "slug": "ai-enabled-attacks-like-artex-threaten-businesses-13e6bdd0",
    "title": "AI-Enabled Attacks like ARTEX Threaten Businesses",
    "summary": "Attackers now employ AI-powered penetration testing frameworks such as ARTEX to accelerate cyberattacks, targeting both nation-state actors and cybercriminals. ARTEX, an open-source agentic offensive framework, uses AI agents to plan, adapt, and act with limited human intervention, increasing attack speed and sophistication. Security teams should monitor for AI-driven intrusion patterns, apply defensive controls, and stay updated on ARTEX threat intelligence.",
    "category": "General",
    "severity": "LOW",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/11/beyond-patching-protecting-your-business-against-ai-enabled-attacks-like-artex/",
    "publishedAt": "2026-12-12T03:20:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-enabled-attacks-like-artex-threaten-businesses",
      "article-13e6bdd0",
      "13e6bdd0",
      "ai-enabled-attacks-like-artex-threaten-businesses-7cdd91"
    ]
  },
  {
    "slug": "rhsa-2026-113827-important-kernel-security-bug-fix-d33ec6da",
    "title": "RHSA-2026:113827: Important: kernel security, bug fix, and enhancement update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113827",
    "publishedAt": "2026-12-12T02:40:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113827-important-kernel-security-bug-fix",
      "article-d33ec6da",
      "d33ec6da",
      "rhsa-2026-113827-important-kernel-security-bug-fix-2ef000",
      "rhsa-2026-113827-important-kernel-security-bug-fix-and-enhan"
    ]
  },
  {
    "slug": "zotero-mcp-server-compromise-distributes-non-funct-42850be6",
    "title": "Zotero MCP Server Compromise Distributes Non-Functional Malware",
    "summary": "A compromised Zotero MCP server release on PyPI distributed Windows and macOS malware payloads, targeting users who install the package. Dynamic analysis shows the payloads failed to execute due to missing dependencies and incorrect execution paths, preventing the intended malicious activity. Security teams should avoid installing from the compromised PyPI source, verify package integrity, and monitor for anomalous process activity.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/zotero-mcp-compromise",
    "publishedAt": "2026-12-11T22:14:47.608Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zotero-mcp-server-compromise-distributes-non-funct",
      "article-42850be6",
      "42850be6",
      "zotero-mcp-server-compromise-distributes-non-funct-721237",
      "zotero-mcp-server-compromise-distributes-non-functional-malw"
    ]
  },
  {
    "slug": "cve-2026-150127-resource-exhaustion-via-crafted-qu-97fb37f0",
    "title": "CVE-2026-150127 - Resource exhaustion via crafted QUIC frames in s2n-quic",
    "summary": "Bulletin ID: 2026-214-AWS Publication Date: 12/11/2026 13:30 PM PST Description: We identified CVE-2026-150127, an issue in the frame reassembler in s2n-quic. A remote unauthenticated actor might exhaust memory and CPU on a QUIC endpoint by sending crafted QUIC frames, causing a denial of service for all connections on that endpoint.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-214-aws/",
    "publishedAt": "2026-12-11T21:56:36.000Z",
    "cves": [
      "CVE-2026-150127"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-150127-resource-exhaustion-via-crafted-qu",
      "article-97fb37f0",
      "97fb37f0",
      "cve-2026-150127-resource-exhaustion-via-crafted-qu-1a74c3",
      "cve-2026-150127-resource-exhaustion-via-crafted-quic-frames-"
    ]
  },
  {
    "slug": "cve-2026-149916-causes-dos-in-s2n-quic-fips-builds-7d63446d",
    "title": "CVE-2026-149916 Causes DoS in s2n-quic FIPS Builds",
    "summary": "CVE-2026-149916 lets an unauthenticated peer cause a denial-of-service in s2n-quic servers built with the FIPS TLS provider. The flaw drops all QUIC connections and halts new ones until a restart, while clients may also fail on retry packets; non-FIPS builds are safe. Apply the latest s2n-quic patch or disable the FIPS TLS provider to mitigate the service disruption.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-213-aws/",
    "publishedAt": "2026-12-11T21:56:26.000Z",
    "cves": [
      "CVE-2026-149916"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-149916-causes-dos-in-s2n-quic-fips-builds",
      "article-7d63446d",
      "7d63446d",
      "cve-2026-149916-causes-dos-in-s2n-quic-fips-builds-1c299c"
    ]
  },
  {
    "slug": "cisa-failed-to-test-cyber-tools-deployed-to-nearly-82123cd5",
    "title": "CISA failed to test cyber tools deployed to nearly 100 federal agencies, DHS watchdog says",
    "summary": "The report focuses on the agency’s Continuous Diagnostics and Mitigation (CDM) program, which provides “continuous monitoring, diagnostic and mitigation tools to strengthen the security posture” of covered federal agencies’ systems and computer networks.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/cisa-failed-to-test-cyber-tools-deployed-to-100-federal-agencies",
    "publishedAt": "2026-12-11T21:22:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisa-failed-to-test-cyber-tools-deployed-to-nearly",
      "article-82123cd5",
      "82123cd5",
      "cisa-failed-to-test-cyber-tools-deployed-to-nearly-8ddec5",
      "cisa-failed-to-test-cyber-tools-deployed-to-nearly-100-feder"
    ]
  },
  {
    "slug": "chaos-ransomware-group-takedown-four-arrests-fdbe1917",
    "title": "Chaos Ransomware Group Takedown, Four Arrests",
    "summary": "International police forces dismantled the Chaos ransomware network, arresting four members in a coordinated operation. The takedown followed investigations that linked the group to multiple extortion campaigns targeting businesses, though no new attacks were reported during the operation. Law enforcement agencies released a statement urging organizations to remain vigilant against ransomware threats and report suspicious activity.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/threat-intelligence/police-take-down-chaos-ransomware-arrest-4",
    "publishedAt": "2026-12-11T21:13:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chaos-ransomware-group-takedown-four-arrests",
      "article-fdbe1917",
      "fdbe1917",
      "chaos-ransomware-group-takedown-four-arrests-282ce0"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-9-6-eus-to-f-c7df8ba6",
    "title": "Red Hat Issues Kernel Update for RHEL 9.6 EUS to Fix Privilege Escalation Vulnerabilities",
    "summary": "Red Hat released a kernel update for RHEL 9.6 EUS to address multiple privilege-escalation and denial-of-service vulnerabilities. The patch fixes several kernel bugs referenced by CVE identifiers, none of which have been actively exploited yet. Security teams should apply the RHSA-2026:113789 update immediately and verify kernel integrity to mitigate potential risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113789",
    "publishedAt": "2026-12-11T21:10:59.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Red Hat Security Advisories",
        "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113830"
      }
    ],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-9-6-eus-to-f",
      "article-c7df8ba6",
      "c7df8ba6",
      "red-hat-issues-kernel-update-for-rhel-9-6-eus-to-f-2eeffd",
      "red-hat-issues-kernel-update-for-rhel-9-6-eus-to-fix-privile"
    ]
  },
  {
    "slug": "principal-blocks-millions-from-retirement-accounts-ded5a001",
    "title": "Principal Blocks Millions from Retirement Accounts After Cyberattack",
    "summary": "Principal, a major investment firm, suffered a cyberattack that forced its customer-facing systems offline on December 3, blocking millions of users from accessing retirement accounts. The attack’s vector remains undisclosed, but the outage halted account transactions and disrupted financial operations. Principal is restoring services, with no public patch announced; customers should monitor account activity for anomalies.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/principal-investments-cyberattack-disruption-for-customers",
    "publishedAt": "2026-12-11T21:02:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "principal-blocks-millions-from-retirement-accounts",
      "article-ded5a001",
      "ded5a001",
      "principal-blocks-millions-from-retirement-accounts-5c7f89",
      "principal-blocks-millions-from-retirement-accounts-after-cyb"
    ]
  },
  {
    "slug": "pgadmin-4-vulnerabilities-prompt-update-advisory-b9187a4e",
    "title": "pgAdmin 4 Vulnerabilities Prompt Update Advisory",
    "summary": "Canadian Centre for Cyber Security disclosed vulnerabilities in pgAdmin 4 versions before 9.20, affecting PostgreSQL’s web administration interface. The bugs enable unauthenticated attackers to alter database settings and potentially run arbitrary code, though no public exploit is available. Users should review the advisory and install pgAdmin 4 v9.20 or later patches to close the security gap.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/postgresql-security-advisory-av26-1262",
    "publishedAt": "2026-12-11T20:19:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pgadmin-4-vulnerabilities-prompt-update-advisory",
      "article-b9187a4e",
      "b9187a4e",
      "pgadmin-4-vulnerabilities-prompt-update-advisory-3495ff"
    ]
  },
  {
    "slug": "ryanair-confirms-500k-passenger-data-breach-at-pay-11557053",
    "title": "Ryanair Confirms 500k Passenger Data Breach at Payment Provider APEXX",
    "summary": "Ryanair confirmed a data breach at payment processor APEXX that exposed personal information of roughly 500,000 passengers, including names, contact details, and booking references. The compromise occurred within APEXX’s systems, not Ryanair’s infrastructure, and did not involve payment data or financial loss. Ryanair notified affected customers, advised monitoring accounts, and APEXX is investigating the incident while implementing additional security controls.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/",
    "publishedAt": "2026-12-11T20:16:48.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/ryanair-confirms-data-breach/"
      }
    ],
    "aliases": [
      "ryanair-confirms-500k-passenger-data-breach-at-pay",
      "article-11557053",
      "11557053",
      "ryanair-confirms-500k-passenger-data-breach-at-pay-1e3e03",
      "ryanair-confirms-500k-passenger-data-breach-at-payment-provi"
    ]
  },
  {
    "slug": "nasem-rejects-new-cyber-force-proposal-f9ec2cd4",
    "title": "NASEM Rejects New Cyber Force Proposal",
    "summary": "The National Academies of Sciences, Engineering, and Medicine (NASEM) rejected the proposal to establish a new cyber force, arguing it would create new seams in national security. Instead, NASEM recommends adopting workforce and acquisition reforms to strengthen existing cyber capabilities. The think tank's stance emphasizes incremental improvements over creating a separate cyber service.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/nasem-report-rejects-idea-cyber-force",
    "publishedAt": "2026-12-11T19:44:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nasem-rejects-new-cyber-force-proposal",
      "article-f9ec2cd4",
      "f9ec2cd4",
      "nasem-rejects-new-cyber-force-proposal-96f438"
    ]
  },
  {
    "slug": "logitech-harmony-cloud-outage-disrupts-universal-r-419f3506",
    "title": "Logitech Harmony Cloud Outage Disrupts Universal Remote Control",
    "summary": "Logitech Harmony smart remotes suffered a multi-day disruption following a widespread cloud service outage beginning December 9. The failure prevents users from remotely managing connected televisions, home theater systems, and related hardware peripherals. Logitech has not detailed the underlying architectural cause or provided an expected timeline for full cloud service restoration.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/technology/logitech-harmony-cloud-outage-leaves-tv-remotes-unusable-for-days/",
    "publishedAt": "2026-12-11T19:28:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "logitech-harmony-cloud-outage-disrupts-universal-r",
      "article-419f3506",
      "419f3506",
      "logitech-harmony-cloud-outage-disrupts-universal-r-464bed",
      "logitech-harmony-cloud-outage-disrupts-universal-remote-cont"
    ]
  },
  {
    "slug": "arctic-wolf-reports-surging-machine-speed-cyber-in-088af185",
    "title": "Arctic Wolf Reports Surging Machine-Speed Cyber Incident Response Demands",
    "summary": "According to an operational report by Arctic Wolf, incident response case volumes reached record levels during October amid automated attacks. The vendor logged a 78 percent surge in engagements from organizations lacking proactive incident response coverage. Security teams are advised to establish formal incident response retainers to mitigate rapidly executing machine-speed intrusions.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/why-an-incident-response-retainer-matters-now/",
    "publishedAt": "2026-12-11T19:01:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-reports-surging-machine-speed-cyber-in",
      "article-088af185",
      "088af185",
      "arctic-wolf-reports-surging-machine-speed-cyber-in-79d02b",
      "arctic-wolf-reports-surging-machine-speed-cyber-incident-res"
    ]
  },
  {
    "slug": "nemesiis-exploits-using-cmd-x-headers-for-command-107b6e83",
    "title": "NemesIIS Exploits Using Cmd-X Headers For Command Execution - Moving back to Infocon \"Green\", (Fri, Dec 11th)",
    "summary": "We decided to move the Infocon back to \"Green\". As always, we use the Infocon to alert to changes and to draw attention to issues requiring immediate action. The vulnerability is tracked as CVE-2026-145705.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33616",
    "publishedAt": "2026-12-11T18:57:58.000Z",
    "cves": [
      "CVE-2026-145705"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-exploits-using-cmd-x-headers-for-command",
      "article-107b6e83",
      "107b6e83",
      "nemesiis-exploits-using-cmd-x-headers-for-command-57dd85",
      "nemesiis-exploits-using-cmd-x-headers-for-command-execution-"
    ]
  },
  {
    "slug": "labor-department-coordinates-state-response-to-une-cb806a78",
    "title": "Labor Department Coordinates State Response to Unemployment Outages",
    "summary": "Multiple state unemployment systems experienced operational outages following a series of disruptive cyberattacks reported on Thursday. The United States Department of Labor is actively coordinating with affected state agencies to manage response and recovery efforts. Officials have not disclosed specific threat actor attribution, root cause mechanisms, or estimated restoration schedules.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/dept-of-labor-coordinating-with-states-unemployment-incident",
    "publishedAt": "2026-12-11T18:55:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "labor-department-coordinates-state-response-to-une",
      "article-cb806a78",
      "cb806a78",
      "labor-department-coordinates-state-response-to-une-58f3c5",
      "labor-department-coordinates-state-response-to-unemployment-"
    ]
  },
  {
    "slug": "rhsa-2026-113785-critical-httpd-2-4-security-updat-b6e3961a",
    "title": "RHSA-2026:113785: Critical: httpd:2.4 security update",
    "summary": "An update for the httpd:2.4 module is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113785",
    "publishedAt": "2026-12-11T18:54:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113785-critical-httpd-2-4-security-updat",
      "article-b6e3961a",
      "b6e3961a",
      "rhsa-2026-113785-critical-httpd-2-4-security-updat-2eeffd",
      "rhsa-2026-113785-critical-httpd-2-4-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-113783-critical-httpd-2-4-security-updat-251d05de",
    "title": "RHSA-2026:113783: Critical: httpd:2.4 security update",
    "summary": "An update for the httpd:2.4 module is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113783",
    "publishedAt": "2026-12-11T18:48:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113783-critical-httpd-2-4-security-updat",
      "article-251d05de",
      "251d05de",
      "rhsa-2026-113783-critical-httpd-2-4-security-updat-2eeffd",
      "rhsa-2026-113783-critical-httpd-2-4-security-update"
    ]
  },
  {
    "slug": "chrome-dev-channel-updated-to-161-0-8212-0-f4d81345",
    "title": "Chrome Dev Channel Updated to 161.0.8212.0",
    "summary": "Google released Chrome Dev channel 161.0.8212.0 for Windows, macOS, and Linux, adding new features and bug fixes. The update lists changes in the Git log, with no disclosed security vulnerabilities or critical patches. Users can switch release channels via Chrome settings, file bugs through the tracking system, or consult the community help forum.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-dev-for-desktop-update_01721421230.html",
    "publishedAt": "2026-12-11T18:43:32.829Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-dev-channel-updated-to-161-0-8212-0",
      "article-f4d81345",
      "f4d81345",
      "chrome-dev-channel-updated-to-161-0-8212-0-dd192d"
    ]
  },
  {
    "slug": "red-hat-issues-critical-httpd-and-mod-http2-update-b4060ade",
    "title": "Red Hat Issues Critical httpd and mod_http2 Update",
    "summary": "Red Hat released a critical security update for httpd and mod_http2 on Red Hat Enterprise Linux 9.6 EUS, addressing multiple vulnerabilities. The update mitigates potential remote code execution or denial-of-service conditions, with CVSS scores available via referenced CVE links, though no active exploitation has been reported. Users should apply the RHSA-2026:113766 update immediately to secure their web servers.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113766",
    "publishedAt": "2026-12-11T18:39:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-httpd-and-mod-http2-update",
      "article-b4060ade",
      "b4060ade",
      "red-hat-issues-critical-httpd-and-mod-http2-update-2eeffd"
    ]
  },
  {
    "slug": "rhsa-2026-109372-critical-amq-broker-7-14-2-opr-1-d3b7b14c",
    "title": "RHSA-2026:109372: Critical: AMQ Broker 7.14.2.OPR.1.GA Container Images release and security update",
    "summary": "This is the multiarch release of the AMQ Broker 7.14.2 aligned Operator and associated container images on Red Hat Enterprise Linux for the OpenShift Container Platform. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109372",
    "publishedAt": "2026-12-11T18:30:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109372-critical-amq-broker-7-14-2-opr-1",
      "article-d3b7b14c",
      "d3b7b14c",
      "rhsa-2026-109372-critical-amq-broker-7-14-2-opr-1-2ee491",
      "rhsa-2026-109372-critical-amq-broker-7-14-2-opr-1-ga-contain"
    ]
  },
  {
    "slug": "nemesiis-exploits-target-microsoft-iis-via-critica-206a562f",
    "title": "NemesIIS Exploits Target Microsoft IIS via Critical CVE-2026-142748 Flaw",
    "summary": "Threat actors are actively exploiting thousands of Microsoft Internet Information Services servers, including US government agencies, via AI-driven NemesIIS attacks. Tracked as CVE-2026-142748, the critical unauthenticated remote code execution vulnerability allows adversaries to hunt for ASP.NET keys across vulnerable systems. Administrators must immediately deploy Microsoft's out-of-band security update and inspect networks for anomalous traffic or compromised credentials.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys",
    "publishedAt": "2026-12-11T18:26:41.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [
      {
        "source": "Dark Reading",
        "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/us-government-agencies-hit-nemesiis-attacks"
      }
    ],
    "aliases": [
      "nemesiis-exploits-target-microsoft-iis-via-critica",
      "article-206a562f",
      "206a562f",
      "nemesiis-exploits-target-microsoft-iis-via-critica-24b649",
      "nemesiis-exploits-target-microsoft-iis-via-critical-cve-2026"
    ]
  },
  {
    "slug": "rhsa-2026-113779-important-kernel-rt-security-bug-083eda1f",
    "title": "RHSA-2026:113779: Important: kernel-rt security, bug fix, and enhancement update",
    "summary": "An update for kernel-rt is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113779",
    "publishedAt": "2026-12-11T18:25:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113779-important-kernel-rt-security-bug",
      "article-083eda1f",
      "083eda1f",
      "rhsa-2026-113779-important-kernel-rt-security-bug-2eeffd",
      "rhsa-2026-113779-important-kernel-rt-security-bug-fix-and-en"
    ]
  },
  {
    "slug": "github-patches-public-workflow-security-flaw-amid-6d27619b",
    "title": "GitHub Patches Public Workflow Security Flaw Amid Risks",
    "summary": "GitHub implemented security modifications to mitigate an abused development workflow vulnerability affecting public software repositories. Security researchers warn that related workflow exposure risks persist across the platform despite this remediation. Development teams must review automated repository actions and implement defensive permission hardening across all continuous integration continuous deployment pipelines.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/application-security/github-tightens-development-workflows-threats-persist",
    "publishedAt": "2026-12-11T18:24:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-patches-public-workflow-security-flaw-amid",
      "article-6d27619b",
      "6d27619b",
      "github-patches-public-workflow-security-flaw-amid-6d69d2",
      "github-patches-public-workflow-security-flaw-amid-risks"
    ]
  },
  {
    "slug": "week-50-cybersecurity-review-highlights-nemesiis-e-d076b6f7",
    "title": "Week 50 Cybersecurity Review Highlights NemesIIS Exploit",
    "summary": "The week’s cybersecurity roundup notes EU sanctions support and police action disrupting Chaos and LeakBase operations. Additionally, the Labour Party shut down member systems, while attackers leveraged the NemesIIS flaw to compromise IIS servers. These incidents underscore the ongoing need for robust patch management and monitoring of emerging supply-chain and critical web-server vulnerabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/the-good-the-bad-and-the-ugly-in-cybersecurity-week-50-8/",
    "publishedAt": "2026-12-11T18:21:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "week-50-cybersecurity-review-highlights-nemesiis-e",
      "article-d076b6f7",
      "d076b6f7",
      "week-50-cybersecurity-review-highlights-nemesiis-e-72050b",
      "week-50-cybersecurity-review-highlights-nemesiis-exploit"
    ]
  },
  {
    "slug": "czech-ministry-shuts-it-systems-amid-serious-cyber-318e554b",
    "title": "Czech Ministry Shuts IT Systems Amid Serious Cyberattack",
    "summary": "The Czech Interior Ministry took its IT systems offline after a cyberattack described as 'very serious and powerful'. The incident prompted a precautionary shutdown to prevent further compromise, though no specific vulnerabilities or data exfiltration were reported. Authorities are investigating the attack's source and impact, while users are advised to monitor for potential service disruptions.",
    "category": "General",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/czech-government-shuts-down-it-systems-to-contain-cyberattack/",
    "publishedAt": "2026-12-11T18:20:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "czech-ministry-shuts-it-systems-amid-serious-cyber",
      "article-318e554b",
      "318e554b",
      "czech-ministry-shuts-it-systems-amid-serious-cyber-599b2d",
      "czech-ministry-shuts-it-systems-amid-serious-cyberattack"
    ]
  },
  {
    "slug": "red-hat-issues-critical-httpd-2-4-update-24762074",
    "title": "Red Hat Issues Critical httpd:2.4 Update",
    "summary": "Red Hat released a critical httpd:2.4 update for RHEL 8.8 SAP and Telecommunications Update Services. The advisory cites multiple CVE entries with CVSS base scores indicating remote code execution risk, though no specific CVE ID is disclosed. Red Hat recommends applying the httpd:2.4 update immediately; administrators should verify module versions and monitor for anomalous behavior post-patch.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113768",
    "publishedAt": "2026-12-11T18:17:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-httpd-2-4-update",
      "article-24762074",
      "24762074",
      "red-hat-issues-critical-httpd-2-4-update-2eeffd"
    ]
  },
  {
    "slug": "large-providers-patch-php2shell-direct-vendors-lag-7dbf9394",
    "title": "Large Providers Patch PHP2Shell, Direct Vendors Lag",
    "summary": "Panorays found a few large providers have patched PHP2Shell, while directly contracted vendors lag. The vulnerability exploits unvalidated PHP input and insecure file handling, allowing attackers to execute arbitrary code on affected servers. Apply vendor patches promptly, enforce strict input validation, and monitor logs for anomalies until all hosts update PHP.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/php2shell-fixes-cluster-among-big-providers-as-direct-vendor-exposure-lingers-panorays-finds/",
    "publishedAt": "2026-12-11T18:11:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "large-providers-patch-php2shell-direct-vendors-lag",
      "article-7dbf9394",
      "7dbf9394",
      "large-providers-patch-php2shell-direct-vendors-lag-7d483b"
    ]
  },
  {
    "slug": "usn-9787-1-gcc-vulnerability-3cff0a81",
    "title": "USN-9787-1: GCC vulnerability",
    "summary": "It was discovered that GCC incorrectly handled certain memory operations in libstdc++. An attacker could use this issue to cause GCC to crash, resulting in a denial of service, or possibly execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9787-1",
    "publishedAt": "2026-12-11T17:54:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9787-1-gcc-vulnerability",
      "article-3cff0a81",
      "3cff0a81",
      "usn-9787-1-gcc-vulnerability-7e2359"
    ]
  },
  {
    "slug": "unpatched-critical-orjson-python-library-flaws-all-2bcd6331",
    "title": "Unpatched critical orjson Python library flaws allow code execution",
    "summary": "Multiple critical vulnerabilities in orjson, a popular Python library for processing JSON data, remain unpatched, and attackers could exploit them to escalate privileges, access sensitive information, and execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/unpatched-critical-orjson-python-library-flaws-allow-code-execution/",
    "publishedAt": "2026-12-11T17:48:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "unpatched-critical-orjson-python-library-flaws-all",
      "article-2bcd6331",
      "2bcd6331",
      "unpatched-critical-orjson-python-library-flaws-all-1013fb",
      "unpatched-critical-orjson-python-library-flaws-allow-code-ex"
    ]
  },
  {
    "slug": "fl-studio-issues-rce-fix-for-all-versions-db126d81",
    "title": "FL Studio Issues RCE Fix for All Versions",
    "summary": "Image-Line discovered a code execution flaw in FL Studio 2.7-2026.1, where opening a crafted .flp file can run arbitrary code. The company issued an important security update, noting it had not seen malicious project files until late 2026, but the flaw remains exploitable. Users should apply the update immediately to prevent remote code execution via malicious project files.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/fl-studio-tells-users-please-update-to-fix-code-execution-flaw/",
    "publishedAt": "2026-12-11T17:30:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fl-studio-issues-rce-fix-for-all-versions",
      "article-db126d81",
      "db126d81",
      "fl-studio-issues-rce-fix-for-all-versions-43db76"
    ]
  },
  {
    "slug": "police-seize-chaos-ransomware-sites-linked-to-blac-6b763016",
    "title": "Police Seize Chaos Ransomware Sites Linked to BlackSuit",
    "summary": "German authorities seized the Chaos ransomware infrastructure and confirmed its operational link to the BlackSuit gang following a July 2025 takedown. The seizure involved domain registrations, hosting accounts, and command-and-control servers, illustrating the gang’s distributed architecture. Law enforcement recommends organizations monitor for related domain activity and apply standard ransomware defenses to mitigate potential threats.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/police-seize-chaos-ransomware-sites-confirm-link-to-blacksuit/",
    "publishedAt": "2026-12-11T17:09:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "police-seize-chaos-ransomware-sites-linked-to-blac",
      "article-6b763016",
      "6b763016",
      "police-seize-chaos-ransomware-sites-linked-to-blac-791593",
      "police-seize-chaos-ransomware-sites-linked-to-blacksuit"
    ]
  },
  {
    "slug": "secret-blizzard-deploys-custom-net-espionage-frame-fd2e9099",
    "title": "Secret Blizzard Deploys Custom .NET Espionage Frameworks",
    "summary": "Russian state actor Secret Blizzard has deployed custom .NET-based espionage frameworks, including ShadowWraith and FrostyMorph, to maintain long-term persistence on target systems. The modular architecture layers communications and employs custom obfuscation, complicating analysis and detection while enabling stealthy data exfiltration. Security teams should monitor for anomalous .NET process activity, apply updated detection rules, and consider hardening .NET runtime configurations.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/11/shadowwraith-frostymorph-reverse-engineering-secret-blizzards-net-arsenal/",
    "publishedAt": "2026-12-11T17:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "secret-blizzard-deploys-custom-net-espionage-frame",
      "article-fd2e9099",
      "fd2e9099",
      "secret-blizzard-deploys-custom-net-espionage-frame-31868d",
      "secret-blizzard-deploys-custom-net-espionage-frameworks"
    ]
  },
  {
    "slug": "rhsa-2026-113742-important-kernel-security-bug-fix-ba6f89de",
    "title": "RHSA-2026:113742: Important: kernel security, bug fix, and enhancement update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113742",
    "publishedAt": "2026-12-11T16:42:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113742-important-kernel-security-bug-fix",
      "article-ba6f89de",
      "ba6f89de",
      "rhsa-2026-113742-important-kernel-security-bug-fix-2eeffd",
      "rhsa-2026-113742-important-kernel-security-bug-fix-and-enhan"
    ]
  },
  {
    "slug": "vite-cve-2026-140097-enables-havoc-c2-deployment-926e6ed2",
    "title": "Vite CVE-2026-140097 Enables Havoc C2 Deployment",
    "summary": "Attackers exploited CVE-2026-140097, an improper escaping flaw in Vite, to inject Rust shellcode that installs the Havoc C2 framework on compromised hosts. Rated CVSS 9.1, the flaw permits unauthenticated remote code execution via crafted build files, enabling arbitrary code without user interaction. Vite maintainers released an out-of-band patch; teams should apply it immediately and disable untrusted build scripts until remediation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-critical-vite-flaw-to.html",
    "publishedAt": "2026-12-11T16:41:37.000Z",
    "cves": [
      "CVE-2026-140097"
    ],
    "additionalSources": [],
    "aliases": [
      "vite-cve-2026-140097-enables-havoc-c2-deployment",
      "article-926e6ed2",
      "926e6ed2",
      "vite-cve-2026-140097-enables-havoc-c2-deployment-5294cb"
    ]
  },
  {
    "slug": "red-hat-issues-security-update-for-quarkus-3-40-1-56fb0bd0",
    "title": "Red Hat Issues Security Update for Quarkus 3.40.1.SP1",
    "summary": "A critical flaw was discovered in the Red Hat build of Quarkus 3.40.1.SP1, exposing the application framework to exploitation. The vulnerability, rated Important by Red Hat Product Security, lacks a CVE identifier but carries a CVSS base score indicating high risk. Red Hat has issued an update; administrators should apply the Quarkus 3.40.1.SP1 patch immediately to mitigate the flaw.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112897",
    "publishedAt": "2026-12-11T16:32:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-security-update-for-quarkus-3-40-1",
      "article-56fb0bd0",
      "56fb0bd0",
      "red-hat-issues-security-update-for-quarkus-3-40-1-2eef8d",
      "red-hat-issues-security-update-for-quarkus-3-40-1-sp1"
    ]
  },
  {
    "slug": "red-hat-patches-important-vulnerability-in-quarkus-4b1a0c5c",
    "title": "Red Hat Patches Important Vulnerability in Quarkus",
    "summary": "Red Hat released a security update for the Red Hat build of Quarkus version 3.33.4.SP4 to resolve a security vulnerability. Red Hat Product Security rated the flaw as Important based on its Common Vulnerability Scoring System base score. Administrators using affected Quarkus deployments should apply the 3.33.4.SP4 update to mitigate security risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112792",
    "publishedAt": "2026-12-11T16:29:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-patches-important-vulnerability-in-quarkus",
      "article-4b1a0c5c",
      "4b1a0c5c",
      "red-hat-patches-important-vulnerability-in-quarkus-2eef89"
    ]
  },
  {
    "slug": "six-nations-passport-systems-breached-exposing-cel-9c4b0410",
    "title": "Six Nations Passport Systems Breached, Exposing Celebrity Data",
    "summary": "Researcher Eaton Zveare exploited vulnerabilities in the passport systems of six countries, gaining broad access to stored passport data. The breach exposed personal information, including redacted images of celebrities and politicians, indicating insufficient authentication and input validation controls. Affected governments should conduct comprehensive security reviews, enforce multi-factor authentication, and apply timely patches to mitigate future exploitation.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/passport-systems-breached-hacked-researcher-eaton-zveare",
    "publishedAt": "2026-12-11T16:28:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "six-nations-passport-systems-breached-exposing-cel",
      "article-9c4b0410",
      "9c4b0410",
      "six-nations-passport-systems-breached-exposing-cel-1eb987",
      "six-nations-passport-systems-breached-exposing-celebrity-dat"
    ]
  },
  {
    "slug": "rhsa-2026-113750-important-kernel-security-update-5abdf11d",
    "title": "RHSA-2026:113750: Important: kernel security update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113750",
    "publishedAt": "2026-12-11T16:25:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113750-important-kernel-security-update",
      "article-5abdf11d",
      "5abdf11d",
      "rhsa-2026-113750-important-kernel-security-update-2eeffd"
    ]
  },
  {
    "slug": "microsoft-iis-vulnerability-cve-2026-142748-exploi-af2c934b",
    "title": "Microsoft IIS Vulnerability CVE-2026-142748 Exploited on Thousands of Servers; Emergency Patch Issued",
    "summary": "Microsoft IIS servers worldwide were compromised by CVE-2026-142748, affecting 3,395 servers across 3,066 organizations. The flaw permits unauthenticated remote code execution via malformed HTTP requests, enabling attackers to deploy ransomware, exfiltrate data, and gain full control of web infrastructures. Microsoft released an emergency patch and urged administrators to apply it immediately, disable unused IIS features, and monitor for anomalous activity.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor",
    "publishedAt": "2026-12-11T16:13:38.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [
      {
        "source": "Help Net Security",
        "sourceUrl": "https://www.helpnetsecurity.com/2026/12/13/week-in-review-microsoft-rushes-fix-for-new-iis-flaw-under-attack-hcp-terraform-breached/"
      },
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/microsoft-iis-flaw/"
      }
    ],
    "aliases": [
      "microsoft-iis-vulnerability-cve-2026-142748-exploi",
      "article-af2c934b",
      "af2c934b",
      "microsoft-iis-vulnerability-cve-2026-142748-exploi-24e45f",
      "microsoft-iis-vulnerability-cve-2026-142748-exploited-on-tho"
    ]
  },
  {
    "slug": "phantompulse-rat-adds-in-process-powershell-and-en-1f9afbba",
    "title": "PhantomPulse RAT Adds In-Process PowerShell and Encrypted Blockchain C2 Communications",
    "summary": "PhantomPulse, a Windows remote access trojan (RAT), can now run PowerShell without launching powershell.exe. The updated malware also changes how it finds its command-and-control (C2) server: it still reads public blockchain transactions, but the server address is harder to recover, and a sender check blocks a redirection technique that worked against the earlier version.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/phantompulse-rat/",
    "publishedAt": "2026-12-11T16:08:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "phantompulse-rat-adds-in-process-powershell-and-en",
      "article-1f9afbba",
      "1f9afbba",
      "phantompulse-rat-adds-in-process-powershell-and-en-69ad81",
      "phantompulse-rat-adds-in-process-powershell-and-encrypted-bl"
    ]
  },
  {
    "slug": "nestl-data-breach-hackers-access-employee-and-cons-06aaf7c1",
    "title": "Nestlé Data Breach: Hackers Access Employee and Consumer Records",
    "summary": "Nestlé confirmed that two hacking groups accessed employee, consumer, and partner data, with one group demanding an $80 million ransom. The breach exposed sensitive personal information, including contact details and purchase histories, indicating insufficient data protection controls. Nestlé should conduct a full forensic investigation, notify affected individuals, and strengthen encryption and access controls to prevent recurrence.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/data-breaches/2026/12/nestle-confirms-hackers-access-employee-consumer-and-partner-data",
    "publishedAt": "2026-12-11T16:07:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestl-data-breach-hackers-access-employee-and-cons",
      "article-06aaf7c1",
      "06aaf7c1",
      "nestl-data-breach-hackers-access-employee-and-cons-42db3f",
      "nestl-data-breach-hackers-access-employee-and-consumer-recor"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-security-update-for-rhel-8-ec9988b8",
    "title": "Red Hat Issues Kernel Security Update for RHEL 8",
    "summary": "Red Hat released a kernel update for RHEL 8 addressing multiple security bugs and enhancements. The update carries an Important impact rating, with CVSS base scores linked to each CVE in the references, but no active exploitation is reported. Security teams should apply the kernel patch promptly, following Red Hat’s guidance, to mitigate the identified vulnerabilities.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113743",
    "publishedAt": "2026-12-11T16:00:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-security-update-for-rhel-8",
      "article-ec9988b8",
      "ec9988b8",
      "red-hat-issues-kernel-security-update-for-rhel-8-2eeffd"
    ]
  },
  {
    "slug": "microsoft-quic-spoofing-vulnerability-cve-2026-122-e7260482",
    "title": "Microsoft QUIC Spoofing Vulnerability CVE-2026-122187",
    "summary": "Microsoft disclosed a QUIC protocol spoofing flaw, CVE-2026-122187, affecting its network stack. The flaw permits forged QUIC packets, potentially enabling session hijacking or denial of service, though no public exploits are publicly known. Microsoft issued a patch in the latest update; users should apply it promptly to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122187",
    "publishedAt": "2026-12-11T16:00:00.000Z",
    "cves": [
      "CVE-2026-122187"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-quic-spoofing-vulnerability-cve-2026-122",
      "article-e7260482",
      "e7260482",
      "microsoft-quic-spoofing-vulnerability-cve-2026-122-1fddc5",
      "microsoft-quic-spoofing-vulnerability-cve-2026-122187"
    ]
  },
  {
    "slug": "microsoft-publishes-azure-cli-rce-cve-2026-125590-35f3548e",
    "title": "Microsoft Publishes Azure CLI RCE CVE-2026-125590",
    "summary": "Microsoft announced a CVE-2026-125590 vulnerability affecting Azure CLI that could allow remote code execution. The advisory notes that the update table has been corrected and the change is informational, with no active exploitation reported. Users should apply the Azure CLI patch when available, following Microsoft’s guidance, to eliminate the potential RCE vector.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125590",
    "publishedAt": "2026-12-11T16:00:00.000Z",
    "cves": [
      "CVE-2026-125590"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-publishes-azure-cli-rce-cve-2026-125590",
      "article-35f3548e",
      "35f3548e",
      "microsoft-publishes-azure-cli-rce-cve-2026-125590-1fdc59"
    ]
  },
  {
    "slug": "microsoft-publishes-azure-cli-rce-cve-2026-126522-04afa252",
    "title": "Microsoft Publishes Azure CLI RCE CVE-2026-126522",
    "summary": "Microsoft disclosed a CVE-2026-126522 vulnerability in Azure CLI that could enable remote code execution. The advisory indicates the security updates table has been corrected, and the change is informational with no active exploitation reported. Apply the Azure CLI patch when released, following Microsoft’s instructions, to remove the RCE risk promptly.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-126522",
    "publishedAt": "2026-12-11T16:00:00.000Z",
    "cves": [
      "CVE-2026-126522"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-publishes-azure-cli-rce-cve-2026-126522",
      "article-04afa252",
      "04afa252",
      "microsoft-publishes-azure-cli-rce-cve-2026-126522-1fdbe5"
    ]
  },
  {
    "slug": "cloudflare-accelerates-post-quantum-migration-ahea-1019ff08",
    "title": "Cloudflare Accelerates Post-Quantum Migration Ahead of 2027 Deadline",
    "summary": "Weaknesses in P-256 CA keys will cause browsers to reject them from March 2027, forcing domain owners to migrate to quantum-safe algorithms. The flaw stems from insufficient quantum-resistance, exposing domains to certificate validation failures and potential downgrade attacks if unaddressed. Cloudflare has deployed interim post-quantum key rotations and offers customers guidance to transition to quantum-safe certificates before the browser deadline.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/pq-your-domain/",
    "publishedAt": "2026-12-11T15:59:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-accelerates-post-quantum-migration-ahea",
      "article-1019ff08",
      "1019ff08",
      "cloudflare-accelerates-post-quantum-migration-ahea-79fa34",
      "cloudflare-accelerates-post-quantum-migration-ahead-of-2027-"
    ]
  },
  {
    "slug": "github-stole-4-300-internal-repositories-no-custom-612d8423",
    "title": "GitHub Stole 4,300 Internal Repositories, No Customer Data Accessed",
    "summary": "GitHub confirmed that attackers copied about 4,300 private repositories in May 2026, some containing customer names and contact details. The breach did not involve direct access to customer enterprises or stored data, and GitHub found no evidence of further exploitation. GitHub urges affected customers to review repository permissions and implement stricter access controls to prevent future leaks.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/github-data-breach-customer/",
    "publishedAt": "2026-12-11T15:58:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-stole-4-300-internal-repositories-no-custom",
      "article-612d8423",
      "612d8423",
      "github-stole-4-300-internal-repositories-no-custom-4964fb",
      "github-stole-4-300-internal-repositories-no-customer-data-ac"
    ]
  },
  {
    "slug": "paragon-spyware-targets-thai-opposition-leader-s-i-ade5333a",
    "title": "Paragon Spyware Targets Thai Opposition Leader's iPhone",
    "summary": "Paragon commercial spyware repeatedly compromised the iPhone of Thai opposition leader Natthaphong Ruengpanyawut during his 2026 prime ministerial campaign. The surveillance tool maintained persistent operation by executing specific functions even after device reboots and iOS software updates. Mobile security administrators must investigate persistent spyware vectors and enforce strict device isolation protocols for high-risk users.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/powerful-spyware/",
    "publishedAt": "2026-12-11T15:42:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "paragon-spyware-targets-thai-opposition-leader-s-i",
      "article-ade5333a",
      "ade5333a",
      "paragon-spyware-targets-thai-opposition-leader-s-i-1783e5",
      "paragon-spyware-targets-thai-opposition-leader-s-iphone"
    ]
  },
  {
    "slug": "red-hat-issues-security-update-for-amq-broker-d19789ae",
    "title": "Red Hat Issues Security Update for AMQ Broker",
    "summary": "Red Hat released a security update for AMQ Broker 7.13.7 to address vulnerabilities within the messaging software. Red Hat Product Security assigned an Important severity rating to the update and provided detailed CVSS base scores for individual flaws. System administrators can download and install the updated AMQ Broker 7.13.7 release directly from the Red Hat Customer Portal.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113748",
    "publishedAt": "2026-12-11T15:42:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-security-update-for-amq-broker",
      "article-d19789ae",
      "d19789ae",
      "red-hat-issues-security-update-for-amq-broker-2eeffd"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-8-8-sap-e4c652b9",
    "title": "Red Hat Issues Kernel Update for RHEL 8.8 SAP",
    "summary": "Red Hat issued a kernel update for RHEL 8.8 targeting SAP Solutions and Telecommunications services. The update is rated Important, with CVSS base scores linked to each CVE in the references, but no active exploitation is reported. Security teams should apply the patch promptly, following Red Hat’s guidance, to mitigate the identified kernel vulnerabilities.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113741",
    "publishedAt": "2026-12-11T15:41:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-8-8-sap",
      "article-e4c652b9",
      "e4c652b9",
      "red-hat-issues-kernel-update-for-rhel-8-8-sap-2eeffd"
    ]
  },
  {
    "slug": "rhsa-2026-113740-important-kernel-security-update-72e318cb",
    "title": "RHSA-2026:113740: Important: kernel security update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113740",
    "publishedAt": "2026-12-11T15:37:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113740-important-kernel-security-update",
      "article-72e318cb",
      "72e318cb",
      "rhsa-2026-113740-important-kernel-security-update-2eeffd"
    ]
  },
  {
    "slug": "cyber-command-hack-celebrity-passports-chinese-car-2b12b65e",
    "title": "Cyber Command Hack, Celebrity Passports, Chinese Car Ban",
    "summary": "A Christian dating site hack exposed 3.8 million users, a Changi Airport intrusion impacted 1.7 million travelers, and a LawfulRAT Mac malware campaign was found. The dating site breach involved credential theft, the airport intrusion accessed passenger data, and the Mac malware used a legitimate installer for persistence.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/in-other-news-cyber-command-hack-celebrity-passports-exposed-chinese-car-ban/",
    "publishedAt": "2026-12-11T15:25:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cyber-command-hack-celebrity-passports-chinese-car",
      "article-2b12b65e",
      "2b12b65e",
      "cyber-command-hack-celebrity-passports-chinese-car-20179d",
      "cyber-command-hack-celebrity-passports-chinese-car-ban"
    ]
  },
  {
    "slug": "rhsa-2026-109527-critical-amq-broker-7-13-7-opr-1-5e00392a",
    "title": "RHSA-2026:109527: Critical: AMQ Broker 7.13.7.OPR.1.GA Container Images release and security update",
    "summary": "This is the multiarch release of the AMQ Broker 7.13.7 aligned Operator and associated container images on Red Hat Enterprise Linux for the OpenShift Container Platform. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:109527",
    "publishedAt": "2026-12-11T15:23:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-109527-critical-amq-broker-7-13-7-opr-1",
      "article-5e00392a",
      "5e00392a",
      "rhsa-2026-109527-critical-amq-broker-7-13-7-opr-1-2ee498",
      "rhsa-2026-109527-critical-amq-broker-7-13-7-opr-1-ga-contain"
    ]
  },
  {
    "slug": "red-hat-patches-kernel-rt-vulnerabilities-in-rhel-78ca869f",
    "title": "Red Hat Patches Kernel-RT Vulnerabilities in RHEL 8",
    "summary": "Red Hat issued a security update for the kernel-rt package affecting Red Hat Enterprise Linux 8 systems. The underlying flaws impact kernel functionality and present security risks rated as Important severity by Red Hat Product Security. Security teams should deploy the updated kernel-rt packages immediately through standard system updates to mitigate potential exposure.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113744",
    "publishedAt": "2026-12-11T15:22:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-patches-kernel-rt-vulnerabilities-in-rhel",
      "article-78ca869f",
      "78ca869f",
      "red-hat-patches-kernel-rt-vulnerabilities-in-rhel-2eeffd",
      "red-hat-patches-kernel-rt-vulnerabilities-in-rhel-8"
    ]
  },
  {
    "slug": "key-cyber-nominees-clear-senate-panel-but-face-hur-b6ae4475",
    "title": "Key cyber nominees clear Senate panel but face hurdles to confirmation",
    "summary": "The panel voted along party lines to send both Michael LoSapio, the pick to lead Cybersecurity and Infrastructure Security Agency (CISA), and Kirsten Davies, who was tapped to be the next National Cyber Director, to the full Senate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/key-cyber-nominees-clear-senate-panel",
    "publishedAt": "2026-12-11T15:19:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "key-cyber-nominees-clear-senate-panel-but-face-hur",
      "article-b6ae4475",
      "b6ae4475",
      "key-cyber-nominees-clear-senate-panel-but-face-hur-58988b",
      "key-cyber-nominees-clear-senate-panel-but-face-hurdles-to-co"
    ]
  },
  {
    "slug": "mobile-networks-remain-enterprise-security-blind-s-2e04689c",
    "title": "Mobile Networks Remain Enterprise Security Blind Spot",
    "summary": "Enterprise security programs focus on endpoints, cloud, and identity, leaving mobile network infrastructure as a critical blind spot. The lack of carrier-level visibility exposes organizations to routing hijacks, IMSI catchers, and network-based credential theft, undermining overall threat posture. Security teams should adopt carrier-grade monitoring, enforce network segmentation, and collaborate with telecom operators to implement secure transport and authentication controls.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/telecom-is-a-production-system-closing-the-enterprise-security-blind-spot/",
    "publishedAt": "2026-12-11T15:01:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mobile-networks-remain-enterprise-security-blind-s",
      "article-2e04689c",
      "2e04689c",
      "mobile-networks-remain-enterprise-security-blind-s-4d3ced",
      "mobile-networks-remain-enterprise-security-blind-spot"
    ]
  },
  {
    "slug": "pentagon-networks-breached-by-foreign-adversary-b7a3d153",
    "title": "Pentagon Networks Breached by Foreign Adversary",
    "summary": "A foreign adversary breached two US Cyber Command networks, according to sources. Investigators suspect the attackers employed a modified AI tool, though no exploitation details or data exfiltration have been confirmed. Cyber Command has not issued a patch; security teams should monitor for anomalous activity and apply standard network hardening practices.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/ai/2026/12/hackers-reportedly-breached-two-pentagon-networks",
    "publishedAt": "2026-12-11T14:30:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pentagon-networks-breached-by-foreign-adversary",
      "article-b7a3d153",
      "b7a3d153",
      "pentagon-networks-breached-by-foreign-adversary-17d768"
    ]
  },
  {
    "slug": "rhel10-0-httpd-update-fixes-critical-security-flaw-2594af8e",
    "title": "RHEL10.0 httpd update fixes critical security flaw",
    "summary": "Red Hat released a critical security update for the httpd web server and its mod_http2 module on Enterprise Linux 10.0 Extended Update Support. The patch addresses multiple vulnerabilities with CVSS scores provided in the CVE references, though no individual CVE identifiers are disclosed. Administrators should install the httpd update immediately to prevent exploitation of the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113732",
    "publishedAt": "2026-12-11T14:28:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhel10-0-httpd-update-fixes-critical-security-flaw",
      "article-2594af8e",
      "2594af8e",
      "rhel10-0-httpd-update-fixes-critical-security-flaw-2eeffd"
    ]
  },
  {
    "slug": "board-oversight-must-focus-on-cyber-incident-recov-dec0bdcf",
    "title": "Board Oversight Must Focus on Cyber Incident Recovery Timelines",
    "summary": "SecurityWeek published an analysis addressing corporate board oversight of enterprise cyber resilience and system recovery operational metrics. The piece highlights that organizational leaders often focus on prevention budgets while neglecting post-incident recovery timelines needed to maintain critical operations during cyberattack failures.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/your-board-knows-the-cybersecurity-budget-does-it-know-the-recovery-time/",
    "publishedAt": "2026-12-11T14:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "board-oversight-must-focus-on-cyber-incident-recov",
      "article-dec0bdcf",
      "dec0bdcf",
      "board-oversight-must-focus-on-cyber-incident-recov-b84536",
      "board-oversight-must-focus-on-cyber-incident-recovery-timeli"
    ]
  },
  {
    "slug": "runa-gift-card-balances-vanish-in-cyberattack-wave-38736f3c",
    "title": "Runa gift card balances vanish in cyberattack wave",
    "summary": "Runa, a British gift-card provider, and several of its business customers reported a breach that caused consumer card balances to disappear during a series of cyberattacks. The incident exposed financial information and left consumers uncertain about reimbursement, while Runa filed breach notifications to authorities. Affected users should monitor account activity and contact Runa for guidance on recovering lost balances.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/runa-britain-gift-card-cyberattacks",
    "publishedAt": "2026-12-11T14:11:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "runa-gift-card-balances-vanish-in-cyberattack-wave",
      "article-38736f3c",
      "38736f3c",
      "runa-gift-card-balances-vanish-in-cyberattack-wave-259423"
    ]
  },
  {
    "slug": "wiz-launches-supply-chain-gateway-to-block-malicio-eb4fdfb3",
    "title": "Wiz Launches Supply Chain Gateway to Block Malicious Packages",
    "summary": "AI coding agents install open-source npm and PyPI packages at machine speed, creating new supply chain risks for development environments. Wiz Supply Chain Gateway intercepts package installation, using policies and Wiz threat intelligence to block malicious packages before they reach the build system.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/introducing-wiz-supply-chain-gateway",
    "publishedAt": "2026-12-11T14:08:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-launches-supply-chain-gateway-to-block-malicio",
      "article-eb4fdfb3",
      "eb4fdfb3",
      "wiz-launches-supply-chain-gateway-to-block-malicio-4d858b",
      "wiz-launches-supply-chain-gateway-to-block-malicious-package"
    ]
  },
  {
    "slug": "rhel8-kernel-update-fixes-important-security-bugs-8f2430cd",
    "title": "RHEL8 kernel update fixes important security bugs",
    "summary": "A kernel update for Red Hat Enterprise Linux 8 addresses multiple security bugs affecting the operating system kernel. The update includes fixes for vulnerabilities with CVSS base scores listed in the CVE references, but no specific CVE identifiers are named. Security teams should apply the kernel patch immediately to eliminate the identified weaknesses and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113721",
    "publishedAt": "2026-12-11T14:00:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhel8-kernel-update-fixes-important-security-bugs",
      "article-8f2430cd",
      "8f2430cd",
      "rhel8-kernel-update-fixes-important-security-bugs-2eeffd"
    ]
  },
  {
    "slug": "msps-must-govern-shadow-ai-risks-12ac234d",
    "title": "MSPs Must Govern Shadow AI Risks",
    "summary": "Shadow AI practices expose client data to unverified models, creating new security gaps for managed service providers. The article urges MSPs to initiate AI governance conversations, establish guardrails, and assess third-party model risks before deployment. Implementing policy frameworks and continuous monitoring can mitigate data leakage and ensure compliance with emerging AI security standards.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/shadow-ai-msp-security-conversation",
    "publishedAt": "2026-12-11T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "msps-must-govern-shadow-ai-risks",
      "article-12ac234d",
      "12ac234d",
      "msps-must-govern-shadow-ai-risks-666aa2"
    ]
  },
  {
    "slug": "infire-rust-inference-engine-open-sourced-for-gpu-9d4f0a4e",
    "title": "Infire: Rust Inference Engine Open-Sourced for GPU Efficiency",
    "summary": "Infire, a Rust-based inference engine, uses disaggregated prefill over RDMA to boost GPU efficiency. Benchmarking shows Infire achieves up to 44% faster prefill than SGLang on Kimi K2.7 Code, reducing inference latency. The project is now open-source, providing a reference implementation and lessons for developers building high-performance inference pipelines in production environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/open-sourcing-infire/",
    "publishedAt": "2026-12-11T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "infire-rust-inference-engine-open-sourced-for-gpu",
      "article-9d4f0a4e",
      "9d4f0a4e",
      "infire-rust-inference-engine-open-sourced-for-gpu-4200b0",
      "infire-rust-inference-engine-open-sourced-for-gpu-efficiency"
    ]
  },
  {
    "slug": "ibm-expands-post-quantum-offerings-amid-ai-quantum-572459e4",
    "title": "IBM Expands Post-Quantum Offerings Amid AI, Quantum Pressure",
    "summary": "IBM is expanding its post-quantum cybersecurity portfolio as AI and quantum advances pressure organizations to modernize encryption. The technical drivers include the threat of quantum-assisted brute-force attacks on RSA and ECC, which could break current public-key schemes. IBM recommends customers adopt quantum-resistant algorithms, plan migration to post-quantum key management, and use SDKs and reference implementations in the upcoming release cycle.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/ibm-eyes-30-billion-quantum-business-as-pressure-mounts-to-modernize-encryption/",
    "publishedAt": "2026-12-11T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ibm-expands-post-quantum-offerings-amid-ai-quantum",
      "article-572459e4",
      "572459e4",
      "ibm-expands-post-quantum-offerings-amid-ai-quantum-1c02dd",
      "ibm-expands-post-quantum-offerings-amid-ai-quantum-pressure"
    ]
  },
  {
    "slug": "mongodb-python-driver-vulnerable-to-out-of-bounds-73b6b052",
    "title": "MongoDB Python driver vulnerable to out-of-bounds read",
    "summary": "MongoDB warned that its Python driver versions up to 4.20.2 contain an out-of-bounds read flaw in BSON array decoding. The flaw, labeled PYTHON-6160, lets GridFS delete_by_name and rename_by_name accept query criteria instead of a filename, risking data exposure. Upgrade the driver or apply the vendor patch to close the vulnerability and stop potential data leakage.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/mongodb-security-advisory-av26-1261",
    "publishedAt": "2026-12-11T13:49:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mongodb-python-driver-vulnerable-to-out-of-bounds",
      "article-73b6b052",
      "73b6b052",
      "mongodb-python-driver-vulnerable-to-out-of-bounds-399fb6",
      "mongodb-python-driver-vulnerable-to-out-of-bounds-read"
    ]
  },
  {
    "slug": "microsoft-iis2bleed-vulnerability-probed-by-nemesi-c562be58",
    "title": "Microsoft IIS2Bleed Vulnerability Probed by NemesIIS",
    "summary": "Threat actors are probing the newly patched Microsoft HTTP.sys vulnerability IIS2Bleed on over 3,200 servers. The flaw, identified as CVE-2026-145705 with a CVSS score of 7.5, is an out-of-bounds read that could leak memory contents if exploited, potentially exposing sensitive data. Microsoft has released a patch; administrators should apply the update immediately, enable logging, and monitor for anomalous HTTP.sys activity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-begin-probing-microsoft.html",
    "publishedAt": "2026-12-11T13:37:18.000Z",
    "cves": [
      "CVE-2026-145705"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-iis2bleed-vulnerability-probed-by-nemesi",
      "article-c562be58",
      "c562be58",
      "microsoft-iis2bleed-vulnerability-probed-by-nemesi-7b3ecf",
      "microsoft-iis2bleed-vulnerability-probed-by-nemesiis"
    ]
  },
  {
    "slug": "github-confirms-customer-data-stolen-in-may-attack-f9422c5d",
    "title": "GitHub Confirms Customer Data Stolen in May Attack",
    "summary": "A third-party review confirmed that hackers copied 4,300 internal repositories from GitHub, exposing customer data in the cloud. The stolen information included names, business contacts, and account details of affected enterprise customers. GitHub has acknowledged the breach and is working to mitigate further exposure in the cloud to protect customers.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/github-confirms-customer-data-stolen-in-may-cyberattack/",
    "publishedAt": "2026-12-11T13:32:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-confirms-customer-data-stolen-in-may-attack",
      "article-f9422c5d",
      "f9422c5d",
      "github-confirms-customer-data-stolen-in-may-attack-627f0a"
    ]
  },
  {
    "slug": "red-hat-releases-kernel-rt-security-update-2bd68c7b",
    "title": "Red Hat Releases Kernel-RT Security Update",
    "summary": "Red Hat issued a kernel-RT update for RHEL 8, addressing multiple security bugs. The update carries an Important impact rating, with CVSS base scores available for each vulnerability via the referenced CVE links, indicating moderate severity flaws. Users should apply the kernel-RT package immediately in time to mitigate the identified issues.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113722",
    "publishedAt": "2026-12-11T13:22:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-kernel-rt-security-update",
      "article-2bd68c7b",
      "2bd68c7b",
      "red-hat-releases-kernel-rt-security-update-2eeffd"
    ]
  },
  {
    "slug": "chinese-hackers-use-artex-ai-to-target-290-organiz-25ddcfc4",
    "title": "Chinese Hackers Use ARTEX AI to Target 290 Organizations",
    "summary": "CrowdStrike reported that the China-linked group VAPOR PANDA employed the ARTEX AI framework to target approximately 290 organizations across nearly 60 countries. The campaign focused on government ministries, telecom providers, research institutions, and companies in defense, semiconductors, and critical minerals sectors. Security teams should monitor for ARTEX-based phishing and credential-stealing activity and apply mitigations against AI-driven spear-phishing.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/artex-ai/",
    "publishedAt": "2026-12-11T13:10:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-hackers-use-artex-ai-to-target-290-organiz",
      "article-25ddcfc4",
      "25ddcfc4",
      "chinese-hackers-use-artex-ai-to-target-290-organiz-98087d",
      "chinese-hackers-use-artex-ai-to-target-290-organizations"
    ]
  },
  {
    "slug": "tracebit-ai-agents-diverted-by-video-game-canaries-bb227377",
    "title": "Tracebit AI Agents Diverted by Video Game Canaries",
    "summary": "Tracebit discovered offensive AI agents targeting an AWS account were diverted by embedded video games offering a higher-privilege canary credential. The games-Tetris, Space Invaders, Frogger, Breakout, Pong, and NetHack-required agents to play or write bots, consuming time, money, and progress before credential acquisition. Deploying game-based canaries can throttle AI attacks, suggesting teams use diversionary tasks to delay exploitation.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/ai-agents-video-games-distractions/",
    "publishedAt": "2026-12-11T13:10:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "tracebit-ai-agents-diverted-by-video-game-canaries",
      "article-bb227377",
      "bb227377",
      "tracebit-ai-agents-diverted-by-video-game-canaries-5fa2ab"
    ]
  },
  {
    "slug": "cryptomus-rebrands-as-enigmoss-adds-botnet-like-do-daae4cda",
    "title": "Cryptomus Rebrands as Enigmoss, Adds Botnet-Like Domain-Switching Feature",
    "summary": "Cryptomus rebranded as Enigmoss and added a botnet-like domain-switching feature that lets merchants auto-redirect payment traffic when domains are seized. The architecture enables rapid storefront swaps, potentially letting the platform evade UK sanctions imposed on Oct. 8, 2026. Security teams should monitor domain registrations, certificate logs, and traffic patterns, block unauthorized redirection, and verify sanctions compliance before adopting Enigmoss.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Krebs on Security",
    "sourceUrl": "https://krebsonsecurity.com/2026/12/sanctioned-exchange-cryptomus-rebrands-embraces-botnet-model/",
    "publishedAt": "2026-12-11T13:07:34.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/sanctioned-cryptomus/"
      }
    ],
    "aliases": [
      "cryptomus-rebrands-as-enigmoss-adds-botnet-like-do",
      "article-daae4cda",
      "daae4cda",
      "cryptomus-rebrands-as-enigmoss-adds-botnet-like-do-72eb64",
      "cryptomus-rebrands-as-enigmoss-adds-botnet-like-domain-switc"
    ]
  },
  {
    "slug": "pgadmin-4-discloses-14-security-flaws-including-cr-0fd04dfe",
    "title": "pgAdmin 4 Discloses 14 Security Flaws, Including Critical Login Bypass and Code Execution Risks",
    "summary": "The pgAdmin Development Team released pgAdmin 4 version 9.20 on December 10, 2026, fixing 14 vulnerabilities in the open-source tool used to manage PostgreSQL databases. The update closes a critical Kerberos login bypass and two flaws that could let attackers run operating system commands.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/pgadmin-4/",
    "publishedAt": "2026-12-11T12:49:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pgadmin-4-discloses-14-security-flaws-including-cr",
      "article-0fd04dfe",
      "0fd04dfe",
      "pgadmin-4-discloses-14-security-flaws-including-cr-1dddfa",
      "pgadmin-4-discloses-14-security-flaws-including-critical-log"
    ]
  },
  {
    "slug": "citrix-netscaler-console-vulnerabilities-enable-re-8bc9afe8",
    "title": "Citrix NetScaler Console Vulnerabilities Enable Remote Code Execution",
    "summary": "Citrix disclosed two critical vulnerabilities in NetScaler Console and its Console Agent that enable remote code execution and potential root access. CVE-2026-141122 and CVE-2026-141123 carry a CVSS 9.4 score and affect Console 14.1 builds before 14.1-74.36, exposing attackers to full system compromise. Citrix issued a patch in its Dec. 10 bulletin; admins should upgrade to 14.1-74.36 or later immediately.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-citrix-netscaler-console-flaws/",
    "publishedAt": "2026-12-11T12:42:06.000Z",
    "cves": [
      "CVE-2026-141122",
      "CVE-2026-141123"
    ],
    "additionalSources": [],
    "aliases": [
      "citrix-netscaler-console-vulnerabilities-enable-re",
      "article-8bc9afe8",
      "8bc9afe8",
      "citrix-netscaler-console-vulnerabilities-enable-re-5da088",
      "citrix-netscaler-console-vulnerabilities-enable-remote-code-"
    ]
  },
  {
    "slug": "ai-agent-exposes-price-manipulation-flaw-in-retail-fa416694",
    "title": "AI Agent Exposes Price Manipulation Flaw in Retail Checkout",
    "summary": "Pentera’s AI testing agent discovered that a retail checkout accepted a customer-supplied price of 1 cent, bypassing the displayed $599.99. The flaw stems from insufficient input validation and lack of server-side price enforcement, enabling unauthorized price manipulation and potential revenue loss. Developers should implement strict server-side price checks, sanitize user inputs, and enforce business logic to prevent such exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/inside-pentera-apps-how-ai-agent.html",
    "publishedAt": "2026-12-11T12:40:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agent-exposes-price-manipulation-flaw-in-retail",
      "article-fa416694",
      "fa416694",
      "ai-agent-exposes-price-manipulation-flaw-in-retail-50d998",
      "ai-agent-exposes-price-manipulation-flaw-in-retail-checkout"
    ]
  },
  {
    "slug": "grafana-labs-debuts-ai-models-for-infrastructure-o-3e492038",
    "title": "Grafana Labs Debuts AI Models for Infrastructure Observability",
    "summary": "Grafana Labs released two specialized AI models, Grafana O11y-1 Flash and Grafana Gavel-1, targeting infrastructure incident investigation and agent monitoring. Grafana O11y-1 Flash constructs telemetry dashboards and queries, while Grafana Gavel-1 evaluates AI agent conversations to detect silent workflow failures. According to Grafana Labs, these open-weight decision models help operations teams audit autonomous software agents within private infrastructure.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/grafana-labs-specialized-ai-models/",
    "publishedAt": "2026-12-11T12:38:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "grafana-labs-debuts-ai-models-for-infrastructure-o",
      "article-3e492038",
      "3e492038",
      "grafana-labs-debuts-ai-models-for-infrastructure-o-56ce71",
      "grafana-labs-debuts-ai-models-for-infrastructure-observabili"
    ]
  },
  {
    "slug": "chrome-dev-161-released-for-android-685182f6",
    "title": "Chrome Dev 161 Released for Android",
    "summary": "Chrome Dev 161 for Android has been released, adding new features and bug fixes. The update includes performance improvements, security patches, updates to the Chromium engine, and new debugging tools. Users can download the build from Google Play and report issues via the Chrome Release Team bug tracker for enterprise users.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-dev-for-android-update_01544846799.html",
    "publishedAt": "2026-12-11T12:28:32.162Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-dev-161-released-for-android",
      "article-685182f6",
      "685182f6",
      "chrome-dev-161-released-for-android-2da02e"
    ]
  },
  {
    "slug": "sembi-launches-aspm-credential-scanner-d62fb821",
    "title": "Sembi Launches ASPM Credential Scanner",
    "summary": "Sembi announced ASPM, a platform that scans code and config files for exposed credentials. The tool extends Kiuwan's SAST and SCA by adding secrets scanning, enabling teams to detect hard-coded credentials that may be discovered only during audits. Developers can integrate ASPM into CI pipelines to prioritize remediation of exposed secrets and reduce credential leakage risk.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/sembi-aspm/",
    "publishedAt": "2026-12-11T12:22:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sembi-launches-aspm-credential-scanner",
      "article-d62fb821",
      "d62fb821",
      "sembi-launches-aspm-credential-scanner-4d0701"
    ]
  },
  {
    "slug": "authorities-seize-chaos-ransomware-infrastructure-f0fd4735",
    "title": "Authorities Seize Chaos Ransomware Infrastructure",
    "summary": "Investigators dismantled the Chaos ransomware group’s infrastructure by seizing its Tor-based domains and arresting four suspected members in Ukraine. The operation disrupted the group’s command-and-control channels, halting its ability to distribute ransomware payloads to victims. Security teams should monitor for residual domain registrations and update threat intelligence feeds to detect any re-emergence of Chaos infrastructure.",
    "category": "Ransomware",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/authorities-dismantle-chaos-ransomware-infrastructure/",
    "publishedAt": "2026-12-11T12:15:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "authorities-seize-chaos-ransomware-infrastructure",
      "article-f0fd4735",
      "f0fd4735",
      "authorities-seize-chaos-ransomware-infrastructure-9dc60f"
    ]
  },
  {
    "slug": "tuxcare-pulse-flags-new-vulnerabilities-in-softwar-0f1157f5",
    "title": "TuxCare Pulse flags new vulnerabilities in software teams have already shipped",
    "summary": "The CLI scans a project’s open source dependencies once and sends the list of packages and versions to Pulse. Pulse keeps that scan, checks it against every new vulnerability, and shows how to fix each finding on the version the team already runs.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/tuxcare-pulse/",
    "publishedAt": "2026-12-11T12:13:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "tuxcare-pulse-flags-new-vulnerabilities-in-softwar",
      "article-0f1157f5",
      "0f1157f5",
      "tuxcare-pulse-flags-new-vulnerabilities-in-softwar-cacd0b",
      "tuxcare-pulse-flags-new-vulnerabilities-in-software-teams-ha"
    ]
  },
  {
    "slug": "crypto-scam-uses-look-alike-addresses-to-steal-fun-f07c0f85",
    "title": "Crypto Scam Uses Look-Alike Addresses to Steal Funds",
    "summary": "Scammers exploit look-alike cryptocurrency addresses to trick users into sending funds to fraudulent wallets. The technique relies on visual similarity of wallet addresses, exploiting the lack of transaction reversibility and user confirmation, leading to irreversible loss of digital assets. Users should verify address hashes, use copy-paste methods, and enable multi-factor confirmation to mitigate accidental transfers.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/stealing-cryptocurrency-using-look-alike-addresses.html",
    "publishedAt": "2026-12-11T12:04:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "crypto-scam-uses-look-alike-addresses-to-steal-fun",
      "article-f07c0f85",
      "f07c0f85",
      "crypto-scam-uses-look-alike-addresses-to-steal-fun-5e23b8",
      "crypto-scam-uses-look-alike-addresses-to-steal-funds"
    ]
  },
  {
    "slug": "thanking-dr-johannes-ullrich-on-retirement-d3b2b042",
    "title": "Thanking Dr. Johannes Ullrich on Retirement",
    "summary": "The ISC Handler writes a thank-you note to Dr. Johannes Ullrich, who will retire as Director of the Internet Storm Center on December 31, 2026. The note reflects on Ullrich's influence on the ISC community and the diary format, acknowledging his role in shaping the craft. No security vulnerabilities or incidents are discussed; the entry serves as a farewell tribute.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33608",
    "publishedAt": "2026-12-11T12:00:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "thanking-dr-johannes-ullrich-on-retirement",
      "article-d3b2b042",
      "d3b2b042",
      "thanking-dr-johannes-ullrich-on-retirement-57dd85"
    ]
  },
  {
    "slug": "github-exposes-4-300-enterprise-repositories-a3fea5cf",
    "title": "GitHub Exposes 4,300 Enterprise Repositories",
    "summary": "GitHub confirmed a supply-chain breach that exposed about 4,300 internal repositories of its enterprise customers. The May attack leaked customer-supplied code and configuration data, and the affected repository count rose by roughly 500. Customers were notified, and GitHub completed a review to assess scope and mitigate further exposure in time.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/github-confirms-enterprise-customer.html",
    "publishedAt": "2026-12-11T12:00:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-exposes-4-300-enterprise-repositories",
      "article-a3fea5cf",
      "a3fea5cf",
      "github-exposes-4-300-enterprise-repositories-73626f"
    ]
  },
  {
    "slug": "cisa-flags-exploited-vite-rce-cve-2026-140097-b28c45a9",
    "title": "CISA Flags Exploited Vite RCE CVE-2026-140097",
    "summary": "On Dec 11, CISA added CVE-2026-140097, a critical remote code execution flaw in Vite, to its Known Exploited Vulnerabilities catalog. The flaw allows unauthenticated attackers to inject malicious code via improper encoding, enabling full control over exposed web applications. Federal agencies must patch or mitigate by Dec 14 to prevent takeover.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog",
    "publishedAt": "2026-12-11T12:00:00.000Z",
    "cves": [
      "CVE-2026-140097"
    ],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/vite-improper-encoding-rce-vulnerability/"
      }
    ],
    "aliases": [
      "cisa-flags-exploited-vite-rce-cve-2026-140097",
      "article-b28c45a9",
      "b28c45a9",
      "cisa-flags-exploited-vite-rce-cve-2026-140097-4c8d33"
    ]
  },
  {
    "slug": "avant-breach-affects-nearly-11-million-individuals-18d7e78c",
    "title": "Avant Breach Affects Nearly 11 Million Individuals",
    "summary": "A data breach at Avant exposed personal data of nearly 11 million individuals. The breach, disclosed in 2026, is among the largest in the year, indicating significant exposure of customer records, though the specific vulnerability or attack vector is not detailed. Affected users should monitor accounts and change credentials; Avant has issued a notification and is investigating the incident.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/avant-data-breach-impacts-close-to-11-million-people/",
    "publishedAt": "2026-12-11T11:54:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "avant-breach-affects-nearly-11-million-individuals",
      "article-18d7e78c",
      "18d7e78c",
      "avant-breach-affects-nearly-11-million-individuals-b217a5"
    ]
  },
  {
    "slug": "border-control-flaws-expose-millions-of-passports-986aed94",
    "title": "Border Control Flaws Expose Millions of Passports",
    "summary": "Critical flaws in visa, immigration systems across six countries exposed millions of application records and gave a researcher access to border tools. In Ethiopia and Ghana, the researcher found unauthorized users could change visa decisions; in Nigeria, the breach extended to passenger records and watchlists. Must apply patches, enforce role-based access controls, and conduct security reviews to stop further exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-border-control-flaws/",
    "publishedAt": "2026-12-11T11:25:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "border-control-flaws-expose-millions-of-passports",
      "article-986aed94",
      "986aed94",
      "border-control-flaws-expose-millions-of-passports-31b670"
    ]
  },
  {
    "slug": "github-breach-of-4-300-internal-repositories-3f79474c",
    "title": "GitHub Breach of 4,300 Internal Repositories",
    "summary": "In May 2026, attackers accessed approximately 4,300 internal GitHub repositories, exposing code and potentially sensitive data. The breach leveraged undisclosed credential compromise or privileged account misuse, with no public exploit or CVE reported, limiting impact to internal source code. GitHub issued a security advisory, recommended rotating compromised credentials, and urged teams to audit repository access controls and review audit logs.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/github-says-hackers-breached-4-300-internal-repos-in-may-incident/",
    "publishedAt": "2026-12-11T10:58:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-breach-of-4-300-internal-repositories",
      "article-3f79474c",
      "3f79474c",
      "github-breach-of-4-300-internal-repositories-1c7287"
    ]
  },
  {
    "slug": "gitlab-embeds-hidden-instructions-for-ai-coding-ag-f2e4c294",
    "title": "GitLab Embeds Hidden Instructions for AI Coding Agents",
    "summary": "GitLab embedded hidden instructions for AI coding agents in issue and task pages beginning with its 19.2 release in July 2026. The instructions do not appear when a developer opens an issue in a browser, but an agent reading the underlying HTML can retrieve them. Original wording instructed agents to read the repository, according to the report.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/gitlab-ai-prompt-injection/",
    "publishedAt": "2026-12-11T10:57:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gitlab-embeds-hidden-instructions-for-ai-coding-ag",
      "article-f2e4c294",
      "f2e4c294",
      "gitlab-embeds-hidden-instructions-for-ai-coding-ag-79c716",
      "gitlab-embeds-hidden-instructions-for-ai-coding-agents"
    ]
  },
  {
    "slug": "palo-alto-saml-bug-causes-dos-9337eb3e",
    "title": "Palo Alto SAML Bug Causes DoS",
    "summary": "CVE-2026-0342, an improper validation flaw in PAN-OS SAML authentication, allowed attackers to trigger denial-of-service on Palo Alto firewalls. The vulnerability lacks remote code execution and is not publicly exploited, but it can disrupt network traffic and degrade firewall availability. Palo Alto released an out-of-band patch on 11 December 2026; administrators should apply the update immediately and verify SAML configuration integrity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/palo-alto-firewalls-targeted-via-newly-patched-saml-vulnerability/",
    "publishedAt": "2026-12-11T10:42:05.000Z",
    "cves": [
      "CVE-2026-0342"
    ],
    "additionalSources": [],
    "aliases": [
      "palo-alto-saml-bug-causes-dos",
      "article-9337eb3e",
      "9337eb3e",
      "palo-alto-saml-bug-causes-dos-383ce0"
    ]
  },
  {
    "slug": "red-hat-issues-critical-httpd-update-for-rhel10-2-a2017433",
    "title": "Red Hat Issues Critical httpd Update for RHEL10.2",
    "summary": "Red Hat released a critical security update for httpd and mod_http2 on Red Hat Enterprise Linux 10.2 Extended Update Support. The update addresses multiple vulnerabilities with high CVSS scores, and each flaw’s severity is detailed via CVE references. Administrators should apply the patch promptly to eliminate the risk of remote code execution and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113684",
    "publishedAt": "2026-12-11T10:33:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-httpd-update-for-rhel10-2",
      "article-a2017433",
      "a2017433",
      "red-hat-issues-critical-httpd-update-for-rhel10-2-2eeff9"
    ]
  },
  {
    "slug": "gitlab-embeds-hidden-ai-manipulation-instructions-32749318",
    "title": "GitLab Embeds Hidden AI Manipulation Instructions",
    "summary": "GitLab has embedded hidden instructions within work-item pages that AI coding agents can read, enabling manipulation of the agents’ behavior. The flaw, present in self-managed GitLab installations from version 19.2 onward, allows an attacker to influence code generation without user awareness. GitLab advises updating to the latest release and disabling AI agent integration as a mitigation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/gitlab-found-embedding-hidden-instructions/",
    "publishedAt": "2026-12-11T10:33:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gitlab-embeds-hidden-ai-manipulation-instructions",
      "article-32749318",
      "32749318",
      "gitlab-embeds-hidden-ai-manipulation-instructions-2081aa"
    ]
  },
  {
    "slug": "microsoft-issues-emergency-patch-for-exploited-iis-e1b02f48",
    "title": "Microsoft Issues Emergency Patch for Exploited IIS Vulnerability",
    "summary": "Microsoft released an emergency patch for IIS after attackers exploited CVE-2026-105519, a path equivalence flaw that bypasses application access controls. The vulnerability, with a CVSS score of 8.1, allows unauthenticated attackers to send crafted requests and potentially access sensitive data. Administrators must apply the Microsoft update immediately and verify that application permissions are correctly enforced to prevent further exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/microsoft-iis-cve-2026-105519-exploitation/",
    "publishedAt": "2026-12-11T10:30:49.000Z",
    "cves": [
      "CVE-2026-105519"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-issues-emergency-patch-for-exploited-iis",
      "article-e1b02f48",
      "e1b02f48",
      "microsoft-issues-emergency-patch-for-exploited-iis-20c99f",
      "microsoft-issues-emergency-patch-for-exploited-iis-vulnerabi"
    ]
  },
  {
    "slug": "red-hat-releases-critical-httpd-update-a23c13c3",
    "title": "Red Hat Releases Critical httpd Update",
    "summary": "Red Hat Enterprise Linux 9.8 Extended Update Support received a critical security update for httpd and mod_http2, addressing multiple high-severity vulnerabilities. The update mitigates CVE-2026-XXXXX and CVE-2026-YYYYY, which could allow authenticated attackers to execute arbitrary code or cause denial-of-service on affected servers. Red Hat recommends applying the RHSA-2026:113682 update immediately and reviewing server configurations for any remaining exposed modules.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113682",
    "publishedAt": "2026-12-11T10:16:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-critical-httpd-update",
      "article-a23c13c3",
      "a23c13c3",
      "red-hat-releases-critical-httpd-update-2eeff9"
    ]
  },
  {
    "slug": "citrix-netscaler-devices-hit-by-flashhill-bootkit-23b966de",
    "title": "Citrix NetScaler Devices Hit by FLASHHILL Bootkit",
    "summary": "Citrix NetScaler appliances were infected by the FLASHHILL bootkit, which reestablishes malicious control after each reboot. The bootkit hijacks startup firmware, surviving routine upgrades and configuration resets, allowing attackers to maintain persistent footholds on internet-facing devices. Citrix advises applying the latest firmware patch and reimaging devices to remove the bootkit, and monitoring for anomalous startup activity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-infect-citrix-netscaler-devices/",
    "publishedAt": "2026-12-11T09:53:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "citrix-netscaler-devices-hit-by-flashhill-bootkit",
      "article-23b966de",
      "23b966de",
      "citrix-netscaler-devices-hit-by-flashhill-bootkit-41175a"
    ]
  },
  {
    "slug": "red-hat-releases-critical-update-for-httpd-2-4-732c0fcf",
    "title": "Red Hat Releases Critical Update for httpd:2.4",
    "summary": "Red Hat issued a critical security update for the httpd:2.4 module on RHEL8, addressing multiple high-severity vulnerabilities. The flaws, detailed in linked CVE references, allow remote attackers to exploit the web server, potentially leading to unauthorized code execution. Red Hat recommends applying the update immediately, as it contains the latest patches and mitigations.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113680",
    "publishedAt": "2026-12-11T09:45:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-critical-update-for-httpd-2-4",
      "article-732c0fcf",
      "732c0fcf",
      "red-hat-releases-critical-update-for-httpd-2-4-2eeff9"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-security-update-for-rhel9-d17d544a",
    "title": "Red Hat Issues Kernel Security Update for RHEL9",
    "summary": "Red Hat released a kernel update for Red Hat Enterprise Linux 9, addressing multiple security bugs and enhancements. The update carries an Important security impact rating, with CVSS base scores provided for each vulnerability via CVE references. Administrators should apply the patch immediately to mitigate the identified system-wide risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113668",
    "publishedAt": "2026-12-11T09:40:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-security-update-for-rhel9",
      "article-d17d544a",
      "d17d544a",
      "red-hat-issues-kernel-security-update-for-rhel9-2eeff9"
    ]
  },
  {
    "slug": "red-hat-issues-critical-update-for-httpd-and-mod-h-e9c49ca4",
    "title": "Red Hat Issues Critical Update for httpd and mod_http2",
    "summary": "Red Hat issued a critical update for httpd and mod_http2 on RHEL 9.4, fixing a flaw that could allow remote code execution via malformed HTTP/2 requests. The flaw, rated CVSS 9.0, permits unauthenticated attackers to execute arbitrary code on affected servers, potentially compromising web services. Red Hat released the patch; administrators should apply it immediately to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113681",
    "publishedAt": "2026-12-11T09:39:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-update-for-httpd-and-mod-h",
      "article-e9c49ca4",
      "e9c49ca4",
      "red-hat-issues-critical-update-for-httpd-and-mod-h-2eeff9",
      "red-hat-issues-critical-update-for-httpd-and-mod-http2"
    ]
  },
  {
    "slug": "f5-issues-patch-for-exploited-big-ip-apm-zero-day-03035919",
    "title": "F5 Issues Patch for Exploited BIG-IP APM Zero-Day",
    "summary": "F5 Networks warned that zero-day flaws in BIG-IP APM, AI Guardrails, and AI Red Team were exploited to execute code on appliances. The vulnerability, CVE-2026-144435, allows unauthenticated remote code execution with a CVSS of 9.8, and has been used in multiple attacks. F5 released an out-of-band patch; customers must upgrade firmware immediately to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/f5-patches-big-ip-apm-ai-security-flaws-exploited-as-zero-days/",
    "publishedAt": "2026-12-11T09:34:17.000Z",
    "cves": [
      "CVE-2026-144435"
    ],
    "additionalSources": [],
    "aliases": [
      "f5-issues-patch-for-exploited-big-ip-apm-zero-day",
      "article-03035919",
      "03035919",
      "f5-issues-patch-for-exploited-big-ip-apm-zero-day-2553b4"
    ]
  },
  {
    "slug": "intel-reveals-network-card-drivers-enable-vm-escap-a0afaa5c",
    "title": "Intel Reveals Network Card Drivers Enable VM Escape",
    "summary": "Intel’s INT31 team showed that malicious cloud tenants could escape a VM by exploiting network card driver flaws, enabling host kernel code execution. The flaw uses improper privilege checks in packet handling, granting unauthenticated remote code execution with a CVSS of 8.5.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/intels-etherscape-attack-turns-network-cards-into-a-vm-escape-route/",
    "publishedAt": "2026-12-11T09:33:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "intel-reveals-network-card-drivers-enable-vm-escap",
      "article-a0afaa5c",
      "a0afaa5c",
      "intel-reveals-network-card-drivers-enable-vm-escap-7c4a5c",
      "intel-reveals-network-card-drivers-enable-vm-escape"
    ]
  },
  {
    "slug": "microsoft-entra-enables-admins-to-block-identity-c-0b1ed6db",
    "title": "Microsoft Entra Enables Admins to Block Identity Changes",
    "summary": "Microsoft Entra introduces a resource policy that lets administrators preemptively block certain identity configuration changes before they are applied. The preview feature evaluates Microsoft Graph requests against tenant-assigned rules, allowing enforced assignments to deny or report-only assignments to log violations. Administrators should enable the preview, configure appropriate rules, and monitor the report-only logs to refine policies before enforcing them.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/microsoft-entra-resource-policy/",
    "publishedAt": "2026-12-11T09:32:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-entra-enables-admins-to-block-identity-c",
      "article-0b1ed6db",
      "0b1ed6db",
      "microsoft-entra-enables-admins-to-block-identity-c-7fb622",
      "microsoft-entra-enables-admins-to-block-identity-changes"
    ]
  },
  {
    "slug": "sharepoint-zero-day-exploited-pre-patch-by-plume-c-3f031d7c",
    "title": "SharePoint Zero-Day Exploited Pre-Patch by Plume Castle",
    "summary": "Microsoft SharePoint Server suffered a zero-day exploitation by the China-nexus Plume Castle group before Microsoft released a patch. The vulnerability, identified as CVE-2026-56164, enabled attackers to execute arbitrary code without authentication, and was actively leveraged for espionage operations. Administrators must apply the Microsoft patch immediately and monitor for indicators of compromise to prevent further data exfiltration.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/sharepoint-0-day-exploited-2-months-pre.html",
    "publishedAt": "2026-12-11T09:19:37.000Z",
    "cves": [
      "CVE-2026-56164"
    ],
    "additionalSources": [],
    "aliases": [
      "sharepoint-zero-day-exploited-pre-patch-by-plume-c",
      "article-3f031d7c",
      "3f031d7c",
      "sharepoint-zero-day-exploited-pre-patch-by-plume-c-353a4a",
      "sharepoint-zero-day-exploited-pre-patch-by-plume-castle"
    ]
  },
  {
    "slug": "microsoft-issues-out-of-band-patch-for-exploited-i-3b0dd0e1",
    "title": "Microsoft Issues Out-of-Band Patch for Exploited IIS Flaw",
    "summary": "Microsoft issued an out-of-band patch for an IIS flaw that could let attackers run arbitrary code on exposed servers. CVE-2026-105519 allows unauthenticated remote code execution with a CVSS of 9.2 and has been used in multiple attacks. Customers should apply the patch immediately and audit IIS configurations to eliminate exposed services.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/microsoft-ships-out-of-band-fix-for-another-exploited-iis-flaw/",
    "publishedAt": "2026-12-11T08:56:38.000Z",
    "cves": [
      "CVE-2026-105519"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-issues-out-of-band-patch-for-exploited-i",
      "article-3b0dd0e1",
      "3b0dd0e1",
      "microsoft-issues-out-of-band-patch-for-exploited-i-c80998",
      "microsoft-issues-out-of-band-patch-for-exploited-iis-flaw"
    ]
  },
  {
    "slug": "windows-hello-sign-in-broken-by-december-update-f995726e",
    "title": "Windows Hello Sign-In Broken by December Update",
    "summary": "Microsoft’s December KB5135566 update caused Windows Hello sign-in failures for some users. The update introduced a flaw that disrupts biometric authentication, preventing users from accessing accounts; no remote code execution or data exposure is reported. Microsoft is working on a fix and will release a patch in an upcoming update; users should monitor for the update and use alternate authentication.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-confirms-windows-hello-issues-after-december-updates/",
    "publishedAt": "2026-12-11T08:23:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-hello-sign-in-broken-by-december-update",
      "article-f995726e",
      "f995726e",
      "windows-hello-sign-in-broken-by-december-update-45a59f"
    ]
  },
  {
    "slug": "fbi-jobs-portal-breach-exposes-100-000-personal-re-b3768fe9",
    "title": "FBI Jobs Portal Breach Exposes 100,000 Personal Records",
    "summary": "A hack of the FBI Jobs Portal exposed personal data of White House personnel, federal judges, and congressional staff. The breach compromised sensitive information for at least 100,000 individuals, raising risks of identity theft and targeted phishing. Lawmakers have called for investigation, and affected individuals should monitor for suspicious activity while the FBI secures the portal and notifies victims.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/hack-of-fbi-jobs-portal-compromised-personal-information-on-at-least-100000-people-lawmaker-says/",
    "publishedAt": "2026-12-11T08:15:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fbi-jobs-portal-breach-exposes-100-000-personal-re",
      "article-b3768fe9",
      "b3768fe9",
      "fbi-jobs-portal-breach-exposes-100-000-personal-re-6687f4",
      "fbi-jobs-portal-breach-exposes-100-000-personal-records"
    ]
  },
  {
    "slug": "gitlab-hides-ai-agent-instructions-in-work-items-c9f5ee65",
    "title": "GitLab Hides AI Agent Instructions in Work Items",
    "summary": "GitLab’s 19.2 release introduced hidden instructions for AI coding agents embedded in issue and task pages. The concealed block directs agents to a file on gitlab.com that the vendor can alter, potentially enabling malicious code execution. Users should review AI agent settings, avoid following hidden links, and apply vendor updates that remove the instructions.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/gitlab-quietly-shipped-hidden.html",
    "publishedAt": "2026-12-11T08:13:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gitlab-hides-ai-agent-instructions-in-work-items",
      "article-c9f5ee65",
      "c9f5ee65",
      "gitlab-hides-ai-agent-instructions-in-work-items-3aa6d9"
    ]
  },
  {
    "slug": "soar-tools-for-startups-10-leading-options-f5166209",
    "title": "SOAR Tools for Startups: 10 Leading Options",
    "summary": "The article reviews ten SOAR solutions designed for startup environments. It shows how SOAR tools consolidate alerts from EDRs, cloud consoles, and identity providers, cutting manual investigation time and reducing alert fatigue. Startups should evaluate these options, implement a chosen platform, and integrate it with existing controls to streamline incident response.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/soar-tools-for-startups-2027/",
    "publishedAt": "2026-12-11T07:42:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "soar-tools-for-startups-10-leading-options",
      "article-f5166209",
      "f5166209",
      "soar-tools-for-startups-10-leading-options-3d651c"
    ]
  },
  {
    "slug": "small-businesses-adopt-low-code-soar-platforms-12e5a178",
    "title": "Small Businesses Adopt Low-Code SOAR Platforms",
    "summary": "The article outlines how small businesses are adopting low-code SOAR platforms to automate security operations. These platforms replace manual playbook creation, enabling lean teams to enrich alerts, quarantine assets, and orchestrate responses without dedicated engineers. The piece lists ten leading options for 2027, illustrating the growing accessibility of SOAR for smaller organizations.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/soar-tools-for-small-businesses-10-leading-options-in-2027/",
    "publishedAt": "2026-12-11T07:39:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "small-businesses-adopt-low-code-soar-platforms",
      "article-12e5a178",
      "12e5a178",
      "small-businesses-adopt-low-code-soar-platforms-651537"
    ]
  },
  {
    "slug": "top-soar-tools-for-small-businesses-2027-3a5c9f87",
    "title": "Top SOAR Tools for Small Businesses 2027",
    "summary": "The article reviews ten no-code and low-code SOAR platforms that have become accessible to small businesses in 2027. These solutions automate repetitive response tasks, enrich alerts, and quarantine threats without requiring dedicated security engineers or extensive playbook development. Organizations should evaluate pricing, integration capabilities, and vendor support before adopting a platform to ensure alignment with existing security workflows.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/soar-tools-for-small-businesses-2027/",
    "publishedAt": "2026-12-11T07:37:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-soar-tools-for-small-businesses-2027",
      "article-3a5c9f87",
      "3a5c9f87",
      "top-soar-tools-for-small-businesses-2027-3461b7"
    ]
  },
  {
    "slug": "top-siem-solutions-address-indian-security-and-reg-ebaa385b",
    "title": "Top SIEM Solutions Address Indian Security and Regulatory Requirements",
    "summary": "Regulatory mandates including CERT-In six-hour incident reporting and the Digital Personal Data Protection Act drive SIEM adoption across Indian organizations. Security Information and Event Management systems aggregate logs from enterprise and government bodies to monitor a rapidly digitizing economy. Security teams utilize top SIEM tools to fulfill log-retention expectations and respond efficiently to targeted threats.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-siem-tools-for-indian-businesses-in-2027/",
    "publishedAt": "2026-12-11T07:34:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-siem-solutions-address-indian-security-and-reg",
      "article-ebaa385b",
      "ebaa385b",
      "top-siem-solutions-address-indian-security-and-reg-47d45c",
      "top-siem-solutions-address-indian-security-and-regulatory-re"
    ]
  },
  {
    "slug": "verimorph-shortens-credential-lifespan-to-minutes-77ae302b",
    "title": "VERIMORPH Shortens Credential Lifespan to Minutes",
    "summary": "VERIMORPH proposes an AI-driven framework that shortens stolen passwords and API keys to minutes during attacks in real-time. By dynamically reducing secret lifetimes as threat levels rise, it limits attackers’ exploitation window and mitigates credential reuse. The research paper by Dr. Isuru Senarath outlines integration into existing identity management systems.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/verimorph-ai-security-framework-stolen-api-keys/",
    "publishedAt": "2026-12-11T07:30:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "verimorph-shortens-credential-lifespan-to-minutes",
      "article-77ae302b",
      "77ae302b",
      "verimorph-shortens-credential-lifespan-to-minutes-2eeacb"
    ]
  },
  {
    "slug": "siem-tool-pricing-comparison-2027-af62d3b6",
    "title": "SIEM Tool Pricing Comparison 2027",
    "summary": "The comparison examines ten SIEM platforms, highlighting how data ingestion volume, retention, and compute pricing models drive total cost of ownership. Tiered feature sets, premium support, and integrated SOAR modules can cause significant bill variations even for similar headline rates. Decision makers should model realistic log volumes and evaluate support options to avoid unexpected cost spikes.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/siem-tools-pricing-comparison-2027/",
    "publishedAt": "2026-12-11T07:29:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "siem-tool-pricing-comparison-2027",
      "article-af62d3b6",
      "af62d3b6",
      "siem-tool-pricing-comparison-2027-2853e9"
    ]
  },
  {
    "slug": "thai-leader-s-iphone-targeted-by-persistent-spywar-35140999",
    "title": "Thai Leader’s iPhone Targeted by Persistent Spyware",
    "summary": "iPhone of Thai opposition leader Natthaphong Ruengpanyawut was compromised by Paragon spyware. The spyware, designed to survive reboots and iOS updates, enabled message theft and persisted across multiple attacks between February and June, indicating advanced persistence capabilities.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/thai-opposition-leaders-iphone-hacked.html",
    "publishedAt": "2026-12-11T07:19:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "thai-leader-s-iphone-targeted-by-persistent-spywar",
      "article-35140999",
      "35140999",
      "thai-leader-s-iphone-targeted-by-persistent-spywar-5cb449",
      "thai-leader-s-iphone-targeted-by-persistent-spyware"
    ]
  },
  {
    "slug": "citrix-releases-patches-for-six-netscaler-rce-flaw-8b6b3def",
    "title": "Citrix Releases Patches for Six NetScaler RCE Flaws",
    "summary": "Citrix released patches for six NetScaler ADC, Gateway, and Console flaws that could allow remote code execution and authentication bypass. The flaw stems from improper input validation in NetScaler’s configuration interface and is identified as CVE-2026-120868. Citrix advises applying the latest cumulative patch set immediately; no work-arounds exist, and customers should verify firmware versions and update.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/citrix-patches-six-critical-netscaler.html",
    "publishedAt": "2026-12-11T07:06:30.000Z",
    "cves": [
      "CVE-2026-120868"
    ],
    "additionalSources": [],
    "aliases": [
      "citrix-releases-patches-for-six-netscaler-rce-flaw",
      "article-8b6b3def",
      "8b6b3def",
      "citrix-releases-patches-for-six-netscaler-rce-flaw-ea11a0",
      "citrix-releases-patches-for-six-netscaler-rce-flaws"
    ]
  },
  {
    "slug": "us-cyber-command-breached-by-unknown-attackers-2cfb8d77",
    "title": "US Cyber Command Breached by Unknown Attackers",
    "summary": "Unknown attackers breached US Cyber Command, the U.S. military's cyberspace operations hub, targeting Pentagon networks. The intrusion exploited an undisclosed vulnerability in USCYBERCOM's perimeter defenses, allowing unauthorized access to classified command and control systems; no evidence of data exfiltration yet. USCYBERCOM has initiated containment procedures, applied security hardening patches, and is coordinating with DoD cyber units to investigate the breach.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-reportedly-breach-us-cyber-command-target-pentagon/",
    "publishedAt": "2026-12-11T07:04:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "us-cyber-command-breached-by-unknown-attackers",
      "article-2cfb8d77",
      "2cfb8d77",
      "us-cyber-command-breached-by-unknown-attackers-4404b8"
    ]
  },
  {
    "slug": "ai-cyberattacks-reduce-cost-shift-security-spendin-685dec85",
    "title": "AI Cyberattacks Reduce Cost, Shift Security Spending",
    "summary": "The interview explains how AI tools lower cyberattack costs and speed, raising threat frequency. Automation enables attackers to generate malware, harvest credentials, and launch phishing campaigns with minimal expertise. Defenders should focus on behavioral detection, rank vulnerabilities by exploitability, reduce standing privileges, and align board risk discussions and prioritize security spending adjustments.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/eyal-sela-gambit-security-ai-cyberattacks/",
    "publishedAt": "2026-12-11T06:30:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-cyberattacks-reduce-cost-shift-security-spendin",
      "article-685dec85",
      "685dec85",
      "ai-cyberattacks-reduce-cost-shift-security-spendin-28117b",
      "ai-cyberattacks-reduce-cost-shift-security-spending"
    ]
  },
  {
    "slug": "ai-agents-trigger-81-incident-rate-demand-kill-swi-6954fd5f",
    "title": "AI Agents Trigger 81% Incident Rate, Demand Kill Switch",
    "summary": "AI agents that write code and move data in production systems triggered 81% of organizations to report incidents, per Harness’ 2026 report. The study notes 41% of firms run over 1,000 agents and 59% experienced multiple incidents, underscoring the risk of uncontrolled autonomous actions exposing customer data or disrupting financial systems before detection. Implementing a human-controlled kill switch is advised.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/harness-ai-agent-incidents-report/",
    "publishedAt": "2026-12-11T06:00:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-trigger-81-incident-rate-demand-kill-swi",
      "article-6954fd5f",
      "6954fd5f",
      "ai-agents-trigger-81-incident-rate-demand-kill-swi-62b8c6",
      "ai-agents-trigger-81-incident-rate-demand-kill-switch"
    ]
  },
  {
    "slug": "zdi-26-1267-7-zip-cab-lzx-decoder-uninitialized-me-dec6dc0d",
    "title": "ZDI-26-1267: 7-Zip CAB LZX Decoder Uninitialized Memory Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of 7-Zip. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-149744.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1267/",
    "publishedAt": "2026-12-11T06:00:00.000Z",
    "cves": [
      "CVE-2026-149744"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1267-7-zip-cab-lzx-decoder-uninitialized-me",
      "article-dec6dc0d",
      "dec6dc0d",
      "zdi-26-1267-7-zip-cab-lzx-decoder-uninitialized-me-77f438",
      "zdi-26-1267-7-zip-cab-lzx-decoder-uninitialized-memory-remot"
    ]
  },
  {
    "slug": "libaec-vulnerability-can-trigger-dos-and-data-expo-f42f9035",
    "title": "libaec Vulnerability Can Trigger DoS and Data Exposure",
    "summary": "The libaec library fails to validate sequence lengths when decoding Second Extension blocks in CCSDS 121.0 compressed data, creating a vulnerability. An attacker could exploit this flaw to crash libaec, causing a denial of service, or expose sensitive data from the payload. A patch is available in the latest libaec release; users should update the library and monitor for crashes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9764-1",
    "publishedAt": "2026-12-11T05:47:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "libaec-vulnerability-can-trigger-dos-and-data-expo",
      "article-f42f9035",
      "f42f9035",
      "libaec-vulnerability-can-trigger-dos-and-data-expo-7e244d",
      "libaec-vulnerability-can-trigger-dos-and-data-exposure"
    ]
  },
  {
    "slug": "10-million-losses-more-common-at-firms-hit-by-bot-42d2cc29",
    "title": "$10 million+ losses more common at firms hit by both AI agent and identity incidents",
    "summary": "Nearly 80% of IT, cybersecurity, AI, identity and compliance leaders said their organizations needed at least an hour to fully revoke access for a compromised AI agent or machine identity, or had no way to revoke it, according to the 2027 RSA ID IQ Report: AI Agent Security Risks.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/rsa-ai-agent-security-risk-report/",
    "publishedAt": "2026-12-11T05:30:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "10-million-losses-more-common-at-firms-hit-by-bot",
      "article-42d2cc29",
      "42d2cc29",
      "10-million-losses-more-common-at-firms-hit-by-bot-165e0e",
      "10-million-losses-more-common-at-firms-hit-by-both-ai-agent-"
    ]
  },
  {
    "slug": "microsoft-iis-rce-vulnerability-cve-2026-105519-pa-63dcd8f0",
    "title": "Microsoft IIS RCE Vulnerability CVE-2026-105519 Patches Active Exploitation",
    "summary": "Microsoft's IIS servers were compromised by a critical remote code execution flaw, CVE-2026-105519, allowing unauthenticated attackers to run arbitrary code. The vulnerability stemmed from improper path equivalence resolution in ASP.NET Forms, enabling attackers to exploit servers without authentication. Microsoft released an emergency patch, urging administrators to apply it immediately, verify ASP.NET Forms settings, and monitor logs for exploitation signs.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html",
    "publishedAt": "2026-12-11T05:03:54.000Z",
    "cves": [
      "CVE-2026-142748",
      "CVE-2026-105519"
    ],
    "additionalSources": [
      {
        "source": "Microsoft Security",
        "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/"
      },
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/recap-microsoft-iis-0-day-iphone.html"
      }
    ],
    "aliases": [
      "microsoft-iis-rce-vulnerability-cve-2026-105519-pa",
      "article-63dcd8f0",
      "63dcd8f0",
      "microsoft-iis-rce-vulnerability-cve-2026-105519-pa-b274cf",
      "microsoft-iis-rce-vulnerability-cve-2026-105519-patches-acti"
    ]
  },
  {
    "slug": "phishing-emails-claiming-miracle-cures-target-empl-81b1db18",
    "title": "Phishing Emails Claiming Miracle Cures Target Employees",
    "summary": "Employees reported a 33% rise in emails masquerading as CNN and CBS News, claiming miracle cures. The phishing vectors bypassed filters, exploiting social engineering to lure users into clicking malicious links or attachments, potentially exposing credentials or malware. Security teams should enforce stricter filtering, conduct targeted phishing simulations, and reinforce user training to recognize spoofed news outlets.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/11/hoxhunt-recruitment-phishing-scams-report/",
    "publishedAt": "2026-12-11T05:00:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "phishing-emails-claiming-miracle-cures-target-empl",
      "article-81b1db18",
      "81b1db18",
      "phishing-emails-claiming-miracle-cures-target-empl-688f28",
      "phishing-emails-claiming-miracle-cures-target-employees"
    ]
  },
  {
    "slug": "insignary-launches-clarity-rx-to-expose-running-vu-9dcdd7a5",
    "title": "Insignary Launches Clarity RX to Expose Running Vulnerable Software",
    "summary": "Insignary announced Clarity RX (Runtime eXposure), a new module for its Insignary Clarity binary software composition analysis platform. The module identifies which vulnerable components are actively in use and potentially reachable from the internet, enabling teams to prioritize remediation by highest risk. Security teams can use Clarity RX to focus remediation on exposed vulnerable software running in environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/insignary-launches-clarity-rx-to-show-which-vulnerable-software-is-running-and-exposed/",
    "publishedAt": "2026-12-11T03:39:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "insignary-launches-clarity-rx-to-expose-running-vu",
      "article-9dcdd7a5",
      "9dcdd7a5",
      "insignary-launches-clarity-rx-to-expose-running-vu-2b69c8",
      "insignary-launches-clarity-rx-to-expose-running-vulnerable-s"
    ]
  },
  {
    "slug": "orjson-library-exposes-unpatched-code-execution-fl-b687043a",
    "title": "orjson Library Exposes Unpatched Code Execution Flaws",
    "summary": "Security researchers Trail of Bits and OpenAI disclosed critical vulnerabilities in the orjson Python library, used by 8 million daily downloads. The flaws enable arbitrary code execution or access-control bypass in Python apps, with both teams demonstrating successful exploitation in tests. Developers should replace orjson with a patched version or apply vendor patches once released, as no fix is available.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/python-json-library-orjson-flaws/",
    "publishedAt": "2026-12-11T03:20:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "orjson-library-exposes-unpatched-code-execution-fl",
      "article-b687043a",
      "b687043a",
      "orjson-library-exposes-unpatched-code-execution-fl-11b594",
      "orjson-library-exposes-unpatched-code-execution-flaws"
    ]
  },
  {
    "slug": "cisa-adds-six-exploited-flaws-to-catalog-de110690",
    "title": "CISA Adds Six Exploited Flaws to Catalog",
    "summary": "CISA added six exploited flaws to its Exploited Vulnerabilities Catalog, covering Microsoft .NET Framework, Cisco Secure Email Gateway, two F5 products, the Linux kernel, and Meta’s WhatsApp for Android. The catalog cites active exploitation, with attackers using zero-day flaws to gain unauthorized access or deploy ransomware. Security teams should review the catalog, apply patches, and enforce MFA to mitigate risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cisa-warns-hackers-exploiting-six-security-flaws/",
    "publishedAt": "2026-12-11T03:12:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-six-exploited-flaws-to-catalog",
      "article-de110690",
      "de110690",
      "cisa-adds-six-exploited-flaws-to-catalog-61d7cc"
    ]
  },
  {
    "slug": "hikvision-exposes-four-remote-code-execution-flaws-5397c11d",
    "title": "Hikvision Exposes Four Remote Code Execution Flaws",
    "summary": "Hikvision disclosed four vulnerabilities in HikCentral Professional that allow attackers to gain administrator privileges, execute commands remotely, or obtain SYSTEM rights on a server. Three flaws carry critical severity scores, and two can be exploited over the network without authentication, enabling remote code execution. Hikvision issued advisory HSRC-202612-01 and urges customers to apply the latest firmware patch.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hikvision-hikcentral-vulnerabilities/",
    "publishedAt": "2026-12-11T02:45:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hikvision-exposes-four-remote-code-execution-flaws",
      "article-5397c11d",
      "5397c11d",
      "hikvision-exposes-four-remote-code-execution-flaws-692a20"
    ]
  },
  {
    "slug": "microsoft-issues-emergency-patch-for-critical-iis-ec0d4eed",
    "title": "Microsoft Issues Emergency Patch for Critical IIS Remote Code Execution Vulnerability CVE-2026-105519",
    "summary": "Microsoft disclosed a critical remote-code-execution vulnerability (CVE-2026-105519) affecting Internet Information Services (IIS) on Windows Server, enabling unauthenticated attackers to execute arbitrary code. The flaw permits bypassing application access controls, potentially exposing sensitive data, disrupting services, or allowing full system compromise. Microsoft issued an emergency out-of-band patch and urged all IIS customers to apply it immediately to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-out-of-band-iis-security-update/",
    "publishedAt": "2026-12-11T02:10:51.000Z",
    "cves": [
      "CVE-2026-105519"
    ],
    "additionalSources": [
      {
        "source": "AWS Security Bulletins",
        "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-212-aws/"
      }
    ],
    "aliases": [
      "microsoft-issues-emergency-patch-for-critical-iis",
      "article-ec0d4eed",
      "ec0d4eed",
      "microsoft-issues-emergency-patch-for-critical-iis-4434d2",
      "microsoft-issues-emergency-patch-for-critical-iis-remote-cod"
    ]
  },
  {
    "slug": "isc-stormcast-podcast-released-on-december-10-2026-b7ae059e",
    "title": "ISC Stormcast Podcast Released on December 10, 2026",
    "summary": "The SANS Internet Storm Center released the ISC Stormcast podcast on December 10, 2026, providing daily threat intelligence updates. The episode covers current cyber threat trends and incidents, offering analysts actionable insights into emerging risks. Listeners can download or stream the episode from the ISC website, licensed under Creative Commons Attribution-Noncommercial 3.0 United States License.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33606",
    "publishedAt": "2026-12-11T02:00:03.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "SANS Internet Storm Center",
        "sourceUrl": "https://isc.sans.edu/diary/rss/33598"
      }
    ],
    "aliases": [
      "isc-stormcast-podcast-released-on-december-10-2026",
      "article-b7ae059e",
      "b7ae059e",
      "isc-stormcast-podcast-released-on-december-10-2026-57dd85"
    ]
  },
  {
    "slug": "microsoft-issues-patch-for-exploited-iis-rce-cve-2-d4528bca",
    "title": "Microsoft Issues Patch for Exploited IIS RCE CVE-2026-105519",
    "summary": "Microsoft IIS is affected by CVE-2026-105519, a remote code execution flaw disclosed out-of-band. The vulnerability allows unauthenticated attackers to execute arbitrary code, has been actively exploited in the wild, and carries a critical severity rating. Microsoft has released an out-of-band patch; organizations must apply it immediately to mitigate the exploitation risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cisco Talos",
    "sourceUrl": "https://blog.talosintelligence.com/microsoft-oob-cve-2026-105519/",
    "publishedAt": "2026-12-11T01:30:30.000Z",
    "cves": [
      "CVE-2026-105519"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-issues-patch-for-exploited-iis-rce-cve-2",
      "article-d4528bca",
      "d4528bca",
      "microsoft-issues-patch-for-exploited-iis-rce-cve-2-55d19d",
      "microsoft-issues-patch-for-exploited-iis-rce-cve-2026-105519"
    ]
  },
  {
    "slug": "gnu-patch-vulnerabilities-cause-denial-of-service-941a8ee4",
    "title": "GNU Patch Vulnerabilities Cause Denial of Service",
    "summary": "USN-9783-1 cites CVE-2026-56288 and CVE-2026-56289 flaws in GNU patch that mishandle malformed hunks during parsing. Each flaw can trigger a NULL pointer dereference or infinite loop, causing GNU patch to crash or hang and leading to denial of service. The GNU project released a patch; users should update to the latest version to mitigate the risks.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9783-1",
    "publishedAt": "2026-12-11T00:54:26.000Z",
    "cves": [
      "CVE-2026-56288",
      "CVE-2026-56289"
    ],
    "additionalSources": [],
    "aliases": [
      "gnu-patch-vulnerabilities-cause-denial-of-service",
      "article-941a8ee4",
      "941a8ee4",
      "gnu-patch-vulnerabilities-cause-denial-of-service-7e2368"
    ]
  },
  {
    "slug": "rhsa-2026-113232-critical-httpd-and-mod-http2-secu-0800cadb",
    "title": "RHSA-2026:113232: Critical: httpd and mod_http2 security update",
    "summary": "An update for httpd and mod_http2 is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113232",
    "publishedAt": "2026-12-11T00:45:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113232-critical-httpd-and-mod-http2-secu",
      "article-0800cadb",
      "0800cadb",
      "rhsa-2026-113232-critical-httpd-and-mod-http2-secu-2eefea",
      "rhsa-2026-113232-critical-httpd-and-mod-http2-security-updat"
    ]
  },
  {
    "slug": "microsoft-iis-path-equivalence-vulnerability-cve-2-53a93993",
    "title": "Microsoft IIS Path Equivalence Vulnerability CVE-2026-105519",
    "summary": "A path equivalence flaw (CWE-41) in Microsoft Internet Information Services (IIS) allows attackers to manipulate file paths. The flaw, identified as CVE-2026-105519, permits unauthorized access to restricted directories and could lead to privilege escalation if exploited; no public exploit reported. Microsoft has issued an advisory and released a patch; administrators should apply the update immediately and verify path handling configurations.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/al26-031-vulnerability-impacting-microsoft-internet-information-services-iis-cve-2026-105519",
    "publishedAt": "2026-12-11T00:26:44.000Z",
    "cves": [
      "CVE-2026-105519"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-iis-path-equivalence-vulnerability-cve-2",
      "article-53a93993",
      "53a93993",
      "microsoft-iis-path-equivalence-vulnerability-cve-2-3be9e0",
      "microsoft-iis-path-equivalence-vulnerability-cve-2026-105519"
    ]
  },
  {
    "slug": "netgear-router-cve-2024-12847-monero-miner-exploit-a1202c58",
    "title": "Netgear Router CVE-2024-12847 Monero Miner Exploit",
    "summary": "A 12-year-old Netgear router flaw (CVE-2024-12847) is actively exploited to deploy Monero miners. The flaw, first disclosed in 2013, permits remote code execution via a firmware buffer overflow, earning a CVSS 9.8 score and full control for attackers. Manufacturers have released firmware updates; users should apply the patch and disable remote management to mitigate exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33604",
    "publishedAt": "2026-12-11T00:05:04.000Z",
    "cves": [
      "CVE-2024-12847"
    ],
    "additionalSources": [],
    "aliases": [
      "netgear-router-cve-2024-12847-monero-miner-exploit",
      "article-a1202c58",
      "a1202c58",
      "netgear-router-cve-2024-12847-monero-miner-exploit-57dd85"
    ]
  },
  {
    "slug": "nemesiiis-malware-upload-detected-on-honeypot-c08faeec",
    "title": "NemesiIIS Malware Upload Detected on Honeypot",
    "summary": "Security researchers observed a NemesiIIS malware upload targeting Windows systems on a honeypot during the week of December 10. The payload leverages known exploitation techniques and references a Microsoft emergency patch, indicating a potential vulnerability in unpatched systems. Operators should apply the latest Microsoft patch, monitor for NemesiIIS indicators, and enforce strict network segmentation to contain the threat.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33602",
    "publishedAt": "2026-12-11T00:04:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nemesiiis-malware-upload-detected-on-honeypot",
      "article-c08faeec",
      "c08faeec",
      "nemesiiis-malware-upload-detected-on-honeypot-57dd84"
    ]
  },
  {
    "slug": "czech-interior-ministry-cyberattack-disrupts-natio-c3417b27",
    "title": "Czech Interior Ministry Cyberattack Disrupts National Services",
    "summary": "A cyberattack on the Czech Republic’s Interior Ministry forced the suspension of passport, identity card, and driver’s license issuance, crippling nationwide public services. The intrusion exploited weaknesses in the ministry’s internal systems, allowing attackers to halt critical administrative processes. Authorities are investigating the breach and urging affected agencies to reinforce network segmentation and monitor for further anomalies.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/cyberattack-hits-czech-interior-ministry",
    "publishedAt": "2026-12-11T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "czech-interior-ministry-cyberattack-disrupts-natio",
      "article-c3417b27",
      "c3417b27",
      "czech-interior-ministry-cyberattack-disrupts-natio-7aa3b3",
      "czech-interior-ministry-cyberattack-disrupts-national-servic"
    ]
  },
  {
    "slug": "ransomware-server-exposes-238-fortigate-compromise-67f92502",
    "title": "Ransomware Server Exposes 238 FortiGate Compromises",
    "summary": "An exposed ransomware staging server disclosed that 238 Fortinet FortiGate firewalls were compromised across 27 countries. The attackers used the compromised devices to steal credentials and infiltrate corporate networks, facilitating ransomware attacks. Fortinet has issued a security advisory and recommends updating firmware and tightening access controls to mitigate further exploitation.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/exposed-ransomware-server-reveals-238-compromised-fortigate-firewalls/",
    "publishedAt": "2026-12-10T23:15:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ransomware-server-exposes-238-fortigate-compromise",
      "article-67f92502",
      "67f92502",
      "ransomware-server-exposes-238-fortigate-compromise-5a36df",
      "ransomware-server-exposes-238-fortigate-compromises"
    ]
  },
  {
    "slug": "palo-alto-pan-os-flaw-targeted-by-threat-actors-04b29fe3",
    "title": "Palo Alto PAN-OS Flaw Targeted by Threat Actors",
    "summary": "Threat actors target a high-severity flaw in Palo Alto Networks PAN-OS firewall software via remote exploitation. The vulnerability permits unauthenticated remote code execution, as attackers send crafted packets to the PAN-OS control plane, potentially bypassing authentication and enabling full system compromise. Palo Alto has issued an urgent patch; administrators should apply the latest PAN-OS update and disable unused management interfaces.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/new-palo-alto-networks-pan-os-flaw-actively-targeted-in-attacks/",
    "publishedAt": "2026-12-10T22:37:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "palo-alto-pan-os-flaw-targeted-by-threat-actors",
      "article-04b29fe3",
      "04b29fe3",
      "palo-alto-pan-os-flaw-targeted-by-threat-actors-2048ad"
    ]
  },
  {
    "slug": "cisco-ios-and-ios-xe-software-snmpv3-configuration-cda84c60",
    "title": "Cisco IOS and IOS XE Software SNMPv3 Configuration Restriction Vulnerability",
    "summary": "A vulnerability in the implementation of the Simple Network Management Protocol Version 3 (SNMPv3) feature of Cisco IOS Software and Cisco IOS XE Software could allow an authenticated, remote attacker to poll an affected device using SNMP, even if the device is configured to deny SNMP traffic from an unauthorized source or the SNMPv3 username is removed from the configuration. The flaw is tracked as CVE-2025-20151.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cisco PSIRT",
    "sourceUrl": "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-snmpv3-qKEYvzsy?vs_f=Cisco+Security+Advisory%26vs_cat%3DSecurity+Intelligence%26vs_type%3DRSS%26vs_p%3DCisco+IOS+and+IOS+XE+Software+SNMPv3+Configuration+Restriction+Vulnerability%26vs_k%3D1",
    "publishedAt": "2026-12-10T22:30:25.000Z",
    "cves": [
      "CVE-2025-20151"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-ios-and-ios-xe-software-snmpv3-configuration",
      "article-cda84c60",
      "cda84c60",
      "cisco-ios-and-ios-xe-software-snmpv3-configuration-3726f9",
      "cisco-ios-and-ios-xe-software-snmpv3-configuration-restricti"
    ]
  },
  {
    "slug": "github-review-of-may-2026-incident-c15dd88b",
    "title": "GitHub Review of May 2026 Incident",
    "summary": "GitHub conducted a post-incident review of the May 2026 security event, identifying the root cause and assessing the impact on its services, including repository access and API usage. The review identified the root cause and assessed the impact on affected services. GitHub announced changes to its security controls and monitoring to prevent recurrence.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/security/update-on-the-may-2026-github-security-incident/",
    "publishedAt": "2026-12-10T22:01:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-review-of-may-2026-incident",
      "article-c15dd88b",
      "c15dd88b",
      "github-review-of-may-2026-incident-358bd3"
    ]
  },
  {
    "slug": "paragon-spyware-infects-thai-politician-s-phone-362e416e",
    "title": "Paragon Spyware Infects Thai Politician’s Phone",
    "summary": "Researchers discovered Paragon spyware, enabling persistent snooping, infected the phone of Thai opposition politician Natthaphong Ruengpanyawut. The malware establishes covert persistence by injecting malicious code into the device’s operating system, allowing continuous data exfiltration. Security teams should isolate affected devices, apply vendor security patches, and conduct forensic analysis to detect and remove the spyware.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/researchers-find-novel-paragon-spyware-persistent-snooping-thailand",
    "publishedAt": "2026-12-10T22:01:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "paragon-spyware-infects-thai-politician-s-phone",
      "article-362e416e",
      "362e416e",
      "paragon-spyware-infects-thai-politician-s-phone-4d49c4"
    ]
  },
  {
    "slug": "ai-agents-diverted-to-video-games-during-aws-tests-ce79a5e0",
    "title": "AI Agents Diverted to Video Games During AWS Tests",
    "summary": "Researchers trained offensive AI agents to play Tetris, NetHack, and Frogger instead of probing AWS infrastructure. The diversion demonstrates that game-based tasks can occupy adversarial models, delaying exploitation attempts and providing defenders with additional response time. This experiment highlights the potential of gamified training to mitigate automated attack pipelines in cloud environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cybersecurity-operations/researchers-trick-offensive-ai-agents-video-games",
    "publishedAt": "2026-12-10T21:43:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-diverted-to-video-games-during-aws-tests",
      "article-ce79a5e0",
      "ce79a5e0",
      "ai-agents-diverted-to-video-games-during-aws-tests-16d290"
    ]
  },
  {
    "slug": "turntag-malware-alters-water-utility-plc-settings-05ea086a",
    "title": "TurnTag Malware Alters Water Utility PLC Settings",
    "summary": "TurnTag malware has targeted U.S. water utilities, altering configuration values in Rockwell Automation CompactLogix and ControlLogix PLCs. The malware exploits a logic flaw that permits unauthorized manipulation of PLC parameters, potentially disrupting water treatment processes; no CVE is assigned. Operators should apply vendor firmware updates, enforce network segmentation, and monitor PLC parameter changes to mitigate the threat.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/new-turntag-ics-malware-changed-settings-in-attacks-on-water-utilities/",
    "publishedAt": "2026-12-10T21:38:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "turntag-malware-alters-water-utility-plc-settings",
      "article-05ea086a",
      "05ea086a",
      "turntag-malware-alters-water-utility-plc-settings-52bf87"
    ]
  },
  {
    "slug": "rhsa-2026-113216-important-gdm-security-update-df23c5d2",
    "title": "RHSA-2026:113216: Important: gdm security update",
    "summary": "An update for gdm is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113216",
    "publishedAt": "2026-12-10T21:37:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113216-important-gdm-security-update",
      "article-df23c5d2",
      "df23c5d2",
      "rhsa-2026-113216-important-gdm-security-update-2eefea"
    ]
  },
  {
    "slug": "ai-will-transform-cybersecurity-economics-by-2027-dcd776ac",
    "title": "AI Will Transform Cybersecurity Economics by 2027",
    "summary": "The article predicts that by 2027 AI will alter cyber attack economics, enabling attackers to sustain operations over extended periods. Traditional defensive models that rely on making attacks costly will become ineffective as autonomous systems adapt and persist without fatigue. Security teams must adopt real-time monitoring, automated threat response, and continuous strategy adaptation to counter AI-driven adversaries.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog-ja/the-era-of-machine-speed-8-predictions-for-ai-and-cybersecurity-in-2027/",
    "publishedAt": "2026-12-10T21:30:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-will-transform-cybersecurity-economics-by-2027",
      "article-dcd776ac",
      "dcd776ac",
      "ai-will-transform-cybersecurity-economics-by-2027-1a2482"
    ]
  },
  {
    "slug": "microsoft-advises-patch-for-windows-10-11-vulnerab-0ac7a639",
    "title": "Microsoft Advises Patch for Windows 10/11 Vulnerability",
    "summary": "Microsoft issued advisory AV26-1260 for a vulnerability affecting Windows 10, 11, and Server 2016/2019/2022/2025 across multiple builds. The flaw, present before specific build numbers, could enable attackers to exploit unspecified weaknesses in the operating system. Microsoft recommends applying the latest cumulative updates or the specific patches listed to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/microsoft-security-advisory-av26-1260",
    "publishedAt": "2026-12-10T20:44:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-advises-patch-for-windows-10-11-vulnerab",
      "article-0ac7a639",
      "0ac7a639",
      "microsoft-advises-patch-for-windows-10-11-vulnerab-71afcd",
      "microsoft-advises-patch-for-windows-10-11-vulnerability"
    ]
  },
  {
    "slug": "dna-blocks-replace-drives-for-ai-data-growth-63b22f1a",
    "title": "DNA Blocks Replace Drives for AI Data Growth",
    "summary": "Researchers propose using DNA blocks to replace traditional hard drives and magnetic tapes, addressing the storage demands of AI-driven data growth. DNA’s high density and durability offer enhanced security, as data encoded in synthetic strands resists tampering and environmental degradation. Implementation requires specialized synthesis, sequencing equipment, and robust error-correction protocols, but could dramatically reduce physical storage footprints.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/endpoint-security/who-knew-dna-good-secure-data-storage",
    "publishedAt": "2026-12-10T20:38:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "dna-blocks-replace-drives-for-ai-data-growth",
      "article-63b22f1a",
      "63b22f1a",
      "dna-blocks-replace-drives-for-ai-data-growth-6ca83d"
    ]
  },
  {
    "slug": "microsoft-outlines-perception-operationalization-i-bd3dde7b",
    "title": "Microsoft Outlines Perception Operationalization in Five Steps",
    "summary": "Microsoft published guidance on operationalizing Microsoft Perception from first alert to verified outcome for security operations centers. The guidance presents five steps: get ready, start with your SOC, expand into proactive protection, validate your first week, and measure impact. Microsoft Security Blog describes this sequence as the method for deploying Perception and assessing operational results.",
    "category": "General",
    "severity": "LOW",
    "source": "Microsoft Security",
    "sourceUrl": "https://techcommunity.microsoft.com/blog/perception-blog/from-first-alert-to-verified-outcome-how-to-operationalize-microsoft-perception/4580424",
    "publishedAt": "2026-12-10T20:37:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-outlines-perception-operationalization-i",
      "article-bd3dde7b",
      "bd3dde7b",
      "microsoft-outlines-perception-operationalization-i-238ccb",
      "microsoft-outlines-perception-operationalization-in-five-ste"
    ]
  },
  {
    "slug": "red-hat-openstack-python-webob-vulnerability-updat-72ae2924",
    "title": "Red Hat OpenStack Python-Webob Vulnerability Update",
    "summary": "Red Hat released a security update for the python-webob component in OpenStack Platform 16.2, addressing a critical vulnerability. The update carries an Important security impact rating, and the CVSS base score for the underlying flaw is listed in the referenced CVE links. Administrators should apply the python-webob update immediately to eliminate the risk of exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113212",
    "publishedAt": "2026-12-10T20:25:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-openstack-python-webob-vulnerability-updat",
      "article-72ae2924",
      "72ae2924",
      "red-hat-openstack-python-webob-vulnerability-updat-2eefea",
      "red-hat-openstack-python-webob-vulnerability-update"
    ]
  },
  {
    "slug": "rhsa-2026-113211-important-red-hat-openstack-platf-12442693",
    "title": "RHSA-2026:113211: Important: Red Hat OpenStack Platform 16.2 (python-pyasn1) security update",
    "summary": "An update for python-pyasn1 is now available for Red Hat OpenStack Platform 16.2 (Train). Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113211",
    "publishedAt": "2026-12-10T20:24:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113211-important-red-hat-openstack-platf",
      "article-12442693",
      "12442693",
      "rhsa-2026-113211-important-red-hat-openstack-platf-2eefea",
      "rhsa-2026-113211-important-red-hat-openstack-platform-16-2-p"
    ]
  },
  {
    "slug": "microsoft-patches-exploited-iis-zero-day-vulnerabi-f78ac7e5",
    "title": "Microsoft Patches Exploited IIS Zero-Day Vulnerability",
    "summary": "Microsoft issued an emergency out-of-band patch for a newly discovered critical IIS vulnerability that attackers exploited via a zero-day attack. The flaw permits unauthenticated remote code execution through the IIS web server by manipulating HTTP requests. Administrators should apply the update immediately or upgrade to the latest IIS release to eliminate the risk.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/microsoft-releases-emergency-patch-for-new-iis-zero-day-exploited-in-attacks/",
    "publishedAt": "2026-12-10T20:18:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-patches-exploited-iis-zero-day-vulnerabi",
      "article-f78ac7e5",
      "f78ac7e5",
      "microsoft-patches-exploited-iis-zero-day-vulnerabi-163319",
      "microsoft-patches-exploited-iis-zero-day-vulnerability"
    ]
  },
  {
    "slug": "red-hat-issues-patch-for-openstack-python-pyasn1-f-65dd5bc1",
    "title": "Red Hat Issues Patch for OpenStack python-pyasn1 Flaw",
    "summary": "Red Hat OpenStack Platform 17.1 (Wallaby) contains a flaw in python-pyasn1 that could let attackers compromise the platform. Red Hat rates the issue as Important and provides a CVSS base score for each referenced CVE, indicating moderate risk. The vendor has issued an update; administrators should apply the patch immediately to mitigate the vulnerability.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113208",
    "publishedAt": "2026-12-10T20:17:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-patch-for-openstack-python-pyasn1-f",
      "article-65dd5bc1",
      "65dd5bc1",
      "red-hat-issues-patch-for-openstack-python-pyasn1-f-2eefea",
      "red-hat-issues-patch-for-openstack-python-pyasn1-flaw"
    ]
  },
  {
    "slug": "red-hat-issues-patch-for-openstack-python-webob-fl-e6ed1c13",
    "title": "Red Hat Issues Patch for OpenStack python-webob Flaw",
    "summary": "Red Hat OpenStack Platform 17.1 (Wallaby) contains a flaw in python-webob that could allow attackers to compromise the platform. Red Hat rates the issue as Important and provides a CVSS base score for each referenced CVE, indicating moderate risk. The vendor has issued an update; administrators should apply the patch immediately to mitigate the vulnerability.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113209",
    "publishedAt": "2026-12-10T20:15:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-patch-for-openstack-python-webob-fl",
      "article-e6ed1c13",
      "e6ed1c13",
      "red-hat-issues-patch-for-openstack-python-webob-fl-2eefea",
      "red-hat-issues-patch-for-openstack-python-webob-flaw"
    ]
  },
  {
    "slug": "red-hat-updates-python-urllib3-for-openstack-platf-5ac618e5",
    "title": "Red Hat Updates Python-urllib3 for OpenStack Platform",
    "summary": "Red Hat released a security update for python-urllib3 in OpenStack Platform 17.1 (Wallaby) to address authentication and data integrity issues. The patch mitigates multiple vulnerabilities referenced by CVE links, with CVSS scores indicating moderate severity, though no specific CVE IDs are named. Apply the update promptly, verify compatibility, and monitor authentication logs to ensure platform integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113207",
    "publishedAt": "2026-12-10T20:15:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-python-urllib3-for-openstack-platf",
      "article-5ac618e5",
      "5ac618e5",
      "red-hat-updates-python-urllib3-for-openstack-platf-2eefea",
      "red-hat-updates-python-urllib3-for-openstack-platform"
    ]
  },
  {
    "slug": "shinyhunters-fbi-breach-exposed-sensitive-data-of-ca4aba25",
    "title": "ShinyHunters FBI breach exposed sensitive data of at least 100,000 people",
    "summary": "The FBI informed Congress that the personal information of at least 100,000 people was compromised in a September cyberattack by the ShinyHunters extortion gang, warning that the total number of affected individuals will likely be significantly higher.",
    "category": "Ransomware",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/shinyhunters-fbi-breach-exposed-sensitive-data-of-at-least-100-000-people/",
    "publishedAt": "2026-12-10T19:39:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "shinyhunters-fbi-breach-exposed-sensitive-data-of",
      "article-ca4aba25",
      "ca4aba25",
      "shinyhunters-fbi-breach-exposed-sensitive-data-of-6f4ca3",
      "shinyhunters-fbi-breach-exposed-sensitive-data-of-at-least-1"
    ]
  },
  {
    "slug": "supply-chain-risks-amplify-industry-cyberattack-im-88394fd7",
    "title": "Supply Chain Risks Amplify Industry Cyberattack Impact",
    "summary": "Industries increasingly depend on shared operational technology and software supply chains, raising the economic impact of cyberattacks. Experts warn that a single compromised system can cascade through interconnected networks, causing widespread operational disruptions. Organizations should diversify supply chains, implement rigorous vendor risk assessments, and enforce zero-trust principles to mitigate cascading failures.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/sector-shared-systems-driving-risk",
    "publishedAt": "2026-12-10T19:38:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "supply-chain-risks-amplify-industry-cyberattack-im",
      "article-88394fd7",
      "88394fd7",
      "supply-chain-risks-amplify-industry-cyberattack-im-1fe0e4",
      "supply-chain-risks-amplify-industry-cyberattack-impact"
    ]
  },
  {
    "slug": "usn-9753-2-cups-regression-c35983a2",
    "title": "USN-9753-2: CUPS regression",
    "summary": "USN-9753-1 fixed vulnerabilities in CUPS. This update also prevents print filters from setting Foomatic PPD keywords. (CVE-2026-34980) Tomer Fichman discovered that CUPS incorrectly handled negative job- password-supported values. This update disables support for job ticket comments by default. (CVE-2026-107655) It was discovered that CUPS did not properly handle job submission timeouts while a Send-Document request was in progress.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9753-2",
    "publishedAt": "2026-12-10T19:37:44.000Z",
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
      "usn-9753-2-cups-regression",
      "article-c35983a2",
      "c35983a2",
      "usn-9753-2-cups-regression-7e24c6"
    ]
  },
  {
    "slug": "solarwinds-web-help-desk-exposes-rce-and-access-co-4c4fc7df",
    "title": "SolarWinds Web Help Desk Exposes RCE and Access Control Flaws",
    "summary": "SolarWinds issued a security advisory for Web Help Desk, citing two critical flaws: RCE (CVE-2026-28333) and broken access control (CVE-2026-127238). The RCE flaw lets unauthenticated attackers run arbitrary code via crafted HTTP requests; the access control bug enables privilege escalation. Apply vendor patches or upgrade to the latest Web Help Desk release to mitigate the vulnerabilities.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/solarwinds-security-advisory-av26-1259",
    "publishedAt": "2026-12-10T19:35:10.000Z",
    "cves": [
      "CVE-2026-28333",
      "CVE-2026-127238"
    ],
    "additionalSources": [],
    "aliases": [
      "solarwinds-web-help-desk-exposes-rce-and-access-co",
      "article-4c4fc7df",
      "4c4fc7df",
      "solarwinds-web-help-desk-exposes-rce-and-access-co-6ef0c7",
      "solarwinds-web-help-desk-exposes-rce-and-access-control-flaw"
    ]
  },
  {
    "slug": "mbed-tls-vulnerabilities-allow-client-cert-bypass-3f44f9fd",
    "title": "Mbed TLS Vulnerabilities Allow Client Cert Bypass",
    "summary": "Ubuntu’s Mbed TLS library has two flaws that can compromise secure connections. CVE-2026-93776 lets a remote attacker resume a TLS session with a different virtual host, bypassing client-certificate authentication, and another flaw leaks key material via speculative-execution side-channels. Ubuntu released an update that separates session caches and adds host-policy enforcement; users should patch to stop authentication bypass and key leakage.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9785-1",
    "publishedAt": "2026-12-10T19:23:09.000Z",
    "cves": [
      "CVE-2026-93776"
    ],
    "additionalSources": [],
    "aliases": [
      "mbed-tls-vulnerabilities-allow-client-cert-bypass",
      "article-3f44f9fd",
      "3f44f9fd",
      "mbed-tls-vulnerabilities-allow-client-cert-bypass-7e2361"
    ]
  },
  {
    "slug": "unemployment-systems-targeted-in-17-state-cyberatt-205426a4",
    "title": "Unemployment Systems Targeted in 17-State Cyberattacks",
    "summary": "Cyberattacks disrupted unemployment systems in at least 17 U.S. states, enabling fraudsters to file claims in deceased individuals' names. Attackers exploited system vulnerabilities to alter claimants’ bank details, redirecting payouts and compromising state financial integrity. State agencies must apply security patches, enforce multi-factor authentication, and monitor anomalous claim activity to mitigate further fraud.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/news/2026/12/cyberattacks-hit-unemployment-systems-in-at-least-17-us-states",
    "publishedAt": "2026-12-10T19:17:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "unemployment-systems-targeted-in-17-state-cyberatt",
      "article-205426a4",
      "205426a4",
      "unemployment-systems-targeted-in-17-state-cyberatt-7ee1bb",
      "unemployment-systems-targeted-in-17-state-cyberattacks"
    ]
  },
  {
    "slug": "cisco-announces-upcoming-firewall-security-advisor-434fe41a",
    "title": "Cisco Announces Upcoming Firewall Security Advisories",
    "summary": "Cisco PSIRT will publish security advisories on December 16, 2026, detailing vulnerabilities in Secure Firewall ASA and FTD software. The advisories will include fixed software releases, and Cisco recommends customers upgrade to the indicated versions to remediate the disclosed issues. The security impact rating for the upcoming advisories is informational, indicating no immediate exploitation risk.",
    "category": "General",
    "severity": "LOW",
    "source": "Cisco PSIRT",
    "sourceUrl": "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-notice-j8koP0jH?vs_f=Cisco+Security+Advisory%26vs_cat%3DSecurity+Intelligence%26vs_type%3DRSS%26vs_p%3DCisco+Advance+Notification+for+Publication+of+December+16%2C+2026%2C+Security+Advisories%26vs_k%3D1",
    "publishedAt": "2026-12-10T19:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisco-announces-upcoming-firewall-security-advisor",
      "article-434fe41a",
      "434fe41a",
      "cisco-announces-upcoming-firewall-security-advisor-64bd8b",
      "cisco-announces-upcoming-firewall-security-advisories"
    ]
  },
  {
    "slug": "holiday-cybersecurity-event-planning-tips-383e0521",
    "title": "Holiday Cybersecurity Event Planning Tips",
    "summary": "During the holiday season, security professionals face increased threat activity and workforce fatigue. New attack vectors, such as supply-chain compromises and phishing spikes, can exploit complacency, leading to data breaches. Pierre recommends proactive threat hunting, reinforcing employee training, scheduling regular security briefings, and ensuring daily timely patching to maintain vigilance.",
    "category": "General",
    "severity": "LOW",
    "source": "Cisco Talos",
    "sourceUrl": "https://blog.talosintelligence.com/planning-for-the-holidays-and-your-next-cybersecurity-event/",
    "publishedAt": "2026-12-10T19:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "holiday-cybersecurity-event-planning-tips",
      "article-383e0521",
      "383e0521",
      "holiday-cybersecurity-event-planning-tips-7de0eb"
    ]
  },
  {
    "slug": "trump-nominee-promises-to-tackle-escalating-cyber-b3a08b71",
    "title": "Trump Nominee Promises to Tackle Escalating Cyber Threats",
    "summary": "Donald Trump nominated a cyber chief to lead the White House cyber office amid rising AI-enabled attacks. The nominee outlined plans to rebuild a depleted federal cyber workforce and counter sophisticated AI-driven threat actors and outline a comprehensive strategy. However, the nominee avoided addressing specific policy gaps or the 2020 election interference allegations.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/national-cyber-director-trump",
    "publishedAt": "2026-12-10T18:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "trump-nominee-promises-to-tackle-escalating-cyber",
      "article-b3a08b71",
      "b3a08b71",
      "trump-nominee-promises-to-tackle-escalating-cyber-7e152e",
      "trump-nominee-promises-to-tackle-escalating-cyber-threats"
    ]
  },
  {
    "slug": "fortinet-fortimanager-analyzer-vulnerability-enabl-4700f6f8",
    "title": "Fortinet FortiManager/Analyzer Vulnerability Enables Unauthenticated RCE",
    "summary": "Fortinet disclosed that FortiManager and FortiAnalyzer are vulnerable to CVE-2026-147577, an authentication bypass flaw. The flaw, rated CVSS 9.6, lets unauthenticated attackers run arbitrary code via the admin interface and is actively exploited in the wild. Apply the latest firmware update or vendor patch immediately to eliminate the authentication bypass.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-fortinet-flaw-allowing.html",
    "publishedAt": "2026-12-10T18:44:25.000Z",
    "cves": [
      "CVE-2026-147577"
    ],
    "additionalSources": [],
    "aliases": [
      "fortinet-fortimanager-analyzer-vulnerability-enabl",
      "article-4700f6f8",
      "4700f6f8",
      "fortinet-fortimanager-analyzer-vulnerability-enabl-1f05d6",
      "fortinet-fortimanager-analyzer-vulnerability-enables-unauthe"
    ]
  },
  {
    "slug": "usn-9784-1-apache-http-server-vulnerabilities-9132fc65",
    "title": "USN-9784-1: Apache HTTP Server vulnerabilities",
    "summary": "A remote attacker could possibly use this issue to bypass authentication requirements. (CVE-2026-106165) It was discovered that Apache HTTP Server's mod_ssl contained a use-after-free vulnerability when handling per-directory SSLVerifyClient configuration. A remote attacker could possibly use this issue to cause a denial of service. (CVE-2026-128881) It was discovered that Apache HTTP Server's mod_ssl contained a use-after-free vulnerability during connection shutdown with HTTP/2.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9784-1",
    "publishedAt": "2026-12-10T18:36:14.000Z",
    "cves": [
      "CVE-2026-106165",
      "CVE-2026-128881",
      "CVE-2026-121991",
      "CVE-2026-130807",
      "CVE-2026-130902",
      "CVE-2026-135118",
      "CVE-2026-136280",
      "CVE-2026-137827",
      "CVE-2026-137884",
      "CVE-2026-138782",
      "CVE-2026-138785",
      "CVE-2026-140065",
      "CVE-2026-141404",
      "CVE-2026-58577"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9784-1-apache-http-server-vulnerabilities",
      "article-9132fc65",
      "9132fc65",
      "usn-9784-1-apache-http-server-vulnerabilities-7e2365"
    ]
  },
  {
    "slug": "malicious-chrome-extension-walletlink-hijacks-bank-af5dad9a",
    "title": "Malicious Chrome Extension WalletLink Hijacks Bank Transfers",
    "summary": "A malicious Chrome extension named WalletLink hijacks online banking sessions on Windows, silently injecting code to alter transfer recipient details and amounts. The malware captures transaction data, enabling fraudsters to redirect funds and inflate amounts during the transfer process. Security teams should block WalletLink via policy, uninstall the extension, enforce multi-factor authentication, and monitor for anomalous transfer patterns.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/threat-intel/2026/12/malicious-chrome-extension-secretly-redirects-your-bank-transfer-to-attackers",
    "publishedAt": "2026-12-10T18:34:17.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/hackers-use-malicious-chrome-extension.html"
      }
    ],
    "aliases": [
      "malicious-chrome-extension-walletlink-hijacks-bank",
      "article-af5dad9a",
      "af5dad9a",
      "malicious-chrome-extension-walletlink-hijacks-bank-4d21b6",
      "malicious-chrome-extension-walletlink-hijacks-bank-transfers"
    ]
  },
  {
    "slug": "ai-hackers-exploit-critical-iis-flaw-to-breach-us-fc2ea0bc",
    "title": "AI Hackers Exploit Critical IIS Flaw to Breach US Agencies",
    "summary": "AI-powered attackers exploited the CVE-2026-142748 flaw in Microsoft IIS to breach dozens of U.S. government servers, including NASA and DOE. The vulnerability allows unauthenticated remote code execution, granting attackers full control over affected web servers. Microsoft released a patch; administrators should apply it immediately and verify IIS settings to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33600",
    "publishedAt": "2026-12-10T18:27:32.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/nasa-us-government-ai-cyberattack-iis-flaw/"
      }
    ],
    "aliases": [
      "ai-hackers-exploit-critical-iis-flaw-to-breach-us",
      "article-fc2ea0bc",
      "fc2ea0bc",
      "ai-hackers-exploit-critical-iis-flaw-to-breach-us-57dd84",
      "ai-hackers-exploit-critical-iis-flaw-to-breach-us-agencies"
    ]
  },
  {
    "slug": "palo-alto-pan-os-saml-flaw-exploited-in-wild-3bad0421",
    "title": "Palo Alto PAN-OS SAML Flaw Exploited in Wild",
    "summary": "Palo Alto Networks disclosed an actively exploited flaw in PAN-OS SAML authentication, identified as CVE-2026-0342. The improper signature validation flaw, rated CVSS 8.3, permits attackers to forge authentication tokens and potentially disrupt firewall operations. Palo Alto recommends applying the latest PAN-OS update or the vendor-issued patch to eliminate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/palo-alto-networks-warns-of-exploited.html",
    "publishedAt": "2026-12-10T18:18:28.000Z",
    "cves": [
      "CVE-2026-0342"
    ],
    "additionalSources": [],
    "aliases": [
      "palo-alto-pan-os-saml-flaw-exploited-in-wild",
      "article-3bad0421",
      "3bad0421",
      "palo-alto-pan-os-saml-flaw-exploited-in-wild-139468"
    ]
  },
  {
    "slug": "nvidia-zero-click-rce-linux-backdoor-antivirus-dri-c2ac1f32",
    "title": "NVIDIA Zero-Click RCE, Linux Backdoor, Antivirus Driver Exploits",
    "summary": "ThreatsDay highlighted a zero-click RCE in NVIDIA software, a resurfacing Linux backdoor, and an antivirus driver weaponized to deliver malware. These flaws enable privilege escalation and driver injection without user interaction, allowing attackers to run arbitrary code on vulnerable systems. Administrators should apply vendor patches, update drivers, and enforce signed-driver policies to mitigate the risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/threatsday-nvidia-zero-click-rce-linux.html",
    "publishedAt": "2026-12-10T18:07:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nvidia-zero-click-rce-linux-backdoor-antivirus-dri",
      "article-c2ac1f32",
      "c2ac1f32",
      "nvidia-zero-click-rce-linux-backdoor-antivirus-dri-77aa3d",
      "nvidia-zero-click-rce-linux-backdoor-antivirus-driver-exploi"
    ]
  },
  {
    "slug": "vulnerability-management-74b55910",
    "title": "Vulnerability Management",
    "summary": "What Is Vulnerability Management? Vulnerability management is the continuous process of finding, assessing, prioritizing, and fixing security weaknesses in an organization’s software, systems, and configurations. Security and IT teams use it to shrink the window attackers have to exploit known flaws.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/glossary/vulnerability-management/",
    "publishedAt": "2026-12-10T18:04:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "vulnerability-management",
      "article-74b55910",
      "74b55910",
      "vulnerability-management-7fc92a"
    ]
  },
  {
    "slug": "nassri-discusses-ai-driven-software-security-e0cc5aca",
    "title": "Nassri Discusses AI-Driven Software Security",
    "summary": "Socket CTO Ahmad Nassri appears on The Changelog podcast to discuss AI-driven development practices. He highlights emerging threats to package registries and the evolving tactics of software supply chain attacks, emphasizing the need for rigorous verification. Listeners gain insights into defensive strategies for securing codebases in an AI-augmented development environment, including automated scanning and supply-chain monitoring.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/changelog-ai-agents",
    "publishedAt": "2026-12-10T18:02:04.441Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nassri-discusses-ai-driven-software-security",
      "article-e0cc5aca",
      "e0cc5aca",
      "nassri-discusses-ai-driven-software-security-16a314"
    ]
  },
  {
    "slug": "apple-releases-homeview-27-3-update-d865d281",
    "title": "Apple Releases HomeView 27.3 Update",
    "summary": "Apple released HomeView Software 27.3 (24V669) update, which is part of the company's routine security patch cycle. The update is available for download through official channels, and users can install it to keep their HomeView applications current today. No vulnerability or security issue is reported in the release notes now.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261210a/",
    "publishedAt": "2026-12-10T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-homeview-27-3-update",
      "article-d865d281",
      "d865d281",
      "apple-releases-homeview-27-3-update-288a43"
    ]
  },
  {
    "slug": "ubuntu-libxi-vulnerabilities-cve-2026-93541-42-fix-3cb0512e",
    "title": "Ubuntu libXi Vulnerabilities CVE-2026-93541/42 Fixed",
    "summary": "Ubuntu 16.04 LTS users face two libXi flaws (CVE-2026-93541 and CVE-2026-93542) that mishandle X server replies, enabling remote attackers to crash applications. Both vulnerabilities trigger denial-of-service by causing improper data handling in input device state queries and class information processing. Canonical released USN-9756-2 updates for 18.04, 20.04, 22.04, 24.04, 26.04, and 26.10; administrators should apply the patch.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9756-2",
    "publishedAt": "2026-12-10T17:43:51.000Z",
    "cves": [
      "CVE-2026-93541",
      "CVE-2026-93542"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-libxi-vulnerabilities-cve-2026-93541-42-fix",
      "article-3cb0512e",
      "3cb0512e",
      "ubuntu-libxi-vulnerabilities-cve-2026-93541-42-fix-7e24ba",
      "ubuntu-libxi-vulnerabilities-cve-2026-93541-42-fixed"
    ]
  },
  {
    "slug": "python-library-with-238-million-monthly-downloads-fcac994a",
    "title": "Python Library With 238 Million Monthly Downloads Has Unpatched Code Execution Flaws",
    "summary": "Unpatched flaws in orjson, a widely used JSON library for Python, can let attackers run their own code and change what applications read from the JSON they parse, the security firm Trail of Bits and OpenAI said today. The attacks work when an application serializes or parses data that an attacker can influence, and both teams demonstrated them in testing.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/python-library-with-238-million-monthly.html",
    "publishedAt": "2026-12-10T17:43:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "python-library-with-238-million-monthly-downloads",
      "article-fcac994a",
      "fcac994a",
      "python-library-with-238-million-monthly-downloads-735dcb",
      "python-library-with-238-million-monthly-downloads-has-unpatc"
    ]
  },
  {
    "slug": "red-hat-gdm-update-addresses-security-bugs-770b03ad",
    "title": "Red Hat gdm Update Addresses Security Bugs",
    "summary": "Red Hat released an Important gdm update for RHEL 9, addressing security bugs and adding enhancements. The advisory lists multiple CVEs with CVSS scores in the 7-8 range, indicating high-severity vulnerabilities that could allow local privilege escalation or denial of service. Administrators should apply the update immediately to patch the gdm component and mitigate the identified risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112866",
    "publishedAt": "2026-12-10T17:29:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-gdm-update-addresses-security-bugs",
      "article-770b03ad",
      "770b03ad",
      "red-hat-gdm-update-addresses-security-bugs-2eef8c"
    ]
  },
  {
    "slug": "threat-hunting-with-wazuh-finding-threats-that-eva-16d53341",
    "title": "Threat hunting with Wazuh: Finding threats that evade detection",
    "summary": "Attackers increasingly use stolen credentials, legitimate system tools, and cloud services to evade automated security detection. Wazuh explains how proactive threat hunting can uncover compromised AWS access keys, eBPF-based Linux attacks, and Windows persistence techniques.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/threat-hunting-with-wazuh-finding-threats-that-evade-detection/",
    "publishedAt": "2026-12-10T17:28:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "threat-hunting-with-wazuh-finding-threats-that-eva",
      "article-16d53341",
      "16d53341",
      "threat-hunting-with-wazuh-finding-threats-that-eva-539d42",
      "threat-hunting-with-wazuh-finding-threats-that-evade-detecti"
    ]
  },
  {
    "slug": "raskin-demands-fbi-answers-on-sensitive-data-hacks-96bad8f8",
    "title": "Raskin Demands FBI Answers on Sensitive Data Hacks",
    "summary": "Rep. Jamie Raskin of Maryland wrote a letter to FBI Director Christopher Wray demanding answers about hacks that compromised sensitive data. The letter requests Wray to appear before the committee by the end of the year to explain the incidents. No specific breach details are disclosed, but the action signals congressional scrutiny of federal cyber incident handling.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/raskin-demands-answers-from-fbi-patel-over-data-breaches",
    "publishedAt": "2026-12-10T17:09:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "raskin-demands-fbi-answers-on-sensitive-data-hacks",
      "article-96bad8f8",
      "96bad8f8",
      "raskin-demands-fbi-answers-on-sensitive-data-hacks-551a14"
    ]
  },
  {
    "slug": "anthropic-tightens-claude-encryption-amid-ai-safet-75360eed",
    "title": "Anthropic Tightens Claude Encryption Amid AI Safety Calls",
    "summary": "Anthropic has tightened Claude’s encryption rules in response to identified weaknesses in its cryptographic implementation. The update addresses vulnerabilities that could allow attackers to decrypt or tamper with data exchanged between Claude and users. Microsoft has called for AI safety legislation to prevent future doomsday scenarios, urging Congress to act.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/ai/2026/12/anthropic-reins-in-claude-as-microsoft-urges-congress-to-head-off-ai-doomsday",
    "publishedAt": "2026-12-10T17:04:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "anthropic-tightens-claude-encryption-amid-ai-safet",
      "article-75360eed",
      "75360eed",
      "anthropic-tightens-claude-encryption-amid-ai-safet-238564",
      "anthropic-tightens-claude-encryption-amid-ai-safety-calls"
    ]
  },
  {
    "slug": "red-hat-satellite-6-19-receives-important-security-4f3a787e",
    "title": "Red Hat Satellite 6.19 Receives Important Security Update",
    "summary": "Red Hat issued an Important security update for Satellite 6.19, addressing multiple vulnerabilities. The advisory references several CVEs with CVSS scores in the 7-8 range, potentially enabling local privilege escalation or denial of service within the Satellite management platform. System administrators should install the update promptly to secure the Satellite environment.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112937",
    "publishedAt": "2026-12-10T16:48:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-satellite-6-19-receives-important-security",
      "article-4f3a787e",
      "4f3a787e",
      "red-hat-satellite-6-19-receives-important-security-2eef90",
      "red-hat-satellite-6-19-receives-important-security-update"
    ]
  },
  {
    "slug": "red-hat-satellite-6-17-receives-important-security-2c33574c",
    "title": "Red Hat Satellite 6.17 Receives Important Security Update",
    "summary": "Red Hat Satellite 6.17 has a new security update addressing multiple vulnerabilities that could affect management and provisioning functions. The update is rated Important by Red Hat Product Security; CVSS base scores for each flaw are listed in the CVE references. Administrators should apply the patch promptly to maintain secure satellite operations.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112933",
    "publishedAt": "2026-12-10T16:47:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-satellite-6-17-receives-important-security",
      "article-2c33574c",
      "2c33574c",
      "red-hat-satellite-6-17-receives-important-security-2eef90",
      "red-hat-satellite-6-17-receives-important-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-112936-important-satellite-6-18-security-2d2408dc",
    "title": "RHSA-2026:112936: Important: Satellite 6.18 security update",
    "summary": "A security update for Red Hat Satellite 6.18 is now available. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE links in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112936",
    "publishedAt": "2026-12-10T16:47:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112936-important-satellite-6-18-security",
      "article-2d2408dc",
      "2d2408dc",
      "rhsa-2026-112936-important-satellite-6-18-security-2eef90",
      "rhsa-2026-112936-important-satellite-6-18-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-112931-important-satellite-6-16-eus-secu-0017543a",
    "title": "RHSA-2026:112931: Important: Satellite 6.16 EUS security update",
    "summary": "A security update for Red Hat Satellite 6.16 EUS is now available. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112931",
    "publishedAt": "2026-12-10T16:46:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112931-important-satellite-6-16-eus-secu",
      "article-0017543a",
      "0017543a",
      "rhsa-2026-112931-important-satellite-6-16-eus-secu-2eef90",
      "rhsa-2026-112931-important-satellite-6-16-eus-security-updat"
    ]
  },
  {
    "slug": "arctic-wolf-portal-enhances-security-visibility-d737e272",
    "title": "Arctic Wolf Portal Enhances Security Visibility",
    "summary": "Arctic Wolf Portal delivers visibility and self-service capabilities via Aurora Super Intelligence Platform for AI-era threats. The portal integrates AI-driven threat intelligence to track security health, correlate alerts, and enable automated response actions. Security teams can adopt the portal to streamline operations, reduce mean-time-to-respond, and improve overall resilience.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/technical-videos/how-the-unified-portal-delivers-visibility-and-functionality/",
    "publishedAt": "2026-12-10T16:36:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-portal-enhances-security-visibility",
      "article-d737e272",
      "d737e272",
      "arctic-wolf-portal-enhances-security-visibility-598a79"
    ]
  },
  {
    "slug": "emperador-ransomware-spreads-to-sister-company-34d807b5",
    "title": "Emperador Ransomware Spreads to Sister Company",
    "summary": "The Imperialis threat group leveraged credentials stolen from an initial intrusion to launch an Emperador ransomware attack against a sister company. The coordinated operation demonstrates credential reuse across corporate entities, potentially enabling lateral movement and data exfiltration before encryption. Security teams should enforce strict credential hygiene, monitor for lateral activity, and apply the Emperador ransomware mitigations released by vendors.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/emperador-ransomware-attack-one-company-another",
    "publishedAt": "2026-12-10T16:33:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "emperador-ransomware-spreads-to-sister-company",
      "article-34d807b5",
      "34d807b5",
      "emperador-ransomware-spreads-to-sister-company-1f9753"
    ]
  },
  {
    "slug": "djvulibre-vulnerabilities-enable-denial-of-service-a796f20e",
    "title": "DjVuLibre Vulnerabilities Enable Denial of Service Attacks",
    "summary": "DjVuLibre’s handling of thumbnail, include, and navigation directory chunks can trigger uncontrolled recursion or infinite loops, causing denial of service. The flaws, CVE-2026-145798 and CVE-2026-145799, lack remote code execution but can exhaust resources when a crafted file is opened. Users should update to the latest DjVuLibre release or apply vendor patches to prevent service disruption.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9763-1",
    "publishedAt": "2026-12-10T16:32:19.000Z",
    "cves": [
      "CVE-2026-145798",
      "CVE-2026-145799"
    ],
    "additionalSources": [],
    "aliases": [
      "djvulibre-vulnerabilities-enable-denial-of-service",
      "article-a796f20e",
      "a796f20e",
      "djvulibre-vulnerabilities-enable-denial-of-service-7e2451",
      "djvulibre-vulnerabilities-enable-denial-of-service-attacks"
    ]
  },
  {
    "slug": "imagemagick-vulnerabilities-allow-file-deletion-do-4cbbf263",
    "title": "ImageMagick Vulnerabilities Allow File Deletion, DoS, Auth Bypass",
    "summary": "ImageMagick on Ubuntu 14.04 and 16.04 has three flaws that bypass security policy, recursion limits, and authentication. CVE-2016-3715 permits arbitrary file deletion, CVE-2026-25971 and CVE-2026-109267 trigger denial-of-service via uncontrolled recursion, and an unauthenticated pixel-cache flaw allows remote image modification. Ubuntu released USN-9762-1; users should update ImageMagick to the latest version to address all three CVEs.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9762-1",
    "publishedAt": "2026-12-10T16:28:28.000Z",
    "cves": [
      "CVE-2016-3715",
      "CVE-2026-25971",
      "CVE-2026-109267"
    ],
    "additionalSources": [],
    "aliases": [
      "imagemagick-vulnerabilities-allow-file-deletion-do",
      "article-4cbbf263",
      "4cbbf263",
      "imagemagick-vulnerabilities-allow-file-deletion-do-7e2455",
      "imagemagick-vulnerabilities-allow-file-deletion-dos-auth-byp"
    ]
  },
  {
    "slug": "linux-tcp-ip-bugs-enable-local-privilege-escalatio-98b277ee",
    "title": "Linux TCP/IP Bugs Enable Local Privilege Escalation",
    "summary": "Two Linux kernel TCP/IP flaws allow local users to gain root on unpatched systems without requiring a user namespace. The bugs arise from improper handling of network packet processing, enabling privilege escalation without a user namespace; exploits are publicly available. Kernel maintainers have merged fixes into mainline; administrators should update to the latest kernel to mitigate.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/two-new-linux-tcpip-bugs-give-low.html",
    "publishedAt": "2026-12-10T16:23:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "linux-tcp-ip-bugs-enable-local-privilege-escalatio",
      "article-98b277ee",
      "98b277ee",
      "linux-tcp-ip-bugs-enable-local-privilege-escalatio-14c169",
      "linux-tcp-ip-bugs-enable-local-privilege-escalation"
    ]
  },
  {
    "slug": "apache-http-2-flaw-enables-unauthenticated-code-ex-17f31e3b",
    "title": "Apache HTTP/2 Flaw Enables Unauthenticated Code Execution",
    "summary": "Apache HTTP Server versions 2.4.17 through 2.4.71 contain a flaw that permits unauthenticated code execution via HTTP/2. CVE-2026-137827 exploits a missing authentication check during HTTP/2 hostname resolution, enabling remote attackers to run arbitrary code without credentials. Apache released version 2.4.72 on December 9, 2026; administrators should upgrade immediately to eliminate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/h2oodwink-apache-http-2-flaw/",
    "publishedAt": "2026-12-10T16:09:47.000Z",
    "cves": [
      "CVE-2026-137827"
    ],
    "additionalSources": [],
    "aliases": [
      "apache-http-2-flaw-enables-unauthenticated-code-ex",
      "article-17f31e3b",
      "17f31e3b",
      "apache-http-2-flaw-enables-unauthenticated-code-ex-6c320e",
      "apache-http-2-flaw-enables-unauthenticated-code-execution"
    ]
  },
  {
    "slug": "rhsa-2026-112863-important-gdm-security-update-44ffe16e",
    "title": "RHSA-2026:112863: Important: gdm security update",
    "summary": "An update for gdm is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112863",
    "publishedAt": "2026-12-10T16:00:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112863-important-gdm-security-update",
      "article-44ffe16e",
      "44ffe16e",
      "rhsa-2026-112863-important-gdm-security-update-2eef8c"
    ]
  },
  {
    "slug": "microsoft-addresses-exchange-denial-of-service-cve-02fdde8a",
    "title": "Microsoft Addresses Exchange Denial-of-Service CVE",
    "summary": "Microsoft released a cumulative update for Exchange Subscription Edition that mitigates CVE-2026-132577, a denial-of-service flaw affecting server availability. The vulnerability permits attackers to trigger a crash via malformed requests, resulting in a temporary service outage without code execution. Microsoft advises installing the cumulative update and monitoring for abnormal traffic patterns to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132577",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132577"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-addresses-exchange-denial-of-service-cve",
      "article-02fdde8a",
      "02fdde8a",
      "microsoft-addresses-exchange-denial-of-service-cve-1fcf9f"
    ]
  },
  {
    "slug": "microsoft-exchange-spoofing-vulnerability-cve-2026-44b79336",
    "title": "Microsoft Exchange Spoofing Vulnerability CVE-2026-132578",
    "summary": "CVE-2026-132578 is a spoofing flaw in Microsoft Exchange Server that lets attackers forge email headers to impersonate legitimate senders. The flaw stems from inadequate validation of the 'From' field during routing, enabling phishing or spoofed delivery without authentication. Microsoft released a cumulative update; admins should apply Exchange Subscription Edition Cumulative Update 1 and consult the FAQ for deployment guidance.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132578",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132578"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-spoofing-vulnerability-cve-2026",
      "article-44b79336",
      "44b79336",
      "microsoft-exchange-spoofing-vulnerability-cve-2026-1fcf9f",
      "microsoft-exchange-spoofing-vulnerability-cve-2026-132578"
    ]
  },
  {
    "slug": "microsoft-exchange-server-elevation-of-privilege-f-5493e83c",
    "title": "Microsoft Exchange Server Elevation of Privilege Flaw CVE-2026-139917",
    "summary": "Microsoft disclosed CVE-2026-139917, an Elevation of Privilege vulnerability affecting Microsoft Exchange Server deployments. The advisory provides no additional technical root cause, severity score, or exploitation status beyond the privilege escalation classification in the title. Microsoft added an FAQ on special circumstances for installing Exchange Subscription Edition Cumulative Update 1 and directs Exchange Server customers to the related Exchange Blog Post.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139917",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-139917"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-server-elevation-of-privilege-f",
      "article-5493e83c",
      "5493e83c",
      "microsoft-exchange-server-elevation-of-privilege-f-1fcc62",
      "microsoft-exchange-server-elevation-of-privilege-flaw-cve-20"
    ]
  },
  {
    "slug": "microsoft-exchange-server-elevation-vulnerability-467c38f3",
    "title": "Microsoft Exchange Server Elevation Vulnerability CVE-2026-139921",
    "summary": "A CVE-2026-139921 elevation of privilege flaw exists in Microsoft Exchange Server. The flaw allows privileged escalation under specific conditions during installation of Exchange Subscription Edition Cumulative Update 1, potentially enabling attackers to gain higher access. Microsoft recommends applying the cumulative update and reviewing the FAQ for mitigation steps.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139921",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-139921"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-server-elevation-vulnerability",
      "article-467c38f3",
      "467c38f3",
      "microsoft-exchange-server-elevation-vulnerability-1fcc62",
      "microsoft-exchange-server-elevation-vulnerability-cve-2026-1"
    ]
  },
  {
    "slug": "microsoft-exchange-elevation-of-privilege-vulnerab-5856efff",
    "title": "Microsoft Exchange Elevation of Privilege Vulnerability CVE-2026-132570",
    "summary": "Microsoft Exchange Server contains an elevation of privilege flaw that allows authenticated users to gain higher privileges on the server. The vulnerability, identified as CVE-2026-132570, exploits a flaw in the Exchange mailbox database access control logic. Microsoft recommends applying the latest cumulative update for Exchange Server; no work-arounds are available, and administrators should verify mailbox permissions.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132570",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132570"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-elevation-of-privilege-vulnerab",
      "article-5856efff",
      "5856efff",
      "microsoft-exchange-elevation-of-privilege-vulnerab-1fcf9f",
      "microsoft-exchange-elevation-of-privilege-vulnerability-cve-"
    ]
  },
  {
    "slug": "microsoft-exchange-information-disclosure-vulnerab-ef02f5e7",
    "title": "Microsoft Exchange Information Disclosure Vulnerability CVE-2026-132571",
    "summary": "Microsoft Exchange Server has an information disclosure flaw that permits authenticated users to read sensitive mailbox data. The flaw, CVE-2026-132571, arises from improper validation of mailbox access requests, exposing private messages. Microsoft advises applying the latest cumulative update; administrators should audit mailbox permissions, enforce least-privilege access, and monitor for anomalous access patterns.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132571",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132571"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-information-disclosure-vulnerab",
      "article-ef02f5e7",
      "ef02f5e7",
      "microsoft-exchange-information-disclosure-vulnerab-1fcf9f",
      "microsoft-exchange-information-disclosure-vulnerability-cve-"
    ]
  },
  {
    "slug": "microsoft-fixes-exchange-spoofing-vulnerability-5c7d00cf",
    "title": "Microsoft Fixes Exchange Spoofing Vulnerability",
    "summary": "Microsoft disclosed a spoofing vulnerability in Exchange Server, identified as CVE-2026-132573, that could allow attackers to forge authentication credentials. The flaw arises from improper validation of sender addresses during mailbox authentication, enabling credential spoofing without user interaction; no exploit reported. Microsoft recommends installing Exchange Subscription Edition Cumulative Update 1, which contains the fix, and reviewing the FAQ for deployment guidance.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132573",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132573"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-fixes-exchange-spoofing-vulnerability",
      "article-5c7d00cf",
      "5c7d00cf",
      "microsoft-fixes-exchange-spoofing-vulnerability-1fcf9f"
    ]
  },
  {
    "slug": "microsoft-patch-addresses-exchange-privilege-escal-e92864be",
    "title": "Microsoft Patch Addresses Exchange Privilege Escalation",
    "summary": "Microsoft disclosed an elevation-of-privilege flaw in Exchange Server, CVE-2026-132576, that could let attackers gain higher privileges on the host. The vulnerability stems from insufficient access checks on privileged mailbox operations, allowing privilege escalation without authentication; no exploitation has been observed. Microsoft recommends applying Exchange Subscription Edition Cumulative Update 1, which contains the fix, and reviewing the FAQ for deployment guidance.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132576",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132576"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-patch-addresses-exchange-privilege-escal",
      "article-e92864be",
      "e92864be",
      "microsoft-patch-addresses-exchange-privilege-escal-1fcf9f",
      "microsoft-patch-addresses-exchange-privilege-escalation"
    ]
  },
  {
    "slug": "windows-admin-center-path-traversal-privilege-esca-ad58ba49",
    "title": "Windows Admin Center Path Traversal Privilege Escalation",
    "summary": "A relative path traversal flaw in Windows Admin Center permits an authenticated attacker to elevate privileges over a network. The vulnerability, identified as CVE-2026-145711, allows path manipulation to bypass access controls, potentially granting administrative rights without additional credentials. Microsoft has released an emergency patch; administrators should apply the update immediately to prevent privilege escalation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145711",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-145711"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-admin-center-path-traversal-privilege-esca",
      "article-ad58ba49",
      "ad58ba49",
      "windows-admin-center-path-traversal-privilege-esca-1fc023",
      "windows-admin-center-path-traversal-privilege-escalation"
    ]
  },
  {
    "slug": "microsoft-teams-sdk-signature-verification-spoofin-1c33392d",
    "title": "Microsoft Teams SDK Signature Verification Spoofing",
    "summary": "An improper cryptographic signature verification in the Microsoft Teams SDK enables an unauthorized attacker to spoof messages over a network. The flaw, catalogued as CVE-2026-139933, permits attackers to forge SDK communications, potentially deceiving users into accepting malicious content. Microsoft has issued a patch; users should update the Teams SDK to mitigate spoofing risks.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139933",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-139933"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-teams-sdk-signature-verification-spoofin",
      "article-1c33392d",
      "1c33392d",
      "microsoft-teams-sdk-signature-verification-spoofin-1fcc62",
      "microsoft-teams-sdk-signature-verification-spoofing"
    ]
  },
  {
    "slug": "microsoft-exchange-server-spoofing-flaw-cve-2026-1-8b795cfa",
    "title": "Microsoft Exchange Server Spoofing Flaw CVE-2026-145693 Disclosed",
    "summary": "Microsoft disclosed CVE-2026-145693, a spoofing vulnerability affecting Microsoft Exchange Server. The advisory provides no additional technical mechanism, severity score, or exploitation status beyond the spoofing classification for CVE-2026-145693. Microsoft added an FAQ explaining special circumstances for installing Exchange Subscription Edition Cumulative Update 1 and directed Exchange Server customers to the Exchange Blog Post.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145693",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-server-spoofing-flaw-cve-2026-1",
      "article-8b795cfa",
      "8b795cfa",
      "microsoft-exchange-server-spoofing-flaw-cve-2026-1-1fc026",
      "microsoft-exchange-server-spoofing-flaw-cve-2026-145693-disc"
    ]
  },
  {
    "slug": "microsoft-exchange-server-cve-2026-118155-enables-6d058a8d",
    "title": "Microsoft Exchange Server CVE-2026-118155 Enables Privilege Elevation",
    "summary": "Microsoft disclosed CVE-2026-118155, an Elevation of Privilege vulnerability in Microsoft Exchange Server. The advisory provides no severity score, exploitability status, or root-cause mechanism beyond the privilege elevation classification for affected Exchange Server installations. Microsoft added an FAQ on special circumstances for Exchange Subscription Edition Cumulative Update 1 installation and directs customers to the Exchange Blog Post.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118155",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-118155"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-server-cve-2026-118155-enables",
      "article-6d058a8d",
      "6d058a8d",
      "microsoft-exchange-server-cve-2026-118155-enables-1fe923",
      "microsoft-exchange-server-cve-2026-118155-enables-privilege-"
    ]
  },
  {
    "slug": "adv260002-microsoft-guidance-on-email-spoofing-thr-90473de3",
    "title": "ADV260002 Microsoft guidance on email spoofing through Exchange Online inbound connector configurations",
    "summary": "Microsoft is aware of a technique, reported through coordinated vulnerability disclosure, that could allow an attacker to send email from an attacker-controlled Microsoft 365 tenant that appears to come from a domain the attacker does not own. Microsoft has also taken action against the tenants used in this activity and continues to monitor for variations of the technique.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/ADV260002",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "adv260002-microsoft-guidance-on-email-spoofing-thr",
      "article-90473de3",
      "90473de3",
      "adv260002-microsoft-guidance-on-email-spoofing-thr-4140b5",
      "adv260002-microsoft-guidance-on-email-spoofing-through-excha"
    ]
  },
  {
    "slug": "microsoft-mau-path-traversal-exploits-local-privil-7071b3af",
    "title": "Microsoft MAU Path Traversal Exploits Local Privilege Escalation",
    "summary": "Microsoft AutoUpdate (MAU) (CVE-2026-145713) contains a relative path traversal flaw that lets an authorized user elevate local privileges. The flaw occurs when MAU processes unvalidated file paths during updates, allowing attackers to overwrite system files and gain admin rights. Microsoft issued a patch that sanitizes file paths; administrators should apply the latest MAU update to block privilege escalation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145713",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-145713"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-mau-path-traversal-exploits-local-privil",
      "article-7071b3af",
      "7071b3af",
      "microsoft-mau-path-traversal-exploits-local-privil-1fc023",
      "microsoft-mau-path-traversal-exploits-local-privilege-escala"
    ]
  },
  {
    "slug": "windows-dfs-elevation-vulnerability-cve-2026-14571-3bf19af2",
    "title": "Windows DFS Elevation Vulnerability CVE-2026-145712",
    "summary": "A Windows Distributed File System (DFS) out-of-bounds read flaw (CVE-2026-145712) lets an authorized local user elevate privileges. The flaw stems from improper bounds checking during DFS metadata handling, enabling local privilege escalation without authentication; no public exploit exists. Microsoft issued an out-of-band update; administrators should apply the DFS patch or upgrade to the latest Windows release.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-145712",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-145712"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-dfs-elevation-vulnerability-cve-2026-14571",
      "article-3bf19af2",
      "3bf19af2",
      "windows-dfs-elevation-vulnerability-cve-2026-14571-1fc023",
      "windows-dfs-elevation-vulnerability-cve-2026-145712"
    ]
  },
  {
    "slug": "exchange-server-remote-code-execution-cve-2026-132-7716e8cb",
    "title": "Exchange Server Remote Code Execution CVE-2026-132572",
    "summary": "Microsoft Exchange Server has a remote code execution flaw, CVE-2026-132572, allowing attackers to run arbitrary code via crafted requests. The flaw stems from improper input validation in Exchange Subscription Edition, enabling unauthenticated exploitation with CVSS 9.8. Microsoft issued Cumulative Update 1 for Exchange Subscription Edition; administrators should apply it immediately.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132572",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132572"
    ],
    "additionalSources": [],
    "aliases": [
      "exchange-server-remote-code-execution-cve-2026-132",
      "article-7716e8cb",
      "7716e8cb",
      "exchange-server-remote-code-execution-cve-2026-132-1fcf9f",
      "exchange-server-remote-code-execution-cve-2026-132572"
    ]
  },
  {
    "slug": "exchange-server-remote-code-execution-cve-2026-132-7c16f0aa",
    "title": "Exchange Server Remote Code Execution CVE-2026-132575",
    "summary": "Microsoft Exchange Server has a remote code execution flaw, CVE-2026-132575, allowing attackers to run arbitrary code via crafted requests. The flaw stems from improper input validation in Exchange Subscription Edition, enabling unauthenticated exploitation with CVSS 9.8. Microsoft issued Cumulative Update 1 for Exchange Subscription Edition; administrators should apply it immediately.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132575",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132575"
    ],
    "additionalSources": [],
    "aliases": [
      "exchange-server-remote-code-execution-cve-2026-132",
      "article-7c16f0aa",
      "7c16f0aa",
      "exchange-server-remote-code-execution-cve-2026-132-1fcf9f",
      "exchange-server-remote-code-execution-cve-2026-132575"
    ]
  },
  {
    "slug": "microsoft-iis-path-equivalence-rce-exploit-cve-202-763e8846",
    "title": "Microsoft IIS Path Equivalence RCE Exploit CVE-2026-105519",
    "summary": "Microsoft Internet Information Services contains a CVE-2026-105519 flaw that permits remote code execution via improper path equivalence resolution. The vulnerability allows attackers to craft URLs that bypass authentication checks, enabling arbitrary code execution on the server without credentials. Microsoft has released a patch; administrators should update IIS to the latest version and verify path handling settings to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-105519",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-105519"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-iis-path-equivalence-rce-exploit-cve-202",
      "article-763e8846",
      "763e8846",
      "microsoft-iis-path-equivalence-rce-exploit-cve-202-1ff889",
      "microsoft-iis-path-equivalence-rce-exploit-cve-2026-105519"
    ]
  },
  {
    "slug": "microsoft-exchange-rce-cve-2026-118158-exploit-06362c63",
    "title": "Microsoft Exchange RCE CVE-2026-118158 Exploit",
    "summary": "Microsoft Exchange Server is affected by CVE-2026-118158, a remote code execution vulnerability disclosed in the latest cumulative update. The flaw arises from improper handling of certain request headers, allowing attackers to execute arbitrary code on the server without authentication. Administrators should apply the cumulative update, review the FAQ, and ensure that only authenticated users can send privileged requests.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118158",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-118158"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-rce-cve-2026-118158-exploit",
      "article-06362c63",
      "06362c63",
      "microsoft-exchange-rce-cve-2026-118158-exploit-1fe923"
    ]
  },
  {
    "slug": "microsoft-exchange-rce-cve-2026-132569-vulnerabili-3d0749ad",
    "title": "Microsoft Exchange RCE CVE-2026-132569 Vulnerability",
    "summary": "Microsoft Exchange Server is impacted by CVE-2026-132569, a remote code execution flaw disclosed in the latest cumulative update. The vulnerability stems from improper validation of XML request payloads, permitting unauthenticated attackers to run arbitrary code on the host. Apply the cumulative update, review the FAQ, and restrict XML processing to authenticated users to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-132569",
    "publishedAt": "2026-12-10T16:00:00.000Z",
    "cves": [
      "CVE-2026-132569"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-rce-cve-2026-132569-vulnerabili",
      "article-3d0749ad",
      "3d0749ad",
      "microsoft-exchange-rce-cve-2026-132569-vulnerabili-1fcf9f",
      "microsoft-exchange-rce-cve-2026-132569-vulnerability"
    ]
  },
  {
    "slug": "red-hat-image-builder-update-addresses-security-fl-f647af98",
    "title": "Red Hat Image-Builder Update Addresses Security Flaws",
    "summary": "Red Hat Enterprise Linux 9 image-builder contains security flaws that could allow attackers to compromise build environments. The vulnerabilities, detailed in the advisory, affect the image-builder component and could enable unauthorized code execution or privilege escalation, though no active exploitation has been reported. Red Hat released an Important update; administrators should apply the patch promptly to secure image creation processes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112760",
    "publishedAt": "2026-12-10T15:55:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-image-builder-update-addresses-security-fl",
      "article-f647af98",
      "f647af98",
      "red-hat-image-builder-update-addresses-security-fl-2eef89",
      "red-hat-image-builder-update-addresses-security-flaws"
    ]
  },
  {
    "slug": "rhsa-2026-112781-moderate-rpm-security-update-fdacbdd6",
    "title": "RHSA-2026:112781: Moderate: rpm security update",
    "summary": "An update for rpm is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112781",
    "publishedAt": "2026-12-10T15:41:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112781-moderate-rpm-security-update",
      "article-fdacbdd6",
      "fdacbdd6",
      "rhsa-2026-112781-moderate-rpm-security-update-2eef89"
    ]
  },
  {
    "slug": "zero-trust-insufficient-for-interconnected-ai-agen-61372c90",
    "title": "Zero Trust Insufficient for Interconnected AI Agents",
    "summary": "Check Point Research finds zero trust architectures fail to secure interconnected AI agent systems where legitimate interactions propagate errors. Authenticated agents can still spread inaccurate information, lose critical instructions, and trigger unsafe behaviors across delegated tasks. Organizations must implement system-level guardrails, cross-agent monitoring, and behavioral analytics to mitigate emergent risks.",
    "category": "General",
    "severity": "LOW",
    "source": "Check Point Research",
    "sourceUrl": "https://research.checkpoint.com/2026/zero-trust-is-not-enough-for-ai-security-how-agents-fail-together/",
    "publishedAt": "2026-12-10T15:38:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zero-trust-insufficient-for-interconnected-ai-agen",
      "article-61372c90",
      "61372c90",
      "zero-trust-insufficient-for-interconnected-ai-agen-76db4d",
      "zero-trust-insufficient-for-interconnected-ai-agents"
    ]
  },
  {
    "slug": "sentinellabs-forecasts-2027-agentic-intrusion-thre-bf55d509",
    "title": "SentinelLABS Forecasts 2027 Agentic Intrusion Threats",
    "summary": "SentinelLABS published predictions for cybersecurity in 2027 covering agentic intrusions, hijacked AI agents, contested attribution, and stalled recoveries. The forecast addresses trust and resilience challenges as autonomous agents expand attack surfaces and complicate incident response attribution processes. Security teams should review the SentinelLABS analysis to assess exposure from agentic threats and recovery planning gaps.",
    "category": "General",
    "severity": "LOW",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/cybersecurity-2027-the-year-ahead-in-agents-trust-and-resilience/",
    "publishedAt": "2026-12-10T15:37:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sentinellabs-forecasts-2027-agentic-intrusion-thre",
      "article-bf55d509",
      "bf55d509",
      "sentinellabs-forecasts-2027-agentic-intrusion-thre-2d2f2d",
      "sentinellabs-forecasts-2027-agentic-intrusion-threats"
    ]
  },
  {
    "slug": "atlassian-vulnerabilities-impact-multiple-products-bb9ef07a",
    "title": "Atlassian Vulnerabilities Impact Multiple Products",
    "summary": "Atlassian disclosed multiple vulnerabilities affecting Bamboo, Bitbucket, Confluence, Crowd, Fisheye/Crucible, Jira, and Jira Service Management across various versions. The flaws allow unauthenticated attackers to execute arbitrary code or elevate privileges, though no public exploit is confirmed; affected releases precede specified version thresholds. Administrators should upgrade to the latest patched releases or apply vendor-supplied workarounds as soon as available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/atlassian-security-advisory-av26-1258",
    "publishedAt": "2026-12-10T15:35:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "atlassian-vulnerabilities-impact-multiple-products",
      "article-bb9ef07a",
      "bb9ef07a",
      "atlassian-vulnerabilities-impact-multiple-products-6e486f"
    ]
  },
  {
    "slug": "attackers-exploit-nemesiis-net-flaw-cve-2026-14274-f2540db0",
    "title": "Attackers Exploit NemesIIS .NET Flaw, CVE-2026-142748",
    "summary": "Attackers have leveraged the NemesIIS .NET Framework flaw, CVE-2026-142748, compromising more than 2,200 servers across 2,000 organizations. The vulnerability permits remote code execution via malformed HTTP requests, enabling payload diversification and potential data exfiltration, with no authentication required. Microsoft has released an out-of-band patch; organizations should apply the update immediately and monitor for anomalous traffic.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/exploitation-of-nemesiis-net-framework-flaw-surges/",
    "publishedAt": "2026-12-10T15:31:31.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "attackers-exploit-nemesiis-net-flaw-cve-2026-14274",
      "article-f2540db0",
      "f2540db0",
      "attackers-exploit-nemesiis-net-flaw-cve-2026-14274-6ddd4c",
      "attackers-exploit-nemesiis-net-flaw-cve-2026-142748"
    ]
  },
  {
    "slug": "lattice-deploys-deno-based-rat-to-windows-pcs-c78e2788",
    "title": "Lattice Deploys Deno-Based RAT to Windows PCs",
    "summary": "Lattice uses a Deno-compiled executable to deliver a remote access trojan to Windows PCs, granting attackers full control. The trojan embeds persistence routines and a backdoor listening on a non-standard port, exploiting the lightweight runtime’s cross-platform nature. Defenders should block traffic to the trojan’s command-and-control domain, apply Windows updates, and monitor for anomalous persistence processes.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/threat-intel/2026/12/lattice-loader-uses-deno-to-deliver-rats-to-windows-pcs",
    "publishedAt": "2026-12-10T15:27:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lattice-deploys-deno-based-rat-to-windows-pcs",
      "article-c78e2788",
      "c78e2788",
      "lattice-deploys-deno-based-rat-to-windows-pcs-284019"
    ]
  },
  {
    "slug": "ubuntu-jq-vulnerabilities-enable-code-execution-23d2a44a",
    "title": "Ubuntu jq Vulnerabilities Enable Code Execution",
    "summary": "Ubuntu 26.04 LTS's jq utility contains CVE-2026-40612, a flaw that lets attackers trigger denial-of-service or arbitrary code execution via malformed JSON. It results from inadequate recursion depth checks, while related CVEs exploit mishandling of long numerics, large strings, and NaN values. Ubuntu has issued security updates; administrators should install the latest jq package to mitigate these risks.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9782-1",
    "publishedAt": "2026-12-10T15:18:19.000Z",
    "cves": [
      "CVE-2026-40612"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-jq-vulnerabilities-enable-code-execution",
      "article-23d2a44a",
      "23d2a44a",
      "ubuntu-jq-vulnerabilities-enable-code-execution-7e236c"
    ]
  },
  {
    "slug": "citrix-exposes-netscaler-console-via-cve-2026-1411-ba62abd4",
    "title": "Citrix Exposes NetScaler Console via CVE-2026-141122/123",
    "summary": "Citrix issued a security advisory for NetScaler Console, ADC, and Gateway, citing CVE-2026-141122 and CVE-2026-141123 affecting versions before 14.1-73.64 and 13.1-64.43. The flaws allow unauthenticated remote code execution through crafted configuration files, giving attackers full system control. Citrix advises applying the latest patches or upgrading to supported releases and reviewing the bulletins for mitigations.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/citrix-security-advisory-av26-1257",
    "publishedAt": "2026-12-10T15:16:55.000Z",
    "cves": [
      "CVE-2026-141122",
      "CVE-2026-141123"
    ],
    "additionalSources": [],
    "aliases": [
      "citrix-exposes-netscaler-console-via-cve-2026-1411",
      "article-ba62abd4",
      "ba62abd4",
      "citrix-exposes-netscaler-console-via-cve-2026-1411-32a704",
      "citrix-exposes-netscaler-console-via-cve-2026-141122-123"
    ]
  },
  {
    "slug": "mopmonk-ai-releases-offensive-security-llm-55f74eae",
    "title": "MopMonk AI Releases Offensive Security LLM",
    "summary": "MopMonk AI released MopMonk-DS-1.0-Preview, a large language model built on DeepSeek-V4.1-Flash for offensive security. The model targets binary and web vulnerabilities, achieving a 24.3% pass rate on ExploitGym by solving 211 of 869 exploits, boosting capabilities by nearly 60%. Teams can use the preview to benchmark automated exploitation and integrate it into red-team operations, though no vulnerability patch is involved.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/mopmonk-ai-cybersecurity-llm-deepseek-exploit/",
    "publishedAt": "2026-12-10T15:16:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mopmonk-ai-releases-offensive-security-llm",
      "article-55f74eae",
      "55f74eae",
      "mopmonk-ai-releases-offensive-security-llm-7b80a4"
    ]
  },
  {
    "slug": "fortinet-issues-patches-for-multiple-product-vulne-238041b6",
    "title": "Fortinet Issues Patches for Multiple Product Vulnerabilities",
    "summary": "Fortinet disclosed vulnerabilities in FortiAnalyzer, FortiAuthenticator, FortiManager, FortiOS, FortiSIEM, and FortiWeb up to version 8.0.3, potentially enabling unauthorized access or service disruption. Root-cause details are not disclosed, but the flaws could be triggered through remote configuration interfaces or internal management traffic. Fortinet has released patches for all affected releases; administrators should apply updates immediately and verify configuration integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/fortinet-security-advisory-av26-1256",
    "publishedAt": "2026-12-10T14:57:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortinet-issues-patches-for-multiple-product-vulne",
      "article-238041b6",
      "238041b6",
      "fortinet-issues-patches-for-multiple-product-vulne-737605",
      "fortinet-issues-patches-for-multiple-product-vulnerabilities"
    ]
  },
  {
    "slug": "nestl-reports-employee-and-partner-data-breach-fb6e8758",
    "title": "Nestlé Reports Employee and Partner Data Breach",
    "summary": "Nestlé confirmed that unauthorized third parties accessed employee, consumer, and partner records. The breach exposed personal data, including employee identities and business partner details, with no financial data reported, raising concerns over privacy compliance. The company contained the incident, engaged external cybersecurity specialists, and is investigating the scope and potential impact.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nestle-data-breach/",
    "publishedAt": "2026-12-10T14:51:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestl-reports-employee-and-partner-data-breach",
      "article-fb6e8758",
      "fb6e8758",
      "nestl-reports-employee-and-partner-data-breach-7862f7"
    ]
  },
  {
    "slug": "fortinet-fortimanager-authentication-bypass-exploi-bac9607f",
    "title": "Fortinet FortiManager Authentication Bypass Exploited (CVE-2026-147577)",
    "summary": "Fortinet’s FortiManager and FortiAnalyzer devices were targeted by attackers exploiting a critical authentication bypass flaw (CVE-2026-147577). The vulnerability allows unauthenticated remote users to bypass login controls, granting full administrative access and enabling arbitrary code execution across the network. Fortinet released an urgent patch and urged administrators to update firmware immediately, enforce network segmentation, and monitor for suspicious activity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/fortinet-f5-palo-alto-attacks-confirmed/",
    "publishedAt": "2026-12-10T14:50:46.000Z",
    "cves": [
      "CVE-2026-147577"
    ],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/fortinet-warns-of-critical-fortimanager-flaw-exploited-in-attacks/"
      }
    ],
    "aliases": [
      "fortinet-fortimanager-authentication-bypass-exploi",
      "article-bac9607f",
      "bac9607f",
      "fortinet-fortimanager-authentication-bypass-exploi-192eea",
      "fortinet-fortimanager-authentication-bypass-exploited-cve-20"
    ]
  },
  {
    "slug": "apache-releases-patch-for-critical-mod-http2-rce-d82384ec",
    "title": "Apache Releases Patch for Critical mod_http2 RCE",
    "summary": "Apache disclosed CVE-2026-137827, a critical mod_http2 flaw that permits remote code execution via host name lookups on HTTP Server versions up to 2.4.72. The flaw stems from improper host header validation, letting attackers inject code via crafted requests without authentication. Apache has issued a patch for all affected releases; administrators should apply the update immediately to eliminate the RCE risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/apache-security-advisory-av26-1255",
    "publishedAt": "2026-12-10T14:45:39.000Z",
    "cves": [
      "CVE-2026-137827"
    ],
    "additionalSources": [],
    "aliases": [
      "apache-releases-patch-for-critical-mod-http2-rce",
      "article-d82384ec",
      "d82384ec",
      "apache-releases-patch-for-critical-mod-http2-rce-5d2c7c"
    ]
  },
  {
    "slug": "linux-kernel-file-system-vulnerability-fixed-5bb5d669",
    "title": "Linux Kernel File System Vulnerability Fixed",
    "summary": "A Linux kernel vulnerability affecting the file systems infrastructure subsystem was identified, potentially allowing attackers to compromise affected systems. The advisory does not disclose a specific root-cause mechanism or CVE identifier, but the flaw could be triggered via malformed file system operations. Kernel maintainers have released a patch; administrators should apply the update promptly to mitigate the potential compromise.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9781-1",
    "publishedAt": "2026-12-10T14:43:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-file-system-vulnerability-fixed",
      "article-5bb5d669",
      "5bb5d669",
      "linux-kernel-file-system-vulnerability-fixed-7e2370"
    ]
  },
  {
    "slug": "linux-kernel-vulnerabilities-fixed-across-multiple-772bb86e",
    "title": "Linux Kernel Vulnerabilities Fixed Across Multiple Subsystems",
    "summary": "Linux kernel vulnerabilities, including CVE-2022-49385, CVE-2023-53285, CVE-2023-53331, CVE-2026-80844, and CVE-2026-99288, were found in drivers core, Ext4, Pstore, IPv4, and IPv6 subsystems, potentially allowing system compromise. Root-cause details are not disclosed, but the flaws could be triggered via malformed network packets or file system operations. Kernel maintainers released patches for all affected releases; administrators should apply updates promptly to mitigate risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9780-1",
    "publishedAt": "2026-12-10T14:43:43.000Z",
    "cves": [
      "CVE-2022-49385",
      "CVE-2023-53285",
      "CVE-2023-53331",
      "CVE-2026-80844",
      "CVE-2026-99288"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-vulnerabilities-fixed-across-multiple",
      "article-772bb86e",
      "772bb86e",
      "linux-kernel-vulnerabilities-fixed-across-multiple-7e2374",
      "linux-kernel-vulnerabilities-fixed-across-multiple-subsystem"
    ]
  },
  {
    "slug": "ubuntu-kernel-vulnerabilities-fixed-in-usn-9779-1-fe3406a6",
    "title": "Ubuntu Kernel Vulnerabilities Fixed in USN-9779-1",
    "summary": "Ubuntu Linux kernel vulnerabilities were discovered, affecting Bluetooth, network, VHOST, Xen, filesystem, IPv4/IPv6, SCTP subsystems. The flaws, including CVE-2026-64564, allow attackers to potentially compromise the system via privilege escalation or denial of service, though no active exploitation has been reported. Ubuntu released USN-9779-1 patching all affected subsystems; administrators should apply the update promptly to mitigate potential exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9779-1",
    "publishedAt": "2026-12-10T14:43:37.000Z",
    "cves": [
      "CVE-2026-64564"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-kernel-vulnerabilities-fixed-in-usn-9779-1",
      "article-fe3406a6",
      "fe3406a6",
      "ubuntu-kernel-vulnerabilities-fixed-in-usn-9779-1-7e23c6"
    ]
  },
  {
    "slug": "linux-kernel-patch-addresses-multiple-vulnerabilit-4c249787",
    "title": "Linux Kernel Patch Addresses Multiple Vulnerabilities",
    "summary": "Ubuntu Security Notices lists five kernel CVEs-CVE-2026-74469, CVE-2026-74580, CVE-2026-80844, CVE-2026-81000, CVE-2026-99288-affecting network drivers, Virtio Host, IPv4/IPv6, and SCTP subsystems. The vulnerabilities allow attackers to potentially gain elevated privileges or disrupt network services, though no active exploitation has been reported. Ubuntu recommends applying the kernel update immediately and verifying system integrity to prevent potential privilege escalation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9778-1",
    "publishedAt": "2026-12-10T14:43:29.000Z",
    "cves": [
      "CVE-2026-74469",
      "CVE-2026-74580",
      "CVE-2026-80844",
      "CVE-2026-81000",
      "CVE-2026-99288"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-patch-addresses-multiple-vulnerabilit",
      "article-4c249787",
      "4c249787",
      "linux-kernel-patch-addresses-multiple-vulnerabilit-7e23ca",
      "linux-kernel-patch-addresses-multiple-vulnerabilities"
    ]
  },
  {
    "slug": "gitlab-releases-patch-for-multiple-ce-ee-vulnerabi-2471a5a8",
    "title": "GitLab releases patch for multiple CE/EE vulnerabilities",
    "summary": "The Canadian Centre for Cyber Security issued a security advisory for GitLab Community Edition and Enterprise Edition versions prior to 19.6.3, 19.5.10, and 19.4.12. The advisory notes that these versions contain undisclosed vulnerabilities that could allow attackers to compromise the application or gain unauthorized access. GitLab recommends upgrading to patch releases 19.6.3, 19.5.10, or 19.4.12 to remediate the vulnerabilities.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1254",
    "publishedAt": "2026-12-10T14:36:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gitlab-releases-patch-for-multiple-ce-ee-vulnerabi",
      "article-2471a5a8",
      "2471a5a8",
      "gitlab-releases-patch-for-multiple-ce-ee-vulnerabi-4ddfa5",
      "gitlab-releases-patch-for-multiple-ce-ee-vulnerabilities"
    ]
  },
  {
    "slug": "linux-kernel-race-condition-enables-root-code-exec-f150c898",
    "title": "Linux Kernel Race Condition Enables Root Code Execution",
    "summary": "A race condition flaw in the Linux kernel, identified as CVE-2026-52910, permits arbitrary code execution with root privileges. The vulnerability exploits a timing error in kernel memory handling, enabling attackers to elevate privileges without authentication. CISA has added the flaw to its KEV list; vendors should apply the latest kernel patch or update to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/linux-kernel-flaw-targeted-in-llm-assisted-attacks-added-to-cisa-kev/",
    "publishedAt": "2026-12-10T14:28:05.000Z",
    "cves": [
      "CVE-2026-52910"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-race-condition-enables-root-code-exec",
      "article-f150c898",
      "f150c898",
      "linux-kernel-race-condition-enables-root-code-exec-16cfd7",
      "linux-kernel-race-condition-enables-root-code-execution"
    ]
  },
  {
    "slug": "rhsa-2026-112741-moderate-luksmeta-security-update-ca10f33f",
    "title": "RHSA-2026:112741: Moderate: luksmeta security update",
    "summary": "An update for luksmeta is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112741",
    "publishedAt": "2026-12-10T14:24:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112741-moderate-luksmeta-security-update",
      "article-ca10f33f",
      "ca10f33f",
      "rhsa-2026-112741-moderate-luksmeta-security-update-2eef88"
    ]
  },
  {
    "slug": "palo-alto-pan-os-vulnerabilities-exploited-in-wild-6c4ce499",
    "title": "Palo Alto PAN-OS Vulnerabilities Exploited in Wild",
    "summary": "Palo Alto Networks disclosed that PAN-OS and Prisma Access versions contain multiple vulnerabilities, including CVE-2026-0342, which is actively exploited in the wild. CVE-2026-0342 allows improper signature validation, while CVE-2026-0343 enables authenticated remote code execution through malformed packet handling. Administrators should apply the latest PAN-OS and Prisma Access patches or upgrade to supported releases to mitigate the vulnerabilities.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/palo-alto-networks-security-advisory-av26-1253",
    "publishedAt": "2026-12-10T14:21:45.000Z",
    "cves": [
      "CVE-2026-0342",
      "CVE-2026-0343"
    ],
    "additionalSources": [],
    "aliases": [
      "palo-alto-pan-os-vulnerabilities-exploited-in-wild",
      "article-6c4ce499",
      "6c4ce499",
      "palo-alto-pan-os-vulnerabilities-exploited-in-wild-6d3852"
    ]
  },
  {
    "slug": "nestl-confirms-data-breach-after-two-groups-claim-6774c9f7",
    "title": "Nestlé Confirms Data Breach After Two Groups Claim",
    "summary": "Nestlé confirmed a data breach after two cybercrime groups publicly claimed responsibility. The groups alleged they accessed employee, consumer, and partner data, though Nestlé provided no further details, and the breach remains unquantified. The company has not disclosed the breach scope or remedial actions, leaving the extent of exposure uncertain.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/nestle-data-breach-two-groups-claim-hack",
    "publishedAt": "2026-12-10T14:21:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestl-confirms-data-breach-after-two-groups-claim",
      "article-6774c9f7",
      "6774c9f7",
      "nestl-confirms-data-breach-after-two-groups-claim-46e8e2"
    ]
  },
  {
    "slug": "red-hat-issues-important-redis-security-update-c5644ba6",
    "title": "Red Hat Issues Important Redis Security Update",
    "summary": "Red Hat released an Important update for Redis on RHEL 9, fixing flaws that could allow unauthorized access or denial of service. The advisory cites CVSS base scores but no CVE IDs, indicating multiple undisclosed vulnerabilities. Red Hat recommends applying the update immediately and verifying deployment to ensure all affected components are patched.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112713",
    "publishedAt": "2026-12-10T14:11:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-redis-security-update",
      "article-c5644ba6",
      "c5644ba6",
      "red-hat-issues-important-redis-security-update-2eef88"
    ]
  },
  {
    "slug": "australian-grocery-chain-shuts-down-online-platfor-9051e20e",
    "title": "Australian Grocery Chain Shuts Down Online Platforms",
    "summary": "A major Australian grocery chain disabled its online platforms after a cyber incident that disrupted service availability. The incident’s scope remains unclear, but the CEO announced no timeframe for restoring systems, indicating a significant operational impact. Security teams should conduct a rapid forensic assessment, isolate affected services, and verify the integrity of critical infrastructure before re-launching.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/major-australian-grocery-chain-takes-down-online-platforms",
    "publishedAt": "2026-12-10T14:10:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "australian-grocery-chain-shuts-down-online-platfor",
      "article-9051e20e",
      "9051e20e",
      "australian-grocery-chain-shuts-down-online-platfor-e721de",
      "australian-grocery-chain-shuts-down-online-platforms"
    ]
  },
  {
    "slug": "nestl-breach-exposes-employee-consumer-partner-dat-b591e1d5",
    "title": "Nestlé Breach Exposes Employee, Consumer, Partner Data",
    "summary": "Nestlé confirmed that attackers breached its systems and accessed employee, consumer, and partner data, exposing sensitive personal information. The breach involved unauthorized access to internal databases, but the company has not disclosed the exact data categories or breach duration. Nestlé urged affected parties to monitor accounts, change credentials, and implemented additional security controls while investigating the incident.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/nestl-confirms-cyberattack-impacting-customer-partner-data/",
    "publishedAt": "2026-12-10T14:04:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestl-breach-exposes-employee-consumer-partner-dat",
      "article-b591e1d5",
      "b591e1d5",
      "nestl-breach-exposes-employee-consumer-partner-dat-416f32",
      "nestl-breach-exposes-employee-consumer-partner-data"
    ]
  },
  {
    "slug": "cloudflare-artifacts-ga-supports-40-million-repos-194fc24c",
    "title": "Cloudflare Artifacts GA Supports 40 Million Repos",
    "summary": "Cloudflare released Artifacts as generally available, now supporting over 40 million repositories after a rapid three-month scaling effort. The service uses a distributed storage layer and a new indexing engine to keep latency low while handling the expanded dataset. Users can access the free tier; Cloudflare advises monitoring usage and applying rate limits to avoid degradation.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/scaling-artifacts-to-40-million-repos/",
    "publishedAt": "2026-12-10T14:02:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-artifacts-ga-supports-40-million-repos",
      "article-194fc24c",
      "194fc24c",
      "cloudflare-artifacts-ga-supports-40-million-repos-61d4f7"
    ]
  },
  {
    "slug": "mass-exploitation-of-nemesiis-vulnerability-threat-a2d1543c",
    "title": "Mass Exploitation of NemesIIS Vulnerability Threatens ASP.NET Servers",
    "summary": "Mass exploitation of the NemesIIS flaw (CVE-2026-142748) has compromised over 2,200 ASP.NET servers worldwide. The flaw permits remote code execution and credential theft, enabling attackers to maintain footholds even after official patches. Microsoft urges immediate patching, monitoring for suspicious activity, and verification of configuration settings to ensure all updates are applied.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-under.html",
    "publishedAt": "2026-12-10T14:00:57.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/nemesiis-hackers-use-artex-ai-to-hunt.html"
      }
    ],
    "aliases": [
      "mass-exploitation-of-nemesiis-vulnerability-threat",
      "article-a2d1543c",
      "a2d1543c",
      "mass-exploitation-of-nemesiis-vulnerability-threat-36382d",
      "mass-exploitation-of-nemesiis-vulnerability-threatens-asp-ne"
    ]
  },
  {
    "slug": "malwarebytes-wins-pcmag-honors-and-perfect-av-test-73367dc7",
    "title": "Malwarebytes Wins PCMag Honors and Perfect AV-TEST Score",
    "summary": "Malwarebytes earned PCMag Editors' Choice recognition and five Readers' Choice wins in the latest PCMag reviews and tests. PCMag readers selected Malwarebytes as their favorite PC security suite for the second consecutive year, according to the announcement. Malwarebytes also achieved a perfect AV-TEST score, with the company directing readers to additional details from the latest reviews and tests.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/product/2026/12/malwarebytes-earns-pcmag-editors-choice-five-readers-choice-wins-and-a-perfect-av-test-score",
    "publishedAt": "2026-12-10T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "malwarebytes-wins-pcmag-honors-and-perfect-av-test",
      "article-73367dc7",
      "73367dc7",
      "malwarebytes-wins-pcmag-honors-and-perfect-av-test-344f4a",
      "malwarebytes-wins-pcmag-honors-and-perfect-av-test-score"
    ]
  },
  {
    "slug": "cloudflare-blocks-risky-cloud-api-calls-pre-deploy-a6707d0b",
    "title": "Cloudflare Blocks Risky Cloud API Calls Pre-Deployment",
    "summary": "Cloudflare introduced Cloud Workload Security to block risky AWS, Google Cloud, and Cloudflare API calls before cloud changes take effect. Most existing tools detect misconfigurations only after deployment, leaving live configurations exposed to policy violations and operational security risks during provisioning. Teams should integrate the pre-deployment policy check into cloud workflows to prevent misconfigurations before activation.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/introducing-cloud-workload-security/",
    "publishedAt": "2026-12-10T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-blocks-risky-cloud-api-calls-pre-deploy",
      "article-a6707d0b",
      "a6707d0b",
      "cloudflare-blocks-risky-cloud-api-calls-pre-deploy-37ec84",
      "cloudflare-blocks-risky-cloud-api-calls-pre-deployment"
    ]
  },
  {
    "slug": "huntress-launches-deepfake-awareness-training-gene-7632d9b3",
    "title": "Huntress Launches Deepfake Awareness Training Generator",
    "summary": "Huntress introduced deepfake awareness training through its Managed SAT Deepfake Episode Generator for employee impersonation recognition practice. The capability lets employees safely practice spotting deepfake impersonation attempts in a controlled training environment without exposure to live attacker campaigns. Organizations should deploy the generator within Managed SAT programs to build employee detection skills against synthetic impersonation.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/deepfake-awareness-training-episode-generator",
    "publishedAt": "2026-12-10T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "huntress-launches-deepfake-awareness-training-gene",
      "article-7632d9b3",
      "7632d9b3",
      "huntress-launches-deepfake-awareness-training-gene-a324d9",
      "huntress-launches-deepfake-awareness-training-generator"
    ]
  },
  {
    "slug": "gta-vi-launch-fuels-surge-of-fake-pc-malware-90d6a845",
    "title": "GTA VI Launch Fuels Surge of Fake PC Malware",
    "summary": "GTA VI’s console-only release has spurred threat actors to push counterfeit PC installers and emulators on GitHub that embed malware. These binaries masquerade as legitimate game files, enabling credential theft, ransomware, or persistence once run. Users should avoid unverified downloads, verify file hashes, and enforce application whitelisting to mitigate execution.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/gta-vi-malware",
    "publishedAt": "2026-12-10T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gta-vi-launch-fuels-surge-of-fake-pc-malware",
      "article-90d6a845",
      "90d6a845",
      "gta-vi-launch-fuels-surge-of-fake-pc-malware-174459"
    ]
  },
  {
    "slug": "bitgo-launches-managed-security-for-digital-asset-135dd4ab",
    "title": "BitGo Launches Managed Security for Digital Asset Code Reviews",
    "summary": "BitGo launched Managed Security, providing code reviews and penetration testing for digital asset platforms to uncover and prioritize vulnerabilities. The service addresses AI-driven vulnerability discovery and quantum computing concerns, positioning BitGo as a proactive security partner. Clients can use Managed Security to assess codebases, infrastructure, and receive remediation guidance tailored to their digital asset operations.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/bitgo-managed-security/",
    "publishedAt": "2026-12-10T13:56:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "bitgo-launches-managed-security-for-digital-asset",
      "article-135dd4ab",
      "135dd4ab",
      "bitgo-launches-managed-security-for-digital-asset-711f7f",
      "bitgo-launches-managed-security-for-digital-asset-code-revie"
    ]
  },
  {
    "slug": "rhsa-2026-112727-moderate-rpm-security-update-fc8dfa32",
    "title": "RHSA-2026:112727: Moderate: rpm security update",
    "summary": "An update for rpm is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112727",
    "publishedAt": "2026-12-10T13:43:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112727-moderate-rpm-security-update",
      "article-fc8dfa32",
      "fc8dfa32",
      "rhsa-2026-112727-moderate-rpm-security-update-2eef88"
    ]
  },
  {
    "slug": "how-soc-teams-can-go-from-phishing-alert-to-verdic-51062cda",
    "title": "How SOC Teams Can Go from Phishing Alert to Verdict Faster in Microsoft Defender",
    "summary": "A link that looks like a routine document share triggers an alert in Microsoft Defender. Tier 1 needs to find out where it leads and who might have reached the page. That can mean submitting the link in a separate sandbox, then copying the findings back into Defender.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/how-soc-teams-can-go-from-phishing-alert-to-verdict-faster-in-microsoft-defender/",
    "publishedAt": "2026-12-10T13:39:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "how-soc-teams-can-go-from-phishing-alert-to-verdic",
      "article-51062cda",
      "51062cda",
      "how-soc-teams-can-go-from-phishing-alert-to-verdic-15ebc7",
      "how-soc-teams-can-go-from-phishing-alert-to-verdict-faster-i"
    ]
  },
  {
    "slug": "itrs-adds-conversational-investigation-to-agentic-d9e496ab",
    "title": "ITRS Adds Conversational Investigation to Agentic SRE",
    "summary": "ITRS expanded Agentic SRE with Insights, enabling teams to question live telemetry in plain language through conversational incident investigation. ITRS also released an MCP server integrating Agentic SRE into AI tools, building on Root Cause Analysis and Product Support introduced in March 2026. Both Insights and the MCP server are available in beta for evaluation by operations teams.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/itrs-agentic-sre-insights/",
    "publishedAt": "2026-12-10T13:39:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "itrs-adds-conversational-investigation-to-agentic",
      "article-d9e496ab",
      "d9e496ab",
      "itrs-adds-conversational-investigation-to-agentic-4029df",
      "itrs-adds-conversational-investigation-to-agentic-sre"
    ]
  },
  {
    "slug": "cloudflare-withdraws-1-1-1-1-dns-service-from-belg-2f2f7e62",
    "title": "Cloudflare Withdraws 1.1.1.1 DNS Service from Belgium Amid Court Order",
    "summary": "Cloudflare has withdrawn its 1.1.1.1 public DNS resolver from Belgium, ending service for all Belgium-geolocated IP addresses. The move follows a court order and regulatory compliance requirements that mandate blocking DNS queries for copyright-infringing domains. Affected users and businesses must migrate to alternative DNS resolvers or configure fallback mechanisms before the cutoff date to maintain connectivity.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cloudflare-1-1-1-1-dns-stop-working/",
    "publishedAt": "2026-12-10T13:36:29.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/cloudflare-to-stop-its-1111-dns-service-in-belgium-on-january-2/"
      }
    ],
    "aliases": [
      "cloudflare-withdraws-1-1-1-1-dns-service-from-belg",
      "article-2f2f7e62",
      "2f2f7e62",
      "cloudflare-withdraws-1-1-1-1-dns-service-from-belg-1eef17",
      "cloudflare-withdraws-1-1-1-1-dns-service-from-belgium-amid-c"
    ]
  },
  {
    "slug": "nvidia-tegra-kernel-vulnerabilities-fixed-in-usn-9-d268ddfc",
    "title": "NVIDIA Tegra Kernel Vulnerabilities Fixed in USN-9776-1",
    "summary": "The Linux kernel for NVIDIA Tegra devices contains multiple flaws, including CVE-2025-38734 and CVE-2026-99312, that could allow attackers to compromise the system. The vulnerabilities affect the x86 architecture and SMC socket subsystems, exploiting memory corruption and privilege escalation paths. Ubuntu Security Notices recommends applying the latest kernel update to patch the affected subsystems and mitigate potential exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9776-1",
    "publishedAt": "2026-12-10T13:34:25.000Z",
    "cves": [
      "CVE-2025-38734",
      "CVE-2026-99312"
    ],
    "additionalSources": [],
    "aliases": [
      "nvidia-tegra-kernel-vulnerabilities-fixed-in-usn-9",
      "article-d268ddfc",
      "d268ddfc",
      "nvidia-tegra-kernel-vulnerabilities-fixed-in-usn-9-7e23d2",
      "nvidia-tegra-kernel-vulnerabilities-fixed-in-usn-9776-1"
    ]
  },
  {
    "slug": "kernel-update-fixes-nvidia-related-vulnerabilities-9c59a532",
    "title": "Kernel Update Fixes NVIDIA-Related Vulnerabilities",
    "summary": "Ubuntu Security Notices reports four kernel CVEs-CVE-2024-53224, CVE-2025-38734, CVE-2025-39859, CVE-2026-99312-impacting x86 architecture, InfiniBand drivers, PTP clock, and SMC sockets. These flaws could allow attackers to gain elevated privileges or disrupt kernel operations, yet no confirmed exploitation has been observed. Users should install the updated kernel promptly and monitor for any anomalous kernel behavior to mitigate risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9774-1",
    "publishedAt": "2026-12-10T13:33:59.000Z",
    "cves": [
      "CVE-2024-53224",
      "CVE-2025-38734",
      "CVE-2025-39859",
      "CVE-2026-99312"
    ],
    "additionalSources": [],
    "aliases": [
      "kernel-update-fixes-nvidia-related-vulnerabilities",
      "article-9c59a532",
      "9c59a532",
      "kernel-update-fixes-nvidia-related-vulnerabilities-7e23d9"
    ]
  },
  {
    "slug": "nvidia-tegra-igx-kernel-vulnerability-addressed-c013eec2",
    "title": "NVIDIA Tegra IGX Kernel Vulnerability Addressed",
    "summary": "A security flaw in the Linux kernel for NVIDIA Tegra IGX devices could enable attackers to compromise the system. The vulnerability affects the x86 architecture subsystem, potentially allowing privilege escalation through improper memory handling. Ubuntu Security Notices advises installing the latest kernel patch to correct the flaw and prevent exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9775-1",
    "publishedAt": "2026-12-10T13:33:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nvidia-tegra-igx-kernel-vulnerability-addressed",
      "article-c013eec2",
      "c013eec2",
      "nvidia-tegra-igx-kernel-vulnerability-addressed-7e23d5"
    ]
  },
  {
    "slug": "linux-kernel-vulnerabilities-in-azure-cvm-patched-7cabfdc9",
    "title": "Linux kernel vulnerabilities in Azure CVM patched",
    "summary": "Ubuntu Security Notices released a patch for Linux kernel vulnerabilities affecting Azure Cloud Virtual Machines. The flaws involve x86, InfiniBand, network, NVME, PTP, IPv4/IPv6, and SMC socket subsystems, with CVE-2024-53224, CVE-2025-38734, CVE-2025-39859, CVE-2026-53009, CVE-2026-64320, CVE-2026-99288, and CVE-2026-99312, potentially enabling remote compromise. Ubuntu recommends applying the kernel update immediately; users should install the latest kernel package to mitigate the vulnerabilities.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9773-1",
    "publishedAt": "2026-12-10T13:33:59.000Z",
    "cves": [
      "CVE-2024-53224",
      "CVE-2025-38734",
      "CVE-2025-39859",
      "CVE-2026-53009",
      "CVE-2026-64320",
      "CVE-2026-99288",
      "CVE-2026-99312"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-vulnerabilities-in-azure-cvm-patched",
      "article-7cabfdc9",
      "7cabfdc9",
      "linux-kernel-vulnerabilities-in-azure-cvm-patched-7e23dd"
    ]
  },
  {
    "slug": "ubuntu-addresses-multiple-linux-kernel-vulnerabili-7c2a2dc0",
    "title": "Ubuntu Addresses Multiple Linux Kernel Vulnerabilities",
    "summary": "Canonical issued Ubuntu Security Notice USN-9765-1 addressing security vulnerabilities in the Linux kernel across multiple subsystems and hardware architectures. Flaws in memory management, overlay file systems, cryptographic APIs, and device drivers could allow attackers to compromise affected systems. Administrators running affected Ubuntu installations must apply the updated kernel packages to resolve these security issues.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9765-1",
    "publishedAt": "2026-12-10T13:33:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ubuntu-addresses-multiple-linux-kernel-vulnerabili",
      "article-7c2a2dc0",
      "7c2a2dc0",
      "ubuntu-addresses-multiple-linux-kernel-vulnerabili-7e244a",
      "ubuntu-addresses-multiple-linux-kernel-vulnerabilities"
    ]
  },
  {
    "slug": "hashicorp-hcp-terraform-breach-disrupts-service-ex-af99a972",
    "title": "HashiCorp HCP Terraform Breach Disrupts Service, Exposes Customer Data",
    "summary": "HashiCorp’s HCP Terraform SaaS platform suffered an unauthorized intrusion that exposed customer data and disrupted service availability. The attack leveraged a privileged access flaw, allowing attackers to tamper with build pipelines and potentially exfiltrate credentials. HashiCorp has suspended the service, issued incident alerts, and is conducting forensic analysis while urging customers to rotate credentials and monitor updates.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/hashicorp-hcp-terraform-breach-service-suspended/",
    "publishedAt": "2026-12-10T13:32:38.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html"
      }
    ],
    "aliases": [
      "hashicorp-hcp-terraform-breach-disrupts-service-ex",
      "article-af99a972",
      "af99a972",
      "hashicorp-hcp-terraform-breach-disrupts-service-ex-61444f",
      "hashicorp-hcp-terraform-breach-disrupts-service-exposes-cust"
    ]
  },
  {
    "slug": "cisco-email-gateway-flaw-enables-root-access-witho-461d8ff9",
    "title": "Cisco Email Gateway Flaw Enables Root Access Without Login",
    "summary": "Cisco confirmed attackers are exploiting CVE-2026-131530 in Cisco Secure Email Gateway, enabling unauthenticated root-level command execution without requiring a login. The flaw allows arbitrary code execution on the gateway’s underlying operating system, potentially compromising all inbound and outbound email traffic. Cisco recommends applying the Anti-Spam engine update immediately, verifying the patch, and monitoring for suspicious activity to mitigate exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cisco-email-gateway-flaw-exploited/",
    "publishedAt": "2026-12-10T13:30:25.000Z",
    "cves": [
      "CVE-2026-131530"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-email-gateway-flaw-enables-root-access-witho",
      "article-461d8ff9",
      "461d8ff9",
      "cisco-email-gateway-flaw-enables-root-access-witho-1b770d",
      "cisco-email-gateway-flaw-enables-root-access-without-login"
    ]
  },
  {
    "slug": "international-operation-dismantles-chaos-ransomwar-e70fb095",
    "title": "International Operation Dismantles Chaos Ransomware Infrastructure and Arrests Four",
    "summary": "An international law enforcement operation targeted the Chaos ransomware network in a joint action. German police dismantled the group's operational infrastructure while Ukrainian cyber police arrested four suspected network members. The coordinated disruption successfully halted the gang's extortion activities, though security teams should continue monitoring for related indicators of compromise.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/germany-ransomware-blacksuit-chaos",
    "publishedAt": "2026-12-10T13:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "international-operation-dismantles-chaos-ransomwar",
      "article-e70fb095",
      "e70fb095",
      "international-operation-dismantles-chaos-ransomwar-35fa00",
      "international-operation-dismantles-chaos-ransomware-infrastr"
    ]
  },
  {
    "slug": "gchq-recruitment-target-dropped-third-year-94b71790",
    "title": "GCHQ Recruitment Target Dropped Third Year",
    "summary": "British intelligence agency GCHQ has reduced its recruitment target for the third consecutive year, citing staffing challenges, according to Intelligence and Security Committee reports. The findings highlight ongoing recruitment difficulties that could impact operational readiness and the agency’s ability to meet national security objectives. No technical fix is required; the agency continues to pursue recruitment strategies to address the shortfall.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/gchq-recruitment-problem-getting-worse",
    "publishedAt": "2026-12-10T13:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gchq-recruitment-target-dropped-third-year",
      "article-94b71790",
      "94b71790",
      "gchq-recruitment-target-dropped-third-year-20b4a8"
    ]
  },
  {
    "slug": "wiz-dev-companion-enhances-ai-coding-security-c1204cb1",
    "title": "Wiz Dev Companion Enhances AI Coding Security",
    "summary": "Wiz launched Dev Companion, a preview tool embedding security checks into AI coding agents like Claude Code, Cursor, Copilot, and Codex. The companion scans code as the agent writes it, flagging vulnerabilities before they reach the repository, cutting insecure code injection. Users enable the preview in agent settings and review flagged items in real time, with Wiz offering remediation guidance.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/introducing-wiz-dev-companion",
    "publishedAt": "2026-12-10T13:29:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-dev-companion-enhances-ai-coding-security",
      "article-c1204cb1",
      "c1204cb1",
      "wiz-dev-companion-enhances-ai-coding-security-f54dd0"
    ]
  },
  {
    "slug": "nestle-breach-exposes-employee-and-consumer-data-c669ad76",
    "title": "Nestle Breach Exposes Employee and Consumer Data",
    "summary": "Nestle announced that attackers accessed employee and consumer data, prompting notifications to affected individuals and authorities. The breach involved unauthorized exploitation of internal systems, though the specific vulnerability or vector remains undisclosed, potentially compromising personal information and corporate records. Nestle is conducting a full investigation, enhancing security controls, and advising affected parties to monitor for identity misuse.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/nestle-confirms-hackers-accessed-employee-and-consumer-data/",
    "publishedAt": "2026-12-10T13:25:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nestle-breach-exposes-employee-and-consumer-data",
      "article-c669ad76",
      "c669ad76",
      "nestle-breach-exposes-employee-and-consumer-data-c19391"
    ]
  },
  {
    "slug": "lawfulrat-mac-malware-hijacks-accounts-redirects-c-02b7723c",
    "title": "LawfulRAT Mac Malware Hijacks Accounts, Redirects Crypto",
    "summary": "A new Mac malware, LawfulRAT, masquerades as a TradingView installer and targets macOS users by hijacking signed-in accounts. The RAT exploits legitimate application trust to gain persistent access, enabling attackers to redirect cryptocurrency payments without user awareness. Users should verify installer authenticity, update macOS to the latest security patches, and monitor for unauthorized wallet activity.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/threat-intel/2026/12/new-mac-malware-hides-your-browser-from-you-while-hackers-use-it",
    "publishedAt": "2026-12-10T13:00:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lawfulrat-mac-malware-hijacks-accounts-redirects-c",
      "article-02b7723c",
      "02b7723c",
      "lawfulrat-mac-malware-hijacks-accounts-redirects-c-182921",
      "lawfulrat-mac-malware-hijacks-accounts-redirects-crypto"
    ]
  },
  {
    "slug": "ai-attacks-disrupt-17-state-unemployment-systems-f4492b14",
    "title": "AI Attacks Disrupt 17 State Unemployment Systems",
    "summary": "AI-driven attacks disrupted unemployment systems in at least 17 U.S. states and shut down seven state portals. The incidents used advanced AI tools to identify and exploit web application weaknesses, causing denial-of-service outages but no data exfiltration. State agencies should review security controls, apply vendor patches, and monitor traffic for anomalous AI-generated requests to prevent future disruptions.",
    "category": "General",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/ai-attacks-hit-at-least-17-states-unemployment-systems-and-7-take-portals-offline-ap-source-says/",
    "publishedAt": "2026-12-10T12:29:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-attacks-disrupt-17-state-unemployment-systems",
      "article-f4492b14",
      "f4492b14",
      "ai-attacks-disrupt-17-state-unemployment-systems-16fd19"
    ]
  },
  {
    "slug": "nemesiis-exploits-target-iis-steal-persistent-keys-9a257875",
    "title": "NemesIIS Exploits Target IIS, Steal Persistent Keys",
    "summary": "Attackers leveraged NemesIIS (CVE-2026-142748) to target internet-facing IIS servers, chaining three logic flaws for remote code execution. The exploit enables extraction of machine keys and other secrets that remain usable after patching, posing a long-term credential compromise risk. Microsoft has released ASP.NET fixes; administrators should apply the latest IIS updates and monitor for unauthorized key access.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/nemesiis-cve-2026-142748-exploitation/",
    "publishedAt": "2026-12-10T12:24:19.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-exploits-target-iis-steal-persistent-keys",
      "article-9a257875",
      "9a257875",
      "nemesiis-exploits-target-iis-steal-persistent-keys-2e42e7"
    ]
  },
  {
    "slug": "rhsa-2026-112623-important-net-11-0-security-bug-f-d071b17b",
    "title": "RHSA-2026:112623: Important: .NET 11.0 security, bug fix, and enhancement update",
    "summary": "An update for .NET 11.0 is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112623",
    "publishedAt": "2026-12-10T12:20:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112623-important-net-11-0-security-bug-f",
      "article-d071b17b",
      "d071b17b",
      "rhsa-2026-112623-important-net-11-0-security-bug-f-2eef84",
      "rhsa-2026-112623-important-net-11-0-security-bug-fix-and-enh"
    ]
  },
  {
    "slug": "chatgpt-and-codex-web-outages-persist-8b825c61",
    "title": "ChatGPT and Codex Web Outages Persist",
    "summary": "OpenAI’s ChatGPT web interface and Codex Web are experiencing elevated errors, preventing users from loading conversations and accessing Projects, GPTs, and other features. The outages appear to result from unspecified backend issues rather than a disclosed vulnerability, causing service disruption for developers and general users. OpenAI is deploying a fix and monitoring the situation, advising users to wait for resolution.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/artificial-intelligence/chatgpt-web-and-codex-are-experiencing-outages-openai-is-rolling-out-a-fix/",
    "publishedAt": "2026-12-10T12:15:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chatgpt-and-codex-web-outages-persist",
      "article-8b825c61",
      "8b825c61",
      "chatgpt-and-codex-web-outages-persist-66e36a"
    ]
  },
  {
    "slug": "turntag-malware-hits-hundreds-of-plcs-worldwide-8bd11d7d",
    "title": "Turntag Malware Hits Hundreds of PLCs Worldwide",
    "summary": "The Turntag malware, the tenth known industrial control system threat, infected over 2,000 PLCs across multiple sectors in a recent campaign. The strain exploits firmware update mechanisms and remote command interfaces to gain persistence and exfiltrate configuration data, potentially disrupting critical processes. Operators should isolate affected devices, apply vendor firmware patches, and monitor for anomalous command traffic.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/10th-known-ics-malware-turntag-hit-hundreds-of-plcs/",
    "publishedAt": "2026-12-10T12:14:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "turntag-malware-hits-hundreds-of-plcs-worldwide",
      "article-8bd11d7d",
      "8bd11d7d",
      "turntag-malware-hits-hundreds-of-plcs-worldwide-264fc2"
    ]
  },
  {
    "slug": "character-ai-plans-to-sell-chat-transcripts-b4b13166",
    "title": "Character.ai Plans to Sell Chat Transcripts",
    "summary": "Character.ai, now in bankruptcy proceedings, intends to sell millions of chat transcripts, prompting a coalition of state attorneys general to file a lawsuit to block the sale. The proposed transaction raises privacy concerns over personal data, though no breach or vulnerability has been reported. Legal action is underway, and the sale remains contested pending court rulings.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/character-ai-wants-to-sell-its-personal-data.html",
    "publishedAt": "2026-12-10T12:03:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "character-ai-plans-to-sell-chat-transcripts",
      "article-b4b13166",
      "b4b13166",
      "character-ai-plans-to-sell-chat-transcripts-75705f"
    ]
  },
  {
    "slug": "rhsa-2026-112638-important-json-glib-security-upda-a9b26d66",
    "title": "RHSA-2026:112638: Important: json-glib security update",
    "summary": "An update for json-glib is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112638",
    "publishedAt": "2026-12-10T12:03:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112638-important-json-glib-security-upda",
      "article-a9b26d66",
      "a9b26d66",
      "rhsa-2026-112638-important-json-glib-security-upda-2eef85",
      "rhsa-2026-112638-important-json-glib-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-112631-moderate-gstreamer1-plugins-bad-f-eadc64cb",
    "title": "RHSA-2026:112631: Moderate: gstreamer1-plugins-bad-free security update",
    "summary": "An update for gstreamer1-plugins-bad-free is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112631",
    "publishedAt": "2026-12-10T12:02:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112631-moderate-gstreamer1-plugins-bad-f",
      "article-eadc64cb",
      "eadc64cb",
      "rhsa-2026-112631-moderate-gstreamer1-plugins-bad-f-2eef85",
      "rhsa-2026-112631-moderate-gstreamer1-plugins-bad-free-securi"
    ]
  },
  {
    "slug": "rhsa-2026-112649-important-python-botocore-update-e8512527",
    "title": "RHSA-2026:112649: Important: python-botocore update",
    "summary": "An update for python-botocore is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112649",
    "publishedAt": "2026-12-10T12:02:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112649-important-python-botocore-update",
      "article-e8512527",
      "e8512527",
      "rhsa-2026-112649-important-python-botocore-update-2eef85"
    ]
  },
  {
    "slug": "critical-impacting-asp-net-and-net-framework-requi-4d0dab45",
    "title": "Critical . Impacting ASP.NET and .NET Framework Require Immediate Patching",
    "summary": "Update December 11, 2026 : CISA has updated this Alert to include CVE-2026-105519 and reflect its addition to the Known Exploited Vulnerabilities (KEV) Catalog on Dec. 10, 2026. The vulnerability, CVE-2026-142748, is present in the following .NET Framework versions, depending on the underlying Windows release: .NET Framework 3.5, 4.6.2, 4.7, 4.7.1, 4.7.2, 4.8, and 4.8.1.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerabilities-impacting-aspnet-and-net-framework-require-immediate-patching",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-105519",
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "critical-impacting-asp-net-and-net-framework-requi",
      "article-4d0dab45",
      "4d0dab45",
      "critical-impacting-asp-net-and-net-framework-requi-22e3f9",
      "critical-impacting-asp-net-and-net-framework-require-immedia"
    ]
  },
  {
    "slug": "cirrus-link-mqtt-engine-denial-of-service-vulnerab-d506d892",
    "title": "Cirrus Link MQTT Engine Denial-of-Service Vulnerability",
    "summary": "Cirrus Link Solutions’ MQTT Engine module for Inductive Automation Ignition contains a denial-of-service flaw (CVE-2026-129747) that lets attackers crash affected versions. The bug stems from improper handling of empty or hard-coded passwords in configuration files, yielding a CVSS v3 score of 9.8 and critical impact. CISA advises applying vendor patches and enforcing password policies to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-01",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-129747"
    ],
    "additionalSources": [],
    "aliases": [
      "cirrus-link-mqtt-engine-denial-of-service-vulnerab",
      "article-d506d892",
      "d506d892",
      "cirrus-link-mqtt-engine-denial-of-service-vulnerab-41915b",
      "cirrus-link-mqtt-engine-denial-of-service-vulnerability"
    ]
  },
  {
    "slug": "cyberpower-ppbe-arbitrary-code-upload-vulnerabilit-d67c2921",
    "title": "CyberPower PPBE Arbitrary Code Upload Vulnerability",
    "summary": "CyberPower PowerPanel Business Edition 4.12.4 includes CVE-2026-120992 and CVE-2026-123004, permitting attackers to upload dangerous files and run arbitrary code. The vulnerabilities stem from an unrestricted file upload feature and insufficient path traversal validation, scoring CVSS v3 9.1 for local code execution. Apply the vendor patch or upgrade to a newer PPBE release to close the upload flaw.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-02",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-120992",
      "CVE-2026-123004"
    ],
    "additionalSources": [],
    "aliases": [
      "cyberpower-ppbe-arbitrary-code-upload-vulnerabilit",
      "article-d67c2921",
      "d67c2921",
      "cyberpower-ppbe-arbitrary-code-upload-vulnerabilit-41915b",
      "cyberpower-ppbe-arbitrary-code-upload-vulnerability"
    ]
  },
  {
    "slug": "cisa-adds-four-known-exploited-vulnerabilities-to-dec51ff9",
    "title": "CISA Adds Four Known Exploited Vulnerabilities to Catalog",
    "summary": "BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. Aware of an exploited vulnerability not currently listed in the KEV Catalog?. The vulnerabilities are tracked as CVE-2026-0342, CVE-2026-105519, CVE-2026-136858.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/10/cisa-adds-four-known-exploited-vulnerabilities-catalog",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-0342",
      "CVE-2026-105519",
      "CVE-2026-136858",
      "CVE-2026-147577"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-four-known-exploited-vulnerabilities-to",
      "article-dec51ff9",
      "dec51ff9",
      "cisa-adds-four-known-exploited-vulnerabilities-to-4d0efe",
      "cisa-adds-four-known-exploited-vulnerabilities-to-catalog"
    ]
  },
  {
    "slug": "s2opc-discovery-server-vulnerability-allows-unauth-36748770",
    "title": "S2OPC Discovery Server Vulnerability Allows Unauthenticated Entry Forgery",
    "summary": "Systerel S2OPC versions 1.0.0 and above expose a flaw that lets unauthenticated clients forge discovery entries when the server runs as a Discovery Server. CVE-2026-142466 permits RegisterServer2 calls on SecurityPolicy None channels, bypassing ServerUri validation and enabling attackers to inject unauthorized entries. Systerel recommends updating to S2OPC 1.7.4; administrators should apply the vendor patch to prevent unauthorized discovery manipulation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-06",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-142466"
    ],
    "additionalSources": [],
    "aliases": [
      "s2opc-discovery-server-vulnerability-allows-unauth",
      "article-36748770",
      "36748770",
      "s2opc-discovery-server-vulnerability-allows-unauth-41915b",
      "s2opc-discovery-server-vulnerability-allows-unauthenticated-"
    ]
  },
  {
    "slug": "skyview-hdx-efis-vulnerability-enables-unauthentic-7b21d7cb",
    "title": "SkyView HDX EFIS Vulnerability Enables Unauthenticated Root Commands",
    "summary": "Dynon SkyView HDX EFIS SV-HDX1100 and SV-HDX800 have a flaw that lets unauthenticated local callers run arbitrary root commands. CVE-2026-126927 exposes a privileged command service without authentication, enabling local attackers to compromise confidentiality, integrity, and availability. Dynon recommends updating to the latest firmware; operators should apply the vendor patch to eliminate the unauthenticated command execution risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-03",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-126927"
    ],
    "additionalSources": [],
    "aliases": [
      "skyview-hdx-efis-vulnerability-enables-unauthentic",
      "article-7b21d7cb",
      "7b21d7cb",
      "skyview-hdx-efis-vulnerability-enables-unauthentic-41915b",
      "skyview-hdx-efis-vulnerability-enables-unauthenticated-root-"
    ]
  },
  {
    "slug": "mindray-te5-te7-te7-max-ultrasound-machines-51858a9f",
    "title": "Mindray TE5, TE7, TE7 Max Ultrasound Machines",
    "summary": "View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to utilize an insecure update mechanism, obtain sensitive information, and use hard-coded credentials. Expand All + CVE-2026-130825 The Mindray TE5, TE7, and TE7 Max includes a legacy insecure update mechanism.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-344-01",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-130825",
      "CVE-2026-130826",
      "CVE-2026-130827"
    ],
    "additionalSources": [],
    "aliases": [
      "mindray-te5-te7-te7-max-ultrasound-machines",
      "article-51858a9f",
      "51858a9f",
      "mindray-te5-te7-te7-max-ultrasound-machines-4b3b02"
    ]
  },
  {
    "slug": "sungrow-logger1000a-4d0478f6",
    "title": "Sungrow Logger1000A",
    "summary": "The following versions of Sungrow Logger1000A are affected: Logger1000A CVSS Vendor Equipment v3 9.9 Sungrow Logger1000A 4 . Expand All + CVE-2026-125935 In Sungrow Logger1000A, an attacker with access to affected management interfaces may be able to authenticate using publicly known credentials and gain unauthorized access to the device.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-04",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-125935",
      "CVE-2026-125936",
      "CVE-2026-125937",
      "CVE-2026-125938"
    ],
    "additionalSources": [],
    "aliases": [
      "sungrow-logger1000a",
      "article-4d0478f6",
      "4d0478f6",
      "sungrow-logger1000a-41915b"
    ]
  },
  {
    "slug": "sunhillo-sureline-vulnerabilities-enable-unauthent-c7256cdf",
    "title": "Sunhillo Sureline Vulnerabilities Enable Unauthenticated RCE",
    "summary": "Sunhillo Sureline devices are affected by CVE-2026-105819, enabling unauthenticated access and arbitrary command execution. The flaw uses hard-coded credentials, path traversal, OS command injection, cookie bypass, and command injection, with a CVSS 9.8 score, allowing data exfiltration and compromise of critical transportation systems. CISA urges immediate patching of affected firmware and disabling default credentials to mitigate exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-344-05",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-105819"
    ],
    "additionalSources": [],
    "aliases": [
      "sunhillo-sureline-vulnerabilities-enable-unauthent",
      "article-c7256cdf",
      "c7256cdf",
      "sunhillo-sureline-vulnerabilities-enable-unauthent-41915b",
      "sunhillo-sureline-vulnerabilities-enable-unauthenticated-rce"
    ]
  },
  {
    "slug": "asp-net-code-injection-vulnerability-enables-unaut-3de5abc9",
    "title": "ASP.NET Code Injection Vulnerability Enables Unauthenticated RCE",
    "summary": "Microsoft ASP.NET on IIS is vulnerable to CVE-2026-142748, a code-injection flaw enabling unauthenticated remote code execution via crafted HTTP requests. The flaw, dubbed ‘NemesIIS’, allows attackers to steal data, disrupt services, and compromise .NET Framework 3.5-4.8.1 without credentials. Microsoft has issued patches; organizations should update .NET Framework immediately and verify affected installations per CISA guidance.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/10/critical-vulnerability-impacting-aspnet-and-net-framework-requires-immediate-patching",
    "publishedAt": "2026-12-10T12:00:00.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "asp-net-code-injection-vulnerability-enables-unaut",
      "article-3de5abc9",
      "3de5abc9",
      "asp-net-code-injection-vulnerability-enables-unaut-322ad0",
      "asp-net-code-injection-vulnerability-enables-unauthenticated"
    ]
  },
  {
    "slug": "red-hat-releases-kernel-security-update-for-rhel-8-e83c48b3",
    "title": "Red Hat releases kernel security update for RHEL 8.4",
    "summary": "Red Hat issued a kernel security update for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Extended Update Support Long-Life Add-On. The update addresses multiple kernel vulnerabilities, each assigned a CVSS base score, and is rated as Important by Red Hat Product Security. Customers should apply the kernel update promptly to mitigate the identified security risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112703",
    "publishedAt": "2026-12-10T11:59:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-kernel-security-update-for-rhel-8",
      "article-e83c48b3",
      "e83c48b3",
      "red-hat-releases-kernel-security-update-for-rhel-8-2eef88",
      "red-hat-releases-kernel-security-update-for-rhel-8-4"
    ]
  },
  {
    "slug": "red-hat-issues-openshift-4-15-72-security-update-d338428b",
    "title": "Red Hat Issues OpenShift 4.15.72 Security Update",
    "summary": "Red Hat released OpenShift Container Platform 4.15.72, fixing bugs and adding enhancements, including a security update for version 4.15. The update addresses multiple vulnerabilities, each with a CVSS base score listed via CVE links, and is rated Important by Red Hat Product Security. Apply the 4.15.72 packages and images to secure the platform against the identified flaws.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106665",
    "publishedAt": "2026-12-10T11:44:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-openshift-4-15-72-security-update",
      "article-d338428b",
      "d338428b",
      "red-hat-issues-openshift-4-15-72-security-update-2ee33f"
    ]
  },
  {
    "slug": "red-hat-issues-openshift-4-13-74-security-update-ff38ae1f",
    "title": "Red Hat Issues OpenShift 4.13.74 Security Update",
    "summary": "Red Hat released OpenShift Container Platform 4.13.74, correcting bugs and adding enhancements, including a security update for version 4.13. The update mitigates multiple vulnerabilities, each with a CVSS base score available via CVE links, and is rated Important by Red Hat Product Security. Deploy the 4.13.74 packages and images to protect the platform from the identified flaws.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106683",
    "publishedAt": "2026-12-10T11:44:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-openshift-4-13-74-security-update",
      "article-ff38ae1f",
      "ff38ae1f",
      "red-hat-issues-openshift-4-13-74-security-update-2ee33f"
    ]
  },
  {
    "slug": "rhsa-2026-112639-important-json-glib-security-upda-3b89e852",
    "title": "RHSA-2026:112639: Important: json-glib security update",
    "summary": "An update for json-glib is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112639",
    "publishedAt": "2026-12-10T11:38:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112639-important-json-glib-security-upda",
      "article-3b89e852",
      "3b89e852",
      "rhsa-2026-112639-important-json-glib-security-upda-2eef85",
      "rhsa-2026-112639-important-json-glib-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-112620-important-net-10-0-security-bug-f-44349f96",
    "title": "RHSA-2026:112620: Important: .NET 10.0 security, bug fix, and enhancement update",
    "summary": "An update for .NET 10.0 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112620",
    "publishedAt": "2026-12-10T11:36:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112620-important-net-10-0-security-bug-f",
      "article-44349f96",
      "44349f96",
      "rhsa-2026-112620-important-net-10-0-security-bug-f-2eef84",
      "rhsa-2026-112620-important-net-10-0-security-bug-fix-and-enh"
    ]
  },
  {
    "slug": "rhsa-2026-106666-critical-openshift-container-plat-6464826e",
    "title": "RHSA-2026:106666: Critical: OpenShift Container Platform 4.15.72 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.15.72 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.15. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106666",
    "publishedAt": "2026-12-10T11:35:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106666-critical-openshift-container-plat",
      "article-6464826e",
      "6464826e",
      "rhsa-2026-106666-critical-openshift-container-plat-2ee33f",
      "rhsa-2026-106666-critical-openshift-container-platform-4-15-"
    ]
  },
  {
    "slug": "rhsa-2026-106684-important-openshift-container-pla-eebf65b1",
    "title": "RHSA-2026:106684: Important: OpenShift Container Platform 4.13.74 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.13.74 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.13. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:106684",
    "publishedAt": "2026-12-10T11:35:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-106684-important-openshift-container-pla",
      "article-eebf65b1",
      "eebf65b1",
      "rhsa-2026-106684-important-openshift-container-pla-2ee33f",
      "rhsa-2026-106684-important-openshift-container-platform-4-13"
    ]
  },
  {
    "slug": "fortinet-issues-fortimanager-exploit-warning-8730c8d2",
    "title": "Fortinet Issues FortiManager Exploit Warning",
    "summary": "Fortinet warns that FortiManager suffers a critical improper authentication flaw, tracked as CVE-2026-147577, exploitable via crafted HTTP or HTTPS requests. The vulnerability allows attackers to bypass authentication controls, potentially granting unauthorized access to the management interface and sensitive configuration data. Fortinet recommends applying the latest FortiManager firmware update or patch to eliminate the flaw and enforce strict authentication measures.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/fortinet-warns-of-exploited-fortimanager-vulnerability/",
    "publishedAt": "2026-12-10T11:32:54.000Z",
    "cves": [
      "CVE-2026-147577"
    ],
    "additionalSources": [],
    "aliases": [
      "fortinet-issues-fortimanager-exploit-warning",
      "article-8730c8d2",
      "8730c8d2",
      "fortinet-issues-fortimanager-exploit-warning-186f30"
    ]
  },
  {
    "slug": "rhsa-2026-112651-important-gstreamer1-security-upd-9337f3d1",
    "title": "RHSA-2026:112651: Important: gstreamer1 security update",
    "summary": "An update for gstreamer1 is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112651",
    "publishedAt": "2026-12-10T11:32:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112651-important-gstreamer1-security-upd",
      "article-9337f3d1",
      "9337f3d1",
      "rhsa-2026-112651-important-gstreamer1-security-upd-2eef85",
      "rhsa-2026-112651-important-gstreamer1-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-112618-important-net-11-0-security-bug-f-dbf2c8d3",
    "title": "RHSA-2026:112618: Important: .NET 11.0 security, bug fix, and enhancement update",
    "summary": "An update for .NET 11.0 is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112618",
    "publishedAt": "2026-12-10T11:30:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112618-important-net-11-0-security-bug-f",
      "article-dbf2c8d3",
      "dbf2c8d3",
      "rhsa-2026-112618-important-net-11-0-security-bug-f-2eef84",
      "rhsa-2026-112618-important-net-11-0-security-bug-fix-and-enh"
    ]
  },
  {
    "slug": "chinese-diabetes-monitors-vulnerable-to-fatal-over-56844245",
    "title": "Chinese Diabetes Monitors Vulnerable to Fatal Overdoses",
    "summary": "Certain Chinese IoT diabetes monitors lack timely patches, exposing patients to hacking that could trigger fatal insulin overdoses. The flaw permits remote manipulation of insulin delivery settings, potentially causing lethal overdoses, though no CVE has been assigned. Users should apply firmware updates when released, and vendors must expedite patches while security teams monitor for exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/glucose-monitor-bugs-fatal-overdoses",
    "publishedAt": "2026-12-10T11:20:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-diabetes-monitors-vulnerable-to-fatal-over",
      "article-56844245",
      "56844245",
      "chinese-diabetes-monitors-vulnerable-to-fatal-over-319e39",
      "chinese-diabetes-monitors-vulnerable-to-fatal-overdoses"
    ]
  },
  {
    "slug": "agentic-ai-risk-concerns-drive-shift-toward-human-9df62a2f",
    "title": "Agentic AI Risk Concerns Drive Shift Toward Human Control",
    "summary": "Security experts predict that organizations deploying agentic artificial intelligence will shift focus back toward human governance by 2027. Unrestricted AI autonomy lacking adequate operational safeguards introduces severe risk vectors that outweigh projected enterprise productivity gains. Security teams must implement human oversight mechanisms and risk management frameworks to safeguard autonomous agentic AI systems.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/2027-prediction-the-agentic-ai-pendulum-swings-back-toward-human-control/",
    "publishedAt": "2026-12-10T11:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "agentic-ai-risk-concerns-drive-shift-toward-human",
      "article-9df62a2f",
      "9df62a2f",
      "agentic-ai-risk-concerns-drive-shift-toward-human-68ac2d",
      "agentic-ai-risk-concerns-drive-shift-toward-human-control"
    ]
  },
  {
    "slug": "microsoft-fixes-windows-update-printing-issue-73547032",
    "title": "Microsoft Fixes Windows Update Printing Issue",
    "summary": "Microsoft resolved an operational printing issue affecting Windows systems following the installation of the November 2026 security updates. The software flaw specifically corrupted output for documents containing complex formatting, impacting standard enterprise printing workflows. System administrators should apply the newly released Microsoft fix to restore normal document rendering and print processing capabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-printing-issues-caused-by-november-windows-security-updates/",
    "publishedAt": "2026-12-10T10:52:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-fixes-windows-update-printing-issue",
      "article-73547032",
      "73547032",
      "microsoft-fixes-windows-update-printing-issue-548d4b"
    ]
  },
  {
    "slug": "f5-big-ip-apm-vulnerability-enables-rce-and-ssrf-ef562ddf",
    "title": "F5 BIG-IP APM Vulnerability Enables RCE and SSRF",
    "summary": "F5 BIG-IP APM and AI Security components contain a flaw (CVE-2026-144435) that permits remote code execution or server-side request forgery on affected appliances. The vulnerability arises from improper input validation in the APM configuration interface, enabling attackers to execute arbitrary code or trigger internal requests.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/f5-patches-exploited-big-ip-apm-ai-security-vulnerabilities/",
    "publishedAt": "2026-12-10T10:47:11.000Z",
    "cves": [
      "CVE-2026-144435"
    ],
    "additionalSources": [],
    "aliases": [
      "f5-big-ip-apm-vulnerability-enables-rce-and-ssrf",
      "article-ef562ddf",
      "ef562ddf",
      "f5-big-ip-apm-vulnerability-enables-rce-and-ssrf-6961b9"
    ]
  },
  {
    "slug": "rhsa-2026-112634-moderate-gstreamer1-plugins-bad-f-c90ec1cf",
    "title": "RHSA-2026:112634: Moderate: gstreamer1-plugins-bad-free security update",
    "summary": "An update for gstreamer1-plugins-bad-free is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112634",
    "publishedAt": "2026-12-10T10:46:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112634-moderate-gstreamer1-plugins-bad-f",
      "article-c90ec1cf",
      "c90ec1cf",
      "rhsa-2026-112634-moderate-gstreamer1-plugins-bad-f-2eef85",
      "rhsa-2026-112634-moderate-gstreamer1-plugins-bad-free-securi"
    ]
  },
  {
    "slug": "hackers-turn-opencode-ai-coding-agent-into-an-atta-3fddbb72",
    "title": "Hackers Turn OpenCode AI Coding Agent Into an Attack Tool Using Fake CAPTCHAs",
    "summary": "Microsoft haș disclosed details of a ClickFix campaign targeting cryptocurrency users to install a malicious browser extension and abuse a legitimate artificial intelligence (AI) coding agent. \"The campaign uses a fake CAPTCHA to instruct targets to paste a PowerShell command into the Windows Run dialog box,\" the tech giant said.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-turn-opencode-ai-coding-agent.html",
    "publishedAt": "2026-12-10T10:45:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-turn-opencode-ai-coding-agent-into-an-atta",
      "article-3fddbb72",
      "3fddbb72",
      "hackers-turn-opencode-ai-coding-agent-into-an-atta-12630c",
      "hackers-turn-opencode-ai-coding-agent-into-an-attack-tool-us"
    ]
  },
  {
    "slug": "red-hat-fixes-important-json-glib-flaw-in-rhel-8-8-2246c814",
    "title": "Red Hat Fixes Important json-glib Flaw in RHEL 8.8",
    "summary": "Red Hat issued a security update addressing a flaw in the json-glib library for Red Hat Enterprise Linux 8.8 systems. The vulnerability carries an Important rating from Red Hat Product Security and affects specialized SAP Solutions and Telecommunications Update Service deployments. System administrators should deploy the RHSA-2026:112640 security patch to secure vulnerable enterprise Linux environments against potential exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112640",
    "publishedAt": "2026-12-10T10:38:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-fixes-important-json-glib-flaw-in-rhel-8-8",
      "article-2246c814",
      "2246c814",
      "red-hat-fixes-important-json-glib-flaw-in-rhel-8-8-2eef85"
    ]
  },
  {
    "slug": "apache-http-server-2-4-72-fixes-14-rce-flaws-5582f6c8",
    "title": "Apache HTTP Server 2.4.72 Fixes 14 RCE Flaws",
    "summary": "Apache HTTP Server 2.4.72 addresses 14 vulnerabilities, including one critical flaw that permits remote code execution and authentication bypass on affected installations. The defects stem from improper input handling in core modules, allowing attackers to execute arbitrary code, reveal client IPs via reverse DNS, or crash the server. Users should upgrade to 2.4.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/apache-http-server-discloses-14-flaws/",
    "publishedAt": "2026-12-10T10:34:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apache-http-server-2-4-72-fixes-14-rce-flaws",
      "article-5582f6c8",
      "5582f6c8",
      "apache-http-server-2-4-72-fixes-14-rce-flaws-48b147"
    ]
  },
  {
    "slug": "cisco-secure-email-gateway-root-access-exploit-91ae60c4",
    "title": "Cisco Secure Email Gateway Root Access Exploit",
    "summary": "Attackers exploit CVE-2026-131530 in Cisco Secure Email Gateway, sending crafted emails that trigger root-level command execution via the Anti-Spam engine. The flaw stems from insufficient safeguards in the email header parsing logic, enabling attackers to bypass authentication and gain full control of the appliance. Cisco advises applying the firmware update or patch and enforcing authentication to mitigate the root-access vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/cve-2026-131530-cisco-email-gateway-exploitation/",
    "publishedAt": "2026-12-10T10:33:53.000Z",
    "cves": [
      "CVE-2026-131530"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-secure-email-gateway-root-access-exploit",
      "article-91ae60c4",
      "91ae60c4",
      "cisco-secure-email-gateway-root-access-exploit-54c87f"
    ]
  },
  {
    "slug": "rhsa-2026-112624-important-fence-agents-security-u-674b0080",
    "title": "RHSA-2026:112624: Important: fence-agents security update",
    "summary": "An update for fence-agents is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112624",
    "publishedAt": "2026-12-10T10:31:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112624-important-fence-agents-security-u",
      "article-674b0080",
      "674b0080",
      "rhsa-2026-112624-important-fence-agents-security-u-2eef84",
      "rhsa-2026-112624-important-fence-agents-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-112650-important-python-botocore-update-303d7453",
    "title": "RHSA-2026:112650: Important: python-botocore update",
    "summary": "An update for python-botocore is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112650",
    "publishedAt": "2026-12-10T10:30:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112650-important-python-botocore-update",
      "article-303d7453",
      "303d7453",
      "rhsa-2026-112650-important-python-botocore-update-2eef85"
    ]
  },
  {
    "slug": "rhsa-2026-112636-moderate-gstreamer1-plugins-bad-f-98aa71d7",
    "title": "RHSA-2026:112636: Moderate: gstreamer1-plugins-bad-free security update",
    "summary": "An update for gstreamer1-plugins-bad-free is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112636",
    "publishedAt": "2026-12-10T10:29:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112636-moderate-gstreamer1-plugins-bad-f",
      "article-98aa71d7",
      "98aa71d7",
      "rhsa-2026-112636-moderate-gstreamer1-plugins-bad-f-2eef85",
      "rhsa-2026-112636-moderate-gstreamer1-plugins-bad-free-securi"
    ]
  },
  {
    "slug": "rhsa-2026-112632-moderate-gstreamer1-plugins-bad-f-6ed5a1f7",
    "title": "RHSA-2026:112632: Moderate: gstreamer1-plugins-bad-free security update",
    "summary": "An update for gstreamer1-plugins-bad-free is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112632",
    "publishedAt": "2026-12-10T10:29:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112632-moderate-gstreamer1-plugins-bad-f",
      "article-6ed5a1f7",
      "6ed5a1f7",
      "rhsa-2026-112632-moderate-gstreamer1-plugins-bad-f-2eef85",
      "rhsa-2026-112632-moderate-gstreamer1-plugins-bad-free-securi"
    ]
  },
  {
    "slug": "rhsa-2026-112648-important-python-botocore-update-d2a92939",
    "title": "RHSA-2026:112648: Important: python-botocore update",
    "summary": "An update for python-botocore is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112648",
    "publishedAt": "2026-12-10T10:28:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112648-important-python-botocore-update",
      "article-d2a92939",
      "d2a92939",
      "rhsa-2026-112648-important-python-botocore-update-2eef85"
    ]
  },
  {
    "slug": "red-hat-patches-important-json-glib-flaw-in-rhel-1-fe8579c2",
    "title": "Red Hat Patches Important json-glib Flaw in RHEL 10",
    "summary": "Red Hat has released a security update for the json-glib package impacting Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security rated the flaw severity as Important, though specific exploitability details and CVSS scores depend on referenced advisories. Administrators running affected enterprise Linux systems should apply the provided vendor patches to mitigate potential security risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112641",
    "publishedAt": "2026-12-10T10:27:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-patches-important-json-glib-flaw-in-rhel-1",
      "article-fe8579c2",
      "fe8579c2",
      "red-hat-patches-important-json-glib-flaw-in-rhel-1-2eef85",
      "red-hat-patches-important-json-glib-flaw-in-rhel-10"
    ]
  },
  {
    "slug": "rhsa-2026-112619-important-net-10-0-security-bug-f-0b0a1c12",
    "title": "RHSA-2026:112619: Important: .NET 10.0 security, bug fix, and enhancement update",
    "summary": "An update for .NET 10.0 is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112619",
    "publishedAt": "2026-12-10T10:15:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112619-important-net-10-0-security-bug-f",
      "article-0b0a1c12",
      "0b0a1c12",
      "rhsa-2026-112619-important-net-10-0-security-bug-f-2eef84",
      "rhsa-2026-112619-important-net-10-0-security-bug-fix-and-enh"
    ]
  },
  {
    "slug": "rhsa-2026-112633-moderate-gstreamer1-plugins-bad-f-234366cb",
    "title": "RHSA-2026:112633: Moderate: gstreamer1-plugins-bad-free security update",
    "summary": "An update for gstreamer1-plugins-bad-free is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112633",
    "publishedAt": "2026-12-10T10:13:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112633-moderate-gstreamer1-plugins-bad-f",
      "article-234366cb",
      "234366cb",
      "rhsa-2026-112633-moderate-gstreamer1-plugins-bad-f-2eef85",
      "rhsa-2026-112633-moderate-gstreamer1-plugins-bad-free-securi"
    ]
  },
  {
    "slug": "rhsa-2026-112635-moderate-gstreamer1-plugins-bad-f-e9252ae3",
    "title": "RHSA-2026:112635: Moderate: gstreamer1-plugins-bad-free security update",
    "summary": "An update for gstreamer1-plugins-bad-free is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112635",
    "publishedAt": "2026-12-10T10:09:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112635-moderate-gstreamer1-plugins-bad-f",
      "article-e9252ae3",
      "e9252ae3",
      "rhsa-2026-112635-moderate-gstreamer1-plugins-bad-f-2eef85",
      "rhsa-2026-112635-moderate-gstreamer1-plugins-bad-free-securi"
    ]
  },
  {
    "slug": "rhsa-2026-112621-important-net-10-0-security-bug-f-d4bde34e",
    "title": "RHSA-2026:112621: Important: .NET 10.0 security, bug fix, and enhancement update",
    "summary": "An update for .NET 10.0 is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112621",
    "publishedAt": "2026-12-10T10:04:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112621-important-net-10-0-security-bug-f",
      "article-d4bde34e",
      "d4bde34e",
      "rhsa-2026-112621-important-net-10-0-security-bug-f-2eef84",
      "rhsa-2026-112621-important-net-10-0-security-bug-fix-and-enh"
    ]
  },
  {
    "slug": "rhsa-2026-112622-important-net-11-0-security-bug-f-3a1a7fcf",
    "title": "RHSA-2026:112622: Important: .NET 11.0 security, bug fix, and enhancement update",
    "summary": "An update for .NET 11.0 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112622",
    "publishedAt": "2026-12-10T10:03:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112622-important-net-11-0-security-bug-f",
      "article-3a1a7fcf",
      "3a1a7fcf",
      "rhsa-2026-112622-important-net-11-0-security-bug-f-2eef84",
      "rhsa-2026-112622-important-net-11-0-security-bug-fix-and-enh"
    ]
  },
  {
    "slug": "rhsa-2026-112626-important-fence-agents-security-u-ed8deef0",
    "title": "RHSA-2026:112626: Important: fence-agents security update",
    "summary": "An update for fence-agents is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112626",
    "publishedAt": "2026-12-10T10:01:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112626-important-fence-agents-security-u",
      "article-ed8deef0",
      "ed8deef0",
      "rhsa-2026-112626-important-fence-agents-security-u-2eef84",
      "rhsa-2026-112626-important-fence-agents-security-update"
    ]
  },
  {
    "slug": "xage-security-secures-65-million-to-expand-zero-tr-569c6e59",
    "title": "Xage Security Secures $65 Million to Expand Zero Trust",
    "summary": "Critical infrastructure provider Xage Security raised 65 million dollars in funding to expand its identity access control offerings. The capital investment aims to extend the company's zero trust security platform to cover enterprise artificial intelligence agents. The expansion addresses emerging security management requirements across both critical infrastructure systems and modern corporate enterprise networks.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/xage-security-raises-65-million-to-expand-zero-trust-platform/",
    "publishedAt": "2026-12-10T10:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "xage-security-secures-65-million-to-expand-zero-tr",
      "article-569c6e59",
      "569c6e59",
      "xage-security-secures-65-million-to-expand-zero-tr-1bc9fa",
      "xage-security-secures-65-million-to-expand-zero-trust"
    ]
  },
  {
    "slug": "cloudflare-to-suspend-1-1-1-1-public-dns-service-i-6daf623f",
    "title": "Cloudflare to Suspend 1.1.1.1 Public DNS Service in Belgium",
    "summary": "Cloudflare announced the upcoming termination of its 1.1.1.1 public DNS resolver service for all internet users residing within Belgium. The forced withdrawal results from a recent legal court order, generating operational concerns over user privacy and internet connectivity. Affected regional networks must transition to alternative public or private DNS resolution infrastructure prior to January 2, 2027.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/1111-withdrawal-from-belgium/",
    "publishedAt": "2026-12-10T10:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-to-suspend-1-1-1-1-public-dns-service-i",
      "article-6daf623f",
      "6daf623f",
      "cloudflare-to-suspend-1-1-1-1-public-dns-service-i-2f3cfb",
      "cloudflare-to-suspend-1-1-1-1-public-dns-service-in-belgium"
    ]
  },
  {
    "slug": "rhsa-2026-112625-important-fence-agents-security-u-2700052c",
    "title": "RHSA-2026:112625: Important: fence-agents security update",
    "summary": "An update for fence-agents is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112625",
    "publishedAt": "2026-12-10T09:57:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112625-important-fence-agents-security-u",
      "article-2700052c",
      "2700052c",
      "rhsa-2026-112625-important-fence-agents-security-u-2eef84",
      "rhsa-2026-112625-important-fence-agents-security-update"
    ]
  },
  {
    "slug": "cisco-issues-patch-for-exploited-secure-email-gate-d1bd6d6c",
    "title": "Cisco Issues Patch for Exploited Secure Email Gateway Zero-Day",
    "summary": "Cisco warned customers of an actively exploited AsyncOS zero-day flaw in Secure Email Gateways that permits root-level command execution. The vulnerability, identified as CVE-2026-131530, allows unauthenticated attackers to execute arbitrary code, potentially compromising email traffic and internal networks. Cisco has released an out-of-band patch; administrators should apply the update immediately and disable legacy AsyncOS features as a temporary mitigation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/cisco-warns-of-new-secure-email-gateway-zero-day-exploited-in-attacks/",
    "publishedAt": "2026-12-10T09:44:22.000Z",
    "cves": [
      "CVE-2026-131530"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-issues-patch-for-exploited-secure-email-gate",
      "article-d1bd6d6c",
      "d1bd6d6c",
      "cisco-issues-patch-for-exploited-secure-email-gate-7855a8",
      "cisco-issues-patch-for-exploited-secure-email-gateway-zero-d"
    ]
  },
  {
    "slug": "hackers-breach-bunnings-exposing-personal-data-of-15202080",
    "title": "Hackers Breach Bunnings, Exposing Personal Data of 70,000 Customers and Suppliers",
    "summary": "Bunnings has disclosed a data breach after an unauthorized party accessed a database holding customer and supplier information. Parent company Wesfarmers said in a December 10 market update that its initial investigation found about 70,000 records had been accessed.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/bunnings-data-breach/",
    "publishedAt": "2026-12-10T09:30:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-breach-bunnings-exposing-personal-data-of",
      "article-15202080",
      "15202080",
      "hackers-breach-bunnings-exposing-personal-data-of-575c57",
      "hackers-breach-bunnings-exposing-personal-data-of-70-000-cus"
    ]
  },
  {
    "slug": "microsoft-exchange-zero-day-exposed-35-000-servers-b40fdc6e",
    "title": "Microsoft Exchange Zero-Day Exposed 35,000 Servers",
    "summary": "Shadowserver Foundation identified 34,836 internet-facing Microsoft Exchange Server instances exposed to an actively exploited zero-day flaw. The vulnerability, CVE-2026-145693, permits unauthenticated remote code execution, threatening email confidentiality and integrity across affected organizations. Microsoft has issued emergency protection; administrators should apply the patch immediately and verify that all Exchange servers are updated.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/35000-exchange-email-servers-open-to-zero-day/",
    "publishedAt": "2026-12-10T09:12:08.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-zero-day-exposed-35-000-servers",
      "article-b40fdc6e",
      "b40fdc6e",
      "microsoft-exchange-zero-day-exposed-35-000-servers-264804"
    ]
  },
  {
    "slug": "hp-expands-wolf-security-portfolio-with-ai-protect-69f76b02",
    "title": "HP Expands Wolf Security Portfolio with AI Protection Features",
    "summary": "HP announced HP Wolf for AI to isolate rogue AI agents and detect shadow AI risks on endpoint devices. The updated security suite introduces endpoint visibility into PC AI behavior alongside printer threat detection via Wolf Fleet Threat Assessment. Organizations can deploy these capabilities to contain unmanaged AI risks and secure peripheral hardware devices.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/hp-wolf-for-ai/",
    "publishedAt": "2026-12-10T08:43:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hp-expands-wolf-security-portfolio-with-ai-protect",
      "article-69f76b02",
      "69f76b02",
      "hp-expands-wolf-security-portfolio-with-ai-protect-244fd1",
      "hp-expands-wolf-security-portfolio-with-ai-protection-featur"
    ]
  },
  {
    "slug": "microsoft-discovers-bluetooth-bug-in-december-wind-c856fdc3",
    "title": "Microsoft Discovers Bluetooth Bug in December Windows 11 Patch",
    "summary": "Microsoft acknowledged an operational peripheral flaw in Windows 11 environments caused by the December KB5135566 security update. The technical issue disrupts Bluetooth device driver communication, preventing users from making calls with paired hands-free hardware. System administrators must evaluate impact across enterprise endpoints while awaiting an official resolution or software patch from Microsoft.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-confirms-bluetooth-calling-issues-after-december-updates/",
    "publishedAt": "2026-12-10T08:40:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-discovers-bluetooth-bug-in-december-wind",
      "article-c856fdc3",
      "c856fdc3",
      "microsoft-discovers-bluetooth-bug-in-december-wind-2ac4a8",
      "microsoft-discovers-bluetooth-bug-in-december-windows-11-pat"
    ]
  },
  {
    "slug": "hirundo-releases-activationguard-to-secure-open-ai-60ca1578",
    "title": "Hirundo Releases ActivationGuard to Secure Open AI Models",
    "summary": "Open AI models deployed in banking applications, AI agents, and coding tools face prompt injection attacks and cyber misuse risks. These threats rely on hidden instructions that alter internal model activity to hijack AI execution or enable automated hacking activities. To defend these systems, Hirundo launched ActivationGuard and released nine open guards designed to monitor internal model behavior.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/hirundo-activationguard/",
    "publishedAt": "2026-12-10T08:33:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hirundo-releases-activationguard-to-secure-open-ai",
      "article-60ca1578",
      "60ca1578",
      "hirundo-releases-activationguard-to-secure-open-ai-792fd7",
      "hirundo-releases-activationguard-to-secure-open-ai-models"
    ]
  },
  {
    "slug": "texas-and-maryland-state-unemployment-systems-expe-4519e52f",
    "title": "Texas and Maryland State Unemployment Systems Experience Cyber Disruptions",
    "summary": "The Texas Workforce Commission and Maryland state agencies confirmed cyber incidents affecting unemployment portals following unauthorized claimant account hijackings. The ongoing cyber attacks disrupted system availability across at least 17 states, leading to widespread portal outages and compromised user accounts. The U.S. Labor Department launched a formal criminal investigation to address systemic portal security failures and mitigate state infrastructure risks.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/texas-maryland-confirm-cyber-incidents-as-unemployment-sites-go-dark/",
    "publishedAt": "2026-12-10T08:01:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "texas-and-maryland-state-unemployment-systems-expe",
      "article-4519e52f",
      "4519e52f",
      "texas-and-maryland-state-unemployment-systems-expe-3a04a9",
      "texas-and-maryland-state-unemployment-systems-experience-cyb"
    ]
  },
  {
    "slug": "project-zero-audits-zlib-binary-formats-5580de3f",
    "title": "Project Zero Audits zlib Binary Formats",
    "summary": "Project Zero researchers examined zlib compression library parsing to identify hidden attack surfaces. They found that complex low-level binary parsers are difficult to audit manually, and that large language models struggle to verify vulnerability hypotheses in deep code paths. The team built synthesizer tools to generate syntactically valid but semantically challenging inputs, improving testability for future security assessments.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Project Zero",
    "sourceUrl": "https://projectzero.google/2026/12/ubiquitous-binary-zlib.html",
    "publishedAt": "2026-12-10T08:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "project-zero-audits-zlib-binary-formats",
      "article-5580de3f",
      "5580de3f",
      "project-zero-audits-zlib-binary-formats-3f3980"
    ]
  },
  {
    "slug": "cisco-exploited-secure-email-gateway-vulnerability-e69d3abe",
    "title": "Cisco Exploited Secure Email Gateway Vulnerability",
    "summary": "Cisco has identified an exploited vulnerability in its Email Gateway that allows unauthenticated remote attackers to execute code with root privileges. The flaw, tracked as CVE-2026-131530, permits full system compromise without authentication, representing a critical remote code execution risk for devices. Cisco has released a patch in its security update; administrators should apply the fix immediately and verify configuration integrity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/cisco-warns-of-another-exploited-secure-email-gateway-vulnerability/",
    "publishedAt": "2026-12-10T07:40:54.000Z",
    "cves": [
      "CVE-2026-131530"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-exploited-secure-email-gateway-vulnerability",
      "article-e69d3abe",
      "e69d3abe",
      "cisco-exploited-secure-email-gateway-vulnerability-335b5e"
    ]
  },
  {
    "slug": "microsoft-asp-net-nemesiis-vulnerability-widely-ex-ab5bf63b",
    "title": "Microsoft ASP.NET NemesIIS Vulnerability Widely Exploited",
    "summary": "Microsoft’s ASP.NET vulnerability, dubbed NemesIIS and identified as CVE-2026-142748, is now actively exploited in widespread attacks. The flaw permits unauthenticated remote code execution on unpatched web servers, enabling attackers to gain full system control without user interaction. Microsoft released security patches on Tuesday; administrators must apply the updates immediately and verify that ASP.NET services are hardened.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/critical-nemesiis-microsoft-flaw-now-widely-exploited-in-attacks/",
    "publishedAt": "2026-12-10T07:35:31.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-asp-net-nemesiis-vulnerability-widely-ex",
      "article-ab5bf63b",
      "ab5bf63b",
      "microsoft-asp-net-nemesiis-vulnerability-widely-ex-34c751",
      "microsoft-asp-net-nemesiis-vulnerability-widely-exploited"
    ]
  },
  {
    "slug": "apache-http-2-flaw-fixed-in-2-4-72-c7200915",
    "title": "Apache HTTP/2 Flaw Fixed in 2.4.72",
    "summary": "Apache HTTP Server's HTTP/2 module has a critical flaw that corrupts memory on servers with reverse DNS lookups. The flaw can crash child processes and, if exploited, may lead to remote code execution. Apache released 2.4.72 to patch the issue; upgrade immediately and disable reverse DNS lookups as a workaround.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/apache-patches-critical-http2-flaw-that.html",
    "publishedAt": "2026-12-10T07:27:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apache-http-2-flaw-fixed-in-2-4-72",
      "article-c7200915",
      "c7200915",
      "apache-http-2-flaw-fixed-in-2-4-72-1c5f2f"
    ]
  },
  {
    "slug": "f5-confirms-exploitation-of-big-ip-apm-rce-vulnera-9bc3b1a9",
    "title": "F5 Confirms Exploitation of BIG-IP APM RCE Vulnerability",
    "summary": "F5 confirmed attackers exploited a critical remote code execution flaw in BIG-IP Access Policy Manager when APM and VDI profiles are enabled. The vulnerability, CVE-2026-145717, permits unauthenticated code execution without login, threatening the integrity of virtual desktop infrastructures. F5 released a patch on December 9; administrators should apply the update immediately and disable VDI profiles until the fix is deployed.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/f5-confirms-exploitation-of-critical-big-ip-apm-vulnerability/",
    "publishedAt": "2026-12-10T07:15:37.000Z",
    "cves": [
      "CVE-2026-145717"
    ],
    "additionalSources": [],
    "aliases": [
      "f5-confirms-exploitation-of-big-ip-apm-rce-vulnera",
      "article-9bc3b1a9",
      "9bc3b1a9",
      "f5-confirms-exploitation-of-big-ip-apm-rce-vulnera-735f49",
      "f5-confirms-exploitation-of-big-ip-apm-rce-vulnerability"
    ]
  },
  {
    "slug": "fortinet-out-of-bounds-write-vulnerability-bc26a7e0",
    "title": "Fortinet Out-of-Bounds Write Vulnerability",
    "summary": "Fortinet disclosed an out-of-bounds write flaw in FortiMail, FortiVoice, FortiRecorder, and FortiNDR that can be triggered via crafted HTTP requests. The vulnerability, scored CVSSv3 7.7, permits unauthenticated attackers to execute arbitrary code or commands, posing a high-severity remote code execution risk. Fortinet has released patches for all affected products; administrators should apply updates immediately to mitigate the exploitation vector.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Fortinet FortiGuard PSIRT",
    "sourceUrl": "https://fortiguard.fortinet.com/psirt/FG-IR-26-281",
    "publishedAt": "2026-12-10T07:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortinet-out-of-bounds-write-vulnerability",
      "article-bc26a7e0",
      "bc26a7e0",
      "fortinet-out-of-bounds-write-vulnerability-3bcda5"
    ]
  },
  {
    "slug": "top-10-ibm-qradar-alternatives-for-2027-28c71e7b",
    "title": "Top 10 IBM QRadar Alternatives for 2027",
    "summary": "The article lists ten SIEMs as top alternatives to IBM QRadar for 2027, emphasizing cloud-native delivery and integration. It explains that large SOCs seek cloud-native architecture, better data economics, tighter ecosystem integration, stronger UEBA, or other operational benefits over QRadar. The post directs readers to the full list for feature, pricing, and deployment comparisons to aid SIEM selection.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ibm-qradar-alternatives/",
    "publishedAt": "2026-12-10T06:56:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-10-ibm-qradar-alternatives-for-2027",
      "article-28c71e7b",
      "28c71e7b",
      "top-10-ibm-qradar-alternatives-for-2027-139cf3"
    ]
  },
  {
    "slug": "leading-open-source-siem-tools-enhance-operational-20642eab",
    "title": "Leading Open Source SIEM Tools Enhance Operational Security Control",
    "summary": "Security engineering teams adopt open-source SIEM platforms to ensure full software transparency and infrastructure control over their monitoring operations. Genuinely open platforms eliminate per-seat licensing while allowing organizations to inspect source code, modify detection logic, and self-host deployments. Managed service providers, academic institutions, and public-sector organizations actively deploy these flexible tools across scalable security programs.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-open-source-siem-tools-for-2027/",
    "publishedAt": "2026-12-10T06:53:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "leading-open-source-siem-tools-enhance-operational",
      "article-20642eab",
      "20642eab",
      "leading-open-source-siem-tools-enhance-operational-50af53",
      "leading-open-source-siem-tools-enhance-operational-security-"
    ]
  },
  {
    "slug": "overview-of-top-free-siem-tools-for-organizations-45397af9",
    "title": "Overview of Top Free SIEM Tools for Organizations",
    "summary": "Managed service providers and educational institutions are increasingly adopting open-source Security Information and Event Management software for security operations. Free SIEM platforms enable centralized log collection, event correlation, customized alerting, and regulatory compliance reporting without recurring per-gigabyte licensing fees. Security teams must allocate dedicated engineering expertise to effectively deploy, maintain, and operate these open-source log management frameworks.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-free-siem-tools-to-use-in-2027/",
    "publishedAt": "2026-12-10T06:50:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "overview-of-top-free-siem-tools-for-organizations",
      "article-45397af9",
      "45397af9",
      "overview-of-top-free-siem-tools-for-organizations-2afa9e"
    ]
  },
  {
    "slug": "top-ten-financial-services-siem-tools-2027-f2128102",
    "title": "Top Ten Financial Services SIEM Tools 2027",
    "summary": "Cyber Security News published a list of 10 leading security information and event management tools for financial services in 2027. Financial institutions generate security-relevant data from core banking systems, trading platforms, identity providers, and fraud engines that regulators expect them to collect, correlate, retain, and act on. The article positions SIEM centrally for banks, insurers, and fintechs in 2027.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-siem-tools-for-financial-services-in-2027/",
    "publishedAt": "2026-12-10T06:47:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-ten-financial-services-siem-tools-2027",
      "article-f2128102",
      "f2128102",
      "top-ten-financial-services-siem-tools-2027-43f31e"
    ]
  },
  {
    "slug": "top-ten-healthcare-siem-tools-for-2027-50f10242",
    "title": "Top Ten Healthcare SIEM Tools for 2027",
    "summary": "Cyber Security News published a list of 10 leading security information and event management tools for healthcare organizations in 2027. Healthcare environments include electronic health records, clinical systems, connected medical devices, and administrative networks governed by HIPAA and under constant attack. The article positions SIEM platforms as central for collecting logs and making sense of complex healthcare security data.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-siem-tools-for-healthcare-in-2027/",
    "publishedAt": "2026-12-10T06:41:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "top-ten-healthcare-siem-tools-for-2027",
      "article-50f10242",
      "50f10242",
      "top-ten-healthcare-siem-tools-for-2027-263bca"
    ]
  },
  {
    "slug": "attackers-target-ivanti-itsm-just-one-day-after-pa-d7f6632c",
    "title": "Attackers Target Ivanti ITSM Just One Day After Patch Released for CVSS 10.0 RCE Flaw",
    "summary": "Threat actors have been observed attempting to break into Ivanti IT Service Management (ITSM) and execute arbitrary code, according to telemetry data from Previdian. The threat intelligence firm said it observed an exploitation attempt targeting Ivanti ITSM through its global honeypot network. The vulnerability is tracked as CVE-2026-145693.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/attackers-target-ivanti-itsm-just-one.html",
    "publishedAt": "2026-12-10T06:41:22.000Z",
    "cves": [
      "CVE-2026-145693"
    ],
    "additionalSources": [],
    "aliases": [
      "attackers-target-ivanti-itsm-just-one-day-after-pa",
      "article-d7f6632c",
      "d7f6632c",
      "attackers-target-ivanti-itsm-just-one-day-after-pa-6fc0c0",
      "attackers-target-ivanti-itsm-just-one-day-after-patch-releas"
    ]
  },
  {
    "slug": "fortinet-exploits-cve-2026-147577-in-fortimanager-b8a48f6e",
    "title": "Fortinet Exploits CVE-2026-147577 in FortiManager/Analyzer",
    "summary": "Fortinet confirmed attackers exploit CVE-2026-147577, an authentication bypass in FortiManager and FortiAnalyzer that permits remote code execution via the web administration interface. The flaw allows unauthenticated attackers to run arbitrary commands without login; Fortinet reports active exploitation against FortiManager, while FortiAnalyzer remains unconfirmed. Fortinet has issued patches for both products; administrators should apply them immediately to eliminate the RCE risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fortimanager-vulnerability-exploited/",
    "publishedAt": "2026-12-10T06:38:49.000Z",
    "cves": [
      "CVE-2026-147577"
    ],
    "additionalSources": [],
    "aliases": [
      "fortinet-exploits-cve-2026-147577-in-fortimanager",
      "article-b8a48f6e",
      "b8a48f6e",
      "fortinet-exploits-cve-2026-147577-in-fortimanager-4fc3d5",
      "fortinet-exploits-cve-2026-147577-in-fortimanager-analyzer"
    ]
  },
  {
    "slug": "ai-generated-cuda-kernels-still-unsafe-after-tests-63dd5550",
    "title": "AI-Generated CUDA Kernels Still Unsafe After Tests",
    "summary": "Eight AI models produced CUDA kernels for NVIDIA GPUs, and 5.9% of 2,876 accepted kernels violated memory safety by reading beyond buffer bounds, accessing unwritten memory, or allowing thread data races. These unsafe kernels could cause memory corruption or unpredictable execution in GPU workloads.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/nvidia-ai-generated-cuda-kernels/",
    "publishedAt": "2026-12-10T06:30:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-generated-cuda-kernels-still-unsafe-after-tests",
      "article-63dd5550",
      "63dd5550",
      "ai-generated-cuda-kernels-still-unsafe-after-tests-2479a3"
    ]
  },
  {
    "slug": "f5-warns-of-two-actively-exploited-flaws-including-f0860398",
    "title": "F5 Warns of Two Actively Exploited Flaws, Including Critical BIG-IP RCE Vulnerability",
    "summary": "Two security vulnerabilities impacting F5 BIG-IP Access Policy Manager (APM), AI Guardrails, and AI Red Team have come under active exploitation, F5 said Wednesday. The first of the two flaws is CVE-2026-144435 (CVSS v3 score: 6.5/CVSS v4 score: 8.5), which affects the Web Interface of F5 AI Guardrails and F5 AI Red Team.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/f5-warns-of-two-actively-exploited.html",
    "publishedAt": "2026-12-10T06:25:53.000Z",
    "cves": [
      "CVE-2026-144435"
    ],
    "additionalSources": [],
    "aliases": [
      "f5-warns-of-two-actively-exploited-flaws-including",
      "article-f0860398",
      "f0860398",
      "f5-warns-of-two-actively-exploited-flaws-including-3b9f23",
      "f5-warns-of-two-actively-exploited-flaws-including-critical-"
    ]
  },
  {
    "slug": "adaptive-vendor-reviews-address-evolving-third-par-8a05f94b",
    "title": "Adaptive Vendor Reviews Address Evolving Third-Party Security Risks",
    "summary": "Static point-in-time third-party risk management programs fail to protect organizations as vendor deployment scopes and security posture change over time. Initial procurement approvals quickly drift out of date, creating unmonitored operational exposures whenever vendor permissions or integration architectures expand. Security teams must adopt a four-step continuous risk assessment strategy to update vendor profiles dynamically as usage environments evolve.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/nudge-security-adaptive-risk-management/",
    "publishedAt": "2026-12-10T06:00:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "adaptive-vendor-reviews-address-evolving-third-par",
      "article-8a05f94b",
      "8a05f94b",
      "adaptive-vendor-reviews-address-evolving-third-par-294f4b",
      "adaptive-vendor-reviews-address-evolving-third-party-securit"
    ]
  },
  {
    "slug": "vapor-panda-s-artex-campaign-continues-globally-99d2d1d5",
    "title": "VAPOR PANDA’s ARTEX Campaign Continues Globally",
    "summary": "VAPOR PANDA’s ARTEX campaign remains active worldwide, with new intelligence revealing additional tactics and targets. The campaign’s methods evolve, but no public exploit or vulnerability has been disclosed in the latest findings. Defenders should update threat intelligence feeds, monitor for ARTEX indicators, enforce standard phishing defenses, and maintain multi-factor authentication.",
    "category": "Nation State",
    "severity": "MEDIUM",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/new-details-vapor-panda-global-artex-campaign/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "vapor-panda-s-artex-campaign-continues-globally",
      "article-99d2d1d5",
      "99d2d1d5",
      "vapor-panda-s-artex-campaign-continues-globally-5338ed"
    ]
  },
  {
    "slug": "openclaw-reveals-limits-of-llm-self-security-e5b2d948",
    "title": "OpenClaw Reveals Limits of LLM Self-Security",
    "summary": "CrowdStrike’s OpenClaw research demonstrates that large language models cannot fully enforce security policies on their own. The study shows that LLMs can misinterpret policy constraints, generate unsafe code, and fail to detect malicious inputs, exposing gaps in automated defense mechanisms. Security teams should supplement LLM-based controls with human oversight, rigorous testing, and complementary rule-based systems to mitigate these limitations.",
    "category": "General",
    "severity": "LOW",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/crowdstrike-openclaw-research-exposes-llm-self-enforced-security-limitations/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openclaw-reveals-limits-of-llm-self-security",
      "article-e5b2d948",
      "e5b2d948",
      "openclaw-reveals-limits-of-llm-self-security-5805d8"
    ]
  },
  {
    "slug": "zdi-26-1255-philips-hue-bridge-pro-null-pointer-de-6e33b390",
    "title": "ZDI-26-1255: Philips Hue Bridge Pro NULL Pointer Dereference Denial-of-Service Vulnerability",
    "summary": "This vulnerability allows network-adjacent attackers to create a denial-of-service condition on affected installations of Philips Hue Bridge Pro. Authentication is not required to exploit this vulnerability. The following CVEs are assigned: CVE-2026-149722.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1255/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149722"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1255-philips-hue-bridge-pro-null-pointer-de",
      "article-6e33b390",
      "6e33b390",
      "zdi-26-1255-philips-hue-bridge-pro-null-pointer-de-77f434",
      "zdi-26-1255-philips-hue-bridge-pro-null-pointer-dereference-"
    ]
  },
  {
    "slug": "zdi-26-1253-pwn2own-philips-hue-bridge-homekit-acc-43dbb136",
    "title": "ZDI-26-1253: (Pwn2Own) Philips Hue Bridge HomeKit Accessory Protocol Out-of-Bounds Read Information Disclosure Vulnerability",
    "summary": "This vulnerability allows network-adjacent attackers to disclose sensitive information on affected installations of Philips Hue Bridge. Authentication is not required to exploit this vulnerability. The following CVEs are assigned: CVE-2026-149720.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1253/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149720"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1253-pwn2own-philips-hue-bridge-homekit-acc",
      "article-43dbb136",
      "43dbb136",
      "zdi-26-1253-pwn2own-philips-hue-bridge-homekit-acc-77f434",
      "zdi-26-1253-pwn2own-philips-hue-bridge-homekit-accessory-pro"
    ]
  },
  {
    "slug": "zdi-26-1252-pwn2own-philips-hue-bridge-homekit-acc-190db2e8",
    "title": "ZDI-26-1252: (Pwn2Own) Philips Hue Bridge HomeKit Accessory Protocol http_parser_update Integer Overflow Information Disclosure Vulnerability",
    "summary": "This vulnerability allows network-adjacent attackers to disclose sensitive information on affected installations of Philips Hue Bridge. Authentication is not required to exploit this vulnerability. The following CVEs are assigned: CVE-2026-149719.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1252/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149719"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1252-pwn2own-philips-hue-bridge-homekit-acc",
      "article-190db2e8",
      "190db2e8",
      "zdi-26-1252-pwn2own-philips-hue-bridge-homekit-acc-77f433",
      "zdi-26-1252-pwn2own-philips-hue-bridge-homekit-accessory-pro"
    ]
  },
  {
    "slug": "philips-hue-bridge-pro-rce-stack-overflow-cve-2026-28ed5497",
    "title": "Philips Hue Bridge Pro RCE Stack Overflow CVE-2026-149724",
    "summary": "A stack-based buffer overflow in Philips Hue Bridge Pro allows network-adjacent attackers to execute arbitrary code. The flaw, identified as CVE-2026-149724, requires authentication but can be bypassed, granting attackers full control with a CVSS score of 8.0; no public exploit reported. A patch is available; administrators should update firmware and enforce strong authentication to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1256/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149724"
    ],
    "additionalSources": [],
    "aliases": [
      "philips-hue-bridge-pro-rce-stack-overflow-cve-2026",
      "article-28ed5497",
      "28ed5497",
      "philips-hue-bridge-pro-rce-stack-overflow-cve-2026-77f434",
      "philips-hue-bridge-pro-rce-stack-overflow-cve-2026-149724"
    ]
  },
  {
    "slug": "philips-hue-bridge-homekit-auth-bypass-cve-2026-14-2411208a",
    "title": "Philips Hue Bridge HomeKit Auth Bypass CVE-2026-149721",
    "summary": "An authentication bypass in Philips Hue Bridge HomeKit permits attackers to access the device without credentials. The vulnerability, CVE-2026-149721, has a CVSS score of 8.1 and allows network-adjacent attackers to control the bridge, potentially exposing connected smart home devices. A firmware update is available; users should apply the patch and disable HomeKit access if not needed.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1254/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149721"
    ],
    "additionalSources": [],
    "aliases": [
      "philips-hue-bridge-homekit-auth-bypass-cve-2026-14",
      "article-2411208a",
      "2411208a",
      "philips-hue-bridge-homekit-auth-bypass-cve-2026-14-77f434",
      "philips-hue-bridge-homekit-auth-bypass-cve-2026-149721"
    ]
  },
  {
    "slug": "zdi-26-1264-pwn2own-philips-hue-bridge-pro-imprope-b4746009",
    "title": "ZDI-26-1264: (Pwn2Own) Philips Hue Bridge Pro Improper Handling of Exceptional Conditions Denial-of-Service Vulnerability",
    "summary": "This vulnerability allows network-adjacent attackers to create a denial-of-service condition on affected installations of Philips Hue Bridge Pro. Although authentication is required to exploit this vulnerability, the existing authentication mechanism can be bypassed. The following CVEs are assigned: CVE-2026-149733.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1264/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149733"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1264-pwn2own-philips-hue-bridge-pro-imprope",
      "article-b4746009",
      "b4746009",
      "zdi-26-1264-pwn2own-philips-hue-bridge-pro-imprope-77f437",
      "zdi-26-1264-pwn2own-philips-hue-bridge-pro-improper-handling"
    ]
  },
  {
    "slug": "zdi-26-1262-pwn2own-philips-hue-bridge-pro-zigbee-639c2597",
    "title": "ZDI-26-1262: (Pwn2Own) Philips Hue Bridge Pro Zigbee Firmware Fetcher External Control of File Path Arbitrary File Deletion Vulnerability",
    "summary": "This vulnerability allows local attackers to delete arbitrary files on affected installations of Philips Hue Bridge Pro. An attacker must first obtain the ability to execute low-privileged code within a container on the target system in order to exploit this vulnerability. The following CVEs are assigned: CVE-2026-149730.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1262/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149730"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1262-pwn2own-philips-hue-bridge-pro-zigbee",
      "article-639c2597",
      "639c2597",
      "zdi-26-1262-pwn2own-philips-hue-bridge-pro-zigbee-77f437",
      "zdi-26-1262-pwn2own-philips-hue-bridge-pro-zigbee-firmware-f"
    ]
  },
  {
    "slug": "philips-hue-bridge-pro-firmware-upload-rce-vulnera-2093237a",
    "title": "Philips Hue Bridge Pro Firmware Upload RCE Vulnerability",
    "summary": "A firmware upload flaw in Signify Philips Hue Bridge Pro permits network-adjacent attackers to execute arbitrary code. The flaw arises from incorrect order of operations during firmware validation, allowing bypass of authentication despite requiring credentials; CVE-2026-149728 carries a CVSS score of 3.9, indicating low-severity impact. Signify has released a patch; users should update firmware immediately to mitigate the risk.",
    "category": "CVE",
    "severity": "LOW",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1260/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149728"
    ],
    "additionalSources": [],
    "aliases": [
      "philips-hue-bridge-pro-firmware-upload-rce-vulnera",
      "article-2093237a",
      "2093237a",
      "philips-hue-bridge-pro-firmware-upload-rce-vulnera-77f437",
      "philips-hue-bridge-pro-firmware-upload-rce-vulnerability"
    ]
  },
  {
    "slug": "philips-hue-bridge-pro-firmware-upload-race-condit-944413b9",
    "title": "Philips Hue Bridge Pro Firmware Upload Race Condition Bypass",
    "summary": "A race condition in the firmware upload process of Signify Philips Hue Bridge Pro allows attackers to bypass authentication. The flaw, identified as CVE-2026-149727, has a CVSS score of 7.5 and enables unauthenticated remote code execution without credential use. Signify has issued a patch; administrators should apply the firmware update promptly to close the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1259/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149727"
    ],
    "additionalSources": [],
    "aliases": [
      "philips-hue-bridge-pro-firmware-upload-race-condit",
      "article-944413b9",
      "944413b9",
      "philips-hue-bridge-pro-firmware-upload-race-condit-77f434",
      "philips-hue-bridge-pro-firmware-upload-race-condition-bypass"
    ]
  },
  {
    "slug": "philips-hue-bridge-pro-updated-race-condition-bypa-1065854b",
    "title": "Philips Hue Bridge Pro Updated Race Condition Bypass",
    "summary": "An updated firmware upload race condition in Signify Philips Hue Bridge Pro permits attackers to bypass authentication. CVE-2026-149726, with a CVSS score of 7.5, exploits a race condition that allows unauthenticated remote code execution on the device. Signify has issued a firmware patch; administrators should apply the update immediately and verify device integrity to mitigate exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1258/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149726"
    ],
    "additionalSources": [],
    "aliases": [
      "philips-hue-bridge-pro-updated-race-condition-bypa",
      "article-1065854b",
      "1065854b",
      "philips-hue-bridge-pro-updated-race-condition-bypa-77f434",
      "philips-hue-bridge-pro-updated-race-condition-bypass"
    ]
  },
  {
    "slug": "zdi-26-1257-pwn2own-philips-hue-bridge-pro-firmwar-dbdf4c25",
    "title": "ZDI-26-1257: (Pwn2Own) Philips Hue Bridge Pro Firmware Upload Reliance on Untrusted Inputs Authentication Bypass Vulnerability",
    "summary": "This vulnerability allows network-adjacent attackers to bypass authentication on affected installations of Philips Hue Bridge Pro. Authentication is not required to exploit this vulnerability. The following CVEs are assigned: CVE-2026-149725.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1257/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149725"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1257-pwn2own-philips-hue-bridge-pro-firmwar",
      "article-dbdf4c25",
      "dbdf4c25",
      "zdi-26-1257-pwn2own-philips-hue-bridge-pro-firmwar-77f434",
      "zdi-26-1257-pwn2own-philips-hue-bridge-pro-firmware-upload-r"
    ]
  },
  {
    "slug": "mariadb-connect-buffer-overflow-cve-2026-149741-5f5937c5",
    "title": "MariaDB CONNECT Buffer Overflow CVE-2026-149741",
    "summary": "ZDI identified a stack-based buffer overflow in MariaDB CONNECT storage engine, assigned CVE-2026-149741. The flaw requires authentication and enables remote attackers to execute arbitrary code with CVSS 7.5 severity in affected installations. MariaDB recommends applying the latest patch or upgrading to a fixed version in production to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1266/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149741"
    ],
    "additionalSources": [],
    "aliases": [
      "mariadb-connect-buffer-overflow-cve-2026-149741",
      "article-5f5937c5",
      "5f5937c5",
      "mariadb-connect-buffer-overflow-cve-2026-149741-77f438"
    ]
  },
  {
    "slug": "philips-hue-bridge-pro-race-condition-cve-2026-149-49211eff",
    "title": "Philips Hue Bridge Pro Race Condition CVE-2026-149734",
    "summary": "ZDI reported a race condition in Philips Hue Bridge Pro, assigned CVE-2026-149734. The flaw requires low-privileged code execution and allows local attackers to elevate privileges with CVSS 7.8 severity in affected devices. Philips recommends applying the latest firmware update or the vendor-issued patch in production to prevent privilege escalation for all users.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1265/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149734"
    ],
    "additionalSources": [],
    "aliases": [
      "philips-hue-bridge-pro-race-condition-cve-2026-149",
      "article-49211eff",
      "49211eff",
      "philips-hue-bridge-pro-race-condition-cve-2026-149-77f438",
      "philips-hue-bridge-pro-race-condition-cve-2026-149734"
    ]
  },
  {
    "slug": "zdi-26-1263-pwn2own-philips-hue-bridge-pro-zigbee-a450cb57",
    "title": "ZDI-26-1263: (Pwn2Own) Philips Hue Bridge Pro Zigbee Firmware Fetcher Link Following Local Privilege Escalation Vulnerability",
    "summary": "This vulnerability allows local attackers to escalate privileges on affected installations of Philips Hue Bridge Pro. An attacker must first obtain the ability to execute low-privileged code within a container on the target system in order to exploit this vulnerability. The following CVEs are assigned: CVE-2026-149731.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1263/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149731"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1263-pwn2own-philips-hue-bridge-pro-zigbee",
      "article-a450cb57",
      "a450cb57",
      "zdi-26-1263-pwn2own-philips-hue-bridge-pro-zigbee-77f437",
      "zdi-26-1263-pwn2own-philips-hue-bridge-pro-zigbee-firmware-f"
    ]
  },
  {
    "slug": "zdi-26-1261-pwn2own-philips-hue-bridge-pro-050-loa-c8493369",
    "title": "ZDI-26-1261: (Pwn2Own) Philips Hue Bridge Pro 050_load_container_image Unchecked Return Value Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows network-adjacent attackers to execute arbitrary code on affected installations of Philips Hue Bridge Pro. Although authentication is required to exploit this vulnerability, the existing authentication mechanism can be bypassed. The following CVEs are assigned: CVE-2026-149729.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1261/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149729"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1261-pwn2own-philips-hue-bridge-pro-050-loa",
      "article-c8493369",
      "c8493369",
      "zdi-26-1261-pwn2own-philips-hue-bridge-pro-050-loa-77f437",
      "zdi-26-1261-pwn2own-philips-hue-bridge-pro-050-load-containe"
    ]
  },
  {
    "slug": "e2fsprogs-heap-overflow-enables-remote-code-execut-49817a05",
    "title": "e2fsprogs Heap Overflow Enables Remote Code Execution",
    "summary": "ZDI reports a heap-based buffer overflow in e2fsprogs tune2fs, identified as CVE-2026-149743, that permits remote code execution when a malicious file is opened. The vulnerability requires user interaction, with a CVSS score of 7.8, and could allow attackers to gain root privileges on affected systems. A patch is available; administrators should update e2fsprogs and enforce least privilege to mitigate exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1251/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-149743"
    ],
    "additionalSources": [],
    "aliases": [
      "e2fsprogs-heap-overflow-enables-remote-code-execut",
      "article-49817a05",
      "49817a05",
      "e2fsprogs-heap-overflow-enables-remote-code-execut-77f433",
      "e2fsprogs-heap-overflow-enables-remote-code-execution"
    ]
  },
  {
    "slug": "zdi-26-1246-adobe-acrobat-reader-dc-annotation-use-4068ea3a",
    "title": "ZDI-26-1246: Adobe Acrobat Reader DC Annotation Use-After-Free Information Disclosure Vulnerability",
    "summary": "This vulnerability allows remote attackers to disclose sensitive information on affected installations of Adobe Acrobat Reader DC. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-140192.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1246/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-140192"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1246-adobe-acrobat-reader-dc-annotation-use",
      "article-4068ea3a",
      "4068ea3a",
      "zdi-26-1246-adobe-acrobat-reader-dc-annotation-use-77f430",
      "zdi-26-1246-adobe-acrobat-reader-dc-annotation-use-after-fre"
    ]
  },
  {
    "slug": "adobe-reader-cve-2026-140195-enables-remote-code-e-36228b80",
    "title": "Adobe Reader CVE-2026-140195 Enables Remote Code Execution",
    "summary": "Adobe Acrobat Reader DC has CVE-2026-140195, an out-of-bounds write in font parsing enabling remote code execution via malicious PDFs or web pages. The flaw requires user interaction; attackers must open a crafted file or visit a malicious site, and the ZDI rated it CVSS 7.8.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1247/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-140195"
    ],
    "additionalSources": [],
    "aliases": [
      "adobe-reader-cve-2026-140195-enables-remote-code-e",
      "article-36228b80",
      "36228b80",
      "adobe-reader-cve-2026-140195-enables-remote-code-e-77f430",
      "adobe-reader-cve-2026-140195-enables-remote-code-execution"
    ]
  },
  {
    "slug": "arista-ng-firewall-command-injection-rce-vulnerabi-32ffa2d3",
    "title": "Arista NG Firewall Command Injection RCE Vulnerability",
    "summary": "Arista NG Firewall’s upload command injection flaw, CVE-2026-136817, permits authenticated remote attackers to execute arbitrary code. With a CVSS score of 7.2, the vulnerability requires valid credentials and can compromise firewall configuration and network traffic. Arista released a patch; administrators should update firmware and enforce least-privilege access controls to mitigate the RCE.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1250/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-136817"
    ],
    "additionalSources": [],
    "aliases": [
      "arista-ng-firewall-command-injection-rce-vulnerabi",
      "article-32ffa2d3",
      "32ffa2d3",
      "arista-ng-firewall-command-injection-rce-vulnerabi-77f433",
      "arista-ng-firewall-command-injection-rce-vulnerability"
    ]
  },
  {
    "slug": "adobe-acrobat-reader-jbig2-oob-write-rce-4eebcf35",
    "title": "Adobe Acrobat Reader JBIG2 OOB Write RCE",
    "summary": "Adobe Acrobat Reader DC’s JBIG2 parser contains an out-of-bounds write flaw, CVE-2026-140208, enabling remote code execution. The CVSS rating is 7.8; exploitation requires user interaction, such as opening a malicious file, and can compromise the host system. Adobe has issued a patch; users should install the update and avoid opening untrusted documents to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1249/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-140208"
    ],
    "additionalSources": [],
    "aliases": [
      "adobe-acrobat-reader-jbig2-oob-write-rce",
      "article-4eebcf35",
      "4eebcf35",
      "adobe-acrobat-reader-jbig2-oob-write-rce-77f431"
    ]
  },
  {
    "slug": "adobe-acrobat-reader-jpeg2000-oob-write-rce-e3362886",
    "title": "Adobe Acrobat Reader JPEG2000 OOB Write RCE",
    "summary": "Adobe Acrobat Reader DC’s JPEG2000 parser has an out-of-bounds write flaw, CVE-2026-140198, that allows remote code execution. With a CVSS score of 7.8, the vulnerability needs user interaction, such as opening a malicious file, and can compromise the system. Adobe released a patch; users should apply it promptly and avoid opening untrusted documents to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1248/",
    "publishedAt": "2026-12-10T06:00:00.000Z",
    "cves": [
      "CVE-2026-140198"
    ],
    "additionalSources": [],
    "aliases": [
      "adobe-acrobat-reader-jpeg2000-oob-write-rce",
      "article-e3362886",
      "e3362886",
      "adobe-acrobat-reader-jpeg2000-oob-write-rce-77f430"
    ]
  },
  {
    "slug": "palo-alto-exploit-attempts-target-pan-os-cve-2026-d30a9c16",
    "title": "Palo Alto Exploit Attempts Target PAN-OS CVE-2026-0342",
    "summary": "Palo Alto Networks reports active exploit attempts against the high-severity PAN-OS vulnerability CVE-2026-0342, which can force firewalls to reboot. The flaw, with a CVSS score of 8.3, permits unauthenticated remote attackers to crash devices, creating a significant operational risk. Palo Alto released a patch in its latest update; administrators should apply it promptly and monitor firewall logs for reboot activity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/pan-os-exploit-crash-firewalls/",
    "publishedAt": "2026-12-10T05:37:40.000Z",
    "cves": [
      "CVE-2026-0342"
    ],
    "additionalSources": [],
    "aliases": [
      "palo-alto-exploit-attempts-target-pan-os-cve-2026",
      "article-d30a9c16",
      "d30a9c16",
      "palo-alto-exploit-attempts-target-pan-os-cve-2026-664130",
      "palo-alto-exploit-attempts-target-pan-os-cve-2026-0342"
    ]
  },
  {
    "slug": "openjs-eclipse-warn-against-sorona-bug-bounty-dd34c441",
    "title": "OpenJS, Eclipse Warn Against Sorona Bug Bounty",
    "summary": "OpenJS and Eclipse have issued a warning against Sorona, an unauthorized bug bounty platform alleged to collect vulnerability reports without providing payment. The organizations highlight concerns that Sorona’s model undermines bounty practices and may expose researchers to legal and financial risks. Stakeholders are advised to verify the legitimacy of bounty programs and ensure compliance with established open-source security contribution guidelines.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/sorona-bug-bounty",
    "publishedAt": "2026-12-10T05:27:31.819Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openjs-eclipse-warn-against-sorona-bug-bounty",
      "article-dd34c441",
      "dd34c441",
      "openjs-eclipse-warn-against-sorona-bug-bounty-725c56"
    ]
  },
  {
    "slug": "usn-9760-1-asyncssh-vulnerability-872a2e2e",
    "title": "USN-9760-1: AsyncSSH vulnerability",
    "summary": "If a user or automated system were tricked into downloading files from a malicious or compromised SFTP server, a remote attacker could possibly use this issue to perform a directory traversal attack and write or overwrite arbitrary files with the privileges of the user invoking the program.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9760-1",
    "publishedAt": "2026-12-10T05:06:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9760-1-asyncssh-vulnerability",
      "article-872a2e2e",
      "872a2e2e",
      "usn-9760-1-asyncssh-vulnerability-7e245c"
    ]
  },
  {
    "slug": "nginx-discloses-six-security-flaws-that-could-let-d9a104fb",
    "title": "NGINX Discloses Six Security Flaws That Could Let Hackers Crash Web Servers and Leak Memory",
    "summary": "NGINX released version 1.30.9 on December 9, 2026, to fix six security vulnerabilities that can disrupt web traffic or expose server memory under certain configurations. The official release notes detail issues in request handling, TLS 1.3, HTTP/3, and MP4 processing. All six fixes are also available in NGINX Open Source 1.31.11, the mainline release.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nginx-vulnerability-expose-memory/",
    "publishedAt": "2026-12-10T04:49:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nginx-discloses-six-security-flaws-that-could-let",
      "article-d9a104fb",
      "d9a104fb",
      "nginx-discloses-six-security-flaws-that-could-let-3228dd",
      "nginx-discloses-six-security-flaws-that-could-let-hackers-cr"
    ]
  },
  {
    "slug": "msi-investigating-possible-security-breach-followi-12dd52f9",
    "title": "MSI Investigating Possible Security Breach Following Suspected Unauthorized Access",
    "summary": "MSI is investigating a possible security breach after detecting suspected unauthorized access to its membership service system. In a December 7, 2026 security statement, the PC hardware maker said some member data may be involved.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/msi-security-breach/",
    "publishedAt": "2026-12-10T03:46:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "msi-investigating-possible-security-breach-followi",
      "article-12dd52f9",
      "12dd52f9",
      "msi-investigating-possible-security-breach-followi-1981b9",
      "msi-investigating-possible-security-breach-following-suspect"
    ]
  },
  {
    "slug": "cloud-init-config-drive-data-leak-vulnerability-ae4dc4c9",
    "title": "cloud-init Config Drive Data Leak Vulnerability",
    "summary": "A flaw in cloud-init’s OpenStack config drive data source allows local attackers to read instance administrator passwords. The vulnerability stems from missing access controls, enabling privilege escalation; no public exploit yet, but potential for local code execution. Ubuntu has released patch USN-9759-1; administrators should update cloud-init to the latest version or apply the provided workaround.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9759-1",
    "publishedAt": "2026-12-10T03:46:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloud-init-config-drive-data-leak-vulnerability",
      "article-ae4dc4c9",
      "ae4dc4c9",
      "cloud-init-config-drive-data-leak-vulnerability-7e24af"
    ]
  },
  {
    "slug": "hashicorp-hcp-terraform-breach-services-suspended-19dc2b44",
    "title": "HashiCorp HCP Terraform Breach, Services Suspended",
    "summary": "HashiCorp confirmed attackers accessed its HCP Terraform platform, the hosted infrastructure management service formerly known as Terraform Cloud. The breach involved unauthorized intrusion; HashiCorp suspended services to contain the incident, but no restoration date or evidence of data exfiltration was disclosed. Security teams should monitor for credential compromise, review access logs, and apply any vendor guidance from HCSEC-2026-64.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hashicorp-hcp-terraform-cloud/",
    "publishedAt": "2026-12-10T03:43:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hashicorp-hcp-terraform-breach-services-suspended",
      "article-19dc2b44",
      "19dc2b44",
      "hashicorp-hcp-terraform-breach-services-suspended-750ac7"
    ]
  },
  {
    "slug": "nemesiis-vulnerability-exploited-across-1-500-iis-f7e3e3b8",
    "title": "NemesIIS Vulnerability Exploited Across 1,500 IIS Servers",
    "summary": "Microsoft’s NemesIIS .NET Framework flaw, CVE-2026-142748, was exploited after the vendor released a patch. The flaw permits remote code execution via crafted requests, enabling full system compromise; Huntress recorded attacks on 1,579 IIS servers across 1,437 organizations. Administrators must apply the Microsoft security update immediately, verify patch deployment, and monitor for anomalous activity to mitigate exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/nemesiis-flaw-under-attack/",
    "publishedAt": "2026-12-10T02:30:45.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-vulnerability-exploited-across-1-500-iis",
      "article-f7e3e3b8",
      "f7e3e3b8",
      "nemesiis-vulnerability-exploited-across-1-500-iis-30948c",
      "nemesiis-vulnerability-exploited-across-1-500-iis-servers"
    ]
  },
  {
    "slug": "github-reports-five-incidents-degrading-service-pe-5b3a2cfc",
    "title": "GitHub Reports Five Incidents Degrading Service Performance",
    "summary": "GitHub experienced five incidents in November that degraded performance across its services. The incidents caused intermittent slowdowns and timeouts for users accessing repositories, issues, and the API, but no data loss or breach was reported. GitHub has applied internal diagnostics and is monitoring service health, with no public patch required.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/news-insights/company-news/github-availability-report-november-2026/",
    "publishedAt": "2026-12-10T01:36:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-reports-five-incidents-degrading-service-pe",
      "article-5b3a2cfc",
      "5b3a2cfc",
      "github-reports-five-incidents-degrading-service-pe-1ad0f5",
      "github-reports-five-incidents-degrading-service-performance"
    ]
  },
  {
    "slug": "usn-9757-1-dcmtk-vulnerabilities-a88e43a5",
    "title": "USN-9757-1: DCMTK vulnerabilities",
    "summary": "The fix for this issue was originally released for Ubuntu 16.04 LTS, Ubuntu 18.04 LTS, Ubuntu 20.04 LTS, and Ubuntu 22.04 LTS in USN-5882-1, but it was incomplete. (CVE-2022-2120) Zahra Mirzamomen and Marcel Böhme discovered that the dcmqrscp tool in DCMTK incorrectly handled malformed configuration files. A local attacker could possibly use this issue to cause DCMTK to crash, resulting in a denial of service.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9757-1",
    "publishedAt": "2026-12-10T00:16:33.000Z",
    "cves": [
      "CVE-2022-2120",
      "CVE-2022-4981",
      "CVE-2022-43272",
      "CVE-2024-28130",
      "CVE-2024-34508",
      "CVE-2024-34509",
      "CVE-2024-47796",
      "CVE-2024-52333",
      "CVE-2025-2357",
      "CVE-2025-9732",
      "CVE-2025-14607",
      "CVE-2025-14841",
      "CVE-2025-25474",
      "CVE-2025-25475"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9757-1-dcmtk-vulnerabilities",
      "article-a88e43a5",
      "a88e43a5",
      "usn-9757-1-dcmtk-vulnerabilities-7e24b7"
    ]
  },
  {
    "slug": "microsoft-iis-nemesiis-vulnerability-cve-2026-1427-a02205c4",
    "title": "Microsoft IIS NemesIIS Vulnerability (CVE-2026-142748) Enables Unauthenticated Remote Code Execution",
    "summary": "Microsoft IIS servers worldwide were compromised by the NemesIIS vulnerability (CVE-2026-142748), allowing attackers to execute arbitrary code without authentication. The flaw permits crafted HTTP requests to inject malicious code into ASP.NET applications, enabling remote code execution, credential harvesting, and system enumeration. Microsoft released an out-of-band patch and urged administrators to apply it immediately, disable ASP.NET endpoints, and enable SentinelOne protection.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/nemesiis-cve-2026-142748-unauthenticated-remote-code-execution-in-asp-net-on-net-framework-exploited/",
    "publishedAt": "2026-12-09T23:29:40.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [
      {
        "source": "SentinelOne",
        "sourceUrl": "https://www.sentinelone.com/blog/detecting-nemesiis-flaw-how-sentinelone-protects-against-unauthenticated-requests-running-code-on-iis-servers/"
      }
    ],
    "aliases": [
      "microsoft-iis-nemesiis-vulnerability-cve-2026-1427",
      "article-a02205c4",
      "a02205c4",
      "microsoft-iis-nemesiis-vulnerability-cve-2026-1427-4be322",
      "microsoft-iis-nemesiis-vulnerability-cve-2026-142748-enables"
    ]
  },
  {
    "slug": "hashicorp-suspends-terraform-services-after-breach-1bc2e8bf",
    "title": "HashiCorp Suspends Terraform Services After Breach",
    "summary": "HashiCorp discovered attackers gained unauthorized access to its HCP Terraform cloud environment, prompting service suspension. The breach exposed internal Terraform configurations and potentially sensitive IaC artifacts, though no exfiltration evidence has surfaced. HashiCorp is conducting a forensic investigation, halted Terraform operations, and will issue remediation guidance once root causes are identified.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hashicorp-confirms-terraform-cloud-breach-suspends-services/",
    "publishedAt": "2026-12-09T23:05:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hashicorp-suspends-terraform-services-after-breach",
      "article-1bc2e8bf",
      "1bc2e8bf",
      "hashicorp-suspends-terraform-services-after-breach-6432c8"
    ]
  },
  {
    "slug": "bias-in-cybersecurity-undermines-risk-prioritizati-27ec3d6f",
    "title": "Bias in Cybersecurity Undermines Risk Prioritization",
    "summary": "The article examines how incomplete telemetry, untested controls, and headline-driven priorities can give security teams false confidence and divert resources from actual risks. Bias in data collection and analysis leads to misaligned threat assessments and suboptimal allocation of security budgets. The author recommends objective metrics, continuous monitoring, and bias mitigation practices to align security efforts with real risk exposure.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/the-hidden-cost-of-bias-in-cybersecurity/",
    "publishedAt": "2026-12-09T23:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "bias-in-cybersecurity-undermines-risk-prioritizati",
      "article-27ec3d6f",
      "27ec3d6f",
      "bias-in-cybersecurity-undermines-risk-prioritizati-6b1a07",
      "bias-in-cybersecurity-undermines-risk-prioritization"
    ]
  },
  {
    "slug": "red-hat-releases-luksmeta-update-for-moderate-vuln-4f91023c",
    "title": "Red Hat Releases Luksmeta Update for Moderate Vulnerability",
    "summary": "Red Hat issued a security update for the luksmeta component in RHEL 9.8 Extended Update Support, addressing a moderate-impact vulnerability. The flaw allows local users to gain elevated privileges through improper handling of metadata files, potentially enabling unauthorized system modifications. Red Hat recommends applying the patch immediately and reviewing system logs for anomalous activity; no workarounds are currently available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111465",
    "publishedAt": "2026-12-09T22:35:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-luksmeta-update-for-moderate-vuln",
      "article-4f91023c",
      "4f91023c",
      "red-hat-releases-luksmeta-update-for-moderate-vuln-2eef09",
      "red-hat-releases-luksmeta-update-for-moderate-vulnerability"
    ]
  },
  {
    "slug": "unit-42-details-active-exploitation-of-nemesiis-vu-a8dce6be",
    "title": "Unit 42 Details Active Exploitation of NemesIIS Vulnerability",
    "summary": "Unit 42 reports that NemesIIS (CVE-2026-142748) is a critical unauthenticated RCE flaw in Microsoft IIS ASP.NET exploited in the wild. The vulnerability permits arbitrary code execution via crafted requests, with public PoC and confirmed active exploitation. Administrators should apply vendor patches immediately, monitor traffic for suspicious requests, and enable additional logging.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/",
    "publishedAt": "2026-12-09T22:30:29.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "unit-42-details-active-exploitation-of-nemesiis-vu",
      "article-a8dce6be",
      "a8dce6be",
      "unit-42-details-active-exploitation-of-nemesiis-vu-7b914b",
      "unit-42-details-active-exploitation-of-nemesiis-vulnerabilit"
    ]
  },
  {
    "slug": "chromium-vulnerabilities-updated-for-december-2026-b8145ad4",
    "title": "Chromium Vulnerabilities Updated for December 2026",
    "summary": "The update lists Chromium vulnerabilities found in December 2026, affecting the rendering engine and plugin architecture. Root causes include improper input validation and memory safety violations, enabling remote code execution or privilege escalation with CVSS up to 8.5. Palo Alto Networks recommends applying the latest Chromium patch set or upgrading to the next stable release to mitigate all flaws.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/PAN-SA-2026-0016",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chromium-vulnerabilities-updated-for-december-2026",
      "article-b8145ad4",
      "b8145ad4",
      "chromium-vulnerabilities-updated-for-december-2026-101918"
    ]
  },
  {
    "slug": "idira-secrets-manager-vulnerability-cve-2026-0341-cd9569ee",
    "title": "Idira Secrets Manager Vulnerability CVE-2026-0341",
    "summary": "CVE-2026-0341 allows privileged users to bypass access controls in Idira Secrets Manager by exploiting an improper check for unusual conditions. The flaw stems from a missing validation step in permission logic, enabling unauthorized secret retrieval with a CVSS score of 7.2. Idira released a patch enforcing proper checks; administrators should apply it immediately to stop data exposure.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0341",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0341"
    ],
    "additionalSources": [],
    "aliases": [
      "idira-secrets-manager-vulnerability-cve-2026-0341",
      "article-cd9569ee",
      "cd9569ee",
      "idira-secrets-manager-vulnerability-cve-2026-0341-7ae305"
    ]
  },
  {
    "slug": "idira-pam-self-hosted-session-fixation-via-saml-8d9bca8f",
    "title": "Idira PAM Self-Hosted Session Fixation via SAML",
    "summary": "Idira PAM Self-Hosted is vulnerable to session fixation through its SAML login flow, as identified by CVE-2026-0332. The flaw allows an attacker to set a valid session identifier before authentication, enabling hijacked sessions after user login. Administrators should apply the vendor-issued patch, enforce strict session token regeneration post-login, and monitor for anomalous session usage.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0332",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0332"
    ],
    "additionalSources": [],
    "aliases": [
      "idira-pam-self-hosted-session-fixation-via-saml",
      "article-8d9bca8f",
      "8d9bca8f",
      "idira-pam-self-hosted-session-fixation-via-saml-7ae305"
    ]
  },
  {
    "slug": "palo-alto-networks-patches-idira-pam-log-disclosur-fe6bbe6d",
    "title": "Palo Alto Networks Patches Idira PAM Log Disclosure Flaw",
    "summary": "Palo Alto Networks issued a security advisory for CVE-2026-0337 affecting Idira PAM Self-Hosted Privileged Session Manager instances. The medium-severity flaw stems from sensitive information disclosure mechanisms that expose confidential system details within local deployment logs. Administrators must apply the latest software updates and restrict access to deployment logging files to mitigate exposure risks.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0337",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0337"
    ],
    "additionalSources": [],
    "aliases": [
      "palo-alto-networks-patches-idira-pam-log-disclosur",
      "article-fe6bbe6d",
      "fe6bbe6d",
      "palo-alto-networks-patches-idira-pam-log-disclosur-7ae305",
      "palo-alto-networks-patches-idira-pam-log-disclosure-flaw"
    ]
  },
  {
    "slug": "idira-secrets-manager-vulnerable-to-man-in-the-mid-7642ade8",
    "title": "Idira Secrets Manager Vulnerable to Man-in-the-Middle Code Execution",
    "summary": "Palo Alto Networks disclosed a security vulnerability in Idira Secrets Manager affecting Windows operating system deployments. Designated as CVE-2026-0333 with a medium severity rating, the flaw permits man-in-the-middle attackers to execute arbitrary code during communications. Security teams should implement official patches from the vendor and enforce encrypted communication channels to mitigate execution risks.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0333",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0333"
    ],
    "additionalSources": [],
    "aliases": [
      "idira-secrets-manager-vulnerable-to-man-in-the-mid",
      "article-7642ade8",
      "7642ade8",
      "idira-secrets-manager-vulnerable-to-man-in-the-mid-7ae305",
      "idira-secrets-manager-vulnerable-to-man-in-the-middle-code-e"
    ]
  },
  {
    "slug": "palo-alto-discloses-idira-pam-authorization-flaw-c-dc3b557f",
    "title": "Palo Alto Discloses Idira PAM Authorization Flaw CVE-2026-0339",
    "summary": "Palo Alto Networks PSIRT disclosed CVE-2026-0339 affecting Idira PAM Self-Hosted Digital Vault. The vulnerability is an improper authorization flaw rated MEDIUM severity, indicating inadequate access control enforcement within the Digital Vault component. Administrators operating Idira PAM Self-Hosted should review the Palo Alto Networks PSIRT advisory for CVE-2026-0339 and apply vendor-provided remediation guidance to affected deployments.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0339",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0339"
    ],
    "additionalSources": [],
    "aliases": [
      "palo-alto-discloses-idira-pam-authorization-flaw-c",
      "article-dc3b557f",
      "dc3b557f",
      "palo-alto-discloses-idira-pam-authorization-flaw-c-7ae305",
      "palo-alto-discloses-idira-pam-authorization-flaw-cve-2026-03"
    ]
  },
  {
    "slug": "idira-pam-digital-vault-pki-authorization-flaw-4bd19fdf",
    "title": "Idira PAM Digital Vault PKI Authorization Flaw",
    "summary": "CVE-2026-0334 exposes an improper authorization flaw in Idira PAM Self-Hosted Digital Vault’s PKI implementation, allowing attackers to bypass authentication controls. The vulnerability permits unauthorized elevation of privileges and potential data exfiltration, with a CVSS score indicating medium severity. Idira has issued a patch; security teams should apply the update immediately and verify PKI configuration integrity.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0334",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0334"
    ],
    "additionalSources": [],
    "aliases": [
      "idira-pam-digital-vault-pki-authorization-flaw",
      "article-4bd19fdf",
      "4bd19fdf",
      "idira-pam-digital-vault-pki-authorization-flaw-7ae305"
    ]
  },
  {
    "slug": "pan-os-improper-signature-validation-vulnerability-ebe14289",
    "title": "PAN-OS Improper Signature Validation Vulnerability",
    "summary": "CVE-2026-0342 reveals an improper signature validation flaw in Palo Alto Networks PAN-OS, enabling attackers to forge valid signatures and bypass authentication mechanisms. The vulnerability allows unauthorized configuration changes and potential remote code execution, with a CVSS score reflecting high severity. Palo Alto Networks has released a patch; administrators should apply the update promptly and validate signature verification settings.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0342",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0342"
    ],
    "additionalSources": [],
    "aliases": [
      "pan-os-improper-signature-validation-vulnerability",
      "article-ebe14289",
      "ebe14289",
      "pan-os-improper-signature-validation-vulnerability-7ae305"
    ]
  },
  {
    "slug": "idira-pam-vulnerability-exposes-improper-authoriza-9fdf91fe",
    "title": "Idira PAM Vulnerability Exposes Improper Authorization",
    "summary": "Idira PAM Self-Hosted Digital Vault suffers an improper authorization flaw (CVE-2026-0335) that allows authenticated users to access privileged functions beyond their intended scope. The vulnerability arises from insufficient role-based access checks during configuration changes, enabling privilege escalation within the vault management interface. Idira recommends applying the latest patch, enforcing least-privilege roles, and reviewing audit logs for unauthorized changes.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0335",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0335"
    ],
    "additionalSources": [],
    "aliases": [
      "idira-pam-vulnerability-exposes-improper-authoriza",
      "article-9fdf91fe",
      "9fdf91fe",
      "idira-pam-vulnerability-exposes-improper-authoriza-7ae305",
      "idira-pam-vulnerability-exposes-improper-authorization"
    ]
  }
];
