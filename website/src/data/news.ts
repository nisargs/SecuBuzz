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
    "slug": "ryanair-payment-provider-breach-exposes-500k-passe-c7ec37b2",
    "title": "Ryanair Payment Provider Breach Exposes 500k Passenger Data",
    "summary": "Ryanair disclosed a breach at payment processor APEXX that exposed personal data of about 500,000 passengers. The leak contains names, contact details, and possibly payment credentials, but no financial loss or credential theft has been reported. Ryanair advises passengers to monitor accounts and change passwords while awaiting a full incident report from APEXX.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ryanair-data-breach-at-payment-provider-impacts-500-000-passengers/",
    "publishedAt": "2026-12-11T20:16:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ryanair-payment-provider-breach-exposes-500k-passe",
      "article-c7ec37b2",
      "c7ec37b2",
      "ryanair-payment-provider-breach-exposes-500k-passe-1e3e03",
      "ryanair-payment-provider-breach-exposes-500k-passenger-data"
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
    "slug": "nemesiis-exploitation-surges-as-attackers-hunt-for-e28348c3",
    "title": "NemesIIS Exploitation Surges as Attackers Hunt for ASP.NET Keys",
    "summary": "The critical flaw impacting Microsoft Internet Information Services (IIS) has been exploited in several thousand attacks so far, and patching may not be enough to fully mitigate the threat. The vulnerability is tracked as CVE-2026-142748.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/nemesiis-exploitation-surges-attackers-asp-net-keys",
    "publishedAt": "2026-12-11T18:26:41.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-exploitation-surges-as-attackers-hunt-for",
      "article-e28348c3",
      "e28348c3",
      "nemesiis-exploitation-surges-as-attackers-hunt-for-24b649",
      "nemesiis-exploitation-surges-as-attackers-hunt-for-asp-net-k"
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
    "slug": "wiz-blocks-active-nemesiis-cve-2026-142748-exploit-1eacc16e",
    "title": "Wiz Blocks Active NemesIIS CVE-2026-142748 Exploitation",
    "summary": "The NemesIIS vulnerability (CVE-2026-142748) allows attackers to execute arbitrary code on Microsoft IIS servers via malformed HTTP requests. Wiz Runtime Sensor detects and blocks exploitation attempts in real time, preventing service disruption while administrators apply patches. Security teams should enable the sensor, monitor alerts, and schedule timely IIS updates to eliminate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/blocking-active-nemesiis-exploitation-with-the-wiz-sensor",
    "publishedAt": "2026-12-11T16:13:38.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "wiz-blocks-active-nemesiis-cve-2026-142748-exploit",
      "article-1eacc16e",
      "1eacc16e",
      "wiz-blocks-active-nemesiis-cve-2026-142748-exploit-24e45f",
      "wiz-blocks-active-nemesiis-cve-2026-142748-exploitation"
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
    "slug": "cryptomus-rebrands-as-enigmoss-adopts-botnet-model-d56b29f9",
    "title": "Cryptomus Rebrands as Enigmoss, Adopts Botnet Model",
    "summary": "The UK sanctioned exchange Cryptomus, which processed billions for Russian banks, has rebranded to Enigmoss and adopted a botnet-like infrastructure. The new architecture lets the platform swap storefronts and brand identities quickly when domains are seized, keeping operations alive. Security teams should monitor domain registrations and certificate logs for Enigmoss to detect and disrupt its evolving front-end infrastructure.",
    "category": "General",
    "severity": "LOW",
    "source": "Krebs on Security",
    "sourceUrl": "https://krebsonsecurity.com/2026/12/sanctioned-exchange-cryptomus-rebrands-embraces-botnet-model/",
    "publishedAt": "2026-12-11T13:07:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cryptomus-rebrands-as-enigmoss-adopts-botnet-model",
      "article-d56b29f9",
      "d56b29f9",
      "cryptomus-rebrands-as-enigmoss-adopts-botnet-model-72eb64"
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
    "slug": "cisa-adds-cve-2026-140097-to-exploited-vulnerabili-f8b38024",
    "title": "CISA Adds CVE-2026-140097 to Exploited Vulnerabilities Catalog",
    "summary": "CISA added CVE-2026-140097, an improper encoding or escaping flaw in Vite, to its Known Exploited Vulnerabilities catalog after confirming active exploitation. The vulnerability permits attackers to inject malicious output into web applications, potentially enabling remote code execution on publicly exposed assets. Federal agencies must prioritize patching or applying mitigations per BOD 26-04 to prevent total control takeover.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/11/cisa-adds-one-known-exploited-vulnerability-catalog",
    "publishedAt": "2026-12-11T12:00:00.000Z",
    "cves": [
      "CVE-2026-140097"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-cve-2026-140097-to-exploited-vulnerabili",
      "article-f8b38024",
      "f8b38024",
      "cisa-adds-cve-2026-140097-to-exploited-vulnerabili-4c8d33",
      "cisa-adds-cve-2026-140097-to-exploited-vulnerabilities-catal"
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
    "slug": "microsoft-patches-actively-exploited-iis-rce-flaw-d57bd702",
    "title": "Microsoft Patches Actively Exploited IIS RCE Flaw",
    "summary": "Microsoft released an emergency patch for a critical IIS RCE flaw that has been actively exploited in the wild. The flaw, CVE-2026-105519 with CVSS 8.1, arises from improper path equivalence resolution in ASP.NET Forms, enabling unauthenticated attackers to execute arbitrary code. Microsoft issued an out-of-band update; administrators should apply the patch immediately and verify ASP.NET Forms settings to mitigate exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/microsoft-releases-emergency-patch-for.html",
    "publishedAt": "2026-12-11T05:03:54.000Z",
    "cves": [
      "CVE-2026-105519"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-patches-actively-exploited-iis-rce-flaw",
      "article-d57bd702",
      "d57bd702",
      "microsoft-patches-actively-exploited-iis-rce-flaw-b274cf"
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
    "slug": "nemesiis-vulnerability-exploited-honeypots-detect-fb50574b",
    "title": "NemesIIS Vulnerability Exploited, Honeypots Detect Steady Scanning",
    "summary": "The NemesIIS vulnerability (CVE-2026-142748) is actively exploited, prompting SANS to raise its Infocon to yellow as honeypots record widespread scanning. About 400 scanning sources per hour trigger thousands of compromise reports, showing attackers use fresh infrastructure and long-compromised routers. Security teams should monitor for CVE-2026-142748 activity, apply vendor patches, and harden IIS configurations to block exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33600",
    "publishedAt": "2026-12-10T18:27:32.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-vulnerability-exploited-honeypots-detect",
      "article-fb50574b",
      "fb50574b",
      "nemesiis-vulnerability-exploited-honeypots-detect-57dd84",
      "nemesiis-vulnerability-exploited-honeypots-detect-steady-sca"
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
    "slug": "critical-asp-net-nemesiis-flaw-under-mass-exploita-c711547f",
    "title": "Critical ASP.NET NemesIIS Flaw Under Mass Exploitation, Impacting Over 2,200 Hosts",
    "summary": "A newly patched critical ASP.NET vulnerability codenamed NemesIIS is proving to be quite the cyber nemesis as it comes under widespread exploitation following public disclosure. The vulnerability, tracked as CVE-2026-142748 (CVSS score: 9.8), was discovered by Searchlight Cyber researcher Adam Kues in the ASP.NET Framework and Microsoft's Internet Information Services (IIS) web server.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-aspnet-nemesiis-flaw-under.html",
    "publishedAt": "2026-12-10T14:00:57.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "critical-asp-net-nemesiis-flaw-under-mass-exploita",
      "article-c711547f",
      "c711547f",
      "critical-asp-net-nemesiis-flaw-under-mass-exploita-36382d",
      "critical-asp-net-nemesiis-flaw-under-mass-exploitation-impac"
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
    "slug": "cloudflare-ends-1-1-1-1-dns-service-in-belgium-21e69f2b",
    "title": "Cloudflare Ends 1.1.1.1 DNS Service in Belgium",
    "summary": "Cloudflare will cease serving its 1.1.1.1 public DNS resolver to Belgium-geolocated IP addresses on January 2, 2027. The discontinuation stems from regulatory compliance requirements and may disrupt website and application loading for dependent users and businesses. Affected organizations should migrate to alternative DNS resolvers or configure fallback mechanisms before the cutoff date to maintain connectivity.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cloudflare-1-1-1-1-dns-stop-working/",
    "publishedAt": "2026-12-10T13:36:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-ends-1-1-1-1-dns-service-in-belgium",
      "article-21e69f2b",
      "21e69f2b",
      "cloudflare-ends-1-1-1-1-dns-service-in-belgium-1eef17"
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
    "slug": "hashicorp-suspends-hcp-terraform-after-breach-7b90676e",
    "title": "HashiCorp Suspends HCP Terraform After Breach",
    "summary": "Unauthorized access within HCP Terraform prompted HashiCorp to suspend the cloud service following detected malicious build system activity. The intrusion compromised the Terraform SaaS platform used by enterprises for infrastructure-as-code management, triggering incident response containment measures. Customers must await forensic results, rotate potentially exposed credentials, and monitor HashiCorp security bulletins for service restoration updates.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/10/hashicorp-hcp-terraform-breach-service-suspended/",
    "publishedAt": "2026-12-10T13:32:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hashicorp-suspends-hcp-terraform-after-breach",
      "article-7b90676e",
      "7b90676e",
      "hashicorp-suspends-hcp-terraform-after-breach-61444f"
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
  },
  {
    "slug": "idira-pam-exposes-sensitive-data-in-logs-f3d037f7",
    "title": "Idira PAM Exposes Sensitive Data in Logs",
    "summary": "Idira PAM Self-Hosted Digital Vault contains a medium-severity flaw (CVE-2026-0336) that leaks sensitive information through deployment logs. The issue stems from unfiltered logging of authentication tokens and configuration parameters during deployment, exposing credentials to anyone with log access. Idira advises updating to the latest release, disabling verbose logging, and rotating credentials to mitigate exposure.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0336",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0336"
    ],
    "additionalSources": [],
    "aliases": [
      "idira-pam-exposes-sensitive-data-in-logs",
      "article-f3d037f7",
      "f3d037f7",
      "idira-pam-exposes-sensitive-data-in-logs-7ae305"
    ]
  },
  {
    "slug": "cve-2026-0340-idira-pam-self-hosted-enables-authen-d1b450a6",
    "title": "CVE-2026-0340 Idira PAM Self-Hosted Enables Authenticated RCE",
    "summary": "CVE-2026-0340 is an authenticated remote code execution flaw in Idira PAM Self-Hosted that attackers exploit by authenticating as privileged users. The vulnerability allows attackers to run arbitrary code on the PAM server, with a CVSS score of 7.5 and a PoC. Palo Alto recommends applying the vendor-issued patch or upgrading to the latest Idira PAM version to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0340",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0340"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-0340-idira-pam-self-hosted-enables-authen",
      "article-d1b450a6",
      "d1b450a6",
      "cve-2026-0340-idira-pam-self-hosted-enables-authen-7ae305",
      "cve-2026-0340-idira-pam-self-hosted-enables-authenticated-rc"
    ]
  },
  {
    "slug": "pan-os-vulnerability-cve-2026-0343-enables-authent-ee5e703c",
    "title": "PAN-OS Vulnerability CVE-2026-0343 Enables Authenticated RCE",
    "summary": "CVE-2026-0343 is an authenticated remote code execution flaw in Palo Alto Networks PAN-OS that attackers exploit by logging in with privileged credentials. The flaw permits arbitrary code execution on the firewall, with a CVSS score of 7.8 and a publicly available PoC. Palo Alto recommends applying the vendor patch or upgrading to the latest PAN-OS release to close the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/CVE-2026-0343",
    "publishedAt": "2026-12-09T22:20:00.000Z",
    "cves": [
      "CVE-2026-0343"
    ],
    "additionalSources": [],
    "aliases": [
      "pan-os-vulnerability-cve-2026-0343-enables-authent",
      "article-ee5e703c",
      "ee5e703c",
      "pan-os-vulnerability-cve-2026-0343-enables-authent-7ae305",
      "pan-os-vulnerability-cve-2026-0343-enables-authenticated-rce"
    ]
  },
  {
    "slug": "usn-9755-1-tar-vulnerabilities-2423ccab",
    "title": "USN-9755-1: tar vulnerabilities",
    "summary": "A local attacker with write access to a directory being backed up could possibly use this issue to influence the restore process and create, rename or overwrite files outside the intended extraction directory, resulting in unauthorized file modification or privilege escalation. (CVE-2026-18477) It was discovered that tar incorrectly handled hardlink targets when extracting an archive with the --one-top-level option.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9755-1",
    "publishedAt": "2026-12-09T22:15:28.000Z",
    "cves": [
      "CVE-2026-18477",
      "CVE-2026-18508"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9755-1-tar-vulnerabilities",
      "article-2423ccab",
      "2423ccab",
      "usn-9755-1-tar-vulnerabilities-7e24be"
    ]
  },
  {
    "slug": "ubuntu-libxi-denial-of-service-vulnerability-5e35cde9",
    "title": "Ubuntu libXi Denial-of-Service Vulnerability",
    "summary": "A remote denial-of-service flaw in libXi lets attackers crash applications by sending malformed X server replies. The bug, CVE-2026-93541, mismanages reply data, causing a crash without authentication or code execution. Ubuntu patched the issue in 18.04, 20.04, 22.04, 24.04, 26.04, and 26.10; users should update to mitigate the vulnerability across all affected releases.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9756-1",
    "publishedAt": "2026-12-09T21:41:00.000Z",
    "cves": [
      "CVE-2026-93541"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-libxi-denial-of-service-vulnerability",
      "article-5e35cde9",
      "5e35cde9",
      "ubuntu-libxi-denial-of-service-vulnerability-7e24ba"
    ]
  },
  {
    "slug": "supreme-court-extends-1988-act-to-online-video-13c21cf0",
    "title": "Supreme Court Extends 1988 Act to Online Video",
    "summary": "The Supreme Court ruled that the 1988 Video Privacy Protection Act applies to online video consumers. The decision extends the Act’s privacy protections to digital platforms, potentially affecting targeted advertising and data broker practices. Industry stakeholders should review compliance requirements and update privacy policies to align with the expanded legal scope.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/supreme-court-1988-vppa-online-video-ruling",
    "publishedAt": "2026-12-09T21:32:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "supreme-court-extends-1988-act-to-online-video",
      "article-13c21cf0",
      "13c21cf0",
      "supreme-court-extends-1988-act-to-online-video-baa78e"
    ]
  },
  {
    "slug": "red-hat-releases-libreswan-update-for-rhel-9-3750f09b",
    "title": "Red Hat Releases Libreswan Update for RHEL 9",
    "summary": "Red Hat released a moderate-impact update for libreswan on RHEL 9, fixing several security bugs and adding enhancements. The advisory notes that each vulnerability has a CVSS base score, with links to the corresponding CVE entries for detailed severity. Red Hat recommends applying the update promptly to preserve secure IPsec operations and prevent exploitation of the identified flaws.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111605",
    "publishedAt": "2026-12-09T21:20:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-libreswan-update-for-rhel-9",
      "article-3750f09b",
      "3750f09b",
      "red-hat-releases-libreswan-update-for-rhel-9-2eef10"
    ]
  },
  {
    "slug": "fortra-confirms-cobalt-strike-disruption-was-a-cyb-503f169a",
    "title": "Fortra Confirms Cobalt Strike Disruption Was a Cyberattack",
    "summary": "Fortra confirmed that an undisclosed incident involving the revocation of all Cobalt Strike licenses and the shutdown of its download server was a cyberattack. The attack reportedly included an AI-assisted component, suggesting automated exploitation of the tool’s distribution mechanism. Fortra advises users to revoke compromised licenses, monitor for unauthorized activity, and apply any available security updates to mitigate future incidents.",
    "category": "General",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/fortra-confirms-cobalt-strike-disruption-cyberattack",
    "publishedAt": "2026-12-09T21:14:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fortra-confirms-cobalt-strike-disruption-was-a-cyb",
      "article-503f169a",
      "503f169a",
      "fortra-confirms-cobalt-strike-disruption-was-a-cyb-3f76a8",
      "fortra-confirms-cobalt-strike-disruption-was-a-cyberattack"
    ]
  },
  {
    "slug": "chromeos-update-addresses-cachestorage-vulnerabili-9b062d9f",
    "title": "ChromeOS Update Addresses CacheStorage Vulnerability",
    "summary": "Google released ChromeOS OS 16868.39.0 and browser 158.0.8127.135, fixing a high-severity CacheStorage flaw identified as CVE-2026-148024. The vulnerability allows attackers to read or modify cached data without proper isolation, potentially exposing sensitive information or enabling code execution. Users should upgrade to the latest stable channel to apply the patch and mitigate the risk of data leakage or exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-chromeos_01698210247.html",
    "publishedAt": "2026-12-09T21:05:20.207Z",
    "cves": [
      "CVE-2026-148024"
    ],
    "additionalSources": [],
    "aliases": [
      "chromeos-update-addresses-cachestorage-vulnerabili",
      "article-9b062d9f",
      "9b062d9f",
      "chromeos-update-addresses-cachestorage-vulnerabili-484469",
      "chromeos-update-addresses-cachestorage-vulnerability"
    ]
  },
  {
    "slug": "latitude-sh-breach-enables-customer-server-hacks-8beab6d8",
    "title": "Latitude.sh Breach Enables Customer Server Hacks",
    "summary": "An attack on Latitude.sh’s bare-metal host disrupted its management platform and virtual machines, allowing attackers to compromise customer servers. The breach exploited an unspecified vulnerability in the host’s management interface, enabling unauthorized access and lateral movement. Latitude.sh has issued a patch and recommends customers update firmware and monitor logs promptly.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/bare-metal-host-latitudesh-breach-led-to-customer-server-hacks/",
    "publishedAt": "2026-12-09T20:57:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "latitude-sh-breach-enables-customer-server-hacks",
      "article-8beab6d8",
      "8beab6d8",
      "latitude-sh-breach-enables-customer-server-hacks-5fafe9"
    ]
  },
  {
    "slug": "chrome-early-stable-update-160-0-8195-19-20-releas-f0e5262f",
    "title": "Chrome Early Stable Update 160.0.8195.19/20 Released",
    "summary": "Google Chrome released a stable update to version 160.0.8195.19/20 for Windows and macOS, targeting a small percentage of users. The update includes bug fixes and security improvements, with a full list of changes documented in the release log. Users are advised to install the update via the browser’s update mechanism or manually download the installer to maintain current security posture.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/early-stable-update-for-desktop_01645175185.html",
    "publishedAt": "2026-12-09T20:52:29.966Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-early-stable-update-160-0-8195-19-20-releas",
      "article-f0e5262f",
      "f0e5262f",
      "chrome-early-stable-update-160-0-8195-19-20-releas-16d8dc",
      "chrome-early-stable-update-160-0-8195-19-20-released"
    ]
  },
  {
    "slug": "red-hat-updates-webkit2gtk3-for-rhel-8-6-26b673ad",
    "title": "Red Hat Updates webkit2gtk3 for RHEL 8.6",
    "summary": "Red Hat released an Important security update for webkit2gtk3 on RHEL 8.6, addressing multiple vulnerabilities in the component. The update mitigates risks that could enable attackers to execute arbitrary code, with a CVSS score indicating high severity. Administrators should apply the update through the standard RHEL update channels and verify that webkit2gtk3 is at the latest patched version.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111913",
    "publishedAt": "2026-12-09T20:51:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-webkit2gtk3-for-rhel-8-6",
      "article-26b673ad",
      "26b673ad",
      "red-hat-updates-webkit2gtk3-for-rhel-8-6-2eef1b"
    ]
  },
  {
    "slug": "red-hat-updates-dovecot-for-rhel-9-4-0651d34c",
    "title": "Red Hat Updates dovecot for RHEL 9.4",
    "summary": "Red Hat issued an Important security update for dovecot on RHEL 9.4, addressing multiple vulnerabilities in the mail server component. The patch mitigates risks that could allow attackers to execute arbitrary code, with a CVSS score indicating high severity. System administrators should apply the update via RHEL update tools and confirm dovecot is running the latest patched version.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111860",
    "publishedAt": "2026-12-09T20:40:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-dovecot-for-rhel-9-4",
      "article-0651d34c",
      "0651d34c",
      "red-hat-updates-dovecot-for-rhel-9-4-2eef18"
    ]
  },
  {
    "slug": "rhsa-2026-111696-important-gstreamer1-plugins-base-f9c58b23",
    "title": "RHSA-2026:111696: Important: gstreamer1-plugins-base security update",
    "summary": "An update for gstreamer1-plugins-base is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111696",
    "publishedAt": "2026-12-09T20:31:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111696-important-gstreamer1-plugins-base",
      "article-f9c58b23",
      "f9c58b23",
      "rhsa-2026-111696-important-gstreamer1-plugins-base-2eef11",
      "rhsa-2026-111696-important-gstreamer1-plugins-base-security-"
    ]
  },
  {
    "slug": "cloudflare-open-sources-new-security-audit-skill-41c5ecd2",
    "title": "Cloudflare Open-Sources New Security-Audit Skill",
    "summary": "Cloudflare Security released an open-source security-audit skill designed to detect bugs that other tools miss and improve coverage. The skill runs on modern frontier models and incorporates lessons learned from large-scale bug-finding efforts. Users can integrate the tool into their CI pipelines to improve coverage and uncover previously undetected vulnerabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/new-security-audit-skill/",
    "publishedAt": "2026-12-09T20:27:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-open-sources-new-security-audit-skill",
      "article-41c5ecd2",
      "41c5ecd2",
      "cloudflare-open-sources-new-security-audit-skill-4844e9"
    ]
  },
  {
    "slug": "rhsa-2026-111858-important-dovecot-security-update-af2e761a",
    "title": "RHSA-2026:111858: Important: dovecot security update",
    "summary": "An update for dovecot is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111858",
    "publishedAt": "2026-12-09T20:24:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111858-important-dovecot-security-update",
      "article-af2e761a",
      "af2e761a",
      "rhsa-2026-111858-important-dovecot-security-update-2eef18"
    ]
  },
  {
    "slug": "clickfix-deploys-opencode-ai-agent-to-steal-data-e59cdf8b",
    "title": "ClickFix Deploys OpenCode AI Agent to Steal Data",
    "summary": "ClickFix, a malicious campaign targeting cryptocurrency users, abuses the legitimate OpenCode app to install scripts that instruct AI agents on compromised Windows systems. The scripts enable AI agents to exfiltrate wallet credentials and transaction data, bypassing typical antivirus detection. Security teams should block OpenCode from untrusted sources, monitor AI agent activity, and apply latest Windows updates to mitigate exploitation.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/clickfix-attacks-install-opencode-ai-agent-to-steal-victims-data/",
    "publishedAt": "2026-12-09T20:11:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "clickfix-deploys-opencode-ai-agent-to-steal-data",
      "article-e59cdf8b",
      "e59cdf8b",
      "clickfix-deploys-opencode-ai-agent-to-steal-data-5cb101"
    ]
  },
  {
    "slug": "usn-9754-1-icinga-2-vulnerabilities-7f142f84",
    "title": "USN-9754-1: Icinga 2 vulnerabilities",
    "summary": "This issue only affected Ubuntu 18.04 LTS and Ubuntu 20.04 LTS. (CVE-2021-37698) It was discovered that Icinga 2 incorrectly validated TLS certificates. This issue was only addressed in Ubuntu 20.04 LTS, Ubuntu 22.04 LTS, and Ubuntu 24.04 LTS. (CVE-2025-61909) It was discovered that Icinga 2 did not verify that certificate update messages were sent by a trusted endpoint.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9754-1",
    "publishedAt": "2026-12-09T20:04:08.000Z",
    "cves": [
      "CVE-2021-37698",
      "CVE-2025-61909",
      "CVE-2021-32739",
      "CVE-2021-32743",
      "CVE-2024-49369",
      "CVE-2025-61907",
      "CVE-2025-61908",
      "CVE-2026-61550",
      "CVE-2026-61551",
      "CVE-2026-61552"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9754-1-icinga-2-vulnerabilities",
      "article-7f142f84",
      "7f142f84",
      "usn-9754-1-icinga-2-vulnerabilities-7e24c2"
    ]
  },
  {
    "slug": "chrome-for-android-update-823703b9",
    "title": "Chrome for Android Update",
    "summary": "We've just released Chrome 160 (160.0.8195.35) for Android to a small percentage of users. It'll become available on Google Play over the next few days. If you find a new issue, please let us know by filing a bug .",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-for-android-update_0928879914.html",
    "publishedAt": "2026-12-09T19:56:56.196Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-for-android-update",
      "article-823703b9",
      "823703b9",
      "chrome-for-android-update-226cb4"
    ]
  },
  {
    "slug": "rhsa-2026-111497-important-redis-7-security-bug-fi-73503cf6",
    "title": "RHSA-2026:111497: Important: redis:7 security, bug fix, and enhancement update",
    "summary": "An update for the redis:7 module is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111497",
    "publishedAt": "2026-12-09T19:54:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111497-important-redis-7-security-bug-fi",
      "article-73503cf6",
      "73503cf6",
      "rhsa-2026-111497-important-redis-7-security-bug-fi-2eef09",
      "rhsa-2026-111497-important-redis-7-security-bug-fix-and-enha"
    ]
  },
  {
    "slug": "microsoft-iis-faces-severe-nemesiis-vulnerability-affdf9a8",
    "title": "Microsoft IIS Faces Severe NemesIIS Vulnerability",
    "summary": "Microsoft’s Internet Information Services (IIS) is affected by the NemesIIS vulnerability, a severe flaw in the Windows web server software. The flaw permits remote code execution with elevated privileges, posing a critical high risk to servers. Microsoft released a Patch Tuesday update; administrators should apply it immediately to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/microsoft-nemesiis-bug-another-patch-tuesday-record",
    "publishedAt": "2026-12-09T19:51:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-iis-faces-severe-nemesiis-vulnerability",
      "article-affdf9a8",
      "affdf9a8",
      "microsoft-iis-faces-severe-nemesiis-vulnerability-129e9a"
    ]
  },
  {
    "slug": "cve-2026-146624-local-privilege-escalation-in-res-3cc292dd",
    "title": "CVE-2026-146624 - Local Privilege Escalation in RES ssh_keygen PAM Module",
    "summary": "Bulletin ID: 2026-211-AWS Publication Date: 12/09/2026 11:30 AM PST Description: We identified CVE-2026-146624, an issue in the ssh_keygen PAM module in Research and Engineering Studio (RES) before 2026.09. The module followed symbolic links when changing ownership of a user's SSH directory, which might allow an authenticated non-admin user to gain root access on a Linux virtual desktop host via a crafted symbolic link.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-211-aws/",
    "publishedAt": "2026-12-09T19:50:02.000Z",
    "cves": [
      "CVE-2026-146624"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-146624-local-privilege-escalation-in-res",
      "article-3cc292dd",
      "3cc292dd",
      "cve-2026-146624-local-privilege-escalation-in-res-1f934d",
      "cve-2026-146624-local-privilege-escalation-in-res-ssh-keygen"
    ]
  },
  {
    "slug": "rhsa-2026-111662-important-kernel-security-update-3cc79db9",
    "title": "RHSA-2026:111662: Important: kernel security update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111662",
    "publishedAt": "2026-12-09T19:45:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111662-important-kernel-security-update",
      "article-3cc79db9",
      "3cc79db9",
      "rhsa-2026-111662-important-kernel-security-update-2eef10"
    ]
  },
  {
    "slug": "chrome-beta-updated-to-160-0-8195-19-c3203036",
    "title": "Chrome Beta Updated to 160.0.8195.19",
    "summary": "Google Chrome’s Beta channel received an update to version 160.0.8195.19, affecting Windows, macOS, and Linux platforms. The release includes multiple bug fixes and performance improvements, with detailed changes listed in the Git log. Users are encouraged to report new issues via the bug-tracking system or community forum to aid further refinement.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-desktop-update_040269071.html",
    "publishedAt": "2026-12-09T19:43:35.146Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-beta-updated-to-160-0-8195-19",
      "article-c3203036",
      "c3203036",
      "chrome-beta-updated-to-160-0-8195-19-5a2cd3"
    ]
  },
  {
    "slug": "chrome-beta-160-released-for-ios-0ce096f5",
    "title": "Chrome Beta 160 Released for iOS",
    "summary": "Google released Chrome Beta 160 (160.0.8195.35) for iOS, adding new features and bug fixes. The update contains no disclosed security vulnerabilities and follows standard beta release procedures. Users can install the beta through the App Store once available, and should report any issues via the Chrome Release Team bug channel.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-ios-update_01846784104.html",
    "publishedAt": "2026-12-09T19:43:33.698Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-beta-160-released-for-ios",
      "article-0ce096f5",
      "0ce096f5",
      "chrome-beta-160-released-for-ios-73b6c3"
    ]
  },
  {
    "slug": "chrome-beta-160-released-for-android-326b1640",
    "title": "Chrome Beta 160 Released for Android",
    "summary": "Google released Chrome Beta 160 (160.0.8195.35) for Android, now available on Google Play. The update includes new features and web platform improvements, with a partial change list available in the Git log. Users are encouraged to report bugs via the issue tracker and consult the Chromium blog for detailed release notes.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-android-update_0332227649.html",
    "publishedAt": "2026-12-09T19:43:32.255Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-beta-160-released-for-android",
      "article-326b1640",
      "326b1640",
      "chrome-beta-160-released-for-android-1c1128"
    ]
  },
  {
    "slug": "pre-approved-cmmc-changes-block-attacks-faster-8f1ad697",
    "title": "Pre-Approved CMMC Changes Block Attacks Faster",
    "summary": "Huntress details how the CMMC change control process requires formal approval for any system modifications, ensuring compliance. By pre-approving security-enhancing changes, organizations can reduce attack surface, limit exposure, and prevent exploitation before deployment. Implementing a formal change approval workflow, continuous monitoring, and compliance checks ensures timely mitigation of potential vulnerabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/cmmc-change-control",
    "publishedAt": "2026-12-09T19:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pre-approved-cmmc-changes-block-attacks-faster",
      "article-8f1ad697",
      "8f1ad697",
      "pre-approved-cmmc-changes-block-attacks-faster-2483a4"
    ]
  },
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
    "slug": "cisco-secure-email-gateway-vulnerability-cve-2026-8e623495",
    "title": "Cisco Secure Email Gateway Vulnerability CVE-2026-131530 Exploited, Root Access Granted",
    "summary": "Cisco Secure Email Gateway was compromised by CVE-2026-131530, a code injection flaw in its anti-spam engine. The vulnerability allows unauthenticated remote attackers to inject malicious code, achieving root-level execution and disrupting email filtering, policy enforcement, and internal traffic visibility. Cisco released patches; administrators must apply them immediately, verify anti-spam engine integrity, and monitor for anomalous activity to mitigate the breach.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1250",
    "publishedAt": "2026-12-09T19:15:58.000Z",
    "cves": [
      "CVE-2026-131530"
    ],
    "additionalSources": [
      {
        "source": "The Hacker News",
        "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-cisco-secure-email.html"
      }
    ],
    "aliases": [
      "cisco-secure-email-gateway-vulnerability-cve-2026",
      "article-8e623495",
      "8e623495",
      "cisco-secure-email-gateway-vulnerability-cve-2026-1b599e",
      "cisco-secure-email-gateway-vulnerability-cve-2026-131530-exp"
    ]
  },
  {
    "slug": "f5-advises-exploited-cve-2026-144435-cve-2026-1457-7bff9759",
    "title": "F5 Advises Exploited CVE-2026-144435, CVE-2026-145717",
    "summary": "F5 disclosed that CVE-2026-144435 and CVE-2026-145717, affecting BIG-IP APM and AI Guardrails, were actively exploited in the wild. The vulnerabilities allow unauthenticated remote code execution via malformed configuration data, granting attackers full control over affected devices. F5 recommends applying the latest firmware updates for BIG-IP, BIG-IP APM, NGINX Gateway Fabric, and AI Guardrails immediately to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/f5-security-advisory-av26-1249",
    "publishedAt": "2026-12-09T19:06:39.000Z",
    "cves": [
      "CVE-2026-144435",
      "CVE-2026-145717"
    ],
    "additionalSources": [],
    "aliases": [
      "f5-advises-exploited-cve-2026-144435-cve-2026-1457",
      "article-7bff9759",
      "7bff9759",
      "f5-advises-exploited-cve-2026-144435-cve-2026-1457-3f3ddd",
      "f5-advises-exploited-cve-2026-144435-cve-2026-145717"
    ]
  },
  {
    "slug": "adobe-issues-patches-for-multiple-product-vulnerab-6ec84712",
    "title": "Adobe Issues Patches for Multiple Product Vulnerabilities",
    "summary": "Adobe disclosed unspecified vulnerabilities in ColdFusion 2025/2023, Experience Manager Cloud Service, AEM 6.5, eMudhra trust issues, Illustrator 2027/2025, Commerce, Bridge, and Forms. The flaws could enable unauthorized code execution or data exposure, yet no public exploit or CVSS score is disclosed. Adobe advises installing the latest patches for each affected product or applying vendor-issued workarounds.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/adobe-security-advisory-av26-1248",
    "publishedAt": "2026-12-09T18:59:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "adobe-issues-patches-for-multiple-product-vulnerab",
      "article-6ec84712",
      "6ec84712",
      "adobe-issues-patches-for-multiple-product-vulnerab-4e96f0",
      "adobe-issues-patches-for-multiple-product-vulnerabilities"
    ]
  },
  {
    "slug": "canadian-centre-issues-erlang-otp-security-advisor-776cc729",
    "title": "Canadian Centre Issues Erlang OTP Security Advisory AV26-1247",
    "summary": "The Canadian Centre for Cyber Security issued security advisory AV26-1247 on December 9, 2026, identifying vulnerabilities affecting Erlang OTP. Multiple versions of Erlang OTP are listed as affected, with the advisory referencing Security Advisories on GitHub for erlang/otp. The Cyber Centre encourages users and administrators to review the provided web link and apply necessary updates as they become available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/erlang-security-advisory-av26-1247",
    "publishedAt": "2026-12-09T18:51:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "canadian-centre-issues-erlang-otp-security-advisor",
      "article-776cc729",
      "776cc729",
      "canadian-centre-issues-erlang-otp-security-advisor-544801",
      "canadian-centre-issues-erlang-otp-security-advisory-av26-124"
    ]
  },
  {
    "slug": "rhsa-2026-111663-important-kernel-rt-security-upda-70a72c01",
    "title": "RHSA-2026:111663: Important: kernel-rt security update",
    "summary": "An update for kernel-rt is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111663",
    "publishedAt": "2026-12-09T18:49:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111663-important-kernel-rt-security-upda",
      "article-70a72c01",
      "70a72c01",
      "rhsa-2026-111663-important-kernel-rt-security-upda-2eef11",
      "rhsa-2026-111663-important-kernel-rt-security-update"
    ]
  },
  {
    "slug": "google-advises-chrome-vulnerability-in-stable-chan-526bb6d2",
    "title": "Google Advises Chrome Vulnerability in Stable Channel",
    "summary": "Google warned that Chrome stable channel versions before 159.0.8154.58/59 on Windows/Mac and 159.0.8154.58 on Linux contain a flaw. The undisclosed vulnerability can trigger memory corruption, potentially enabling arbitrary code execution when rendering malicious content. Users should upgrade to the latest Chrome release or apply the vendor’s patch promptly and immediately.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1246",
    "publishedAt": "2026-12-09T18:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-advises-chrome-vulnerability-in-stable-chan",
      "article-526bb6d2",
      "526bb6d2",
      "google-advises-chrome-vulnerability-in-stable-chan-170ca7",
      "google-advises-chrome-vulnerability-in-stable-channel"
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
    "slug": "artist-explores-coding-from-algoraves-to-quantum-e7853ce7",
    "title": "Artist Explores Coding from Algoraves to Quantum",
    "summary": "GitHub Blog interviewed computational artist Char Stiles about continuous learning in creative coding. Stiles discussed projects spanning algoraves, generative art, and quantum computing, emphasizing interdisciplinary experimentation. The interview highlights how curiosity drives innovation across emerging technology domains, encouraging developers to explore beyond conventional boundaries in the rapidly evolving tech landscape.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/ai-and-ml/generative-ai/podcast-from-algoraves-to-quantum-computing/",
    "publishedAt": "2026-12-09T18:29:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artist-explores-coding-from-algoraves-to-quantum",
      "article-e7853ce7",
      "e7853ce7",
      "artist-explores-coding-from-algoraves-to-quantum-4a71e7"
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
    "slug": "red-hat-releases-resource-agents-security-update-3d189298",
    "title": "Red Hat Releases Resource-Agents Security Update",
    "summary": "Red Hat released an important security update for the resource-agents package on RHEL 8.8 for SAP and Telecommunications Update Services. The update addresses multiple vulnerabilities, each with a CVSS base score detailed in the referenced CVE links, but no active exploitation is reported. Users should apply the update immediately or install the latest resource-agents package to mitigate potential risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111580",
    "publishedAt": "2026-12-09T18:11:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-resource-agents-security-update",
      "article-3d189298",
      "3d189298",
      "red-hat-releases-resource-agents-security-update-2eef0d"
    ]
  },
  {
    "slug": "rhsa-2026-111509-important-kernel-security-bug-fix-795fd55a",
    "title": "RHSA-2026:111509: Important: kernel security, bug fix, and enhancement update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111509",
    "publishedAt": "2026-12-09T18:09:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111509-important-kernel-security-bug-fix",
      "article-795fd55a",
      "795fd55a",
      "rhsa-2026-111509-important-kernel-security-bug-fix-2eef0c",
      "rhsa-2026-111509-important-kernel-security-bug-fix-and-enhan"
    ]
  },
  {
    "slug": "rhsa-2026-111466-important-openssl-security-bug-fi-e5ce2293",
    "title": "RHSA-2026:111466: Important: openssl security, bug fix, and enhancement update",
    "summary": "An update for openssl is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111466",
    "publishedAt": "2026-12-09T18:07:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111466-important-openssl-security-bug-fi",
      "article-e5ce2293",
      "e5ce2293",
      "rhsa-2026-111466-important-openssl-security-bug-fi-2eef09",
      "rhsa-2026-111466-important-openssl-security-bug-fix-and-enha"
    ]
  },
  {
    "slug": "rhsa-2026-111579-important-resource-agents-securit-0ab83cc6",
    "title": "RHSA-2026:111579: Important: resource-agents security update",
    "summary": "An update for resource-agents is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111579",
    "publishedAt": "2026-12-09T18:01:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111579-important-resource-agents-securit",
      "article-0ab83cc6",
      "0ab83cc6",
      "rhsa-2026-111579-important-resource-agents-securit-2eef0d",
      "rhsa-2026-111579-important-resource-agents-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-111464-moderate-luksmeta-security-update-215f2817",
    "title": "RHSA-2026:111464: Moderate: luksmeta security update",
    "summary": "An update for luksmeta is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111464",
    "publishedAt": "2026-12-09T18:01:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111464-moderate-luksmeta-security-update",
      "article-215f2817",
      "215f2817",
      "rhsa-2026-111464-moderate-luksmeta-security-update-2eef09"
    ]
  },
  {
    "slug": "rhsa-2026-111487-important-gstreamer1-plugins-base-666e20ef",
    "title": "RHSA-2026:111487: Important: gstreamer1-plugins-base security update",
    "summary": "An update for gstreamer1-plugins-base is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111487",
    "publishedAt": "2026-12-09T17:52:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111487-important-gstreamer1-plugins-base",
      "article-666e20ef",
      "666e20ef",
      "rhsa-2026-111487-important-gstreamer1-plugins-base-2eef09",
      "rhsa-2026-111487-important-gstreamer1-plugins-base-security-"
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
    "slug": "npm-batch-approval-limits-threaten-large-monorepos-f8d6c6d8",
    "title": "npm Batch Approval Limits Threaten Large Monorepos",
    "summary": "npm introduced a batch approval workflow for staged packages, aiming to streamline publishing. Babel and thi.ng maintainers reported release problems, citing package limits and non-atomic publishing that could disrupt large monorepo workflows. Users should globally monitor npm's documentation in limits, consider incremental publishing, and verify package integrity before final release.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/npm-batch-approval",
    "publishedAt": "2026-12-09T17:40:49.993Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "npm-batch-approval-limits-threaten-large-monorepos",
      "article-f8d6c6d8",
      "f8d6c6d8",
      "npm-batch-approval-limits-threaten-large-monorepos-2f9eed"
    ]
  },
  {
    "slug": "rhsa-2026-111506-important-gegl04-security-update-70e72869",
    "title": "RHSA-2026:111506: Important: gegl04 security update",
    "summary": "An update for gegl04 is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111506",
    "publishedAt": "2026-12-09T17:36:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111506-important-gegl04-security-update",
      "article-70e72869",
      "70e72869",
      "rhsa-2026-111506-important-gegl04-security-update-2eef0c"
    ]
  },
  {
    "slug": "rhsa-2026-111514-important-postgresql16-security-u-bc5ed435",
    "title": "RHSA-2026:111514: Important: postgresql16 security update",
    "summary": "An update for postgresql16 is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111514",
    "publishedAt": "2026-12-09T17:32:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111514-important-postgresql16-security-u",
      "article-bc5ed435",
      "bc5ed435",
      "rhsa-2026-111514-important-postgresql16-security-u-2eef0c",
      "rhsa-2026-111514-important-postgresql16-security-update"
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
    "slug": "rhel-9-4-updates-iperf3-security-vulnerability-58ad54a3",
    "title": "RHEL 9.4 Updates iperf3 Security Vulnerability",
    "summary": "Red Hat released an iperf3 security update for RHEL 9.4 Update Services for SAP Solutions, addressing a critical flaw. The vulnerability, detailed in the advisory, permits unauthenticated remote code execution via malformed network traffic, with a CVSS base score indicating high risk. Administrators should apply the latest iperf3 package immediately and verify the update through Red Hat’s package manager.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111503",
    "publishedAt": "2026-12-09T17:17:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhel-9-4-updates-iperf3-security-vulnerability",
      "article-58ad54a3",
      "58ad54a3",
      "rhel-9-4-updates-iperf3-security-vulnerability-2eef0c"
    ]
  },
  {
    "slug": "rhsa-2026-111508-important-gegl04-security-update-008497b5",
    "title": "RHSA-2026:111508: Important: gegl04 security update",
    "summary": "An update for gegl04 is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111508",
    "publishedAt": "2026-12-09T17:16:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111508-important-gegl04-security-update",
      "article-008497b5",
      "008497b5",
      "rhsa-2026-111508-important-gegl04-security-update-2eef0c"
    ]
  },
  {
    "slug": "rhsa-2026-111499-important-gegl-security-update-71039f9f",
    "title": "RHSA-2026:111499: Important: gegl security update",
    "summary": "An update for gegl is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111499",
    "publishedAt": "2026-12-09T17:08:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111499-important-gegl-security-update",
      "article-71039f9f",
      "71039f9f",
      "rhsa-2026-111499-important-gegl-security-update-2eef09"
    ]
  },
  {
    "slug": "rhsa-2026-111500-important-gegl-security-update-b3d13bb9",
    "title": "RHSA-2026:111500: Important: gegl security update",
    "summary": "An update for gegl is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111500",
    "publishedAt": "2026-12-09T17:03:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111500-important-gegl-security-update",
      "article-b3d13bb9",
      "b3d13bb9",
      "rhsa-2026-111500-important-gegl-security-update-2eef0c"
    ]
  },
  {
    "slug": "rhsa-2026-111502-important-iperf3-security-update-7120b2a3",
    "title": "RHSA-2026:111502: Important: iperf3 security update",
    "summary": "An update for iperf3 is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111502",
    "publishedAt": "2026-12-09T17:02:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111502-important-iperf3-security-update",
      "article-7120b2a3",
      "7120b2a3",
      "rhsa-2026-111502-important-iperf3-security-update-2eef0c"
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
    "slug": "rhsa-2026-111501-important-gegl-security-update-b138ddcf",
    "title": "RHSA-2026:111501: Important: gegl security update",
    "summary": "An update for gegl is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111501",
    "publishedAt": "2026-12-09T17:01:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111501-important-gegl-security-update",
      "article-b138ddcf",
      "b138ddcf",
      "rhsa-2026-111501-important-gegl-security-update-2eef0c"
    ]
  },
  {
    "slug": "rhsa-2026-111507-important-gegl04-security-update-bfef2403",
    "title": "RHSA-2026:111507: Important: gegl04 security update",
    "summary": "An update for gegl04 is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111507",
    "publishedAt": "2026-12-09T16:59:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111507-important-gegl04-security-update",
      "article-bfef2403",
      "bfef2403",
      "rhsa-2026-111507-important-gegl04-security-update-2eef0c"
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
    "slug": "rhsa-2026-111504-important-iperf3-security-update-eabdbe4f",
    "title": "RHSA-2026:111504: Important: iperf3 security update",
    "summary": "An update for iperf3 is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111504",
    "publishedAt": "2026-12-09T16:52:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111504-important-iperf3-security-update",
      "article-eabdbe4f",
      "eabdbe4f",
      "rhsa-2026-111504-important-iperf3-security-update-2eef0c"
    ]
  },
  {
    "slug": "rhsa-2026-111474-moderate-luksmeta-security-update-a2008c43",
    "title": "RHSA-2026:111474: Moderate: luksmeta security update",
    "summary": "An update for luksmeta is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111474",
    "publishedAt": "2026-12-09T16:51:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111474-moderate-luksmeta-security-update",
      "article-a2008c43",
      "a2008c43",
      "rhsa-2026-111474-moderate-luksmeta-security-update-2eef09"
    ]
  },
  {
    "slug": "rhsa-2026-111473-moderate-luksmeta-security-update-8291929f",
    "title": "RHSA-2026:111473: Moderate: luksmeta security update",
    "summary": "An update for luksmeta is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111473",
    "publishedAt": "2026-12-09T16:49:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111473-moderate-luksmeta-security-update",
      "article-8291929f",
      "8291929f",
      "rhsa-2026-111473-moderate-luksmeta-security-update-2eef09"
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
    "slug": "rhsa-2026-111468-important-openssl-security-bug-fi-f37fd5fb",
    "title": "RHSA-2026:111468: Important: openssl security, bug fix, and enhancement update",
    "summary": "An update for openssl is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111468",
    "publishedAt": "2026-12-09T16:25:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111468-important-openssl-security-bug-fi",
      "article-f37fd5fb",
      "f37fd5fb",
      "rhsa-2026-111468-important-openssl-security-bug-fi-2eef09",
      "rhsa-2026-111468-important-openssl-security-bug-fix-and-enha"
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
    "slug": "rhsa-2026-111387-important-gstreamer1-plugins-base-bcc90143",
    "title": "RHSA-2026:111387: Important: gstreamer1-plugins-base security update",
    "summary": "An update for gstreamer1-plugins-base is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111387",
    "publishedAt": "2026-12-09T16:16:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111387-important-gstreamer1-plugins-base",
      "article-bcc90143",
      "bcc90143",
      "rhsa-2026-111387-important-gstreamer1-plugins-base-2eef05",
      "rhsa-2026-111387-important-gstreamer1-plugins-base-security-"
    ]
  },
  {
    "slug": "rhsa-2026-111322-important-libimobiledevice-securi-81f93901",
    "title": "RHSA-2026:111322: Important: libimobiledevice security update",
    "summary": "An update for libimobiledevice is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111322",
    "publishedAt": "2026-12-09T16:13:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111322-important-libimobiledevice-securi",
      "article-81f93901",
      "81f93901",
      "rhsa-2026-111322-important-libimobiledevice-securi-2eef05",
      "rhsa-2026-111322-important-libimobiledevice-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-111321-important-libimobiledevice-securi-1565ea85",
    "title": "RHSA-2026:111321: Important: libimobiledevice security update",
    "summary": "An update for libimobiledevice is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111321",
    "publishedAt": "2026-12-09T16:10:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111321-important-libimobiledevice-securi",
      "article-1565ea85",
      "1565ea85",
      "rhsa-2026-111321-important-libimobiledevice-securi-2eef05",
      "rhsa-2026-111321-important-libimobiledevice-security-update"
    ]
  },
  {
    "slug": "microsoft-iis-remote-code-execution-vulnerability-b2380e47",
    "title": "Microsoft IIS Remote Code Execution Vulnerability (CVE-2026-142748) Exploited",
    "summary": "Microsoft IIS and .NET Framework servers face a critical remote code execution flaw identified as CVE-2026-142748. Unauthenticated attackers can exploit memory handling errors via crafted request headers to run arbitrary code. Administrators must immediately apply the December 8 security updates and monitor IIS logs to prevent full server takeover and protect enterprise networks from active exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/al26-030-critical-vulnerability-impacting-microsoft-net-framework-aspnet-cve-2026-142748",
    "publishedAt": "2026-12-09T16:00:36.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [
      {
        "source": "Cisco Talos",
        "sourceUrl": "https://blog.talosintelligence.com/cve-2026-142748-nemesiis-exploitation/"
      }
    ],
    "aliases": [
      "microsoft-iis-remote-code-execution-vulnerability",
      "article-b2380e47",
      "b2380e47",
      "microsoft-iis-remote-code-execution-vulnerability-215508",
      "microsoft-iis-remote-code-execution-vulnerability-cve-2026-1"
    ]
  },
  {
    "slug": "cve-2026-122215-windows-cryptographic-services-rem-a9ffb79f",
    "title": "CVE-2026-122215 Windows Cryptographic Services Remote Code Execution Vulnerability",
    "summary": "Added Window software to the Security Updates table. Customers that are running supported version of Windows are encouraged to update to the indicated version to be protected from this vulnerability.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122215",
    "publishedAt": "2026-12-09T16:00:00.000Z",
    "cves": [
      "CVE-2026-122215"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-122215-windows-cryptographic-services-rem",
      "article-a9ffb79f",
      "a9ffb79f",
      "cve-2026-122215-windows-cryptographic-services-rem-1fddc2",
      "cve-2026-122215-windows-cryptographic-services-remote-code-e"
    ]
  },
  {
    "slug": "microsoft-publishes-aks-elevation-of-privilege-cve-da77b9d8",
    "title": "Microsoft Publishes AKS Elevation-of-Privilege CVE",
    "summary": "Microsoft disclosed CVE-2026-136558, an elevation-of-privilege flaw in Azure Kubernetes Service. The vulnerability allows privileged users to gain higher potential access levels in the AKS cluster, but no public exploit or CVSS score is currently available. Microsoft recommends applying the latest AKS updates or following vendor-issued guidance to remediate the issue.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136558",
    "publishedAt": "2026-12-09T16:00:00.000Z",
    "cves": [
      "CVE-2026-136558"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-publishes-aks-elevation-of-privilege-cve",
      "article-da77b9d8",
      "da77b9d8",
      "microsoft-publishes-aks-elevation-of-privilege-cve-1fcdce"
    ]
  },
  {
    "slug": "microsoft-removes-cve-2026-142748-from-updates-5361d886",
    "title": "Microsoft Removes CVE-2026-142748 from Updates",
    "summary": "Microsoft removed incorrectly added rows referencing CVE-2026-142748, a .NET Framework remote code execution vulnerability, from its Security Updates table. The CVE was mistakenly listed; no active exploitation or patch was required, and the vulnerability was not present in the product. Users should verify that their systems are not affected and no further action is needed beyond standard update practices.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748",
    "publishedAt": "2026-12-09T16:00:00.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-removes-cve-2026-142748-from-updates",
      "article-5361d886",
      "5361d886",
      "microsoft-removes-cve-2026-142748-from-updates-1fc180"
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
    "slug": "rhsa-2026-111478-important-dovecot-security-update-0ccad4e2",
    "title": "RHSA-2026:111478: Important: dovecot security update",
    "summary": "An update for dovecot is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111478",
    "publishedAt": "2026-12-09T14:38:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111478-important-dovecot-security-update",
      "article-0ccad4e2",
      "0ccad4e2",
      "rhsa-2026-111478-important-dovecot-security-update-2eef09"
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
    "slug": "rhsa-2026-111479-moderate-gawk-security-update-cefbe719",
    "title": "RHSA-2026:111479: Moderate: gawk security update",
    "summary": "An update for gawk is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111479",
    "publishedAt": "2026-12-09T14:29:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111479-moderate-gawk-security-update",
      "article-cefbe719",
      "cefbe719",
      "rhsa-2026-111479-moderate-gawk-security-update-2eef09"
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
    "slug": "rhsa-2026-111482-moderate-gawk-security-update-1499d5dd",
    "title": "RHSA-2026:111482: Moderate: gawk security update",
    "summary": "An update for gawk is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111482",
    "publishedAt": "2026-12-09T14:28:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111482-moderate-gawk-security-update",
      "article-1499d5dd",
      "1499d5dd",
      "rhsa-2026-111482-moderate-gawk-security-update-2eef09"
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
    "slug": "rhsa-2026-111481-moderate-gawk-security-update-ae170c19",
    "title": "RHSA-2026:111481: Moderate: gawk security update",
    "summary": "An update for gawk is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:111481",
    "publishedAt": "2026-12-09T14:24:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-111481-moderate-gawk-security-update",
      "article-ae170c19",
      "ae170c19",
      "rhsa-2026-111481-moderate-gawk-security-update-2eef09"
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
    "slug": "russian-linked-group-caspian-raven-targets-central-a43729c6",
    "title": "Russian-Linked Group Caspian Raven Targets Central Asian Energy and Defense Sectors",
    "summary": "A Russian-linked state-sponsored threat actor dubbed Caspian Raven targeted defense and energy organizations across Kazakhstan and Uzbekistan. Attackers deployed PuTTY’s Plink utility to construct unauthorized SSH tunnels, facilitating data exfiltration and persistent network access. Security teams should monitor SSH traffic for anomalous Plink signatures, enforce strict network segmentation, and restrict SSH tunneling capabilities.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Check Point Research",
    "sourceUrl": "https://research.checkpoint.com/2026/caspian-raven-targets-energy-and-defense-across-the-caucasus/",
    "publishedAt": "2026-12-09T14:00:31.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "The Record",
        "sourceUrl": "https://therecord.media/cyber-espionage-targets-defense-and-energy-kazakhstan-uzbekistan"
      }
    ],
    "aliases": [
      "russian-linked-group-caspian-raven-targets-central",
      "article-a43729c6",
      "a43729c6",
      "russian-linked-group-caspian-raven-targets-central-5b2661",
      "russian-linked-group-caspian-raven-targets-central-asian-ene"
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
    "slug": "cisa-adds-six-known-exploited-vulnerabilities-to-c-54e3ca13",
    "title": "CISA Adds Six Known Exploited Vulnerabilities to Catalog",
    "summary": "BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. Aware of an exploited vulnerability not currently listed in the KEV Catalog?. The vulnerabilities are tracked as CVE-2026-23871, CVE-2026-52910, CVE-2026-131530.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/09/cisa-adds-six-known-exploited-vulnerabilities-catalog",
    "publishedAt": "2026-12-09T12:00:00.000Z",
    "cves": [
      "CVE-2026-23871",
      "CVE-2026-52910",
      "CVE-2026-131530",
      "CVE-2026-142748",
      "CVE-2026-144435",
      "CVE-2026-145717"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-six-known-exploited-vulnerabilities-to-c",
      "article-54e3ca13",
      "54e3ca13",
      "cisa-adds-six-known-exploited-vulnerabilities-to-c-6b42fa",
      "cisa-adds-six-known-exploited-vulnerabilities-to-catalog"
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
  }
];
