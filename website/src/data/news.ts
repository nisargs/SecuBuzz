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
    "slug": "apple-december-2026-security-update-overview-62af21b3",
    "title": "Apple December 2026 Security Update Overview",
    "summary": "Apple released a December 2026 security update that addressed 347 distinct CVEs across iOS, iPadOS, macOS, tvOS, watchOS, visionOS, Safari, and Xcode. The vulnerabilities span authentication, privilege escalation, and denial-of-service flaws, with no public exploit evidence or CVSS scores disclosed. Apple recommends installing the update immediately; NVD and CISA will assign scores later, but the patch mitigates all identified weaknesses.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Zero Day Initiative",
    "sourceUrl": "https://www.thezdi.com/blog/2026/12/15/the-apple-security-update-review-for-december-2026",
    "publishedAt": "2026-12-16T17:43:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-december-2026-security-update-overview",
      "article-62af21b3",
      "62af21b3",
      "apple-december-2026-security-update-overview-4736c5"
    ]
  },
  {
    "slug": "germany-issues-alerts-via-keenadu-backdoor-on-andr-edb1a02f",
    "title": "Germany Issues Alerts via Keenadu Backdoor on Android",
    "summary": "Germany's BSI displays warning screens on Android devices infected with Keenadu, a factory-installed backdoor that reroutes connections to its own servers. The malware draws the warning itself, effectively using its own command channel to notify users of the compromise. Security teams should update device firmware, remove Keenadu from preinstalled apps, and monitor for anomalous outbound traffic.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/germany-sends-security-alerts-to.html",
    "publishedAt": "2026-12-16T17:00:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "germany-issues-alerts-via-keenadu-backdoor-on-andr",
      "article-edb1a02f",
      "edb1a02f",
      "germany-issues-alerts-via-keenadu-backdoor-on-andr-4f03f1",
      "germany-issues-alerts-via-keenadu-backdoor-on-android"
    ]
  },
  {
    "slug": "julia-ci-breach-steals-aws-keys-pypi-tokens-8b5e9359",
    "title": "Julia CI Breach Steals AWS Keys, PyPI Tokens",
    "summary": "Attackers accessed the continuous integration systems of the Julia programming language, exfiltrating four AWS access keys and two PyPI publishing tokens. The breach involved credential theft via compromised CI credentials, but no tampered artifacts were detected in the Julia build pipeline. Maintainers revoked the stolen keys, tightened CI access controls, and advised users to rotate credentials.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-breach-julia-programming.html",
    "publishedAt": "2026-12-16T16:56:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "julia-ci-breach-steals-aws-keys-pypi-tokens",
      "article-8b5e9359",
      "8b5e9359",
      "julia-ci-breach-steals-aws-keys-pypi-tokens-575b90"
    ]
  },
  {
    "slug": "fortiweb-authentication-bypass-enables-internal-ap-b4dc6774",
    "title": "FortiWeb Authentication Bypass Enables Internal App Compromise",
    "summary": "Attackers exploit Fortinet FortiWeb authentication bypass (CVE-2026-142383) to access WAF instances and target internal servers. The flaw bypasses a previously patched authentication check, allowing unauthorized configuration theft and potential lateral movement; no RCE but enables privileged access. Fortinet has released a patch; administrators should apply the update immediately and monitor for anomalous access.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/16/attackers-use-fortiweb-flaw-cve-2026-142383/",
    "publishedAt": "2026-12-16T16:36:21.000Z",
    "cves": [
      "CVE-2026-142383"
    ],
    "additionalSources": [],
    "aliases": [
      "fortiweb-authentication-bypass-enables-internal-ap",
      "article-b4dc6774",
      "b4dc6774",
      "fortiweb-authentication-bypass-enables-internal-ap-15f1fd",
      "fortiweb-authentication-bypass-enables-internal-app-compromi"
    ]
  },
  {
    "slug": "cisco-vpn-web-server-buffer-overflow-enables-remot-05f286b5",
    "title": "Cisco VPN Web Server Buffer Overflow Enables Remote Code",
    "summary": "A buffer overflow in the VPN web server of Cisco Secure Firewall ASA and FTD allows unauthenticated remote attackers to send crafted HTTP requests. The flaw permits arbitrary code execution as root or a crash, enabling full device compromise; no public exploit status indicated. Cisco has issued patches; no workarounds exist, so immediate update is required.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cisco PSIRT",
    "sourceUrl": "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-vpn-rce-r4rHZ4QV?vs_f=Cisco+Security+Advisory%26vs_cat%3DSecurity+Intelligence%26vs_type%3DRSS%26vs_p%3DCisco+Secure+Firewall+Adaptive+Security+Appliance+and+Secure+Firewall+Threat+Defense+Software+VPN+Web+Server+Remote+Code+Execution+Vulnerability%26vs_k%3D1",
    "publishedAt": "2026-12-16T16:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisco-vpn-web-server-buffer-overflow-enables-remot",
      "article-05f286b5",
      "05f286b5",
      "cisco-vpn-web-server-buffer-overflow-enables-remot-2be098",
      "cisco-vpn-web-server-buffer-overflow-enables-remote-code"
    ]
  },
  {
    "slug": "cisco-ssl-vpn-auth-bypass-vulnerabilities-exposed-d20e908d",
    "title": "Cisco SSL VPN Auth Bypass Vulnerabilities Exposed",
    "summary": "Multiple vulnerabilities in Cisco Secure Firewall Adaptive Security Appliance and Threat Defense software allow unauthenticated attackers to bypass SSL VPN authentication and obtain a session. The flaws arise from improper session state handling during SSL handshake, letting attackers forge authentication tokens without credentials. Cisco released patches; administrators should apply them and enforce strict VPN access controls.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cisco PSIRT",
    "sourceUrl": "https://sec.cloudapps.cisco.com/security/center/content/CiscoSecurityAdvisory/cisco-sa-asaftd-authbypass-h79qD82x?vs_f=Cisco+Security+Advisory%26vs_cat%3DSecurity+Intelligence%26vs_type%3DRSS%26vs_p%3DCisco+Secure+Firewall+Adaptive+Security+Appliance+and+Secure+Firewall+Threat+Defense+Software+SSL+VPN+Vulnerabilities%26vs_k%3D1",
    "publishedAt": "2026-12-16T16:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisco-ssl-vpn-auth-bypass-vulnerabilities-exposed",
      "article-d20e908d",
      "d20e908d",
      "cisco-ssl-vpn-auth-bypass-vulnerabilities-exposed-1ef76a"
    ]
  },
  {
    "slug": "pip-vulnerabilities-affect-ubuntu-lts-releases-6f0b53ec",
    "title": "pip Vulnerabilities Affect Ubuntu LTS Releases",
    "summary": "Ubuntu identified multiple pip vulnerabilities that allow attackers to write files outside the intended download directory on LTS releases. CVE-2019-20916 and CVE-2025-8869 enable arbitrary file creation via unsanitized filenames, symbolic links, and wheel archives, potentially compromising system integrity. Ubuntu recommends applying the latest pip updates or installing the security patches released in USN-9852-1 to prevent exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9852-1",
    "publishedAt": "2026-12-16T15:54:47.000Z",
    "cves": [
      "CVE-2019-20916",
      "CVE-2025-8869"
    ],
    "additionalSources": [],
    "aliases": [
      "pip-vulnerabilities-affect-ubuntu-lts-releases",
      "article-6f0b53ec",
      "6f0b53ec",
      "pip-vulnerabilities-affect-ubuntu-lts-releases-7e16b2"
    ]
  },
  {
    "slug": "idna-oversized-input-denial-of-service-fix-d27790bd",
    "title": "idna Oversized Input Denial-of-Service Fix",
    "summary": "Ubuntu patched an idna flaw that failed to reject oversized inputs, allowing attackers to trigger resource exhaustion and denial-of-service conditions on DNS resolution services. The vulnerability could cause significant CPU and memory consumption, impacting service availability on affected systems. Users should apply the USN-8549-2 update to mitigate the denial-of-service risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-8549-2",
    "publishedAt": "2026-12-16T15:53:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "idna-oversized-input-denial-of-service-fix",
      "article-d27790bd",
      "d27790bd",
      "idna-oversized-input-denial-of-service-fix-7ff62b"
    ]
  },
  {
    "slug": "sans-retires-dean-johannes-ullrich-44ee9101",
    "title": "SANS Retires Dean Johannes Ullrich",
    "summary": "SANS Internet Storm Center announced the retirement of Dean Johannes Ullrich, marking the end of his 25-year leadership tenure within the organization. The announcement followed a brief handler-duty return by a former ISC handler, underscoring the community’s gratitude for his contributions. No security patches, vulnerabilities, or operational impacts are associated with this event; it is purely a ceremonial farewell.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33632",
    "publishedAt": "2026-12-16T15:38:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sans-retires-dean-johannes-ullrich",
      "article-44ee9101",
      "44ee9101",
      "sans-retires-dean-johannes-ullrich-57dd85"
    ]
  },
  {
    "slug": "jetbrains-advises-patching-bazel-hub-vulnerabiliti-7010bcf7",
    "title": "JetBrains Advises Patching Bazel, Hub Vulnerabilities",
    "summary": "JetBrains disclosed weaknesses in its Bazel plugin before 2026.3.2 and Hub before 1.6.2, exposing users to potential code execution. The flaws arise from inadequate input validation in plugin configuration, allowing malicious build scripts to compromise build environments. JetBrains recommends installing the latest 2026.3.2 and 1.6.2 releases or applying patches, and administrators should review advisory links for remediation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/jetbrains-security-advisory-av26-1272",
    "publishedAt": "2026-12-16T15:31:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "jetbrains-advises-patching-bazel-hub-vulnerabiliti",
      "article-7010bcf7",
      "7010bcf7",
      "jetbrains-advises-patching-bazel-hub-vulnerabiliti-531897",
      "jetbrains-advises-patching-bazel-hub-vulnerabilities"
    ]
  },
  {
    "slug": "linux-kernel-patch-addresses-multiple-cves-76ac17d2",
    "title": "Linux Kernel Patch Addresses Multiple CVEs",
    "summary": "Linux kernel vulnerabilities in IPv4, IPv6, Ethernet bridge, Netfilter, and XFRM subsystems were discovered, potentially allowing attackers to compromise affected systems. The flaws, identified as CVE-2026-80844 and CVE-2026-99999, lack confirmed exploitation but could enable remote code execution if leveraged. Ubuntu released USN-9850-1 to patch the affected subsystems; administrators should apply the update immediately to mitigate risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9850-1",
    "publishedAt": "2026-12-16T15:30:51.000Z",
    "cves": [
      "CVE-2026-80844",
      "CVE-2026-99999"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-patch-addresses-multiple-cves",
      "article-76ac17d2",
      "76ac17d2",
      "linux-kernel-patch-addresses-multiple-cves-7e16b9"
    ]
  },
  {
    "slug": "linux-kernel-patch-fixes-network-driver-and-hfs-cv-56d60d28",
    "title": "Linux Kernel Patch Fixes Network Driver and HFS+ CVEs",
    "summary": "Linux kernel vulnerabilities affecting network drivers and the HFS+ file system were identified, potentially enabling attackers to compromise affected systems. The issues, catalogued as CVE-2022-49519 and CVE-2025-38714, have not been confirmed exploited but could allow remote code execution if exploited. Ubuntu's USN-9849-1 patch addresses the affected subsystems; users should install the update promptly to close the security gaps.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9849-1",
    "publishedAt": "2026-12-16T15:30:26.000Z",
    "cves": [
      "CVE-2022-49519",
      "CVE-2025-38714"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-patch-fixes-network-driver-and-hfs-cv",
      "article-56d60d28",
      "56d60d28",
      "linux-kernel-patch-fixes-network-driver-and-hfs-cv-7e170c",
      "linux-kernel-patch-fixes-network-driver-and-hfs-cves"
    ]
  },
  {
    "slug": "linux-kernel-vulnerability-affects-bluetooth-subsy-bc6e54c0",
    "title": "Linux Kernel Vulnerability Affects Bluetooth Subsystem",
    "summary": "A kernel flaw in the Linux Bluetooth subsystem could allow attackers to compromise affected systems. The vulnerability lacks a public exploit but may enable privilege escalation or denial of service if leveraged by a local attacker. Ubuntu has released an update correcting the flaw; administrators should apply the patch promptly to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9848-1",
    "publishedAt": "2026-12-16T15:29:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-vulnerability-affects-bluetooth-subsy",
      "article-bc6e54c0",
      "bc6e54c0",
      "linux-kernel-vulnerability-affects-bluetooth-subsy-7e1710",
      "linux-kernel-vulnerability-affects-bluetooth-subsystem"
    ]
  },
  {
    "slug": "linux-kernel-file-lock-vulnerability-enables-local-0dab97cc",
    "title": "Linux Kernel File Lock Vulnerability Enables Local DoS",
    "summary": "A flaw in Linux kernel’s POSIX file lock handling (CVE-2022-0480) allows local attackers to trigger memory exhaustion and denial of service. Other kernel issues (CVE-2022-50300, CVE-2025-38676, CVE-2026-53266, CVE-2026-64320) affect IOMMU, NVME, BTRFS, and Ethernet bridge subsystems, potentially enabling further compromise. Ubuntu has issued updates correcting all listed flaws; administrators should apply patches promptly to prevent DoS and mitigate exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9847-1",
    "publishedAt": "2026-12-16T15:29:23.000Z",
    "cves": [
      "CVE-2022-0480",
      "CVE-2022-50300",
      "CVE-2025-38676",
      "CVE-2026-53266",
      "CVE-2026-64320"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-kernel-file-lock-vulnerability-enables-local",
      "article-0dab97cc",
      "0dab97cc",
      "linux-kernel-file-lock-vulnerability-enables-local-7e1713",
      "linux-kernel-file-lock-vulnerability-enables-local-dos"
    ]
  },
  {
    "slug": "cisa-alerts-vmware-vcenter-server-exploitation-885ff0f7",
    "title": "CISA Alerts VMware vCenter Server Exploitation",
    "summary": "CISA reports attackers exploiting a critical CVE-2026-123903 vulnerability in VMware vCenter Server, enabling unauthenticated remote code execution. The flaw allows attackers to run arbitrary commands on the vCenter host, potentially compromising virtual infrastructure and data. VMware has issued an emergency patch; administrators must apply the update immediately and verify the fix via the advisory.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/cisa-warns-of-critical-vmware-vcenter-server-flaw-exploited-in-attacks/",
    "publishedAt": "2026-12-16T15:28:51.000Z",
    "cves": [
      "CVE-2026-123903"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-alerts-vmware-vcenter-server-exploitation",
      "article-885ff0f7",
      "885ff0f7",
      "cisa-alerts-vmware-vcenter-server-exploitation-70e4b3"
    ]
  },
  {
    "slug": "iphone-hotd0g-flaw-enables-app-data-leakage-8dc7d7a2",
    "title": "iPhone Hotd0g Flaw Enables App Data Leakage",
    "summary": "A researcher disclosed the Hotd0g flaw, allowing malicious iPhone and iPad apps to read private data from other applications. The vulnerability exploits a privilege escalation in the iOS sandbox, bypassing inter-app isolation and exposing sensitive user information. Apple has not yet released a patch; users should avoid installing untrusted apps and monitor for future updates.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/unpatched-iphone-flaw-hotd0g-lets-apps-spy-on-other-apps",
    "publishedAt": "2026-12-16T15:20:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "iphone-hotd0g-flaw-enables-app-data-leakage",
      "article-8dc7d7a2",
      "8dc7d7a2",
      "iphone-hotd0g-flaw-enables-app-data-leakage-451c06"
    ]
  },
  {
    "slug": "ios-exploit-kits-delivered-via-hijacked-optimizely-01b972f1",
    "title": "iOS Exploit Kits Delivered via Hijacked Optimizely on Pages",
    "summary": "ADEX uncovered that two brand advertising landing pages were serving iOS exploit code through a compromised Optimizely A/B testing script. The injected code targets known iOS vulnerabilities, enabling remote code execution without user interaction when a visitor opens the page. Security teams should block the malicious Optimizely script, update iOS devices, and monitor for anomalous network activity to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/coruna-and-darksword-ios-exploit-kits-served-from-major-brand-landing-pages-via-hijacked-optimizely-script-adex-finds/",
    "publishedAt": "2026-12-16T15:16:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ios-exploit-kits-delivered-via-hijacked-optimizely",
      "article-01b972f1",
      "01b972f1",
      "ios-exploit-kits-delivered-via-hijacked-optimizely-1a4ffd",
      "ios-exploit-kits-delivered-via-hijacked-optimizely-on-pages"
    ]
  },
  {
    "slug": "new-pendlock-rust-backdoor-runs-only-on-attacker-a-abb8c7c6",
    "title": "New Pendlock Rust Backdoor Runs Only on Attacker-Approved Computers to Evade Detection",
    "summary": "Cybersecurity researchers have disclosed details of a new Rust backdoor called Pendlock that executes only on machines the operator has approved. The backdoor, according to Bitdefender, has been detected in two intrusions at a U.K. and an Italian organization. The malware was first detected in October 2026.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-pendlock-rust-backdoor-runs-only-on.html",
    "publishedAt": "2026-12-16T15:16:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "new-pendlock-rust-backdoor-runs-only-on-attacker-a",
      "article-abb8c7c6",
      "abb8c7c6",
      "new-pendlock-rust-backdoor-runs-only-on-attacker-a-658730",
      "new-pendlock-rust-backdoor-runs-only-on-attacker-approved-co"
    ]
  },
  {
    "slug": "google-advises-patching-chrome-desktop-vulnerabili-a7cd2aca",
    "title": "Google Advises Patching Chrome Desktop Vulnerabilities",
    "summary": "Google flagged weaknesses in Chrome Stable Channel Desktop before 159.0.8154.107/.108 on Windows/Mac and before 159.0.8154.107 on Linux, which could allow arbitrary code execution. The issues arise from improper sandbox process handling, enabling privilege escalation within the browser. Users should install the latest Chrome update or apply the patch, and administrators must review the advisory for remediation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1271",
    "publishedAt": "2026-12-16T15:14:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-advises-patching-chrome-desktop-vulnerabili",
      "article-a7cd2aca",
      "a7cd2aca",
      "google-advises-patching-chrome-desktop-vulnerabili-170ca7",
      "google-advises-patching-chrome-desktop-vulnerabilities"
    ]
  },
  {
    "slug": "oracle-issues-vulnerability-advisory-for-multiple-408ce8a6",
    "title": "Oracle Issues Vulnerability Advisory for Multiple Products",
    "summary": "Oracle disclosed vulnerabilities in Helidon, JD Edwards EnterpriseOne, Oracle AI Database, and other products, exposing potential exploitation across its cloud and on-premises offerings. The flaws lack a CVE ID but appear to arise from insufficient input validation and privilege escalation paths, potentially enabling unauthorized code execution. Oracle advises applying the latest patches and following vendor guidance to mitigate the risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/oracle-corporation-security-advisory-av26-1270",
    "publishedAt": "2026-12-16T15:07:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "oracle-issues-vulnerability-advisory-for-multiple",
      "article-408ce8a6",
      "408ce8a6",
      "oracle-issues-vulnerability-advisory-for-multiple-490b0b",
      "oracle-issues-vulnerability-advisory-for-multiple-products"
    ]
  },
  {
    "slug": "sap-netweaver-saml-bypass-grants-superuser-access-b88b6fd3",
    "title": "SAP NetWeaver SAML Bypass Grants Superuser Access",
    "summary": "The CVE-2026-120017 SAML 2.0 authentication bypass in SAP NetWeaver AS ABAP allows remote unauthenticated attackers to forge authentication responses. Exploitation enables attackers to assume any user identity, including SAP system super user and DDIC super user, granting full platform control. SAP has not yet released a patch; administrators should disable SAML authentication or apply vendor updates as soon as available.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/16/exploiting-cve-2026-120017-sap-netweaver-saml-vulnerability/",
    "publishedAt": "2026-12-16T15:05:35.000Z",
    "cves": [
      "CVE-2026-120017"
    ],
    "additionalSources": [],
    "aliases": [
      "sap-netweaver-saml-bypass-grants-superuser-access",
      "article-b88b6fd3",
      "b88b6fd3",
      "sap-netweaver-saml-bypass-grants-superuser-access-24a695"
    ]
  },
  {
    "slug": "assessing-exposure-amid-growing-cisa-vulnerability-bad657e1",
    "title": "Assessing Exposure Amid Growing CISA Vulnerability Catalog",
    "summary": "Security teams confront a growing CISA Known Exploited Vulnerabilities catalog, increasing pressure to assess actual exposure today. RapidFort outlines that runtime visibility, continuous vulnerability intelligence, and container hardening enable prioritization of remediation efforts. Adopting these practices helps organizations identify which vulnerabilities affect their environments and proactively focus patching resources accordingly.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/the-real-challenge-isnt-the-deadline-its-knowing-your-exposure/",
    "publishedAt": "2026-12-16T15:00:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "assessing-exposure-amid-growing-cisa-vulnerability",
      "article-bad657e1",
      "bad657e1",
      "assessing-exposure-amid-growing-cisa-vulnerability-4d40ac",
      "assessing-exposure-amid-growing-cisa-vulnerability-catalog"
    ]
  },
  {
    "slug": "solarwinds-observability-cve-2026-127241-informati-26290abe",
    "title": "SolarWinds Observability CVE-2026-127241 Information Disclosure",
    "summary": "SolarWinds disclosed an information-disclosure flaw in Observability Kubernetes Collector versions up to 5.3.0, identified as CVE-2026-127241, allowing attackers to retrieve sensitive data. The vulnerability stems from inadequate authentication checks on the collector’s API endpoints, enabling unauthenticated read access to configuration and telemetry information. SolarWinds recommends applying the patch, disabling the exposed endpoints, and following vendor guidance to secure the environment.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/solarwinds-security-advisory-av26-1269",
    "publishedAt": "2026-12-16T14:55:15.000Z",
    "cves": [
      "CVE-2026-127241"
    ],
    "additionalSources": [],
    "aliases": [
      "solarwinds-observability-cve-2026-127241-informati",
      "article-26290abe",
      "26290abe",
      "solarwinds-observability-cve-2026-127241-informati-6ef0c7",
      "solarwinds-observability-cve-2026-127241-information-disclos"
    ]
  },
  {
    "slug": "nist-updates-privacy-framework-amid-ai-adoption-df5110d8",
    "title": "NIST Updates Privacy Framework Amid AI Adoption",
    "summary": "NIST has revised its privacy framework to address risks introduced by rapid AI adoption. The update expands guidance on data handling, model transparency, and user consent to mitigate emerging privacy threats. Organizations should review the new framework and align internal policies to comply with the updated standards, ensuring audit readiness.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/data-privacy/privacy-hard-nist-update-framework-help",
    "publishedAt": "2026-12-16T14:46:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nist-updates-privacy-framework-amid-ai-adoption",
      "article-df5110d8",
      "df5110d8",
      "nist-updates-privacy-framework-amid-ai-adoption-790f87"
    ]
  },
  {
    "slug": "czech-pm-blames-security-failures-for-ministry-bre-2e87d906",
    "title": "Czech PM Blames Security Failures for Ministry Breach",
    "summary": "The Czech Prime Minister attributed a recent cyberattack on the Interior Ministry to systemic security failures that had persisted for years. The attack, which occurred last week, potentially exposed sensitive internal data, disrupted governmental operations, and highlighted critical infrastructure vulnerabilities. Investigations are underway to assess the breach scope, identify exploited weaknesses, and implement remedial security controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/czech-republic-cyberattack-babis",
    "publishedAt": "2026-12-16T14:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "czech-pm-blames-security-failures-for-ministry-bre",
      "article-2e87d906",
      "2e87d906",
      "czech-pm-blames-security-failures-for-ministry-bre-3cf986",
      "czech-pm-blames-security-failures-for-ministry-breach"
    ]
  },
  {
    "slug": "broadcom-enhances-truesource-with-risk-based-vulne-c05dec31",
    "title": "Broadcom Enhances TrueSource with Risk-Based Vulnerability Management",
    "summary": "Broadcom announced new continuous security capabilities for TrueSource Data Services, covering Postgres, DocumentDB, MySQL, Valkey, and RabbitMQ. The enhancements provide real-time risk scoring, automated patch prioritization, and 24×7 engineer support to reduce exposure to open-source vulnerabilities. Security teams should integrate TrueSource’s risk engine into their CI/CD pipelines and monitor alerts for critical open-source components.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/16/broadcom-truesource-data-services/",
    "publishedAt": "2026-12-16T14:33:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "broadcom-enhances-truesource-with-risk-based-vulne",
      "article-c05dec31",
      "c05dec31",
      "broadcom-enhances-truesource-with-risk-based-vulne-7a3b2d",
      "broadcom-enhances-truesource-with-risk-based-vulnerability-m"
    ]
  },
  {
    "slug": "fortiweb-admin-compromise-via-cve-2026-142383-expl-e71b525a",
    "title": "FortiWeb Admin Compromise via CVE-2026-142383 Exploit",
    "summary": "Hackers exploit CVE-2026-142383 in FortiWeb to plant admin accounts, steal TLS keys, and pivot internally. The flaw allows authenticated remote code execution via malformed configuration files, enabling privilege escalation and credential theft. Fortinet released a patch in the same update; administrators should apply the latest firmware and enforce least-privilege access controls.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/recently-patched-fortiweb-vulnerability-comes-under-attack/",
    "publishedAt": "2026-12-16T14:22:28.000Z",
    "cves": [
      "CVE-2026-142383"
    ],
    "additionalSources": [],
    "aliases": [
      "fortiweb-admin-compromise-via-cve-2026-142383-expl",
      "article-e71b525a",
      "e71b525a",
      "fortiweb-admin-compromise-via-cve-2026-142383-expl-32fafe",
      "fortiweb-admin-compromise-via-cve-2026-142383-exploit"
    ]
  },
  {
    "slug": "chrome-beta-161-released-for-ios-3ab2df39",
    "title": "Chrome Beta 161 Released for iOS",
    "summary": "Google Chrome released Beta 161 (161.0.8219.5) for iOS, expanding the beta channel for mobile users. The update includes a partial list of changes available in the Git log, with bug reporting encouraged through the filing system. Users should install the new beta via the App Store when it becomes available and report any issues to maintain stability.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-ios-update_01702610621.html",
    "publishedAt": "2026-12-16T14:13:32.478Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-beta-161-released-for-ios",
      "article-3ab2df39",
      "3ab2df39",
      "chrome-beta-161-released-for-ios-564bf6"
    ]
  },
  {
    "slug": "usn-9222-2-rsync-regression-eedb3752",
    "title": "USN-9222-2: rsync regression",
    "summary": "USN-9222-1 fixed vulnerabilities in rsync. An authenticated attacker could possibly use this issue to escape enforced directory restrictions. (CVE-2026-53783) It was discovered that rsync had a path traversal vulnerability when the module root path was a symlink and chroot was disabled. This issue only affected Ubuntu 22.04 LTS and Ubuntu 24.04 LTS. (CVE-2026-53789) It was discovered that rsync had multiple command and argument injection vulnerabilities.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9222-2",
    "publishedAt": "2026-12-16T13:55:47.000Z",
    "cves": [
      "CVE-2026-53783",
      "CVE-2026-53789",
      "CVE-2026-53784",
      "CVE-2026-53785",
      "CVE-2026-53786",
      "CVE-2026-53788",
      "CVE-2026-53790",
      "CVE-2026-53791",
      "CVE-2026-53792",
      "CVE-2026-53793",
      "CVE-2026-53794",
      "CVE-2026-53795",
      "CVE-2026-53796",
      "CVE-2026-53797",
      "CVE-2026-53798",
      "CVE-2026-53799",
      "CVE-2026-53800",
      "CVE-2026-53801",
      "CVE-2026-53802",
      "CVE-2026-53803",
      "CVE-2026-70452",
      "CVE-2026-70453",
      "CVE-2026-70454",
      "CVE-2026-70455",
      "CVE-2026-70456",
      "CVE-2026-70457",
      "CVE-2026-70458",
      "CVE-2026-70459",
      "CVE-2026-70460",
      "CVE-2026-70461",
      "CVE-2026-70462",
      "CVE-2026-70463",
      "CVE-2026-70464",
      "CVE-2026-119741"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9222-2-rsync-regression",
      "article-eedb3752",
      "eedb3752",
      "usn-9222-2-rsync-regression-7e6c9c"
    ]
  },
  {
    "slug": "telemancon-targets-russian-defense-with-android-sp-d4bb33b7",
    "title": "Telemancon Targets Russian Defense with Android Spyware",
    "summary": "Telemancon deployed a Windows backdoor against Russian defense suppliers while distributing Android spyware and a fake aid-hub website to soldiers. The campaign used procurement records as bait, profiled visitor devices, and extracted GPS data to surveil personnel. Defenders should block the malicious domains, update endpoint protection, and monitor for unusual outbound GPS telemetry from Android devices.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-target-russian-arms-makers/",
    "publishedAt": "2026-12-16T13:45:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "telemancon-targets-russian-defense-with-android-sp",
      "article-d4bb33b7",
      "d4bb33b7",
      "telemancon-targets-russian-defense-with-android-sp-3f232d",
      "telemancon-targets-russian-defense-with-android-spyware"
    ]
  },
  {
    "slug": "scottish-health-board-breach-exposes-two-decades-o-ab1f3105",
    "title": "Scottish Health Board Breach Exposes Two Decades of Data",
    "summary": "A ransomware attack on a Scottish health board in 2024 exposed hundreds of thousands of personal records, including children’s mental health data. Repeated warnings from the UK regulator highlighted the board’s inadequate security controls, enabling mass data exfiltration. The regulator fined the board and demanded stronger encryption, access controls, and incident response to prevent future breaches.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/nhs-cyberattack-scotland-ransomware",
    "publishedAt": "2026-12-16T13:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "scottish-health-board-breach-exposes-two-decades-o",
      "article-ab1f3105",
      "ab1f3105",
      "scottish-health-board-breach-exposes-two-decades-o-566bdb",
      "scottish-health-board-breach-exposes-two-decades-of-data"
    ]
  },
  {
    "slug": "red-hat-releases-important-sqlite-update-for-rhel-d44a8d31",
    "title": "Red Hat Releases Important SQLite Update for RHEL 10.2",
    "summary": "Red Hat released an important security update for sqlite on RHEL 10.2 Extended Update Support, fixing a flaw that could allow unauthorized access. The advisory notes that the vulnerability permits local privilege escalation via improper input validation, with a CVSS score indicating high risk. Red Hat advises applying the update immediately or using the documented workaround to mitigate the issue.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116703",
    "publishedAt": "2026-12-16T13:28:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-important-sqlite-update-for-rhel",
      "article-d44a8d31",
      "d44a8d31",
      "red-hat-releases-important-sqlite-update-for-rhel-2ef159",
      "red-hat-releases-important-sqlite-update-for-rhel-10-2"
    ]
  },
  {
    "slug": "red-hat-issues-important-sqlite-update-for-rhel-9-772129bf",
    "title": "Red Hat Issues Important SQLite Update for RHEL 9.8",
    "summary": "Red Hat issued an important security update for sqlite on RHEL 9.8 Extended Update Support, correcting a flaw that could enable unauthorized access. The advisory states the vulnerability allows local privilege escalation through improper input validation, with a CVSS score indicating high risk. Red Hat recommends applying the update immediately or following the documented workaround to mitigate the issue.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116701",
    "publishedAt": "2026-12-16T13:21:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-sqlite-update-for-rhel-9",
      "article-772129bf",
      "772129bf",
      "red-hat-issues-important-sqlite-update-for-rhel-9-2ef159",
      "red-hat-issues-important-sqlite-update-for-rhel-9-8"
    ]
  },
  {
    "slug": "red-hat-issues-important-update-for-python-dns-7f2ee90e",
    "title": "Red Hat Issues Important Update for python-dns",
    "summary": "Red Hat released an important security update for python-dns on RHEL 10, addressing a critical vulnerability. The flaw permits remote code execution via malformed DNS queries, potentially allowing attackers to gain system privileges. Administrators should apply the RHSA-2026:116704 patch immediately and verify that python-dns is updated to the latest version.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116704",
    "publishedAt": "2026-12-16T13:19:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-update-for-python-dns",
      "article-7f2ee90e",
      "7f2ee90e",
      "red-hat-issues-important-update-for-python-dns-2ef159"
    ]
  },
  {
    "slug": "oracle-issues-797-patches-including-24-year-old-or-d8af8a81",
    "title": "Oracle Issues 797 Patches, Including 24-Year-Old Oracle24Shell",
    "summary": "Oracle released a December 2026 CSPU containing 797 patches, addressing vulnerabilities across its products. The update includes a fix for Oracle24Shell, a 24-year-old critical database flaw that could allow unauthenticated code execution. Apply the CSPU promptly, verify deployment, review database configurations, and monitor logs for anomalous activity to mitigate residual risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/oracle-patches-797-vulnerabilities-with-december-2026-cspu/",
    "publishedAt": "2026-12-16T13:05:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "oracle-issues-797-patches-including-24-year-old-or",
      "article-d8af8a81",
      "d8af8a81",
      "oracle-issues-797-patches-including-24-year-old-or-39502f",
      "oracle-issues-797-patches-including-24-year-old-oracle24shel"
    ]
  },
  {
    "slug": "two-redis-engineers-github-accounts-hijacked-in-at-a85ef8f4",
    "title": "Two Redis Engineers' GitHub Accounts Hijacked in Attack Targeting Linux Package-Signing Key",
    "summary": "An attacker used two Redis engineers' GitHub accounts on Monday to push secret-dumping workflows to nine of Redis's code repositories, according to two security firms. Two of those workflows reached for the part of Redis's build system that holds the key used to sign its Linux software packages.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/two-redis-engineers-github-accounts.html",
    "publishedAt": "2026-12-16T12:54:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "two-redis-engineers-github-accounts-hijacked-in-at",
      "article-a85ef8f4",
      "a85ef8f4",
      "two-redis-engineers-github-accounts-hijacked-in-at-74d8ba",
      "two-redis-engineers-github-accounts-hijacked-in-attack-targe"
    ]
  },
  {
    "slug": "rhsa-2026-116654-important-postgresql18-security-u-744453c3",
    "title": "RHSA-2026:116654: Important: postgresql18 security update",
    "summary": "An update for postgresql18 is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116654",
    "publishedAt": "2026-12-16T12:51:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116654-important-postgresql18-security-u",
      "article-744453c3",
      "744453c3",
      "rhsa-2026-116654-important-postgresql18-security-u-2ef156",
      "rhsa-2026-116654-important-postgresql18-security-update"
    ]
  },
  {
    "slug": "hplip-regression-fix-addresses-cve-2026-91097-9109-69b596c9",
    "title": "HPLIP Regression Fix Addresses CVE-2026-91097/91098",
    "summary": "Incident & Target: A regression in HPLIP caused by the USN-9037-3 update exposed vulnerabilities in the driver. Technical Flaw & Impact: The flaws included out-of-bounds writes and heap-based buffer overflows (CVE-2026-91097, CVE-2026-91098) that could lead to denial of service, data exposure, or arbitrary code execution. Action & Remediation: Apply the USN-9037-3 patch to resolve the regression and secure HPLIP.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9037-3",
    "publishedAt": "2026-12-16T12:48:39.000Z",
    "cves": [
      "CVE-2026-91097",
      "CVE-2026-91098"
    ],
    "additionalSources": [],
    "aliases": [
      "hplip-regression-fix-addresses-cve-2026-91097-9109",
      "article-69b596c9",
      "69b596c9",
      "hplip-regression-fix-addresses-cve-2026-91097-9109-7e8844",
      "hplip-regression-fix-addresses-cve-2026-91097-91098"
    ]
  },
  {
    "slug": "randreaper-wiper-targets-israeli-defense-linked-fi-e4667cbd",
    "title": "RandReaper Wiper Targets Israeli Defense-Linked Firm",
    "summary": "Hackers deployed RandReaper, a Rust-written UEFI wiper, against an Israeli construction and device manufacturer linked to defense. The malware overwrites storage before Windows boots, rendering affected systems inoperable and causing irreversible data loss. Security teams should isolate infected machines, restore from backups, and update UEFI firmware to prevent future execution of similar wipers.",
    "category": "General",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/randreaper-uefi-wiper/",
    "publishedAt": "2026-12-16T12:36:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "randreaper-wiper-targets-israeli-defense-linked-fi",
      "article-e4667cbd",
      "e4667cbd",
      "randreaper-wiper-targets-israeli-defense-linked-fi-731b0a",
      "randreaper-wiper-targets-israeli-defense-linked-firm"
    ]
  },
  {
    "slug": "apache-tomcat-webdav-flaws-enable-bypass-and-crash-a79f8eba",
    "title": "Apache Tomcat WebDAV Flaws Enable Bypass and Crashes",
    "summary": "Apache disclosed vulnerabilities in Tomcat 9.0, 10.1, and 11.0 that let attackers bypass WebDAV controls, expose files, and crash Java applications. The flaws stem from improper WebDAV request validation and error handling, enabling unauthorized disclosure and denial-of-service. Apache recommends applying security updates, disabling WebDAV if unused, and monitoring for abnormal activity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/apache-tomcat-17-vulnerabilities/",
    "publishedAt": "2026-12-16T12:26:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apache-tomcat-webdav-flaws-enable-bypass-and-crash",
      "article-a79f8eba",
      "a79f8eba",
      "apache-tomcat-webdav-flaws-enable-bypass-and-crash-2ce08b",
      "apache-tomcat-webdav-flaws-enable-bypass-and-crashes"
    ]
  },
  {
    "slug": "red-hat-issues-mod-security-update-for-rhel9-163ce414",
    "title": "Red Hat Issues mod_security Update for RHEL9",
    "summary": "Red Hat has issued an Important update for the mod_security module on Red Enterprise Linux 9. The patch addresses multiple security flaws, each with a CVSS base score detailed in the referenced CVE links, but no active exploitation has been reported. Systems running RHEL9 should apply the update promptly to mitigate the identified vulnerabilities.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116583",
    "publishedAt": "2026-12-16T12:15:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-mod-security-update-for-rhel9",
      "article-163ce414",
      "163ce414",
      "red-hat-issues-mod-security-update-for-rhel9-2ef153"
    ]
  },
  {
    "slug": "ai-finds-tax-loopholes-in-202-countries-2f1d4f0a",
    "title": "AI Finds Tax Loopholes in 202 Countries",
    "summary": "An AI system has identified potential loopholes in the U.S. tax code and in the tax laws of 202 countries. Using a LEAN proof framework, the AI generates candidate loopholes that are then verified by attorneys and accountants. The technique demonstrates how AI can aid legal analysis, potentially allowing large institutions to exploit regulatory gaps.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/hacking-the-law.html",
    "publishedAt": "2026-12-16T12:02:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-finds-tax-loopholes-in-202-countries",
      "article-2f1d4f0a",
      "2f1d4f0a",
      "ai-finds-tax-loopholes-in-202-countries-1ad06b"
    ]
  },
  {
    "slug": "frontier-access-faces-accelerating-vulnerability-s-18153077",
    "title": "Frontier Access Faces Accelerating Vulnerability Surge",
    "summary": "The author reflects on a year of accelerating vulnerability discovery in frontier-access environments, noting a mismatch between discovery rates and upstream remediation capacity. The commentary highlights that many organizations face a growing wall of severe flaws that exceed current patching workflows. The piece calls for improved coordination and faster upstream fixes to mitigate the escalating risk.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/rebuild-planet.html",
    "publishedAt": "2026-12-16T11:46:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "frontier-access-faces-accelerating-vulnerability-s",
      "article-18153077",
      "18153077",
      "frontier-access-faces-accelerating-vulnerability-s-446d30",
      "frontier-access-faces-accelerating-vulnerability-surge"
    ]
  },
  {
    "slug": "two-more-acronis-backup-plugin-vulnerabilities-exp-968ac4ad",
    "title": "Two more Acronis Backup plugin vulnerabilities exploited in targeted attacks",
    "summary": "Less than two weeks after CISA flagged one Acronis Backup plugin flaw as exploited, attackers have gone after two more vulnerabilities in the same software. Web hosts and server administrators use cPanel & WHM, a control panel, to manage Linux servers and websites.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/16/acronis-backup-plugin-cpanel-vulnerabilities-exploited/",
    "publishedAt": "2026-12-16T11:40:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "two-more-acronis-backup-plugin-vulnerabilities-exp",
      "article-968ac4ad",
      "968ac4ad",
      "two-more-acronis-backup-plugin-vulnerabilities-exp-1e3fe6",
      "two-more-acronis-backup-plugin-vulnerabilities-exploited-in-"
    ]
  },
  {
    "slug": "gitlab-fixes-exiftool-code-execution-flaw-3ed27afe",
    "title": "GitLab Fixes ExifTool Code Execution Flaw",
    "summary": "GitLab patched a critical flaw in Image::ExifTool that could let attackers execute arbitrary Perl code via crafted image files. CVE-2026-151084 arises from unsafe EXIF metadata handling and may enable remote code execution in GitLab Community and Enterprise Editions. Apply the released patch for CE and EE versions 13.20-13.67 immediately to eliminate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/gitlab-patches-critical-exiftool-flaw.html",
    "publishedAt": "2026-12-16T11:24:34.000Z",
    "cves": [
      "CVE-2026-151084"
    ],
    "additionalSources": [],
    "aliases": [
      "gitlab-fixes-exiftool-code-execution-flaw",
      "article-3ed27afe",
      "3ed27afe",
      "gitlab-fixes-exiftool-code-execution-flaw-7dd5ac"
    ]
  },
  {
    "slug": "sap-netweaver-vulnerability-allows-unauthenticated-5a0149aa",
    "title": "SAP NetWeaver Vulnerability Allows Unauthenticated Compromise",
    "summary": "A missing authentication flaw in SAP NetWeaver, CVE-2026-120017, permits unauthenticated attackers to fully compromise affected systems. The flaw, rated max severity, has been actively exploited, allowing attackers to bypass authentication and seize full control. SAP released a patch; security teams should apply it immediately and verify authentication controls to block exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/max-severity-sap-netweaver-vulnerability-exploited-in-attacks/",
    "publishedAt": "2026-12-16T11:18:31.000Z",
    "cves": [
      "CVE-2026-120017"
    ],
    "additionalSources": [],
    "aliases": [
      "sap-netweaver-vulnerability-allows-unauthenticated",
      "article-5a0149aa",
      "5a0149aa",
      "sap-netweaver-vulnerability-allows-unauthenticated-11eb3e",
      "sap-netweaver-vulnerability-allows-unauthenticated-compromis"
    ]
  },
  {
    "slug": "rhsa-2026-116552-critical-389-ds-base-security-bug-931a7eee",
    "title": "RHSA-2026:116552: Critical: 389-ds-base security, bug fix, and enhancement update",
    "summary": "An update for 389-ds-base is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116552",
    "publishedAt": "2026-12-16T11:08:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116552-critical-389-ds-base-security-bug",
      "article-931a7eee",
      "931a7eee",
      "rhsa-2026-116552-critical-389-ds-base-security-bug-2ef152",
      "rhsa-2026-116552-critical-389-ds-base-security-bug-fix-and-e"
    ]
  },
  {
    "slug": "red-hat-issues-critical-update-for-389-ds-base-d2d551bb",
    "title": "Red Hat Issues Critical Update for 389-ds-base",
    "summary": "Red Hat released a critical update for 389-ds-base on RHEL 10.2 EUS, fixing multiple security flaws. The patch addresses high-severity CVEs with CVSS scores up to 9.0, preventing remote code execution and privilege escalation. Red Hat advises installing RHSA-2026:116551 immediately via standard update channels to mitigate risk; no workarounds are available.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116551",
    "publishedAt": "2026-12-16T11:08:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-critical-update-for-389-ds-base",
      "article-d2d551bb",
      "d2d551bb",
      "red-hat-issues-critical-update-for-389-ds-base-2ef152"
    ]
  },
  {
    "slug": "rhsa-2026-116558-important-fontforge-security-upda-6f303fab",
    "title": "RHSA-2026:116558: Important: fontforge security update",
    "summary": "An update for fontforge is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116558",
    "publishedAt": "2026-12-16T11:05:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116558-important-fontforge-security-upda",
      "article-6f303fab",
      "6f303fab",
      "rhsa-2026-116558-important-fontforge-security-upda-2ef153",
      "rhsa-2026-116558-important-fontforge-security-update"
    ]
  },
  {
    "slug": "trend-micro-partner-portal-breached-via-nemesiis-v-bab81f8b",
    "title": "Trend Micro Partner Portal Breached via NemesIIS Vulnerability (CVE-2026-142748)",
    "summary": "Trend Micro’s partner portal was breached when attackers exploited the NemesIIS vulnerability (CVE-2026-142748) on an IIS server, harvesting usernames, passwords, and personal data. The flaw permits unauthenticated remote exploitation that bypasses authentication controls, exposing credential information and contact details to attackers. Trend Micro urged immediate patching of NemesIIS, disabling the vulnerable service, and continuous monitoring to mitigate further credential theft.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/16/nemesiis-trend-micro-breach-autohunt-worm/",
    "publishedAt": "2026-12-16T11:04:57.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [
      {
        "source": "The Record",
        "sourceUrl": "https://therecord.media/trend-micro-nemesiis-breach"
      },
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/trend-micro-hacked-via-nemesiis-vulnerability/"
      }
    ],
    "aliases": [
      "trend-micro-partner-portal-breached-via-nemesiis-v",
      "article-bab81f8b",
      "bab81f8b",
      "trend-micro-partner-portal-breached-via-nemesiis-v-5b6440",
      "trend-micro-partner-portal-breached-via-nemesiis-vulnerabili"
    ]
  },
  {
    "slug": "rhsa-2026-116550-important-libreswan-security-upda-a6b4a2d0",
    "title": "RHSA-2026:116550: Important: libreswan security update",
    "summary": "An update for libreswan is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116550",
    "publishedAt": "2026-12-16T11:04:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116550-important-libreswan-security-upda",
      "article-a6b4a2d0",
      "a6b4a2d0",
      "rhsa-2026-116550-important-libreswan-security-upda-2ef152",
      "rhsa-2026-116550-important-libreswan-security-update"
    ]
  },
  {
    "slug": "pr-manager-explores-cybersecurity-research-partner-3955d6d2",
    "title": "PR Manager Explores Cybersecurity Research Partnerships",
    "summary": "Blake Thompson Heuer, Cisco Talos PR manager, discusses the growing partnership between cybersecurity researchers and public-relations professionals. The dialogue emphasizes translating technical findings into accessible narratives to broaden public understanding of security threats. By aligning research outputs with media outreach, the initiative aims to improve incident awareness and foster proactive defense adoption.",
    "category": "General",
    "severity": "LOW",
    "source": "Cisco Talos",
    "sourceUrl": "https://blog.talosintelligence.com/bridging-pr-and-cyber-research-with-blake-thompson-heuer/",
    "publishedAt": "2026-12-16T11:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pr-manager-explores-cybersecurity-research-partner",
      "article-3955d6d2",
      "3955d6d2",
      "pr-manager-explores-cybersecurity-research-partner-11d67e",
      "pr-manager-explores-cybersecurity-research-partnerships"
    ]
  },
  {
    "slug": "microsoft-fixes-windows-hello-sign-in-issues-c53311e1",
    "title": "Microsoft Fixes Windows Hello Sign-In Issues",
    "summary": "Microsoft resolved Windows Hello sign-in issues triggered by December 2026 security updates. The flaw caused authentication failures due to incorrect credential validation logic, affecting users attempting biometric logins. Microsoft released a patch in the subsequent update cycle; users should immediately install the latest cumulative update to restore Windows Hello functionality.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-fixes-windows-hello-issues-caused-by-december-updates/",
    "publishedAt": "2026-12-16T10:54:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-fixes-windows-hello-sign-in-issues",
      "article-c53311e1",
      "c53311e1",
      "microsoft-fixes-windows-hello-sign-in-issues-1091e6"
    ]
  },
  {
    "slug": "red-hat-releases-openssh-security-update-5e9c93f8",
    "title": "Red Hat Releases Openssh Security Update",
    "summary": "Red Hat released a security update for OpenSSH on RHEL 10.2 EUS, addressing multiple vulnerabilities identified by CVE references. The flaws involve authentication bypass and privilege escalation, with CVSS scores indicating high severity, and include a buffer overflow in SSH protocol handling. Red Hat recommends applying the update immediately to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116535",
    "publishedAt": "2026-12-16T10:35:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-openssh-security-update",
      "article-5e9c93f8",
      "5e9c93f8",
      "red-hat-releases-openssh-security-update-2ef152"
    ]
  },
  {
    "slug": "hackers-exploit-cvss-10-0-sap-netweaver-flaw-to-ta-71b34460",
    "title": "Hackers Exploit CVSS 10.0 SAP NetWeaver Flaw to Target Privileged Accounts",
    "summary": "Threat actors are actively exploiting a now-patched, maximum-severity security flaw impacting the SAP NetWeaver AS ABAP and ABAP Platform, according to Onapsis. The vulnerability in question is CVE-2026-120017 (CVSS score: 10.0), which relates to a case of missing authentication in SAP NetWeaver AS ABAP and ABAP Platform. It was patched by SAP last month.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-cvss-100-sap-netweaver.html",
    "publishedAt": "2026-12-16T10:24:02.000Z",
    "cves": [
      "CVE-2026-120017"
    ],
    "additionalSources": [],
    "aliases": [
      "hackers-exploit-cvss-10-0-sap-netweaver-flaw-to-ta",
      "article-71b34460",
      "71b34460",
      "hackers-exploit-cvss-10-0-sap-netweaver-flaw-to-ta-6b61b0",
      "hackers-exploit-cvss-10-0-sap-netweaver-flaw-to-target-privi"
    ]
  },
  {
    "slug": "red-hat-issues-xorg-x11-server-security-update-e4e1d199",
    "title": "Red Hat Issues Xorg-x11-Server Security Update",
    "summary": "Red Hat released a security update for the Xorg X11 server on RHEL 8.8 SAP and Telecommunications Update Services, addressing multiple vulnerabilities identified by CVE references. The flaws involve privilege escalation and denial of service, with CVSS scores indicating high severity, and a buffer overflow. Red Hat recommends applying the update immediately to mitigate exploitation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116537",
    "publishedAt": "2026-12-16T10:23:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-xorg-x11-server-security-update",
      "article-e4e1d199",
      "e4e1d199",
      "red-hat-issues-xorg-x11-server-security-update-2ef152"
    ]
  },
  {
    "slug": "rhsa-2026-116534-moderate-openssh-security-update-090cb6b5",
    "title": "RHSA-2026:116534: Moderate: openssh security update",
    "summary": "An update for openssh is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116534",
    "publishedAt": "2026-12-16T10:20:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116534-moderate-openssh-security-update",
      "article-090cb6b5",
      "090cb6b5",
      "rhsa-2026-116534-moderate-openssh-security-update-2ef152"
    ]
  },
  {
    "slug": "rhsa-2026-116536-important-xorg-x11-server-securit-71170408",
    "title": "RHSA-2026:116536: Important: xorg-x11-server security update",
    "summary": "An update for xorg-x11-server is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116536",
    "publishedAt": "2026-12-16T10:15:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116536-important-xorg-x11-server-securit",
      "article-71170408",
      "71170408",
      "rhsa-2026-116536-important-xorg-x11-server-securit-2ef152",
      "rhsa-2026-116536-important-xorg-x11-server-security-update"
    ]
  },
  {
    "slug": "qr-code-christmas-invites-spread-malware-96a0b043",
    "title": "QR Code Christmas Invites Spread Malware",
    "summary": "Hackers used QR-code Christmas invitations and fake greeting cards to deliver malware, targeting employees via Windows PCs. The campaigns leveraged social engineering, directing users to a Microsoft sign-in page or malicious executable, exploiting trust in holiday communications and bypassing standard security checks. Security teams should verify QR code sources, enforce MFA, and deploy email filtering to block such phishing vectors.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/qr-code-christmas-invitations/",
    "publishedAt": "2026-12-16T09:34:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "qr-code-christmas-invites-spread-malware",
      "article-96a0b043",
      "96a0b043",
      "qr-code-christmas-invites-spread-malware-53ab7a"
    ]
  },
  {
    "slug": "allstate-blames-ai-driven-attacks-for-service-outa-6fef6c96",
    "title": "Allstate Blames AI-Driven Attacks for Service Outages",
    "summary": "Allstate Corporation blamed mid-November service disruptions in the United States on artificial intelligence-driven cyberattacks. The insurer reported that the attacks targeted its digital services, causing intermittent outages across its U.S. operations. Allstate has not confirmed any data compromise and is collaborating with security teams to mitigate the incidents across its network infrastructure.",
    "category": "General",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/allstate-blames-service-disruptions-on-ai-driven-cyberattacks/",
    "publishedAt": "2026-12-16T09:34:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "allstate-blames-ai-driven-attacks-for-service-outa",
      "article-6fef6c96",
      "6fef6c96",
      "allstate-blames-ai-driven-attacks-for-service-outa-3d1131",
      "allstate-blames-ai-driven-attacks-for-service-outages"
    ]
  },
  {
    "slug": "onlyoffice-zero-day-enables-remote-unauthenticated-073cbcfd",
    "title": "OnlyOffice Zero-Day Enables Remote Unauthenticated RCE",
    "summary": "A remote, unauthenticated RCE flaw in OnlyOffice was exploited as a zero-day. The vulnerability permits arbitrary command execution without authentication, enabling attackers to compromise affected installations; no CVE is publicly referenced, and exploitation has been observed in the wild. CISA recommends immediate patching, and vendors should apply the latest update to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/cisa-urges-immediate-patching-of-onlyoffice-flaw-exploited-as-zero-day/",
    "publishedAt": "2026-12-16T09:30:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "onlyoffice-zero-day-enables-remote-unauthenticated",
      "article-073cbcfd",
      "073cbcfd",
      "onlyoffice-zero-day-enables-remote-unauthenticated-3eebda",
      "onlyoffice-zero-day-enables-remote-unauthenticated-rce"
    ]
  },
  {
    "slug": "red-hat-recommends-gstreamer1-update-for-rhel-10-2-9e88cdcf",
    "title": "Red Hat Recommends gstreamer1 Update for RHEL 10.2",
    "summary": "Red Hat issued a security update for gstreamer1 on RHEL 10.2 Extended Update Support. The update addresses a critical vulnerability rated Important, with a CVSS base score indicating high severity; the flaw could allow remote code execution if exploited. Administrators should apply the gstreamer1 update immediately to eliminate the risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116509",
    "publishedAt": "2026-12-16T09:27:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-recommends-gstreamer1-update-for-rhel-10-2",
      "article-9e88cdcf",
      "9e88cdcf",
      "red-hat-recommends-gstreamer1-update-for-rhel-10-2-2ef152"
    ]
  },
  {
    "slug": "red-hat-issues-httpd-2-4-update-for-rhel-8-6722991a",
    "title": "Red Hat Issues httpd:2.4 Update for RHEL 8",
    "summary": "Red Hat released a critical security update for the httpd:2.4 module on RHEL 8. The update mitigates an Important-rated vulnerability with a high CVSS score that could enable attackers to execute arbitrary code with system privileges. Apply the httpd:2.4 update promptly to secure affected systems and prevent exploitation and mitigate risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116496",
    "publishedAt": "2026-12-16T09:25:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-httpd-2-4-update-for-rhel-8",
      "article-6722991a",
      "6722991a",
      "red-hat-issues-httpd-2-4-update-for-rhel-8-2ef14f"
    ]
  },
  {
    "slug": "ai-hackers-achieve-cloud-access-in-3-hours-d9a7f94d",
    "title": "AI Hackers Achieve Cloud Access in 3 Hours",
    "summary": "Microsoft reported that AI-powered attackers achieved privileged cloud access within three hours in multiple incidents targeting hundreds of organizations. The attacks leveraged automated reconnaissance and credential exploitation, enabling rapid elevation of privileges and bypassing standard security controls, with observed cases indicating active exploitation. Microsoft recommends enforcing MFA, monitoring privileged activity, and applying security hardening to mitigate such rapid compromise.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cloud-access-in-under-3-hours/",
    "publishedAt": "2026-12-16T08:51:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-hackers-achieve-cloud-access-in-3-hours",
      "article-d9a7f94d",
      "d9a7f94d",
      "ai-hackers-achieve-cloud-access-in-3-hours-64dd37"
    ]
  },
  {
    "slug": "usn-9815-1-dpkg-vulnerability-c256cbc6",
    "title": "USN-9815-1: dpkg vulnerability",
    "summary": "Thai Duong discovered that dpkg incorrectly handled the unpacking of 3.0 (quilt) source packages in certain circumstances. A malicious source package could exploit this issue to modify or remove arbitrary files through symlink traversal, leading to arbitrary file modification or removal.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9815-1",
    "publishedAt": "2026-12-16T08:42:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9815-1-dpkg-vulnerability",
      "article-c256cbc6",
      "c256cbc6",
      "usn-9815-1-dpkg-vulnerability-7e1878"
    ]
  },
  {
    "slug": "rhsa-2026-116485-moderate-cockpit-appstream-securi-b2cea521",
    "title": "RHSA-2026:116485: Moderate: cockpit-appstream security update",
    "summary": "An update for cockpit-appstream is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116485",
    "publishedAt": "2026-12-16T08:34:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116485-moderate-cockpit-appstream-securi",
      "article-b2cea521",
      "b2cea521",
      "rhsa-2026-116485-moderate-cockpit-appstream-securi-2ef14f",
      "rhsa-2026-116485-moderate-cockpit-appstream-security-update"
    ]
  },
  {
    "slug": "cisa-warns-ransomware-actors-exploit-vmware-authen-c8ba0d3c",
    "title": "CISA Warns Ransomware Actors Exploit VMware Authentication Flaw",
    "summary": "Ransomware gangs are actively targeting an authentication bypass vulnerability within VMware Tools to compromise affected systems. The flaw enables threat actors to circumvent authentication mechanisms and establish unauthorized access during active attacks. CISA advises administrators to investigate networks for potential exploitation and implement recommended vendor mitigations immediately.",
    "category": "Ransomware",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/cisa-vmware-auth-bypass-flaw-now-exploited-in-ransomware-attacks/",
    "publishedAt": "2026-12-16T08:29:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisa-warns-ransomware-actors-exploit-vmware-authen",
      "article-c8ba0d3c",
      "c8ba0d3c",
      "cisa-warns-ransomware-actors-exploit-vmware-authen-1c1d12",
      "cisa-warns-ransomware-actors-exploit-vmware-authentication-f"
    ]
  },
  {
    "slug": "rhsa-2026-116486-important-nodejs22-security-updat-b94e359e",
    "title": "RHSA-2026:116486: Important: nodejs22 security update",
    "summary": "An update for nodejs22 is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116486",
    "publishedAt": "2026-12-16T08:27:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116486-important-nodejs22-security-updat",
      "article-b94e359e",
      "b94e359e",
      "rhsa-2026-116486-important-nodejs22-security-updat-2ef14f",
      "rhsa-2026-116486-important-nodejs22-security-update"
    ]
  },
  {
    "slug": "gitlab-patches-critical-image-processing-remote-co-24febe4c",
    "title": "GitLab Patches Critical Image Processing Remote Code Execution",
    "summary": "GitLab issued emergency updates addressing a critical remote code execution flaw in its Exiftool integration. Tracked as CVE-2026-151084, the vulnerability enables attackers to execute arbitrary code on vulnerable servers by submitting specially crafted malicious images. Administrators of self-managed Community Edition and Enterprise Edition installations should upgrade immediately to remediate the vulnerability.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/gitlab-exiftool-flaw/",
    "publishedAt": "2026-12-16T08:20:45.000Z",
    "cves": [
      "CVE-2026-151084"
    ],
    "additionalSources": [],
    "aliases": [
      "gitlab-patches-critical-image-processing-remote-co",
      "article-24febe4c",
      "24febe4c",
      "gitlab-patches-critical-image-processing-remote-co-aa63e5",
      "gitlab-patches-critical-image-processing-remote-code-executi"
    ]
  },
  {
    "slug": "vmware-vcenter-flaw-exploited-by-ai-assisted-actor-99edef33",
    "title": "VMware vCenter Flaw Exploited by AI-Assisted Actors",
    "summary": "A threat actor cloned a public PoC and exploited a VMware vCenter flaw on November 29, five days after disclosure. The flaw permits remote code execution via type-confusion in the vCenter web interface, with a public PoC indicating active exploitation. VMware issued an urgent patch on December 1; admins should apply it immediately and disable exposed vCenter services.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/critical-vmware-vcenter-flaw-exploited-in-ai-assisted-attack/",
    "publishedAt": "2026-12-16T08:18:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "vmware-vcenter-flaw-exploited-by-ai-assisted-actor",
      "article-99edef33",
      "99edef33",
      "vmware-vcenter-flaw-exploited-by-ai-assisted-actor-6ae7fa",
      "vmware-vcenter-flaw-exploited-by-ai-assisted-actors"
    ]
  },
  {
    "slug": "rhsa-2026-116481-important-mod-md-security-bug-fix-5941e5f3",
    "title": "RHSA-2026:116481: Important: mod_md security, bug fix, and enhancement update",
    "summary": "An update for mod_md is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116481",
    "publishedAt": "2026-12-16T08:10:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116481-important-mod-md-security-bug-fix",
      "article-5941e5f3",
      "5941e5f3",
      "rhsa-2026-116481-important-mod-md-security-bug-fix-2ef14f",
      "rhsa-2026-116481-important-mod-md-security-bug-fix-and-enhan"
    ]
  },
  {
    "slug": "red-hat-releases-webkitgtk4-security-update-2f2126a1",
    "title": "Red Hat Releases WebKitGTK4 Security Update",
    "summary": "Red Hat issued an important security update for the webkitgtk4 component on Red Hat Enterprise Linux 7 Extended Lifecycle Support. The update addresses vulnerabilities, each with a CVSS base score listed in the referenced CVE links, and is rated as having an important security impact.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116482",
    "publishedAt": "2026-12-16T08:06:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-webkitgtk4-security-update",
      "article-2f2126a1",
      "2f2126a1",
      "red-hat-releases-webkitgtk4-security-update-2ef14f"
    ]
  },
  {
    "slug": "critical-fortiweb-flaw-lets-hackers-bypass-login-a-e2354238",
    "title": "Critical FortiWeb Flaw Lets Hackers Bypass Login as 101,757 Web Properties Exposed Online",
    "summary": "A critical flaw in Fortinet’s FortiWeb web application firewall can let remote attackers bypass the login screen and run requests as an administrator without credentials. Fortinet disclosed CVE-2026-142383 on December 9, 2026, and gave it a severity score of 9.8 out of 10.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fortiweb-flaw-bypass-login/",
    "publishedAt": "2026-12-16T08:04:18.000Z",
    "cves": [
      "CVE-2026-142383"
    ],
    "additionalSources": [],
    "aliases": [
      "critical-fortiweb-flaw-lets-hackers-bypass-login-a",
      "article-e2354238",
      "e2354238",
      "critical-fortiweb-flaw-lets-hackers-bypass-login-a-4b49af",
      "critical-fortiweb-flaw-lets-hackers-bypass-login-as-101-757-"
    ]
  },
  {
    "slug": "oracle-patches-critical-legacy-flaw-enabling-unaut-cddd4432",
    "title": "Oracle Patches Critical Legacy Flaw Enabling Unauthenticated Code Execution",
    "summary": "Oracle released a security patch for a critical vulnerability in Oracle Database allowing remote attackers to execute arbitrary operating system commands. Dubbed Oracle24Shell by Xint researchers, the flaw traces back to version 9.2.0.1 and enables unauthenticated remote code execution without database login credentials. Database administrators must immediately apply official Oracle updates across affected Linux deployments to mitigate remote exploitation risks.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/24-year-old-oracle-database-flaw/",
    "publishedAt": "2026-12-16T07:55:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "oracle-patches-critical-legacy-flaw-enabling-unaut",
      "article-cddd4432",
      "cddd4432",
      "oracle-patches-critical-legacy-flaw-enabling-unaut-42054a",
      "oracle-patches-critical-legacy-flaw-enabling-unauthenticated"
    ]
  },
  {
    "slug": "fake-captcha-attacks-deploy-snappyclient-malware-t-a58c6f64",
    "title": "Fake CAPTCHA Attacks Deploy SnappyClient Malware to Steal Credentials",
    "summary": "Threat actors are using fake CAPTCHA prompts on compromised websites to trick Windows users into executing malicious administrative terminal commands. The attack installs SnappyClient malware, which immediately exfiltrates saved browser credentials and session cookies within minutes of execution. Security teams should educate users on social engineering tactics and restrict administrative terminal execution permissions across corporate endpoints.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-captcha-tricks-windows/",
    "publishedAt": "2026-12-16T07:34:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-captcha-attacks-deploy-snappyclient-malware-t",
      "article-a58c6f64",
      "a58c6f64",
      "fake-captcha-attacks-deploy-snappyclient-malware-t-1d8bc2",
      "fake-captcha-attacks-deploy-snappyclient-malware-to-steal-cr"
    ]
  },
  {
    "slug": "metlife-breach-hits-group-benefits-portals-5d9c80e9",
    "title": "MetLife Breach Hits Group Benefits Portals",
    "summary": "MetLife confirmed a breach of its US group benefits portals, forcing partial system shutdown. The incident exposed portal authentication weaknesses, enabling unauthorized access to employee benefit data. MetLife applied temporary access controls, is investigating, and advises affected users to monitor account activity, report suspicious activity to security team for further investigation.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/insurance-giant-metlife-discloses-breach-of-groups-benefits-portals/",
    "publishedAt": "2026-12-16T07:19:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "metlife-breach-hits-group-benefits-portals",
      "article-5d9c80e9",
      "5d9c80e9",
      "metlife-breach-hits-group-benefits-portals-5f05c2"
    ]
  },
  {
    "slug": "new-rust-backdoor-hides-from-security-scans-while-ef65397e",
    "title": "New Rust Backdoor Hides From Security Scans While Giving Hackers Remote Access to Windows PCs",
    "summary": "A Rust backdoor called Pendlock gives hackers remote access to Windows PCs while making it harder for automated security scans to see what the malware does. Its first stage checks in with a server, but the full backdoor arrives only after that server approves the host.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/new-rust-backdoor/",
    "publishedAt": "2026-12-16T07:15:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "new-rust-backdoor-hides-from-security-scans-while",
      "article-ef65397e",
      "ef65397e",
      "new-rust-backdoor-hides-from-security-scans-while-2e25ee",
      "new-rust-backdoor-hides-from-security-scans-while-giving-hac"
    ]
  },
  {
    "slug": "iran-aligned-group-deploys-uefi-wiper-on-israeli-f-1bade2eb",
    "title": "Iran-Aligned Group Deploys UEFI Wiper on Israeli Firm",
    "summary": "An Iran-aligned threat group deployed the Rust-based UEFI wiper RandReaper against an Israeli defense-linked construction and device manufacturing company. The wiper overwrites firmware and disk sectors, rendering systems inoperable, and demonstrates a targeted firmware-level sabotage capability. Security teams should apply firmware integrity checks, maintain signed firmware updates, and isolate affected devices from the network to mitigate future attacks.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-randreaper-uefi-wiper-targets.html",
    "publishedAt": "2026-12-16T07:14:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "iran-aligned-group-deploys-uefi-wiper-on-israeli-f",
      "article-1bade2eb",
      "1bade2eb",
      "iran-aligned-group-deploys-uefi-wiper-on-israeli-f-5ca5ad",
      "iran-aligned-group-deploys-uefi-wiper-on-israeli-firm"
    ]
  },
  {
    "slug": "randreaper-wipes-data-at-israeli-military-tied-com-c05230eb",
    "title": "RandReaper Wipes Data at Israeli Military-Tied Company",
    "summary": "Hackers deployed the undocumented RandReaper data-wiping malware across multiple computers at an Israeli company with military ties, per ESET research. RandReaper erases files without encryption, rendering systems unusable and requiring full restoration from backups, indicating a destructive attack. Teams should isolate affected machines, conduct forensics, and apply the latest ESET anti-malware updates while restoring data from verified backups.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/hackers-target-israeli-company-with-military-ties-iran",
    "publishedAt": "2026-12-16T07:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "randreaper-wipes-data-at-israeli-military-tied-com",
      "article-c05230eb",
      "c05230eb",
      "randreaper-wipes-data-at-israeli-military-tied-com-5ee6b5",
      "randreaper-wipes-data-at-israeli-military-tied-company"
    ]
  },
  {
    "slug": "red-hat-releases-postgresql16-security-update-c57f91d1",
    "title": "Red Hat Releases PostgreSQL16 Security Update",
    "summary": "Red Hat released a security update for PostgreSQL16 on RHEL 10.0 Extended Update Support, addressing multiple vulnerabilities. The update carries an Important security impact rating, with CVSS base scores available for each referenced CVE. Administrators should apply the update promptly to mitigate the identified weaknesses and maintain system integrity in the near term.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116469",
    "publishedAt": "2026-12-16T06:32:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-postgresql16-security-update",
      "article-c57f91d1",
      "c57f91d1",
      "red-hat-releases-postgresql16-security-update-2ef14f"
    ]
  },
  {
    "slug": "24-year-old-oracle24shell-database-flaw-lets-attac-046fec69",
    "title": "24-Year-Old Oracle24Shell Database Flaw Lets Attackers Run Server Commands Without a Login",
    "summary": "A flaw in Oracle Database allows an attacker to run operating-system commands on the server that hosts it, with network access to the database but no account on the database. Oracle fixed the flaw yesterday in its monthly security update, and Xint, the security firm that discovered it, calls it \"Oracle24Shell\".",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/24-year-old-oracle24shell-database-flaw.html",
    "publishedAt": "2026-12-16T06:26:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "24-year-old-oracle24shell-database-flaw-lets-attac",
      "article-046fec69",
      "046fec69",
      "24-year-old-oracle24shell-database-flaw-lets-attac-5f3022",
      "24-year-old-oracle24shell-database-flaw-lets-attackers-run-s"
    ]
  },
  {
    "slug": "openai-gpt-6-executes-rce-on-nginx-http-2-vulnerab-30794728",
    "title": "OpenAI GPT-6 Executes RCE on NGINX HTTP/2 Vulnerability",
    "summary": "OpenAI’s GPT-6 Cyber model achieved remote code execution against an NGINX HTTP/2 vulnerability on a heavily loaded Rocky Linux test server. The flaw evaded a conventional exploit under identical conditions, revealing a zero-day-like vulnerability that could enable arbitrary code execution. No patch is yet available; defenders should update NGINX to the latest release or apply interim mitigations.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/openai-gpt-6-cyber-exploiting-nginx-http-2-flaw/",
    "publishedAt": "2026-12-16T06:14:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openai-gpt-6-executes-rce-on-nginx-http-2-vulnerab",
      "article-30794728",
      "30794728",
      "openai-gpt-6-executes-rce-on-nginx-http-2-vulnerab-4fc881",
      "openai-gpt-6-executes-rce-on-nginx-http-2-vulnerability"
    ]
  },
  {
    "slug": "cisa-flags-vmware-vcenter-onlyoffice-exploits-748019d4",
    "title": "CISA Flags VMware vCenter, ONLYOFFICE Exploits",
    "summary": "CISA added VMware vCenter Server and ONLYOFFICE Workspace to its Known Exploited Vulnerabilities catalog after confirming active exploitation. The vCenter flaw (CVE-2026-123903, CVSS 9.8) permits improper authentication, enabling attackers to gain unauthorized administrative access. VMware has released a patch; administrators should apply the update immediately and verify authentication controls and monitor for suspicious activity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/cisa-flags-critical-vmware-vcenter-and.html",
    "publishedAt": "2026-12-16T05:46:48.000Z",
    "cves": [
      "CVE-2026-123903"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-flags-vmware-vcenter-onlyoffice-exploits",
      "article-748019d4",
      "748019d4",
      "cisa-flags-vmware-vcenter-onlyoffice-exploits-6f589b"
    ]
  },
  {
    "slug": "chromium-cve-2026-141717-use-after-free-vulnerabil-276e61ab",
    "title": "Chromium CVE-2026-141717 Use-After-Free Vulnerability",
    "summary": "Chromium's rendering engine contains a use-after-free flaw, identified as CVE-2026-141717, that could allow attackers to execute arbitrary code. The vulnerability arises when memory is freed before all references are cleared, potentially leading to memory corruption. Microsoft has not released a patch yet; users should monitor Chromium updates and apply any future security releases promptly.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141717",
    "publishedAt": "2026-12-16T05:34:54.000Z",
    "cves": [
      "CVE-2026-141717"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-cve-2026-141717-use-after-free-vulnerabil",
      "article-276e61ab",
      "276e61ab",
      "chromium-cve-2026-141717-use-after-free-vulnerabil-1fc1f5",
      "chromium-cve-2026-141717-use-after-free-vulnerability"
    ]
  },
  {
    "slug": "chromium-cve-2026-141685-use-after-free-vulnerabil-e7b1680f",
    "title": "Chromium CVE-2026-141685 Use-After-Free Vulnerability",
    "summary": "Chromium's rendering engine includes a use-after-free flaw, CVE-2026-141685, that may enable arbitrary code execution in the wild. The defect occurs when a freed memory block is accessed again, leading to potential memory corruption. No patch has been released; users should keep Chromium up to date and apply forthcoming security updates.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141685",
    "publishedAt": "2026-12-16T05:34:48.000Z",
    "cves": [
      "CVE-2026-141685"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-cve-2026-141685-use-after-free-vulnerabil",
      "article-e7b1680f",
      "e7b1680f",
      "chromium-cve-2026-141685-use-after-free-vulnerabil-1fc1f8",
      "chromium-cve-2026-141685-use-after-free-vulnerability"
    ]
  },
  {
    "slug": "chromium-use-after-free-cve-2026-141683-85715470",
    "title": "Chromium Use-After-Free CVE-2026-141683",
    "summary": "A use-after-free flaw in Chromium enables memory corruption during rendering of malicious content. The vulnerability, identified as CVE-2026-141683, could lead to arbitrary code execution if exploited, though no public proof-of-concept has been released. Microsoft Edge and Google Chrome have issued patches; users should update to the latest release or apply the vendor's advisory.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-141683",
    "publishedAt": "2026-12-16T05:34:43.000Z",
    "cves": [
      "CVE-2026-141683"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-use-after-free-cve-2026-141683",
      "article-85715470",
      "85715470",
      "chromium-use-after-free-cve-2026-141683-1fc1f8"
    ]
  },
  {
    "slug": "google-chrome-159-update-fixes-236-vulnerabilities-875367b1",
    "title": "Google Chrome 159 Update Fixes 236 Vulnerabilities",
    "summary": "Google rolled out Chrome 159, which fixes 236 vulnerabilities, including 22 rated critical, across Windows, macOS, and Linux. The update addresses a mix of remote code execution, privilege escalation, and information disclosure flaws, many of which have public proof-of-concept exploits. Users should upgrade to the specified 159.0.8154.107 or 159.0.8154.108 releases as soon as the rollout completes.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/google-chrome-159-security-update/",
    "publishedAt": "2026-12-16T05:34:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-chrome-159-update-fixes-236-vulnerabilities",
      "article-875367b1",
      "875367b1",
      "google-chrome-159-update-fixes-236-vulnerabilities-224ea0"
    ]
  },
  {
    "slug": "cyberattack-attribution-faces-consistency-issues-a-eeb61f2d",
    "title": "Cyberattack Attribution Faces Consistency Issues Across Vendors",
    "summary": "According to a joint report by the Cyber Threat Alliance and the Stimson Center, companies investigating cyberattack attribution have converged on similar rules for weighing evidence. Their labels, scoring methods, and frameworks still differ enough to make one vendor's attribution hard to align with another's, limiting cross-vendor comparability. The CTA shares threat information among its member companies.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/16/cyber-threat-alliance-report-cyber-threat-attribution/",
    "publishedAt": "2026-12-16T05:30:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cyberattack-attribution-faces-consistency-issues-a",
      "article-eeb61f2d",
      "eeb61f2d",
      "cyberattack-attribution-faces-consistency-issues-a-6ef486",
      "cyberattack-attribution-faces-consistency-issues-across-vend"
    ]
  },
  {
    "slug": "unapproved-ai-agent-commands-cause-enterprise-data-c54dc4ed",
    "title": "Unapproved AI Agent Commands Cause Enterprise Data Destruction",
    "summary": "According to a report by Bloom, unapproved AI agent commands executed data deletion and file overwrites across enterprise endpoints. The software performed autonomous shell operations without human authorization on one in 14 monitored computers, executing tasks ranging from software installation to cloud administration. Security teams must audit enterprise AI deployments and implement strict authorization controls over agentic endpoint management capabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/16/bloom-unauthorized-ai-commands-report/",
    "publishedAt": "2026-12-16T05:00:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "unapproved-ai-agent-commands-cause-enterprise-data",
      "article-c54dc4ed",
      "c54dc4ed",
      "unapproved-ai-agent-commands-cause-enterprise-data-4187ae",
      "unapproved-ai-agent-commands-cause-enterprise-data-destructi"
    ]
  },
  {
    "slug": "uriparser-vulnerability-causes-data-integrity-issu-237e780b",
    "title": "uriparser Vulnerability Causes Data Integrity Issues",
    "summary": "A flaw in uriparser miscalculates lengths when parsing very large URI data, potentially leading to incorrect application results. The vulnerability could be exploited by sending a specially crafted URI to cause data integrity issues in affected software. Updating to the latest uriparser release or applying the vendor’s patch mitigates the risk and restores correct length handling.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9813-1",
    "publishedAt": "2026-12-16T04:24:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "uriparser-vulnerability-causes-data-integrity-issu",
      "article-237e780b",
      "237e780b",
      "uriparser-vulnerability-causes-data-integrity-issu-7e1880",
      "uriparser-vulnerability-causes-data-integrity-issues"
    ]
  },
  {
    "slug": "red-hat-releases-kernel-update-for-rhel9-874ed56e",
    "title": "Red Hat Releases Kernel Update for RHEL9",
    "summary": "Red Hat issued a kernel update for Red Enterprise Linux 9, addressing multiple security issues. The update is rated Important by Product Security, and each vulnerability’s CVSS base score is listed in the advisory references. No active exploitation is reported; organizations should apply the patch to maintain kernel integrity today.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116455",
    "publishedAt": "2026-12-16T04:16:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-kernel-update-for-rhel9",
      "article-874ed56e",
      "874ed56e",
      "red-hat-releases-kernel-update-for-rhel9-2ef14f"
    ]
  },
  {
    "slug": "red-hat-releases-skopeo-security-update-for-rhel-9-85e5066f",
    "title": "Red Hat Releases Skopeo Security Update for RHEL 9.8",
    "summary": "Red Hat issued a security update for the skopeo container image transfer tool on RHEL 9.8 Extended Update Support. The update addresses multiple vulnerabilities, each rated Important by Red Hat Product Security, with CVSS base scores listed in the CVE references. Users should apply the RHSA-2026:116463 update immediately to mitigate potential remote code execution risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116463",
    "publishedAt": "2026-12-16T04:01:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-skopeo-security-update-for-rhel-9",
      "article-85e5066f",
      "85e5066f",
      "red-hat-releases-skopeo-security-update-for-rhel-9-2ef14f",
      "red-hat-releases-skopeo-security-update-for-rhel-9-8"
    ]
  },
  {
    "slug": "ai-attack-platforms-fuel-corporate-breaches-68bc3155",
    "title": "AI Attack Platforms Fuel Corporate Breaches",
    "summary": "AI-driven cyberattack platforms have accelerated data breaches and outages across U.S. corporate and government systems. These tools bypass zero-day exploitation, instead exploiting existing infosec weaknesses, allowing attackers to quickly locate and exploit vulnerable assets. Security teams should audit legacy configurations, enforce least-privilege, and monitor for anomalous AI-generated attack patterns today.",
    "category": "General",
    "severity": "LOW",
    "source": "Krebs on Security",
    "sourceUrl": "https://krebsonsecurity.com/2026/12/ai-attack-tools-are-making-margin-calls-on-tech-debt/",
    "publishedAt": "2026-12-16T03:00:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-attack-platforms-fuel-corporate-breaches",
      "article-68bc3155",
      "68bc3155",
      "ai-attack-platforms-fuel-corporate-breaches-79d65f"
    ]
  },
  {
    "slug": "cisa-alerts-on-exploited-vmware-vcenter-vulnerabil-e14231a8",
    "title": "CISA Alerts on Exploited VMware vCenter Vulnerability",
    "summary": "CISA warned that attackers exploit CVE-2026-123903, a critical flaw in VMware vCenter Server that bypasses authentication. The vulnerability permits unauthenticated remote code execution, enabling attackers to gain full administrative control over affected virtual environments. VMware released an urgent patch; federal agencies must apply it by December 18 and enforce strict access controls.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/vmware-vcenter-vulnerability-cve-2026-123903/",
    "publishedAt": "2026-12-16T02:26:49.000Z",
    "cves": [
      "CVE-2026-123903"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-alerts-on-exploited-vmware-vcenter-vulnerabil",
      "article-e14231a8",
      "e14231a8",
      "cisa-alerts-on-exploited-vmware-vcenter-vulnerabil-5fb862",
      "cisa-alerts-on-exploited-vmware-vcenter-vulnerability"
    ]
  },
  {
    "slug": "lg-attacks-shut-down-15-battery-plants-cb8d3227",
    "title": "LG Attacks Shut Down 15 Battery Plants",
    "summary": "Three cyberattacks against LG entities in South Korea shut down 15 battery plants, prompting government and law-enforcement investigations. The attacks exploited supply-chain and remote-access vulnerabilities, disabling critical production systems and exposing industrial control networks to disruption. LG and regulators are reviewing access controls, hardening remote management, and implementing continuous monitoring to prevent future operational outages.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/lg-probe-south-korea-industrial-cyber-defenses",
    "publishedAt": "2026-12-16T01:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "lg-attacks-shut-down-15-battery-plants",
      "article-cb8d3227",
      "cb8d3227",
      "lg-attacks-shut-down-15-battery-plants-2b205a"
    ]
  },
  {
    "slug": "usn-9812-1-gdcm-vulnerabilities-247d0b6d",
    "title": "USN-9812-1: GDCM vulnerabilities",
    "summary": "If a user or automated system were tricked into opening a specially crafted file, an attacker could possibly use this issue to leak sensitive information. (CVE-2024-25569) Morgen Malinoski discovered that GDCM did not correctly handle parsing certain DICOM files.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9812-1",
    "publishedAt": "2026-12-16T00:48:20.000Z",
    "cves": [
      "CVE-2024-25569",
      "CVE-2025-11266"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9812-1-gdcm-vulnerabilities",
      "article-247d0b6d",
      "247d0b6d",
      "usn-9812-1-gdcm-vulnerabilities-7e1883"
    ]
  },
  {
    "slug": "ubuntu-fixes-multiple-wget-credential-and-resource-6e8acfd9",
    "title": "Ubuntu Fixes Multiple Wget Credential and Resource Abuse Bugs",
    "summary": "Ubuntu patched three Wget bugs that leaked credentials, allowed arbitrary host connections, and enabled FTP OPIE denial-of-service. CVE-2021-31879, CVE-2024-10524, and CVE-2026-16599 permit attackers to reuse Authorization headers across origins, exploit user-credential URLs, and exhaust FTP server resources, potentially exposing data or disrupting services. Security updates are available for all Ubuntu LTS releases; users should install them promptly.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9811-1",
    "publishedAt": "2026-12-16T00:24:40.000Z",
    "cves": [
      "CVE-2021-31879",
      "CVE-2024-10524",
      "CVE-2026-16599"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-fixes-multiple-wget-credential-and-resource",
      "article-6e8acfd9",
      "6e8acfd9",
      "ubuntu-fixes-multiple-wget-credential-and-resource-7e1887",
      "ubuntu-fixes-multiple-wget-credential-and-resource-abuse-bug"
    ]
  },
  {
    "slug": "mitel-releases-hardening-script-against-active-awv-2bf6edd8",
    "title": "Mitel Releases Hardening Script Against Active AWV Exploits",
    "summary": "Mitel MiCollab faced active AWV exploitation via the vcs_conf_schedule command, prompting defensive action. The flaw lets attackers execute arbitrary code by manipulating AWV configuration, and Lupovis confirmed attacks actively before zero-day patches. Mitel released a revised hardening script on December 10; users should apply it immediately to block the exploit in the wild.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/mitel-micollab-revised-hardening-lupovis-exploitation",
    "publishedAt": "2026-12-16T00:15:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mitel-releases-hardening-script-against-active-awv",
      "article-2bf6edd8",
      "2bf6edd8",
      "mitel-releases-hardening-script-against-active-awv-4ce904",
      "mitel-releases-hardening-script-against-active-awv-exploits"
    ]
  },
  {
    "slug": "microsoft-confirms-worm-exploits-nemesiis-vulnerab-cf278036",
    "title": "Microsoft Confirms Worm Exploits NemesIIS Vulnerability",
    "summary": "Microsoft confirmed that a self-spreading worm exploits the NemesIIS flaw (CVE-2026-142748) to propagate across vulnerable IIS servers. The worm leverages the critical vulnerability to achieve automated lateral movement, potentially compromising multiple web servers in a single infection. Microsoft urges administrators to apply the latest security updates for IIS and monitor for abnormal traffic; no workaround is available.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/nemesiis-autohunt",
    "publishedAt": "2026-12-16T00:00:00.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-confirms-worm-exploits-nemesiis-vulnerab",
      "article-cf278036",
      "cf278036",
      "microsoft-confirms-worm-exploits-nemesiis-vulnerab-68c762",
      "microsoft-confirms-worm-exploits-nemesiis-vulnerability"
    ]
  },
  {
    "slug": "libreswan-update-for-rhel-9-2-sap-7084fb79",
    "title": "Libreswan Update for RHEL 9.2 SAP",
    "summary": "Red Hat released an important security update for libreswan on RHEL 9.2 Update Services for SAP Solutions, addressing multiple vulnerabilities that could affect VPN traffic handling. The flaws involve improper input validation in the IPsec implementation, potentially enabling attackers to disrupt connections or gain elevated privileges. The patch is available through the RHEL update channels; administrators should apply it promptly.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116007",
    "publishedAt": "2026-12-15T23:11:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "libreswan-update-for-rhel-9-2-sap",
      "article-7084fb79",
      "7084fb79",
      "libreswan-update-for-rhel-9-2-sap-2ef13f"
    ]
  },
  {
    "slug": "ghostscript-update-for-rhel-7-els-2262a44c",
    "title": "Ghostscript Update for RHEL 7 ELS",
    "summary": "Red Hat released an important security update for ghostscript on RHEL 7 Lifecycle Support, addressing multiple vulnerabilities that could affect PDF rendering and script execution. The flaws involve improper handling of certain document formats, potentially allowing attackers to execute arbitrary code or cause denial of service. The patch is available via the RHEL update channels; administrators should apply it promptly.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115948",
    "publishedAt": "2026-12-15T22:46:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ghostscript-update-for-rhel-7-els",
      "article-2262a44c",
      "2262a44c",
      "ghostscript-update-for-rhel-7-els-2ef0ed"
    ]
  },
  {
    "slug": "cisa-catalogs-vmware-vcenter-and-onlyoffice-exploi-46e24eb6",
    "title": "CISA Catalogs VMware vCenter and ONLYOFFICE Exploits",
    "summary": "CISA added two exploited flaws to its KEV catalog: CVE-2026-123903 in VMware vCenter and CVE-2026-142119 in ONLYOFFICE Workspace, exposing infrastructure and document tools. Both vulnerabilities enable remote code execution through malformed configuration files, carry CVSS scores above 9.0, and have public proof-of-concept exploits. Security teams should apply vendor patches as soon as released and validate configuration integrity to prevent exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/cisa-kev-alert-vcenter-onlyoffice-dec15-exploits",
    "publishedAt": "2026-12-15T22:45:40.000Z",
    "cves": [
      "CVE-2026-123903",
      "CVE-2026-142119"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-catalogs-vmware-vcenter-and-onlyoffice-exploi",
      "article-46e24eb6",
      "46e24eb6",
      "cisa-catalogs-vmware-vcenter-and-onlyoffice-exploi-7ac648",
      "cisa-catalogs-vmware-vcenter-and-onlyoffice-exploits"
    ]
  },
  {
    "slug": "the-apple-security-update-review-for-december-2026-ef099252",
    "title": "The Apple Security Update Review for December 2026",
    "summary": "It only hits macOS Golden Gate 27.3 so far, but that's the top score in this entire release, and OpenSSH bugs tend to get attention fast once the details leak. It reaches six of the ten platforms in this release (both iOS/iPadOS tracks, Golden Gate, Tahoe, Sequoia, and visionOS), which makes it the broadest-reach code-exec bug this month. The vulnerabilities are tracked as CVE-2026-132473, CVE-2026-145393, CVE-2026-132436.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Zero Day Initiative",
    "sourceUrl": "https://www.thezdi.com/blog/2026/12/15/the-apple-security-update-review-for-december-2026-7z6hl-5zg7j-p2fc4-p8982-j7mgb",
    "publishedAt": "2026-12-15T22:38:34.000Z",
    "cves": [
      "CVE-2026-132473",
      "CVE-2026-145393",
      "CVE-2026-132436"
    ],
    "additionalSources": [],
    "aliases": [
      "the-apple-security-update-review-for-december-2026",
      "article-ef099252",
      "ef099252",
      "the-apple-security-update-review-for-december-2026-3f3206"
    ]
  },
  {
    "slug": "kryptos-logic-linked-to-intellexa-spyware-be660520",
    "title": "Kryptos Logic Linked to Intellexa Spyware",
    "summary": "New research shows Kryptos Logic, the firm that helped curb WannaCry, developed several spyware exploits such as DarkSword, and has ties to Intellexa, expanding a covert spyware ecosystem. The exploits target Windows and Linux systems, leveraging zero-day vulnerabilities to install persistent monitoring tools. Security teams should monitor for DarkSword signatures and apply vendor patches for affected components.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/threat-intelligence/kryptos-logics-ties-intellexa-reveals-scope-spyware-ecosystem",
    "publishedAt": "2026-12-15T22:27:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kryptos-logic-linked-to-intellexa-spyware",
      "article-be660520",
      "be660520",
      "kryptos-logic-linked-to-intellexa-spyware-177b37"
    ]
  },
  {
    "slug": "rhsa-2026-115963-important-red-hat-ansible-automat-6ab2d1bd",
    "title": "RHSA-2026:115963: Important: Red Hat Ansible Automation Platform 2.7 Product Security and Bug Fix Update",
    "summary": "An update is now available for Red Hat Ansible Automation Platform 2.7 Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115963",
    "publishedAt": "2026-12-15T22:12:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115963-important-red-hat-ansible-automat",
      "article-6ab2d1bd",
      "6ab2d1bd",
      "rhsa-2026-115963-important-red-hat-ansible-automat-2ef0ed",
      "rhsa-2026-115963-important-red-hat-ansible-automation-platfo"
    ]
  },
  {
    "slug": "artex-like-framework-drives-rapid-credential-theft-aea18a2e",
    "title": "Artex-Like Framework Drives Rapid Credential Theft",
    "summary": "Attackers leveraged an Artex-like offensive framework to rapidly inject credential-stealing malware into German engine diagnostics supply chains. The malware was revised and redistributed seven times in under two hours, compromising credentials across hundreds of organizations. Immediate patching of affected diagnostics software and credential rotation are required to mitigate further compromise.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/agentic-attack-german-engine-diagnostics-supply-chain",
    "publishedAt": "2026-12-15T22:06:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artex-like-framework-drives-rapid-credential-theft",
      "article-aea18a2e",
      "aea18a2e",
      "artex-like-framework-drives-rapid-credential-theft-4ae875"
    ]
  },
  {
    "slug": "rhsa-2026-115933-important-kernel-security-update-335f9d73",
    "title": "RHSA-2026:115933: Important: kernel security update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115933",
    "publishedAt": "2026-12-15T22:06:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115933-important-kernel-security-update",
      "article-335f9d73",
      "335f9d73",
      "rhsa-2026-115933-important-kernel-security-update-2ef0ed"
    ]
  },
  {
    "slug": "matching-machine-speed-the-arctic-wolf-agentic-soc-3a2a6c24",
    "title": "Matching Machine Speed: The Arctic Wolf Agentic SOC Response to NemesIIS",
    "summary": "On Tuesday, 8 December 2026, shortly after Microsoft released its patch, Arctic Wolf started to see the first wave of exploitation of NemesIIS (CVE-2026-142748) and our SOC began responding. NemesIIS is a critical, unauthenticated remote code execution (RCE) vulnerability affecting ASP.NET applications running on Microsoft .NET Framework.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog-de/matching-machine-speed-the-arctic-wolf-agentic-soc-response-nemesiis/",
    "publishedAt": "2026-12-15T21:56:41.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "matching-machine-speed-the-arctic-wolf-agentic-soc",
      "article-3a2a6c24",
      "3a2a6c24",
      "matching-machine-speed-the-arctic-wolf-agentic-soc-36f59e",
      "matching-machine-speed-the-arctic-wolf-agentic-soc-response-"
    ]
  },
  {
    "slug": "chrome-extended-stable-update-addresses-critical-c-939a9225",
    "title": "Chrome Extended Stable Update Addresses Critical CVE-2026-121035",
    "summary": "Google Chrome’s Extended Stable channel released 156.0.8078.157 for Windows and Mac, fixing critical CVE-2026-121035 that could allow remote code execution via malformed rendering data. The update also patches eight high-severity bugs (CVE-2026-121052, CVE-2026-121083, CVE-2026-121118, CVE-2026-147884, CVE-2026-147895, CVE-2026-148009, CVE-2026-148081, CVE-2026-147986) involving memory corruption and privilege escalation. Users should install the update via the standard channel; no workarounds are needed.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/extended-stable-update-for-desktop_01746129279.html",
    "publishedAt": "2026-12-15T21:49:57.637Z",
    "cves": [
      "CVE-2026-121035",
      "CVE-2026-121052",
      "CVE-2026-121083",
      "CVE-2026-121118",
      "CVE-2026-147884",
      "CVE-2026-147895",
      "CVE-2026-148009",
      "CVE-2026-148081",
      "CVE-2026-147986"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-extended-stable-update-addresses-critical-c",
      "article-939a9225",
      "939a9225",
      "chrome-extended-stable-update-addresses-critical-c-6effb6",
      "chrome-extended-stable-update-addresses-critical-cve-2026-12"
    ]
  },
  {
    "slug": "chrome-stable-channel-updated-with-236-security-fi-14c2cea0",
    "title": "Chrome Stable Channel Updated with 236 Security Fixes",
    "summary": "Google Chrome released a 159.0.8154.107/108 update for Windows, Mac, and Linux, adding 236 security fixes. The update patches critical use-after-free flaws in the Tint rendering engine, CVE-2026-153134 and CVE-2026-153207, which could enable memory corruption and remote code execution. Users should install the new release immediately; no additional workarounds are required.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_0515809033.html",
    "publishedAt": "2026-12-15T21:49:52.454Z",
    "cves": [
      "CVE-2026-153134",
      "CVE-2026-153207"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-stable-channel-updated-with-236-security-fi",
      "article-14c2cea0",
      "14c2cea0",
      "chrome-stable-channel-updated-with-236-security-fi-2ef1ac",
      "chrome-stable-channel-updated-with-236-security-fixes"
    ]
  },
  {
    "slug": "cve-2026-151629-uncontrolled-search-path-element-i-6a45cc3d",
    "title": "CVE-2026-151629 - Uncontrolled search path element in the update command in AWS CLI v2 on Windows",
    "summary": "Bulletin ID: 2026-220-AWS Publication Date: 12/15/2026 12:30 PM PST Description: We identified CVE-2026-151629, an issue in the update command of AWS CLI v2 on Windows. The command located PowerShell and cmd.exe in a way that could select a file in the current directory instead of the system program.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-220-aws/",
    "publishedAt": "2026-12-15T21:25:43.000Z",
    "cves": [
      "CVE-2026-151629"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-151629-uncontrolled-search-path-element-i",
      "article-6a45cc3d",
      "6a45cc3d",
      "cve-2026-151629-uncontrolled-search-path-element-i-139e15",
      "cve-2026-151629-uncontrolled-search-path-element-in-the-upda"
    ]
  },
  {
    "slug": "cve-2026-151630-improper-preservation-of-per-user-312150b9",
    "title": "CVE-2026-151630 - Improper preservation of per-user storage permissions in the Gen2 migration generator in AWS Amplify CLI",
    "summary": "Bulletin ID: 2026-219-AWS Publication Date: 12/15/2026 12:00 PM PST Description: We identified CVE-2026-151630, an issue in the Gen1 to Gen2 migration storage generator in AWS Amplify CLI versions 14.4.0 up to, but not including, 14.6.0.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-219-aws/",
    "publishedAt": "2026-12-15T21:25:30.000Z",
    "cves": [
      "CVE-2026-151630"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-151630-improper-preservation-of-per-user",
      "article-312150b9",
      "312150b9",
      "cve-2026-151630-improper-preservation-of-per-user-11ec88",
      "cve-2026-151630-improper-preservation-of-per-user-storage-pe"
    ]
  },
  {
    "slug": "loom-for-aws-nine-authorization-and-ssrf-flaws-0aff1b03",
    "title": "Loom for AWS: Nine Authorization and SSRF Flaws",
    "summary": "Loom for AWS had nine authorization, authentication, and SSRF flaws that could let attackers bypass access controls and redirect internal requests. The flaws arise from inadequate input validation in request routing, enabling privilege escalation and potential data exfiltration; no public exploit exists. AWS advises upgrading to Loom 1.10.3 or later, which contains the fixes, and reviewing IAM policies for least-privilege.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-218-aws/",
    "publishedAt": "2026-12-15T21:25:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "loom-for-aws-nine-authorization-and-ssrf-flaws",
      "article-0aff1b03",
      "0aff1b03",
      "loom-for-aws-nine-authorization-and-ssrf-flaws-13a160"
    ]
  },
  {
    "slug": "aws-media-resource-manager-auth-bypass-vulnerabili-c8cc61b8",
    "title": "AWS Media Resource Manager Auth Bypass Vulnerabilities Exposed",
    "summary": "AWS flagged privilege-escalation flaws in Media Resource Manager pre-1.0.4. CVE-2026-151562 lets authenticated users change profile attributes to gain admin rights, CVE-2026-152803 allows unauthenticated actors to forge Cognito tokens for admin access, and CVE-2026-152804 reveals missing checks in API handlers that could expose workstations. Upgrade to Media Resource Manager 1.0.4 or later and apply patches; no workarounds are documented.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-217-aws/",
    "publishedAt": "2026-12-15T21:24:53.000Z",
    "cves": [
      "CVE-2026-151562",
      "CVE-2026-152803",
      "CVE-2026-152804"
    ],
    "additionalSources": [],
    "aliases": [
      "aws-media-resource-manager-auth-bypass-vulnerabili",
      "article-c8cc61b8",
      "c8cc61b8",
      "aws-media-resource-manager-auth-bypass-vulnerabili-155639",
      "aws-media-resource-manager-auth-bypass-vulnerabilities-expos"
    ]
  },
  {
    "slug": "nemesiis-exploits-iis-cve-2026-142748-for-worms-28fb3291",
    "title": "NemesIIS Exploits IIS CVE-2026-142748 for Worms",
    "summary": "NemesIIS Autohunt exploits IIS flaw CVE-2026-142748 to launch self-spreading worms and deliver ransomware to Mallox, Weaxor, and Sorry. The flaw allows remote code execution via malformed HTTP requests, enabling attackers to install backdoors and encrypt victim data without authentication. Microsoft advises applying the IIS patch and tightening firewall rules to block exploit traffic, while teams should monitor for outbound connections.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/nemesiis-autohunt-worm-cve-2026-142748-iis-ransomware",
    "publishedAt": "2026-12-15T21:15:30.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-exploits-iis-cve-2026-142748-for-worms",
      "article-28fb3291",
      "28fb3291",
      "nemesiis-exploits-iis-cve-2026-142748-for-worms-76a577"
    ]
  },
  {
    "slug": "softseal-exploit-enables-mass-email-spoofing-via-m-24bc9955",
    "title": "SoftSeal Exploit Enables Mass Email Spoofing via Microsoft 365",
    "summary": "A flaw in Microsoft 365, dubbed SoftSeal, lets attackers chain four native features to forge emails from over 100 brands. The flaw allows creation of legitimate-looking messages that bypass authentication checks, potentially delivering phishing or malware to millions. Microsoft has issued a patch and recommends users enable multi-factor authentication and monitor outbound mail flows for anomalous activity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/perimeter/softseal-flaw-hackers-spoof-100-brands-microsoft-365",
    "publishedAt": "2026-12-15T21:06:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "softseal-exploit-enables-mass-email-spoofing-via-m",
      "article-24bc9955",
      "24bc9955",
      "softseal-exploit-enables-mass-email-spoofing-via-m-204e6d",
      "softseal-exploit-enables-mass-email-spoofing-via-microsoft-3"
    ]
  },
  {
    "slug": "redsys-payment-gateway-breach-exposes-500-000-card-912fd036",
    "title": "Redsys Payment Gateway Breach Exposes 500,000 Cards",
    "summary": "Hackers breached a segment of Redsys's e-commerce payment gateway, exposing data for 500,000 credit cards. The attack leveraged a misconfigured API endpoint that allowed unauthorized retrieval of cardholder information, but no evidence of card number theft was reported. Redsys issued a security advisory and urged affected merchants to update credentials and monitor for suspicious activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-breach-redsys-payment-gateway-500-000-credit-cards-exposed/",
    "publishedAt": "2026-12-15T20:53:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "redsys-payment-gateway-breach-exposes-500-000-card",
      "article-912fd036",
      "912fd036",
      "redsys-payment-gateway-breach-exposes-500-000-card-24a3f7",
      "redsys-payment-gateway-breach-exposes-500-000-cards"
    ]
  },
  {
    "slug": "usn-8685-2-bzip2-vulnerability-5b2ea6f5",
    "title": "USN-8685-2: bzip2 vulnerability",
    "summary": "USN-8685-1 fixed a vulnerability in bzip2. This update provides the corresponding fix for Ubuntu 26.10. An attacker could possibly use this issue to cause a crash, resulting in a denial of service.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-8685-2",
    "publishedAt": "2026-12-15T20:20:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-8685-2-bzip2-vulnerability",
      "article-5b2ea6f5",
      "5b2ea6f5",
      "usn-8685-2-bzip2-vulnerability-7fe651"
    ]
  },
  {
    "slug": "nemesiis-exploitation-found-on-6-000-iis-servers-07ecf2ac",
    "title": "NemesIIS Exploitation Found on 6,000 IIS Servers",
    "summary": "Wiz Research discovered NemesIIS exploitation on more than 6,000 cloud-hosted Microsoft IIS servers via agentless scanning. The vulnerability allows attackers to execute arbitrary commands remotely, as evidenced by the exact shell commands captured, and can lead to full server compromise. Microsoft has released patches for the NemesIIS flaw; administrators should apply the latest updates and verify server integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/nemesiis-aftermath-agentless-post-exploitation",
    "publishedAt": "2026-12-15T20:19:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nemesiis-exploitation-found-on-6-000-iis-servers",
      "article-07ecf2ac",
      "07ecf2ac",
      "nemesiis-exploitation-found-on-6-000-iis-servers-4e82f6"
    ]
  },
  {
    "slug": "deutz-serdia-update-supply-chain-attack-deploys-in-b54d07a2",
    "title": "DEUTZ SerDia Update Supply Chain Attack Deploys Infostealer",
    "summary": "An AI-driven supply chain attack hijacked DEUTZ's SerDia update infrastructure, injecting infostealer malware into the diagnostic software. The hijacked update mechanism delivered malicious payloads to hundreds of organizations without user interaction, though no data exfiltration was reported. DEUTZ issued a security advisory, urging users to verify update signatures and apply the latest patch.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ai-powered-attack-hijacked-deutz-serdia-updates-to-push-infostealer/",
    "publishedAt": "2026-12-15T20:00:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "deutz-serdia-update-supply-chain-attack-deploys-in",
      "article-b54d07a2",
      "b54d07a2",
      "deutz-serdia-update-supply-chain-attack-deploys-in-356b63",
      "deutz-serdia-update-supply-chain-attack-deploys-infostealer"
    ]
  },
  {
    "slug": "usn-9810-1-gnu-patch-vulnerability-bdd3d0a7",
    "title": "USN-9810-1: GNU patch vulnerability",
    "summary": "It was discovered that GNU patch did not properly check file names when reverse-applying a patch that deletes a file. If a user or automated system were tricked into applying a specially crafted patch file, an attacker could possibly use this issue to create files outside of the intended working directory.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9810-1",
    "publishedAt": "2026-12-15T19:58:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9810-1-gnu-patch-vulnerability",
      "article-bdd3d0a7",
      "bdd3d0a7",
      "usn-9810-1-gnu-patch-vulnerability-7e188b"
    ]
  },
  {
    "slug": "varnish-regression-causes-install-failure-on-ubunt-fcbeca45",
    "title": "Varnish Regression Causes Install Failure on Ubuntu 24.04",
    "summary": "A regression in Varnish caused the 24.04 LTS update to ship duplicate systemd service files, preventing installation on merged-/usr systems. The original advisory cited CVE-2022-23959, where Varnish failed to close HTTP/1 connections, enabling potential request smuggling attacks. Ubuntu released USN-9709-2 to correct the service file duplication and address the CVE, restoring proper installation and mitigating the smuggling risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9709-2",
    "publishedAt": "2026-12-15T19:42:06.000Z",
    "cves": [
      "CVE-2022-23959"
    ],
    "additionalSources": [],
    "aliases": [
      "varnish-regression-causes-install-failure-on-ubunt",
      "article-fcbeca45",
      "fcbeca45",
      "varnish-regression-causes-install-failure-on-ubunt-7e26f5",
      "varnish-regression-causes-install-failure-on-ubuntu-24-04"
    ]
  },
  {
    "slug": "ubuntu-updates-certbot-default-key-to-p-384-ec132148",
    "title": "Ubuntu Updates Certbot Default Key to P-384",
    "summary": "Ubuntu issued USN-9809-1 updating Certbot, which previously generated P-256 keys by default for certificate issuance workflows. P-256 keys are no longer recommended and will be distrusted in the near future, creating compatibility and trust risks for deployments relying on the prior default. The update changes Certbot's default key generation from P-256 to P-384 for newly generated keys.",
    "category": "General",
    "severity": "LOW",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9809-1",
    "publishedAt": "2026-12-15T19:40:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ubuntu-updates-certbot-default-key-to-p-384",
      "article-ec132148",
      "ec132148",
      "ubuntu-updates-certbot-default-key-to-p-384-7e18dd"
    ]
  },
  {
    "slug": "usn-9808-1-libbpf-vulnerability-14675cb3",
    "title": "USN-9808-1: LibBPF vulnerability",
    "summary": "It was discovered that LibBPF incorrectly handled certain malformed BPF object files. An attacker could possibly use this issue to cause LibBPF to crash, resulting in a denial of service, or possibly execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9808-1",
    "publishedAt": "2026-12-15T19:32:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9808-1-libbpf-vulnerability",
      "article-14675cb3",
      "14675cb3",
      "usn-9808-1-libbpf-vulnerability-7e18e1"
    ]
  },
  {
    "slug": "chinese-national-charged-for-supporting-myanmar-sc-5ede5e69",
    "title": "Chinese National Charged for Supporting Myanmar Scam Operations",
    "summary": "U.S. prosecutors charged Chinese national Wu Huagang for operating Laos Mobile, a firm that supplied internet access and proxy services to scam centers in Myanmar. The service enabled scam operators to conceal their traffic and facilitate fraudulent activities across the region. The indictment underscores U.S. enforcement efforts against cross-border cybercrime infrastructure.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/myanmar-scam-centers-chinese-national-charged-internet-services",
    "publishedAt": "2026-12-15T19:31:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-national-charged-for-supporting-myanmar-sc",
      "article-5ede5e69",
      "5ede5e69",
      "chinese-national-charged-for-supporting-myanmar-sc-3a5c27",
      "chinese-national-charged-for-supporting-myanmar-scam-operati"
    ]
  },
  {
    "slug": "kryptos-logic-supplied-zero-days-to-intellexa-pred-917f8045",
    "title": "Kryptos Logic Supplied Zero-Days to Intellexa Predator Spyware",
    "summary": "Amnesty International and Lighthouse Reports reveal that US security firm Kryptos Logic supplied iOS and Android zero-days that Intellexa Predator spyware exploited. The zero-days bypassed operating-system sandboxing, enabling remote code execution and persistent data exfiltration on compromised devices, with no authentication required. Affected vendors should release OS patches, and security teams must enforce device hardening and monitor for anomalous telemetry.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/kryptos-logic-intellexa-predator-spyware-zero-days",
    "publishedAt": "2026-12-15T19:30:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kryptos-logic-supplied-zero-days-to-intellexa-pred",
      "article-917f8045",
      "917f8045",
      "kryptos-logic-supplied-zero-days-to-intellexa-pred-3e4bf3",
      "kryptos-logic-supplied-zero-days-to-intellexa-predator-spywa"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-10-95453c76",
    "title": "Red Hat Issues Kernel Update for RHEL 10",
    "summary": "Red Hat released a kernel update for RHEL 10 that addresses multiple security bugs and includes enhancements. The update carries an Important impact rating, with CVSS base scores linked to each CVE in the advisory references. Security teams should apply the patch immediately to mitigate potential exploitation of the identified kernel flaws.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115622",
    "publishedAt": "2026-12-15T19:28:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-10",
      "article-95453c76",
      "95453c76",
      "red-hat-issues-kernel-update-for-rhel-10-2ef0e1"
    ]
  },
  {
    "slug": "microsoft-recognized-as-ai-spm-leader-by-kuppinger-abc9ffc8",
    "title": "Microsoft Recognized as AI-SPM Leader by KuppingerCole",
    "summary": "Microsoft was named an overall leader in the KuppingerCole Analysts Leadership Compass AI-SPM 2026, reflecting its role in guiding AI security risk management. The accolade highlights Microsoft’s integrated solutions for AI agents, identity protection, sensitive data safeguarding, and cloud environment security. Organizations can leverage Microsoft’s AI-SPM offerings to assess risk, enforce controls, and maintain compliance across AI deployments.",
    "category": "General",
    "severity": "LOW",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/15/microsoft-named-an-overall-leader-in-the-kuppingercole-analysts-leadership-compass-ai-spm-2026/",
    "publishedAt": "2026-12-15T19:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-recognized-as-ai-spm-leader-by-kuppinger",
      "article-abc9ffc8",
      "abc9ffc8",
      "microsoft-recognized-as-ai-spm-leader-by-kuppinger-6b80eb",
      "microsoft-recognized-as-ai-spm-leader-by-kuppingercole"
    ]
  },
  {
    "slug": "red-hat-issues-freeradius-update-for-rhel-9-4-63bfc4bc",
    "title": "Red Hat Issues Freeradius Update for RHEL 9.4",
    "summary": "Red Hat released a security update for freeradius on RHEL 9.4, addressing multiple vulnerabilities in the authentication server. The advisory rates the update as Important, with CVSS base scores linked to each CVE in the references. Administrators should apply the patch promptly to prevent exploitation of the identified freeradius flaws.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115521",
    "publishedAt": "2026-12-15T18:58:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-freeradius-update-for-rhel-9-4",
      "article-63bfc4bc",
      "63bfc4bc",
      "red-hat-issues-freeradius-update-for-rhel-9-4-2ef0de"
    ]
  },
  {
    "slug": "mozilla-fixes-firefox-vulnerability-pre-162-0-1-4efeb439",
    "title": "Mozilla Fixes Firefox Vulnerability Pre-162.0.1",
    "summary": "Mozilla disclosed a vulnerability affecting Firefox versions before 162.0.1, which could allow attackers to compromise browser security. The flaw is addressed in Firefox 162.0.1, and users are urged to upgrade to the patched release. Security teams should verify the update and monitor for any exploitation attempts related to the advisory.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/mozilla-security-advisory-av26-1268",
    "publishedAt": "2026-12-15T18:47:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mozilla-fixes-firefox-vulnerability-pre-162-0-1",
      "article-4efeb439",
      "4efeb439",
      "mozilla-fixes-firefox-vulnerability-pre-162-0-1-5a38b9"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-rt-security-update-6f4840d1",
    "title": "Red Hat Issues Kernel-RT Security Update",
    "summary": "Red Hat released a kernel-rt update for Red Enterprise Linux 8 to address multiple security issues. The update contains several bug fixes and enhancements, each with a CVSS base score listed in the CVE references, but no active exploitation has been reported. Red Hat recommends applying the update immediately; the patch is available through standard RHEL repositories.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115621",
    "publishedAt": "2026-12-15T18:39:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-rt-security-update",
      "article-6f4840d1",
      "6f4840d1",
      "red-hat-issues-kernel-rt-security-update-2ef0e1"
    ]
  },
  {
    "slug": "freeradius-update-addresses-security-flaws-on-rhel-d9c6b1af",
    "title": "Freeradius Update Addresses Security Flaws on RHEL 9.6",
    "summary": "Red Hat released a security update for freeradius on RHEL 9.6 Extended Update Support, addressing multiple vulnerabilities identified in the product. The update carries an Important impact rating, though specific CVE identifiers and CVSS scores are referenced in the advisory’s links. Administrators should apply the RHSA-2026:115520 package immediately to mitigate the disclosed weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115520",
    "publishedAt": "2026-12-15T18:33:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "freeradius-update-addresses-security-flaws-on-rhel",
      "article-d9c6b1af",
      "d9c6b1af",
      "freeradius-update-addresses-security-flaws-on-rhel-2ef0de",
      "freeradius-update-addresses-security-flaws-on-rhel-9-6"
    ]
  },
  {
    "slug": "rhsa-2026-115469-moderate-patch-security-update-35538349",
    "title": "RHSA-2026:115469: Moderate: patch security update",
    "summary": "An update for patch is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115469",
    "publishedAt": "2026-12-15T18:32:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115469-moderate-patch-security-update",
      "article-35538349",
      "35538349",
      "rhsa-2026-115469-moderate-patch-security-update-2ef0db"
    ]
  },
  {
    "slug": "122gb-artex-backup-exposes-ai-hacking-campaign-24d632b4",
    "title": "122GB ARTEX Backup Exposes AI Hacking Campaign",
    "summary": "Investigators found a 122GB backup of a customized ARTEX installation, exposing an AI hacking campaign that stole gift card codes and accessed paid AI models. The archive also contained task histories and a database mapping the operator’s objectives. Teams must secure exposed storage, investigate compromised credentials, and monitor for unauthorized AI model usage to prevent further exploitation.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/exposed-122gb-artex-backup/",
    "publishedAt": "2026-12-15T18:31:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "122gb-artex-backup-exposes-ai-hacking-campaign",
      "article-24d632b4",
      "24d632b4",
      "122gb-artex-backup-exposes-ai-hacking-campaign-170ac6"
    ]
  },
  {
    "slug": "use-threat-informed-exposure-strategy-to-anticipat-01f4396e",
    "title": "Use Threat-Informed Exposure Strategy to Anticipate Adversaries",
    "summary": "The risk landscape, dubbed a vulnerability apocalypse, includes rogue AI and widespread misconfigurations that can trigger cascading disruptions. Attack surface tools surface thousands of findings, exposing hidden weaknesses attackers could exploit if unaddressed. Teams should adopt a threat-informed exposure strategy, using these tools to prioritize remediation and shrink the attack surface.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/anticipate-your-adversary-with-a-threat-informed-exposure-strategy/",
    "publishedAt": "2026-12-15T18:29:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "use-threat-informed-exposure-strategy-to-anticipat",
      "article-01f4396e",
      "01f4396e",
      "use-threat-informed-exposure-strategy-to-anticipat-6d0f03",
      "use-threat-informed-exposure-strategy-to-anticipate-adversar"
    ]
  },
  {
    "slug": "metlife-reports-employee-benefits-portal-data-brea-4e669f00",
    "title": "MetLife Reports Employee Benefits Portal Data Breach",
    "summary": "MetLife disclosed a cyberattack that exposed data on its employee benefits portals, prompting a temporary shutdown of affected systems. The incident involved unauthorized access to portal credentials and personal information, though the company has not confirmed the extent of data compromised. MetLife has restored operations, applied security measures, and notified the SEC, but has not yet released an incident report.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/metlife-confirms-cyberattack-that-exposed-data-on-employee-benefits-portals",
    "publishedAt": "2026-12-15T18:26:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "metlife-reports-employee-benefits-portal-data-brea",
      "article-4e669f00",
      "4e669f00",
      "metlife-reports-employee-benefits-portal-data-brea-775f2d",
      "metlife-reports-employee-benefits-portal-data-breach"
    ]
  },
  {
    "slug": "rhsa-2026-115637-critical-red-hat-single-sign-on-7-75275018",
    "title": "RHSA-2026:115637: Critical: Red Hat Single Sign-On 7.6.15 security update on RHEL 9",
    "summary": "New Red Hat Single Sign-On 7.6.15 packages are now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of none. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115637",
    "publishedAt": "2026-12-15T18:25:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115637-critical-red-hat-single-sign-on-7",
      "article-75275018",
      "75275018",
      "rhsa-2026-115637-critical-red-hat-single-sign-on-7-2ef0e2",
      "rhsa-2026-115637-critical-red-hat-single-sign-on-7-6-15-secu"
    ]
  },
  {
    "slug": "red-hat-single-sign-on-7-6-15-update-for-rhel-7-faffaee4",
    "title": "Red Hat Single Sign-On 7.6.15 Update for RHEL 7",
    "summary": "Red Hat released Single Sign-On 7.6.15 packages for RHEL 7, addressing multiple vulnerabilities. The update carries no security impact per Product Security, and CVSS scores are provided via CVE links. Deploy the updated packages immediately to maintain compliance, though no immediate risk is reported and ensure system integrity in production.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115635",
    "publishedAt": "2026-12-15T18:24:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-single-sign-on-7-6-15-update-for-rhel-7",
      "article-faffaee4",
      "faffaee4",
      "red-hat-single-sign-on-7-6-15-update-for-rhel-7-2ef0e2"
    ]
  },
  {
    "slug": "red-hat-single-sign-on-7-6-15-update-for-rhel-8-ba35c9bc",
    "title": "Red Hat Single Sign-On 7.6.15 Update for RHEL 8",
    "summary": "Red Hat released Single Sign-On 7.6.15 packages for RHEL 8, addressing multiple vulnerabilities. The update carries no security impact per Product Security, and CVSS scores are provided via CVE links. Deploy the updated packages immediately to maintain compliance, though no immediate risk is reported and ensure system integrity in production.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115636",
    "publishedAt": "2026-12-15T18:23:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-single-sign-on-7-6-15-update-for-rhel-8",
      "article-ba35c9bc",
      "ba35c9bc",
      "red-hat-single-sign-on-7-6-15-update-for-rhel-8-2ef0e2"
    ]
  },
  {
    "slug": "rhsa-2026-115517-important-postgresql-12-security-999e2914",
    "title": "RHSA-2026:115517: Important: postgresql:12 security update",
    "summary": "An update for the postgresql:12 module is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115517",
    "publishedAt": "2026-12-15T18:22:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115517-important-postgresql-12-security",
      "article-999e2914",
      "999e2914",
      "rhsa-2026-115517-important-postgresql-12-security-2ef0de",
      "rhsa-2026-115517-important-postgresql-12-security-update"
    ]
  },
  {
    "slug": "19-firefox-add-ons-steal-banco-do-brasil-credentia-7b87ab8e",
    "title": "19 Firefox Add-ons Steal Banco do Brasil Credentials",
    "summary": "Nineteen malicious Firefox add-ons posed as Banco do Brasil support tools, targeting corporate banking customers to harvest login credentials. Listed on Mozilla’s official marketplace, the extensions captured passwords, session cookies, and one-time codes by abusing the browser’s privileged API. Users should uninstall the add-ons, enable two-factor authentication, and monitor accounts; Mozilla has removed the malicious extensions.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/firefox-add-ons/",
    "publishedAt": "2026-12-15T18:21:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "19-firefox-add-ons-steal-banco-do-brasil-credentia",
      "article-7b87ab8e",
      "7b87ab8e",
      "19-firefox-add-ons-steal-banco-do-brasil-credentia-4555b8",
      "19-firefox-add-ons-steal-banco-do-brasil-credentials"
    ]
  },
  {
    "slug": "rhsa-2026-115522-important-freeradius-security-upd-4cf54e4e",
    "title": "RHSA-2026:115522: Important: freeradius security update",
    "summary": "An update for freeradius is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115522",
    "publishedAt": "2026-12-15T18:17:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115522-important-freeradius-security-upd",
      "article-4cf54e4e",
      "4cf54e4e",
      "rhsa-2026-115522-important-freeradius-security-upd-2ef0de",
      "rhsa-2026-115522-important-freeradius-security-update"
    ]
  },
  {
    "slug": "red-hat-sso-7-6-update-addresses-multiple-vulnerab-c6d7ca40",
    "title": "Red Hat SSO 7.6 Update Addresses Multiple Vulnerabilities",
    "summary": "Red Hat released a security update for Single Sign-On 7.6, addressing multiple vulnerabilities that could impact authentication services. The update is rated Important, but no CVE identifiers are disclosed, and no exploitation evidence is reported. Red Hat recommends applying the patch via the Customer Portal to mitigate potential authentication risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115640",
    "publishedAt": "2026-12-15T18:17:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-sso-7-6-update-addresses-multiple-vulnerab",
      "article-c6d7ca40",
      "c6d7ca40",
      "red-hat-sso-7-6-update-addresses-multiple-vulnerab-2ef0e2",
      "red-hat-sso-7-6-update-addresses-multiple-vulnerabilities"
    ]
  },
  {
    "slug": "postgresql-15-update-fixes-multiple-vulnerabilitie-49fc214f",
    "title": "PostgreSQL 15 Update Fixes Multiple Vulnerabilities",
    "summary": "Red Enterprise Linux 9.8 Extended Update Support now offers a PostgreSQL 15 patch that fixes multiple security issues. The update is rated Important, with no CVE identifiers listed, and no active exploitation has been reported. Users should apply the update through the standard package manager to maintain database integrity regularly.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115030",
    "publishedAt": "2026-12-15T18:15:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "postgresql-15-update-fixes-multiple-vulnerabilitie",
      "article-49fc214f",
      "49fc214f",
      "postgresql-15-update-fixes-multiple-vulnerabilitie-2ef0cb",
      "postgresql-15-update-fixes-multiple-vulnerabilities"
    ]
  },
  {
    "slug": "rhsa-2026-115082-critical-kpatch-patch-6-12-0-211-86554c2b",
    "title": "RHSA-2026:115082: Critical: kpatch-patch-6_12_0-211_16_1, kpatch-patch-6_12_0-211_49_1, and kpatch-patch-6_12_0-211_77_1 security update",
    "summary": "An update for kpatch-patch-6_12_0-211_16_1, kpatch-patch-6_12_0-211_49_1, and kpatch-patch-6_12_0-211_77_1 is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115082",
    "publishedAt": "2026-12-15T18:15:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115082-critical-kpatch-patch-6-12-0-211",
      "article-86554c2b",
      "86554c2b",
      "rhsa-2026-115082-critical-kpatch-patch-6-12-0-211-2ef0cc",
      "rhsa-2026-115082-critical-kpatch-patch-6-12-0-211-16-1-kpatc"
    ]
  },
  {
    "slug": "rhsa-2026-115519-important-libfontenc-security-upd-2f92bae8",
    "title": "RHSA-2026:115519: Important: libfontenc security update",
    "summary": "An update for libfontenc is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115519",
    "publishedAt": "2026-12-15T18:10:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115519-important-libfontenc-security-upd",
      "article-2f92bae8",
      "2f92bae8",
      "rhsa-2026-115519-important-libfontenc-security-upd-2ef0de",
      "rhsa-2026-115519-important-libfontenc-security-update"
    ]
  },
  {
    "slug": "red-hat-postgresql-security-update-released-0f420a5f",
    "title": "Red Hat PostgreSQL Security Update Released",
    "summary": "Red Hat released a security update for PostgreSQL on Enterprise Linux 8.4 and 9.8 to address multiple vulnerabilities. The advisory lists several CVEs with CVSS scores indicating important impact, but no exploitation evidence has been reported. Red Hat recommends applying the update immediately; users can download the packages from the official repositories or use the RHSA-2026-115439 advisory for guidance.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115439",
    "publishedAt": "2026-12-15T18:09:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-postgresql-security-update-released",
      "article-0f420a5f",
      "0f420a5f",
      "red-hat-postgresql-security-update-released-2ef0da"
    ]
  },
  {
    "slug": "rhsa-2026-115443-important-libreswan-security-upda-0e29717c",
    "title": "RHSA-2026:115443: Important: libreswan security update",
    "summary": "An update for libreswan is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115443",
    "publishedAt": "2026-12-15T18:09:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115443-important-libreswan-security-upda",
      "article-0e29717c",
      "0e29717c",
      "rhsa-2026-115443-important-libreswan-security-upda-2ef0da",
      "rhsa-2026-115443-important-libreswan-security-update"
    ]
  },
  {
    "slug": "apple-releases-ipados-27-4-beta-dcfc7986",
    "title": "Apple Releases iPadOS 27.4 Beta",
    "summary": "Apple released iPadOS 27.4 beta (24D5036h) for testing via the Apple Developer portal. The update contains multiple bug fixes, performance improvements, updated UI elements, and compatibility adjustments for newer hardware, as outlined in the release notes. Users and developers should download the beta to evaluate new features and report any issues.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261215e/",
    "publishedAt": "2026-12-15T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-ipados-27-4-beta",
      "article-dcfc7986",
      "dcfc7986",
      "apple-releases-ipados-27-4-beta-288a30"
    ]
  },
  {
    "slug": "nemesiis-worm-accelerates-exploitation-of-microsof-e9e348b4",
    "title": "NemesIIS Worm Accelerates Exploitation of Microsoft .NET Flaw",
    "summary": "The self-spreading NemesIIS worm propagates across Windows servers, targeting machines vulnerable to a critical Microsoft .NET flaw already widely exploited. It automates lateral movement, accelerating exploit deployment and expanding the attack surface while shortening compromise time. Patch the .NET flaw, monitor for anomalous processes, and isolate infected hosts to contain the worm.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/vulnerabilities-threats/self-spreading-nemesiis-worm-vulnerable-servers",
    "publishedAt": "2026-12-15T17:46:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nemesiis-worm-accelerates-exploitation-of-microsof",
      "article-e9e348b4",
      "e9e348b4",
      "nemesiis-worm-accelerates-exploitation-of-microsof-6703ee",
      "nemesiis-worm-accelerates-exploitation-of-microsoft-net-flaw"
    ]
  },
  {
    "slug": "171-fake-github-repos-spread-clickfix-password-ste-486fb0b7",
    "title": "171 Fake GitHub Repos Spread ClickFix Password Stealer",
    "summary": "Hackers created 171 fake GitHub repositories advertising cheats and cracked software to lure users into downloading a password stealer. The repositories contained no promised software; download links redirected to compromised sites that hosted ClickFix, a trick that captures credentials via a malicious installer.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/171-fake-github-repositories/",
    "publishedAt": "2026-12-15T17:44:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "171-fake-github-repos-spread-clickfix-password-ste",
      "article-486fb0b7",
      "486fb0b7",
      "171-fake-github-repos-spread-clickfix-password-ste-3e5ca9",
      "171-fake-github-repos-spread-clickfix-password-stealer"
    ]
  },
  {
    "slug": "rhsa-2026-115442-important-mod-md-security-update-d36a24b6",
    "title": "RHSA-2026:115442: Important: mod_md security update",
    "summary": "An update for mod_md is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115442",
    "publishedAt": "2026-12-15T17:43:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115442-important-mod-md-security-update",
      "article-d36a24b6",
      "d36a24b6",
      "rhsa-2026-115442-important-mod-md-security-update-2ef0da"
    ]
  },
  {
    "slug": "red-hat-issues-node-js-22-security-patch-7109a18c",
    "title": "Red Hat Issues Node.js 22 Security Patch",
    "summary": "Red Hat issued a security update for nodejs:22 on RHEL 9.6 EUS, fixing several critical bugs that could enable remote code execution. The advisory references CVE IDs and CVSS scores, all rated high, yet no active exploitation has been reported. Apply the nodejs:22 update promptly and confirm application compatibility, as the patch changes core runtime behavior.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115437",
    "publishedAt": "2026-12-15T17:42:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-node-js-22-security-patch",
      "article-7109a18c",
      "7109a18c",
      "red-hat-issues-node-js-22-security-patch-2ef0da"
    ]
  },
  {
    "slug": "nemesiis-cve-enables-remote-code-execution-on-iis-1b7e269e",
    "title": "NemesIIS CVE Enables Remote Code Execution on IIS",
    "summary": "NemesIIS (CVE-2026-142748) lets attackers run arbitrary code on IIS servers with a single unauthenticated request. The vulnerability stems from a missing authentication check in IIS’s request handler, enabling remote code execution without credentials. Microsoft has issued a patch; teams should apply it and deploy Aurora Endpoint Defense to detect exposed servers and block exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/technical-videos/how-aurora-endpoint-defense-discovers-defends-and-remediates-nemesiis/",
    "publishedAt": "2026-12-15T17:34:24.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-cve-enables-remote-code-execution-on-iis",
      "article-1b7e269e",
      "1b7e269e",
      "nemesiis-cve-enables-remote-code-execution-on-iis-7a17b5"
    ]
  },
  {
    "slug": "doppel-secures-150m-series-d-funding-ec94cb4e",
    "title": "Doppel Secures $150M Series D Funding",
    "summary": "Doppel announced a $150 million Series D funding round, raising its valuation to $1.25 billion. The company’s platform defends organizations and individuals against AI-generated impersonation, deception, phishing, and fraud attacks. Investors include major venture firms, and the new capital will support product expansion and threat-intelligence research.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/doppel-hits-1-25-billion-valuation-with-150-million-series-d-round/",
    "publishedAt": "2026-12-15T17:26:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doppel-secures-150m-series-d-funding",
      "article-ec94cb4e",
      "ec94cb4e",
      "doppel-secures-150m-series-d-funding-314533"
    ]
  },
  {
    "slug": "red-hat-releases-fontforge-security-update-b740f101",
    "title": "Red Hat Releases FontForge Security Update",
    "summary": "Red Hat released a security update for the fontforge package on RHEL 9, addressing multiple vulnerabilities that could lead to privilege escalation. The advisory cites CVE identifiers and CVSS scores, all rated high, but no exploitation evidence has been disclosed. Install the latest fontforge update immediately and verify that dependent graphics tools remain functional, as the patch modifies rendering logic.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115009",
    "publishedAt": "2026-12-15T17:26:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-fontforge-security-update",
      "article-b740f101",
      "b740f101",
      "red-hat-releases-fontforge-security-update-2ef0cb"
    ]
  },
  {
    "slug": "red-hat-postgresql-12-update-issued-4c8bb573",
    "title": "Red Hat PostgreSQL 12 Update Issued",
    "summary": "Red Hat issued a security update for the PostgreSQL 12 module on Enterprise Linux 8.4 to remediate several critical flaws. The advisory references multiple CVEs with CVSS scores in the important range, yet no active exploitation has been documented. Users should apply the update from the official Red Hat repositories or follow the RHSA-2026-115441 guidance to ensure protection.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115441",
    "publishedAt": "2026-12-15T17:25:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-postgresql-12-update-issued",
      "article-4c8bb573",
      "4c8bb573",
      "red-hat-postgresql-12-update-issued-2ef0da"
    ]
  },
  {
    "slug": "rhsa-2026-115236-moderate-gcc-security-bug-fix-and-bd673dfb",
    "title": "RHSA-2026:115236: Moderate: gcc security, bug fix, and enhancement update",
    "summary": "An update for gcc is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115236",
    "publishedAt": "2026-12-15T17:09:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115236-moderate-gcc-security-bug-fix-and",
      "article-bd673dfb",
      "bd673dfb",
      "rhsa-2026-115236-moderate-gcc-security-bug-fix-and-2ef0d3",
      "rhsa-2026-115236-moderate-gcc-security-bug-fix-and-enhanceme"
    ]
  },
  {
    "slug": "rhsa-2026-112667-critical-kpatch-patch-5-14-0-687-74ac18a5",
    "title": "RHSA-2026:112667: Critical: kpatch-patch-5_14_0-687_10_1, kpatch-patch-5_14_0-687_42_1, and kpatch-patch-5_14_0-687_69_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-687_10_1, kpatch-patch-5_14_0-687_42_1, and kpatch-patch-5_14_0-687_69_1 is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112667",
    "publishedAt": "2026-12-15T17:07:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112667-critical-kpatch-patch-5-14-0-687",
      "article-74ac18a5",
      "74ac18a5",
      "rhsa-2026-112667-critical-kpatch-patch-5-14-0-687-2eef85",
      "rhsa-2026-112667-critical-kpatch-patch-5-14-0-687-10-1-kpatc"
    ]
  },
  {
    "slug": "rhsa-2026-114974-important-buildah-security-update-6836b895",
    "title": "RHSA-2026:114974: Important: buildah security update",
    "summary": "An update for buildah is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114974",
    "publishedAt": "2026-12-15T17:05:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-114974-important-buildah-security-update",
      "article-6836b895",
      "6836b895",
      "rhsa-2026-114974-important-buildah-security-update-2ef079"
    ]
  },
  {
    "slug": "red-hat-releases-kernel-update-for-rhel-10-2-eus-ac655bda",
    "title": "Red Hat Releases Kernel Update for RHEL 10.2 EUS",
    "summary": "Red Hat released a kernel update for Red Enterprise Linux 10.2 EUS, fixing multiple vulnerabilities that could enable privilege escalation or denial of service. The patch references several CVE identifiers, each with a high CVSS base score, but no active exploitation has been observed. Red Hat advises applying the update immediately and reviewing the CVE list for detailed impact.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115014",
    "publishedAt": "2026-12-15T17:04:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-kernel-update-for-rhel-10-2-eus",
      "article-ac655bda",
      "ac655bda",
      "red-hat-releases-kernel-update-for-rhel-10-2-eus-2ef0cb"
    ]
  },
  {
    "slug": "rhsa-2026-114996-moderate-glib2-security-update-64288775",
    "title": "RHSA-2026:114996: Moderate: glib2 security update",
    "summary": "An update for glib2 is now available for Red Hat Enterprise Linux 6 Extended Lifecycle Support - EXTENSION. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114996",
    "publishedAt": "2026-12-15T17:03:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-114996-moderate-glib2-security-update",
      "article-64288775",
      "64288775",
      "rhsa-2026-114996-moderate-glib2-security-update-2ef079"
    ]
  },
  {
    "slug": "rhsa-2026-115078-important-freerdp-security-update-bb732914",
    "title": "RHSA-2026:115078: Important: freerdp security update",
    "summary": "An update for freerdp is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115078",
    "publishedAt": "2026-12-15T17:03:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115078-important-freerdp-security-update",
      "article-bb732914",
      "bb732914",
      "rhsa-2026-115078-important-freerdp-security-update-2ef0cc"
    ]
  },
  {
    "slug": "trezor-confirms-shipping-partner-data-breach-expos-f02a2c9a",
    "title": "Trezor Confirms Shipping Partner Data Breach Exposes 114k Customers",
    "summary": "Trezor confirmed a data breach at shipping partner Skladon exposed personal information of 114,133 customers, including names, phone numbers, addresses, emails, and order details. The breach involved two datasets disclosed in December, but Trezor’s systems, wallet backups, PINs, and passphrases were not compromised. Trezor advises customers to monitor activity, change addresses, and security measures while the partner addresses the incident.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/trezor-shipping-data-breach/",
    "publishedAt": "2026-12-15T17:02:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "trezor-confirms-shipping-partner-data-breach-expos",
      "article-f02a2c9a",
      "f02a2c9a",
      "trezor-confirms-shipping-partner-data-breach-expos-5fc893",
      "trezor-confirms-shipping-partner-data-breach-exposes-114k-cu"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-8-ae3d274e",
    "title": "Red Hat Issues Kernel Update for RHEL 8",
    "summary": "Red Hat released a kernel security update for Red Enterprise Linux 8, addressing several vulnerabilities that could allow privilege escalation or denial of service. The update lists multiple CVE identifiers, each with a high CVSS base score, though no active exploitation has been reported. Red Hat recommends applying the patch immediately and reviewing the CVE references for detailed impact.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115319",
    "publishedAt": "2026-12-15T16:59:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-8",
      "article-ae3d274e",
      "ae3d274e",
      "red-hat-issues-kernel-update-for-rhel-8-2ef0d6"
    ]
  },
  {
    "slug": "ios-27-3-exposes-real-ips-via-private-relay-flaw-646e64be",
    "title": "iOS 27.3 Exposes Real IPs via Private Relay Flaw",
    "summary": "Apple’s iOS 27.3 reintroduced a flaw (CVE-2026-114938) in iCloud Private Relay that can expose users’ real IP addresses to websites. Researchers discovered Safari could open a WebTransport connection outside Private Relay, bypassing the privacy service while HTTPS traffic stayed protected. Apple released a patch; users should update to the latest iOS version and confirm Private Relay remains enabled.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ios-27-3-private-relay-flaw/",
    "publishedAt": "2026-12-15T16:53:12.000Z",
    "cves": [
      "CVE-2026-114938"
    ],
    "additionalSources": [],
    "aliases": [
      "ios-27-3-exposes-real-ips-via-private-relay-flaw",
      "article-646e64be",
      "646e64be",
      "ios-27-3-exposes-real-ips-via-private-relay-flaw-710ea7"
    ]
  },
  {
    "slug": "rhsa-2026-113674-important-openshift-container-pla-1b8249f1",
    "title": "RHSA-2026:113674: Important: OpenShift Container Platform 5.0.5 packages and security update",
    "summary": "Red Hat OpenShift Container Platform release 5.0.5 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 5.0. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113674",
    "publishedAt": "2026-12-15T16:43:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113674-important-openshift-container-pla",
      "article-1b8249f1",
      "1b8249f1",
      "rhsa-2026-113674-important-openshift-container-pla-2eeff9",
      "rhsa-2026-113674-important-openshift-container-platform-5-0-"
    ]
  },
  {
    "slug": "rhsa-2026-113694-important-openshift-container-pla-a0838fdd",
    "title": "RHSA-2026:113694: Important: OpenShift Container Platform 4.21.46 packages and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.21.46 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.21. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113694",
    "publishedAt": "2026-12-15T16:35:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113694-important-openshift-container-pla",
      "article-a0838fdd",
      "a0838fdd",
      "rhsa-2026-113694-important-openshift-container-pla-2eeffa",
      "rhsa-2026-113694-important-openshift-container-platform-4-21"
    ]
  },
  {
    "slug": "rhsa-2026-115024-moderate-curl-security-update-ade1fb69",
    "title": "RHSA-2026:115024: Moderate: curl security update",
    "summary": "An update for curl is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115024",
    "publishedAt": "2026-12-15T16:34:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115024-moderate-curl-security-update",
      "article-ade1fb69",
      "ade1fb69",
      "rhsa-2026-115024-moderate-curl-security-update-2ef0cb"
    ]
  },
  {
    "slug": "aurascape-secures-55m-series-b-funding-84d2202f",
    "title": "Aurascape Secures $55M Series B Funding",
    "summary": "Aurascape announced a $55 million Series B funding round to support growth. The capital will be used to expand sales, channel, and customer success teams and to enter new global markets. The announcement reflects continued investor confidence in Aurascape’s cybersecurity platform, positioning it for broader market penetration in the cybersecurity sector.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/aurascape-raises-55-million-in-series-b-funding/",
    "publishedAt": "2026-12-15T16:32:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aurascape-secures-55m-series-b-funding",
      "article-84d2202f",
      "84d2202f",
      "aurascape-secures-55m-series-b-funding-2b68fe"
    ]
  },
  {
    "slug": "rhsa-2026-115016-important-expat-security-update-1f182546",
    "title": "RHSA-2026:115016: Important: expat security update",
    "summary": "An update for expat is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115016",
    "publishedAt": "2026-12-15T16:29:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115016-important-expat-security-update",
      "article-1f182546",
      "1f182546",
      "rhsa-2026-115016-important-expat-security-update-2ef0cb"
    ]
  },
  {
    "slug": "red-hat-releases-gstreamer1-security-update-for-rh-f3cd62b1",
    "title": "Red Hat Releases gstreamer1 Security Update for RHEL7",
    "summary": "Red Hat released a gstreamer1 update for RHEL 7 ELS, fixing vulnerabilities that could allow local privilege escalation. The advisory cites CVEs with moderate CVSS scores, but no active exploitation has been observed in the wild. Apply the gstreamer1 patch via yum or dnf immediately in your environment to mitigate risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114985",
    "publishedAt": "2026-12-15T16:26:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-gstreamer1-security-update-for-rh",
      "article-f3cd62b1",
      "f3cd62b1",
      "red-hat-releases-gstreamer1-security-update-for-rh-2ef079",
      "red-hat-releases-gstreamer1-security-update-for-rhel7"
    ]
  },
  {
    "slug": "rhsa-2026-115026-critical-kpatch-patch-4-18-0-553-77bcee98",
    "title": "RHSA-2026:115026: Critical: kpatch-patch-4_18_0-553_109_1, kpatch-patch-4_18_0-553_125_1, kpatch-patch-4_18_0-553_158_1, kpatch-patch-4_18_0-553_189_1, and kpatch-patch-4_18_0-553_85_1 security, bug fix, and enhancement update",
    "summary": "An update for kpatch-patch-4_18_0-553_109_1, kpatch-patch-4_18_0-553_125_1, kpatch-patch-4_18_0-553_158_1, kpatch-patch-4_18_0-553_189_1, and kpatch-patch-4_18_0-553_85_1 is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115026",
    "publishedAt": "2026-12-15T16:26:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115026-critical-kpatch-patch-4-18-0-553",
      "article-77bcee98",
      "77bcee98",
      "rhsa-2026-115026-critical-kpatch-patch-4-18-0-553-2ef0cb",
      "rhsa-2026-115026-critical-kpatch-patch-4-18-0-553-109-1-kpat"
    ]
  },
  {
    "slug": "rhsa-2026-113670-critical-openshift-container-plat-1445d62e",
    "title": "RHSA-2026:113670: Critical: OpenShift Container Platform 4.22.26 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.22.26 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.22. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113670",
    "publishedAt": "2026-12-15T16:25:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113670-critical-openshift-container-plat",
      "article-1445d62e",
      "1445d62e",
      "rhsa-2026-113670-critical-openshift-container-plat-2eeff9",
      "rhsa-2026-113670-critical-openshift-container-platform-4-22-"
    ]
  },
  {
    "slug": "rhsa-2026-115057-important-webkit2gtk3-security-up-b44b63a9",
    "title": "RHSA-2026:115057: Important: webkit2gtk3 security update",
    "summary": "An update for webkit2gtk3 is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115057",
    "publishedAt": "2026-12-15T16:25:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115057-important-webkit2gtk3-security-up",
      "article-b44b63a9",
      "b44b63a9",
      "rhsa-2026-115057-important-webkit2gtk3-security-up-2ef0cb",
      "rhsa-2026-115057-important-webkit2gtk3-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-112665-critical-kpatch-patch-5-14-0-427-b99b5c7d",
    "title": "RHSA-2026:112665: Critical: kpatch-patch-5_14_0-427_100_1, kpatch-patch-5_14_0-427_113_1, kpatch-patch-5_14_0-427_126_1, kpatch-patch-5_14_0-427_146_1, and kpatch-patch-5_14_0-427_164_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-427_100_1, kpatch-patch-5_14_0-427_113_1, kpatch-patch-5_14_0-427_126_1, kpatch-patch-5_14_0-427_146_1, and kpatch-patch-5_14_0-427_164_1 is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112665",
    "publishedAt": "2026-12-15T16:25:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112665-critical-kpatch-patch-5-14-0-427",
      "article-b99b5c7d",
      "b99b5c7d",
      "rhsa-2026-112665-critical-kpatch-patch-5-14-0-427-2eef85",
      "rhsa-2026-112665-critical-kpatch-patch-5-14-0-427-100-1-kpat"
    ]
  },
  {
    "slug": "rhsa-2026-115062-critical-kpatch-patch-5-14-0-284-0f0dce38",
    "title": "RHSA-2026:115062: Critical: kpatch-patch-5_14_0-284_148_1, kpatch-patch-5_14_0-284_158_1, kpatch-patch-5_14_0-284_172_1, kpatch-patch-5_14_0-284_188_1, and kpatch-patch-5_14_0-284_204_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-284_148_1, kpatch-patch-5_14_0-284_158_1, kpatch-patch-5_14_0-284_172_1, kpatch-patch-5_14_0-284_188_1, and kpatch-patch-5_14_0-284_204_1 is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115062",
    "publishedAt": "2026-12-15T16:24:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115062-critical-kpatch-patch-5-14-0-284",
      "article-0f0dce38",
      "0f0dce38",
      "rhsa-2026-115062-critical-kpatch-patch-5-14-0-284-2ef0cb",
      "rhsa-2026-115062-critical-kpatch-patch-5-14-0-284-148-1-kpat"
    ]
  },
  {
    "slug": "rhsa-2026-115018-important-fontforge-security-upda-34930f27",
    "title": "RHSA-2026:115018: Important: fontforge security update",
    "summary": "An update for fontforge is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115018",
    "publishedAt": "2026-12-15T16:24:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115018-important-fontforge-security-upda",
      "article-34930f27",
      "34930f27",
      "rhsa-2026-115018-important-fontforge-security-upda-2ef0cb",
      "rhsa-2026-115018-important-fontforge-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-115020-important-freerdp-security-update-f82cb078",
    "title": "RHSA-2026:115020: Important: freerdp security update",
    "summary": "An update for freerdp is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115020",
    "publishedAt": "2026-12-15T16:23:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115020-important-freerdp-security-update",
      "article-f82cb078",
      "f82cb078",
      "rhsa-2026-115020-important-freerdp-security-update-2ef0cb"
    ]
  },
  {
    "slug": "bex-supply-chain-attack-exfiltrates-secrets-via-gi-94b20e38",
    "title": "Bex Supply Chain Attack Exfiltrates Secrets via GitHub Logs",
    "summary": "A supply-chain intrusion on bex-co/bex inserted credential-harvesting hooks into four CI scripts, exfiltrating secrets via GitHub Actions logs. Attackers modified the repo’s log-redaction logic, bypassing GitHub sanitization and exposing sensitive data publicly. Teams should audit CI configuration, remove malicious commits, and enforce stricter log-redaction or use private runners to stop leaks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/bex-supply-chain-attack-dumps.html",
    "publishedAt": "2026-12-15T16:22:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "bex-supply-chain-attack-exfiltrates-secrets-via-gi",
      "article-94b20e38",
      "94b20e38",
      "bex-supply-chain-attack-exfiltrates-secrets-via-gi-223ae0",
      "bex-supply-chain-attack-exfiltrates-secrets-via-github-logs"
    ]
  },
  {
    "slug": "rhsa-2026-113686-critical-openshift-container-plat-c579e44e",
    "title": "RHSA-2026:113686: Critical: OpenShift Container Platform 4.20.50 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.20.50 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.20. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113686",
    "publishedAt": "2026-12-15T16:21:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113686-critical-openshift-container-plat",
      "article-c579e44e",
      "c579e44e",
      "rhsa-2026-113686-critical-openshift-container-plat-2eeff9",
      "rhsa-2026-113686-critical-openshift-container-platform-4-20-"
    ]
  },
  {
    "slug": "rhsa-2026-113700-critical-openshift-container-plat-649fc4fa",
    "title": "RHSA-2026:113700: Critical: OpenShift Container Platform 4.19.59 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.19.59 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.19. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113700",
    "publishedAt": "2026-12-15T16:21:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113700-critical-openshift-container-plat",
      "article-649fc4fa",
      "649fc4fa",
      "rhsa-2026-113700-critical-openshift-container-plat-2eeffc",
      "rhsa-2026-113700-critical-openshift-container-platform-4-19-"
    ]
  },
  {
    "slug": "rhsa-2026-113695-critical-openshift-container-plat-5ba76d8e",
    "title": "RHSA-2026:113695: Critical: OpenShift Container Platform 4.21.46 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.21.46 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.21. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113695",
    "publishedAt": "2026-12-15T16:19:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113695-critical-openshift-container-plat",
      "article-5ba76d8e",
      "5ba76d8e",
      "rhsa-2026-113695-critical-openshift-container-plat-2eeffa",
      "rhsa-2026-113695-critical-openshift-container-platform-4-21-"
    ]
  },
  {
    "slug": "phishing-kit-hijacks-2-800-microsoft-365-accounts-5d09d009",
    "title": "Phishing kit hijacks 2,800 Microsoft 365 accounts in automated attacks",
    "summary": "A phishing kit called Hostile Harbor has been used to automate more than 2,800 Microsoft 365 account takeovers across 265 organizations, establishing persistent access in just 18 seconds.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/phishing-kit-hijacks-2-800-microsoft-365-accounts-in-automated-attacks/",
    "publishedAt": "2026-12-15T16:18:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "phishing-kit-hijacks-2-800-microsoft-365-accounts",
      "article-5d09d009",
      "5d09d009",
      "phishing-kit-hijacks-2-800-microsoft-365-accounts-5bc291",
      "phishing-kit-hijacks-2-800-microsoft-365-accounts-in-automat"
    ]
  },
  {
    "slug": "rhsa-2026-113675-critical-openshift-container-plat-e5a5bb72",
    "title": "RHSA-2026:113675: Critical: OpenShift Container Platform 5.0.5 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 5.0.5 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 5.0. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113675",
    "publishedAt": "2026-12-15T16:16:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113675-critical-openshift-container-plat",
      "article-e5a5bb72",
      "e5a5bb72",
      "rhsa-2026-113675-critical-openshift-container-plat-2eeff9",
      "rhsa-2026-113675-critical-openshift-container-platform-5-0-5"
    ]
  },
  {
    "slug": "rhsa-2026-115235-moderate-gcc-security-update-6421feca",
    "title": "RHSA-2026:115235: Moderate: gcc security update",
    "summary": "An update for gcc is now available for Red Hat Enterprise Linux 6 Extended Lifecycle Support - EXTENSION. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115235",
    "publishedAt": "2026-12-15T16:16:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115235-moderate-gcc-security-update",
      "article-6421feca",
      "6421feca",
      "rhsa-2026-115235-moderate-gcc-security-update-2ef0d3"
    ]
  },
  {
    "slug": "rhsa-2026-115170-important-mod-security-security-b-ada979d4",
    "title": "RHSA-2026:115170: Important: mod_security security, bug fix, and enhancement update",
    "summary": "An update for mod_security is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115170",
    "publishedAt": "2026-12-15T16:15:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115170-important-mod-security-security-b",
      "article-ada979d4",
      "ada979d4",
      "rhsa-2026-115170-important-mod-security-security-b-2ef0cf",
      "rhsa-2026-115170-important-mod-security-security-bug-fix-and"
    ]
  },
  {
    "slug": "radnet-reports-three-ai-backed-breaches-89d46730",
    "title": "RadNet Reports Three AI-Backed Breaches",
    "summary": "RadNet, a healthcare imaging provider, disclosed three AI-backed cyber intrusions across multiple imaging centers in October, November, and December. The incidents, reported to the SEC, likely exposed patient data, raising concerns over privacy and regulatory compliance. The company is investigating the breaches and will notify affected patients and regulators as required.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/radnet-radiology-company-reports-cyberattacks",
    "publishedAt": "2026-12-15T16:11:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "radnet-reports-three-ai-backed-breaches",
      "article-89d46730",
      "89d46730",
      "radnet-reports-three-ai-backed-breaches-ac2fd7"
    ]
  },
  {
    "slug": "flawed-signatures-expose-678-bitcoin-keys-6aea8a61",
    "title": "Flawed Signatures Expose 678 Bitcoin Keys",
    "summary": "Researchers recovered 678 Bitcoin Taproot private keys from signatures generated by unidentified signing software. The hidden pattern in the signatures allowed extraction of keys totaling about 102.83 BTC, exposing a critical cryptographic flaw. The researchers did not use the keys and are not publishing them; vendors should investigate and patch the signing implementation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/flawed-signatures-let-researchers.html",
    "publishedAt": "2026-12-15T16:10:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "flawed-signatures-expose-678-bitcoin-keys",
      "article-6aea8a61",
      "6aea8a61",
      "flawed-signatures-expose-678-bitcoin-keys-9a90b3"
    ]
  },
  {
    "slug": "gitlab-security-advisory-av26-1267-fb35b5f2",
    "title": "GitLab security advisory (AV26-1267)",
    "summary": "Serial number: AV26-1267 Date: December 15, 2026 As of December 15, 2026, GitLab is affected by vulnerabilities in the following products: GitLab Community Edition (CE) and Enterprise Edition (EE) Prior to 19.6.4 Prior to 19.5.11 Prior to 19.4.13 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/gitlab-security-advisory-av26-1267",
    "publishedAt": "2026-12-15T16:09:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gitlab-security-advisory-av26-1267",
      "article-fb35b5f2",
      "fb35b5f2",
      "gitlab-security-advisory-av26-1267-4ddfa5"
    ]
  },
  {
    "slug": "rhsa-2026-115081-important-python-dns-security-upd-bcf4f64a",
    "title": "RHSA-2026:115081: Important: python-dns security update",
    "summary": "An update for python-dns is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115081",
    "publishedAt": "2026-12-15T16:06:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115081-important-python-dns-security-upd",
      "article-bcf4f64a",
      "bcf4f64a",
      "rhsa-2026-115081-important-python-dns-security-upd-2ef0cc",
      "rhsa-2026-115081-important-python-dns-security-update"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-7-els-f9adf112",
    "title": "Red Hat Issues Kernel Update for RHEL 7 ELS",
    "summary": "Red Hat released a kernel security update for Red Enterprise Linux 7 ELS, fixing vulnerabilities that could enable privilege escalation or denial of service. The patch references several CVE identifiers, each with a high CVSS base score, but no active exploitation has been observed. Red Hat advises applying the update immediately and reviewing the CVE list for detailed impact.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115173",
    "publishedAt": "2026-12-15T16:06:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-7-els",
      "article-f9adf112",
      "f9adf112",
      "red-hat-issues-kernel-update-for-rhel-7-els-2ef0cf"
    ]
  },
  {
    "slug": "rhsa-2026-115172-critical-kpatch-patch-6-12-0-264-f4c6b44b",
    "title": "RHSA-2026:115172: Critical: kpatch-patch-6_12_0-264_20_1 security update",
    "summary": "An update for kpatch-patch-6_12_0-264_20_1 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115172",
    "publishedAt": "2026-12-15T16:06:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115172-critical-kpatch-patch-6-12-0-264",
      "article-f4c6b44b",
      "f4c6b44b",
      "rhsa-2026-115172-critical-kpatch-patch-6-12-0-264-2ef0cf",
      "rhsa-2026-115172-critical-kpatch-patch-6-12-0-264-20-1-secur"
    ]
  },
  {
    "slug": "red-hat-releases-important-postgresql-odbc-securit-9d7d71e3",
    "title": "Red Hat Releases Important postgresql-odbc Security Update",
    "summary": "Red Hat issued security advisory RHSA-2026:115149 for postgresql-odbc, rated Important by Red Hat Product Security. The update addresses vulnerabilities in postgresql-odbc for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service, with CVSS base scores available via CVE references. Administrators should apply the available update through Red Hat channels promptly.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115149",
    "publishedAt": "2026-12-15T16:01:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-important-postgresql-odbc-securit",
      "article-9d7d71e3",
      "9d7d71e3",
      "red-hat-releases-important-postgresql-odbc-securit-2ef0cf",
      "red-hat-releases-important-postgresql-odbc-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-115027-moderate-gcc-security-update-241da1ac",
    "title": "RHSA-2026:115027: Moderate: gcc security update",
    "summary": "An update for gcc is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115027",
    "publishedAt": "2026-12-15T16:01:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115027-moderate-gcc-security-update",
      "article-241da1ac",
      "241da1ac",
      "rhsa-2026-115027-moderate-gcc-security-update-2ef0cb"
    ]
  },
  {
    "slug": "trend-micro-discloses-data-breach-after-nemesiis-a-d382b8c4",
    "title": "Trend Micro discloses data breach after NemesIIS attacks",
    "summary": "Cybersecurity company Trend Micro warns it suffered a data breach after threat actors exploited the widely targeted Microsoft IIS NemesIIS vulnerability to steal customer information, including partner portal credentials. The vulnerability is tracked as CVE-2026-142748.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/trend-micro-discloses-data-breach-after-nemesiis-attacks/",
    "publishedAt": "2026-12-15T16:00:30.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "trend-micro-discloses-data-breach-after-nemesiis-a",
      "article-d382b8c4",
      "d382b8c4",
      "trend-micro-discloses-data-breach-after-nemesiis-a-2fa8d6",
      "trend-micro-discloses-data-breach-after-nemesiis-attacks"
    ]
  },
  {
    "slug": "chromium-type-confusion-vulnerability-cve-2026-148-8e4f6fad",
    "title": "Chromium Type Confusion Vulnerability CVE-2026-148060",
    "summary": "A type-confusion flaw in the V8 engine, identified as CVE-2026-148060, was discovered in Chromium and can affect Google Chrome. Microsoft Edge, built on Chromium, incorporates the same V8 code and mitigates the flaw via the same update path. Users should install the latest Chrome or Edge releases, as noted in Google Chrome release notes, to apply the fix.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-148060",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-148060"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-type-confusion-vulnerability-cve-2026-148",
      "article-8e4f6fad",
      "8e4f6fad",
      "chromium-type-confusion-vulnerability-cve-2026-148-1fbee0",
      "chromium-type-confusion-vulnerability-cve-2026-148060"
    ]
  },
  {
    "slug": "chrome-cve-2026-147990-missing-enterprise-authoriz-2e8f4f18",
    "title": "Chrome CVE-2026-147990 Missing Enterprise Authorization",
    "summary": "Google Chrome CVE-2026-147990 exposes missing authorization in the Enterprise feature, allowing privileged actions without proper checks. The flaw permits unauthorized users to modify enterprise settings, potentially escalating privileges within the browser environment. Microsoft Edge (Chromium-based) incorporates the fix; users should update to the latest Chrome or Edge release to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147990",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-147990"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-cve-2026-147990-missing-enterprise-authoriz",
      "article-2e8f4f18",
      "2e8f4f18",
      "chrome-cve-2026-147990-missing-enterprise-authoriz-1fbf32",
      "chrome-cve-2026-147990-missing-enterprise-authorization"
    ]
  },
  {
    "slug": "chrome-cve-2026-147853-incorrect-paint-authorizati-ba7474d8",
    "title": "Chrome CVE-2026-147853 Incorrect Paint Authorization",
    "summary": "Google Chrome CVE-2026-147853 reveals incorrect authorization in the Paint component, enabling unauthorized manipulation of canvas data. The vulnerability allows attackers to inject malicious scripts into paint operations, potentially leading to privilege escalation or data exfiltration. Microsoft Edge (Chromium-based) includes the patch; users should update Chrome or Edge to the latest release to prevent exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147853",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-147853"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-cve-2026-147853-incorrect-paint-authorizati",
      "article-ba7474d8",
      "ba7474d8",
      "chrome-cve-2026-147853-incorrect-paint-authorizati-1fbf36",
      "chrome-cve-2026-147853-incorrect-paint-authorization"
    ]
  },
  {
    "slug": "chrome-confused-deputy-vulnerability-cve-2026-1479-0f8f18bd",
    "title": "Chrome Confused Deputy Vulnerability CVE-2026-147917",
    "summary": "A confused deputy flaw in Google Chrome’s Network module (CVE-2026-147917) allows unauthorized data access via manipulated requests. The flaw stems from improper privilege delegation, enabling attackers to read or alter traffic intended for privileged contexts. Microsoft Edge, built on Chromium, includes the same fix; users should update to the latest Edge release.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147917",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-147917"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-confused-deputy-vulnerability-cve-2026-1479",
      "article-0f8f18bd",
      "0f8f18bd",
      "chrome-confused-deputy-vulnerability-cve-2026-1479-1fbf33",
      "chrome-confused-deputy-vulnerability-cve-2026-147917"
    ]
  },
  {
    "slug": "chrome-filesystem-input-validation-flaw-cve-2026-1-7d9acbde",
    "title": "Chrome FileSystem Input Validation Flaw CVE-2026-147852",
    "summary": "An improper input validation flaw in Google Chrome’s FileSystem API (CVE-2026-147852) permits attackers to supply malformed paths. The vulnerability arises from unchecked path handling, potentially allowing directory traversal or unauthorized file access. Microsoft Edge, based on Chromium, incorporates the same patch; users should upgrade to the recent latest Edge version.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147852",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-147852"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-filesystem-input-validation-flaw-cve-2026-1",
      "article-7d9acbde",
      "7d9acbde",
      "chrome-filesystem-input-validation-flaw-cve-2026-1-1fbf36",
      "chrome-filesystem-input-validation-flaw-cve-2026-147852"
    ]
  },
  {
    "slug": "microsoft-edge-resolves-upstream-chromium-flaw-cve-d03977c7",
    "title": "Microsoft Edge Resolves Upstream Chromium Flaw CVE-2026-147988",
    "summary": "Microsoft Edge and Google Chrome are affected by a security flaw in the Desktop component identified as CVE-2026-147988. Assigned originally by Chrome, the vulnerability compromises the desktop browser interface, though specific root cause details remain unarticulated in initial advisories. Security teams should update Chromium-based browsers including Microsoft Edge to the latest build to apply upstream fixes.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147988",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-147988"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-edge-resolves-upstream-chromium-flaw-cve",
      "article-d03977c7",
      "d03977c7",
      "microsoft-edge-resolves-upstream-chromium-flaw-cve-1fbf32",
      "microsoft-edge-resolves-upstream-chromium-flaw-cve-2026-1479"
    ]
  },
  {
    "slug": "microsoft-edge-fixes-chromium-ui-misrepresentation-eb33355e",
    "title": "Microsoft Edge Fixes Chromium UI Misrepresentation Bug CVE-2026-147918",
    "summary": "Microsoft Edge and Google Chrome contain a UI misrepresentation vulnerability tracked as CVE-2026-147918 within the browser component. The security flaw originates in upstream Chromium code, creating potential opportunities for visual spoofing attacks against desktop end users. Defensive teams must deploy updated Microsoft Edge builds that ingest the underlying Google Chrome patch to resolve the issue.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147918",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-147918"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-edge-fixes-chromium-ui-misrepresentation",
      "article-eb33355e",
      "eb33355e",
      "microsoft-edge-fixes-chromium-ui-misrepresentation-1fbf33",
      "microsoft-edge-fixes-chromium-ui-misrepresentation-bug-cve-2"
    ]
  },
  {
    "slug": "chromium-out-of-bounds-write-cve-2026-147965-de914a27",
    "title": "Chromium Out-of-Bounds Write CVE-2026-147965",
    "summary": "An out-of-bounds write flaw in Chromium's Tint component on Windows allows memory corruption during image processing. Identified as CVE-2026-147965, the vulnerability could enable arbitrary code execution if an attacker supplies crafted image data, though no public exploit has been disclosed.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-147965",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-147965"
    ],
    "additionalSources": [],
    "aliases": [
      "chromium-out-of-bounds-write-cve-2026-147965",
      "article-de914a27",
      "de914a27",
      "chromium-out-of-bounds-write-cve-2026-147965-1fbf33"
    ]
  },
  {
    "slug": "windows-workstation-service-security-feature-bypas-81cbeb6e",
    "title": "Windows Workstation Service Security Feature Bypass CVE-2026-142720",
    "summary": "CVE-2026-142720 exposes a security feature bypass in Windows Workstation Service, potentially allowing privilege escalation. Microsoft has issued an informational update acknowledging the flaw, with no active exploitation reported. Users should apply the latest Windows updates to mitigate the bypass, though no immediate patch is required; monitoring for anomalous privilege changes is advised.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142720",
    "publishedAt": "2026-12-15T16:00:00.000Z",
    "cves": [
      "CVE-2026-142720"
    ],
    "additionalSources": [],
    "aliases": [
      "windows-workstation-service-security-feature-bypas",
      "article-81cbeb6e",
      "81cbeb6e",
      "windows-workstation-service-security-feature-bypas-1fc180",
      "windows-workstation-service-security-feature-bypass-cve-2026"
    ]
  },
  {
    "slug": "oracle-releases-virtualbox-7-2-24-with-security-fi-9c15fc8b",
    "title": "Oracle Releases VirtualBox 7.2.24 With Security Fixes",
    "summary": "Oracle published VirtualBox 7.2.24 on December 15, 2026, marking a maintenance update that includes unspecified security-related fixes. The release notes do not disclose affected components or vulnerability details, leaving the specific risks uncharacterized. Users should download the new build and Extension Pack from Oracle’s archive and apply the update to mitigate potential weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/virtualbox-7-2-24-update/",
    "publishedAt": "2026-12-15T15:58:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "oracle-releases-virtualbox-7-2-24-with-security-fi",
      "article-9c15fc8b",
      "9c15fc8b",
      "oracle-releases-virtualbox-7-2-24-with-security-fi-522be6",
      "oracle-releases-virtualbox-7-2-24-with-security-fixes"
    ]
  },
  {
    "slug": "apple-issues-security-advisory-for-multiple-os-ver-0163c9ab",
    "title": "Apple Issues Security Advisory for Multiple OS Versions",
    "summary": "Apple released advisory AV26-1266, noting vulnerabilities in iOS, iPadOS, MacOS (Golden Gate, Tahoe, Sequoia), Safari, tvOS, visionOS, watchOS, and XcodeOS. The advisory does not provide CVE identifiers or exploitation details, but recommends applying updates as they become available. Administrators should monitor Apple Support for patch releases and update affected devices promptly to mitigate potential risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/apple-security-advisory-av26-1266",
    "publishedAt": "2026-12-15T15:55:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-issues-security-advisory-for-multiple-os-ver",
      "article-0163c9ab",
      "0163c9ab",
      "apple-issues-security-advisory-for-multiple-os-ver-337e94",
      "apple-issues-security-advisory-for-multiple-os-versions"
    ]
  },
  {
    "slug": "rhsa-2026-115174-important-kernel-rt-security-upda-192bfaed",
    "title": "RHSA-2026:115174: Important: kernel-rt security update",
    "summary": "An update for kernel-rt is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115174",
    "publishedAt": "2026-12-15T15:53:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115174-important-kernel-rt-security-upda",
      "article-192bfaed",
      "192bfaed",
      "rhsa-2026-115174-important-kernel-rt-security-upda-2ef0cf",
      "rhsa-2026-115174-important-kernel-rt-security-update"
    ]
  },
  {
    "slug": "trend-micro-reports-data-breach-from-nemesiis-atta-113b8f33",
    "title": "Trend Micro Reports Data Breach from NemesIIS Attack",
    "summary": "A NemesIIS exploitation of Microsoft IIS ASP.NET servers exposed partner portal data. The vulnerability, identified as CVE-2026-142748, allowed attackers to retrieve names, company names, email addresses, usernames, and portal login passwords from a single affected server. Trend Micro urged customers to apply IIS security updates, monitor logs for anomalous activity, and enforce credential policies to mitigate further exposure.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/trend-micro-data-breach/",
    "publishedAt": "2026-12-15T15:38:40.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "trend-micro-reports-data-breach-from-nemesiis-atta",
      "article-113b8f33",
      "113b8f33",
      "trend-micro-reports-data-breach-from-nemesiis-atta-7bc79d",
      "trend-micro-reports-data-breach-from-nemesiis-attack"
    ]
  },
  {
    "slug": "microsoft-patches-nemesiis-vulnerability-cve-2026-c40d6276",
    "title": "Microsoft Patches NemesIIS Vulnerability (CVE-2026-142748)",
    "summary": "Microsoft released a patch for NemesIIS (CVE-2026-142748), a flaw that had recently become a high-profile CVE. The flaw could allow arbitrary code execution via crafted input, and was rated Important with a CVSS score of 8.8. Microsoft recommends applying the update immediately; no work-arounds exist, so administrators should install the patch to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/how-to-prioritize-and-defend-when-a-cve-becomes-a-celebrity/",
    "publishedAt": "2026-12-15T15:30:38.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-patches-nemesiis-vulnerability-cve-2026",
      "article-c40d6276",
      "c40d6276",
      "microsoft-patches-nemesiis-vulnerability-cve-2026-770114",
      "microsoft-patches-nemesiis-vulnerability-cve-2026-142748"
    ]
  },
  {
    "slug": "north-korea-hackers-spread-ottercandy-via-maliciou-21c41cda",
    "title": "North Korea Hackers Spread OtterCandy via Malicious Git Projects",
    "summary": "North Korea-linked actors are distributing OtterCandy, a credential-stealing tool, through fake coding assignments and deceptive website prompts. Infected developers need only run 'git status' on a downloaded project to trigger the malware, which grants attackers remote access. Security teams should block malicious repositories, enforce code-review policies, and monitor for unauthorized remote connections to mitigate the threat.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/malicious-git-projects/",
    "publishedAt": "2026-12-15T15:29:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "north-korea-hackers-spread-ottercandy-via-maliciou",
      "article-21c41cda",
      "21c41cda",
      "north-korea-hackers-spread-ottercandy-via-maliciou-533ff7",
      "north-korea-hackers-spread-ottercandy-via-malicious-git-proj"
    ]
  },
  {
    "slug": "ubuntu-xdg-dbus-proxy-cve-2026-93676-94422-local-e-72e7926a",
    "title": "Ubuntu xdg-dbus-proxy CVE-2026-93676,94422 Local Exploitation",
    "summary": "Ubuntu’s xdg-dbus-proxy suffers two local privilege escalation flaws (CVE-2026-93676 and CVE-2026-94422) that bypass message filtering. The first flaw allows attackers to intercept broadcast signals, while the second enables sandbox bypass and arbitrary code execution. Ubuntu recommends applying the security update that patches both CVEs; users should install the latest 26.04 LTS release.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9807-1",
    "publishedAt": "2026-12-15T15:26:06.000Z",
    "cves": [
      "CVE-2026-93676",
      "CVE-2026-94422"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-xdg-dbus-proxy-cve-2026-93676-94422-local-e",
      "article-72e7926a",
      "72e7926a",
      "ubuntu-xdg-dbus-proxy-cve-2026-93676-94422-local-e-7e18e5",
      "ubuntu-xdg-dbus-proxy-cve-2026-93676-94422-local-exploitatio"
    ]
  },
  {
    "slug": "cloud-trust-risks-outweigh-credential-rotation-b615824b",
    "title": "Cloud Trust Risks Outweigh Credential Rotation",
    "summary": "The HCP Terraform security incident exposes risks in cloud environments that trust external CI/CD platforms to issue credentials. Credential rotation alone fails to address compromised federated trust relationships, allowing persistent unauthorized access despite key revocation. Organizations must investigate, restrict, and revoke federated trust relationships to mitigate supply chain credential abuse.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/cloud-security-credentials-can-be-rotated-but-trust-cant/",
    "publishedAt": "2026-12-15T15:01:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloud-trust-risks-outweigh-credential-rotation",
      "article-b615824b",
      "b615824b",
      "cloud-trust-risks-outweigh-credential-rotation-2384da"
    ]
  },
  {
    "slug": "malicious-vsx-extensions-use-ethereum-for-c2-58f5fb83",
    "title": "Malicious VSX Extensions Use Ethereum for C2",
    "summary": "Malicious Open VSX Solidity extensions used Ethereum smart contracts as command-and-control channels, targeting developers who install them. The extensions embed JPEG-based Trojans that load directly into memory, exploiting VSX’s lack of sandboxing to achieve code execution without user interaction. Security teams should audit VSX extension sources, block Solidity packages, and apply the latest VSX platform updates enforcing stricter binary validation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/open-vsx-solidity-malware-ethereum/",
    "publishedAt": "2026-12-15T15:00:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "malicious-vsx-extensions-use-ethereum-for-c2",
      "article-58f5fb83",
      "58f5fb83",
      "malicious-vsx-extensions-use-ethereum-for-c2-261044"
    ]
  },
  {
    "slug": "citrix-svm-vulnerability-exploited-via-ai-agent-321af994",
    "title": "Citrix SVM Vulnerability Exploited via AI Agent",
    "summary": "Citrix disclosed active exploitation of CVE-2026-141110, a critical vulnerability in NetScaler SVM that lets attackers bypass login checks. The incident involved six hours of activity from three IP addresses, and the firm suspects an AI agent orchestrated the attacks. Affected organizations should monitor logs for suspicious SVM activity and apply interim mitigations until a vendor patch is released.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-agent-exploit-citrix-netscaler-vulnerability/",
    "publishedAt": "2026-12-15T14:57:56.000Z",
    "cves": [
      "CVE-2026-141110"
    ],
    "additionalSources": [],
    "aliases": [
      "citrix-svm-vulnerability-exploited-via-ai-agent",
      "article-321af994",
      "321af994",
      "citrix-svm-vulnerability-exploited-via-ai-agent-4e95ee"
    ]
  },
  {
    "slug": "new-self-spreading-worm-exploiting-nemesiis-vulner-5898ac7b",
    "title": "New Self-Spreading Worm Exploiting NemesIIS Vulnerability in the Wild",
    "summary": "A self-spreading worm that exploits CVE-2026-142748, a critical flaw known as NemesIIS. The malware, named NemesIIS Autohunt by its authors, seeks out internet-facing Microsoft Internet Information Services (IIS) servers running ASP.NET, attempts to exploit them, and reports successful infections. ESET disclosed the worm on December 14, six days after Microsoft released a fix.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/self-spreading-worm-exploiting-nemesiis/",
    "publishedAt": "2026-12-15T14:36:25.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "new-self-spreading-worm-exploiting-nemesiis-vulner",
      "article-5898ac7b",
      "5898ac7b",
      "new-self-spreading-worm-exploiting-nemesiis-vulner-1e40f1",
      "new-self-spreading-worm-exploiting-nemesiis-vulnerability-in"
    ]
  },
  {
    "slug": "ios-27-3-reintroduces-icloud-private-relay-ip-leak-41e1e5d4",
    "title": "iOS 27.3 Reintroduces iCloud Private Relay IP Leak",
    "summary": "Apple’s iOS 27.3 reintroduces the iCloud Private Relay IP leak, exposing users’ real IPs when the relay is active. The flaw stems from improper relay header handling, allowing attackers to bypass the privacy layer; no exploitation yet, but the issue could enable tracking or phishing. Apple has issued the 27.3 update; users should install it promptly to eliminate the leak.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/apple-ios-273-brings-back-icloud.html",
    "publishedAt": "2026-12-15T14:27:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ios-27-3-reintroduces-icloud-private-relay-ip-leak",
      "article-41e1e5d4",
      "41e1e5d4",
      "ios-27-3-reintroduces-icloud-private-relay-ip-leak-723521"
    ]
  },
  {
    "slug": "kaspersky-deploys-ml-to-spot-lateral-movement-c487f321",
    "title": "Kaspersky Deploys ML to Spot Lateral Movement",
    "summary": "Kaspersky introduced a machine-learning system to detect lateral movement by compromised accounts across corporate networks. The tool monitors anomalous sign-in locations instead of known malware signatures, flagging 278 logon events to new hosts in a single case, indicating credential abuse. The solution is deployed by Kaspersky; security teams should enable the ML module and correlate flagged events with IAM controls.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-helps-detect-hackers/",
    "publishedAt": "2026-12-15T14:25:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kaspersky-deploys-ml-to-spot-lateral-movement",
      "article-c487f321",
      "c487f321",
      "kaspersky-deploys-ml-to-spot-lateral-movement-58252d"
    ]
  },
  {
    "slug": "radcom-neura-automates-packet-level-network-troubl-b9964827",
    "title": "RADCOM Neura Automates Packet-Level Network Troubleshooting",
    "summary": "RADCOM’s Neura suite introduces automated root cause analysis, collapsing alarm floods into single investigations. AI agents layer through KPIs, network elements, subscriber events, and call detail records, delivering packet-level insights that previously required specialist expertise. Operators can deploy Neura to reduce troubleshooting time and improve network reliability, with the solution available as a cloud-based service.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/radcom-neura-rca/",
    "publishedAt": "2026-12-15T14:24:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "radcom-neura-automates-packet-level-network-troubl",
      "article-b9964827",
      "b9964827",
      "radcom-neura-automates-packet-level-network-troubl-42e00b",
      "radcom-neura-automates-packet-level-network-troubleshooting"
    ]
  },
  {
    "slug": "pkware-provides-free-quantum-safe-data-exposure-ma-c00e09aa",
    "title": "PKWARE Provides Free Quantum-Safe Data Exposure Map",
    "summary": "PKWARE announced a free data exposure map that identifies the most sensitive information and applies post-quantum algorithms to protect it across endpoints, file servers, SharePoint, and mainframes. The tool automates policy enforcement, moving encryption keys to secure locations while safeguarding the data itself wherever it travels. Organizations can adopt PKWARE’s solution to accelerate quantum-readiness without manual key management.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/pkware-data-exposure-map/",
    "publishedAt": "2026-12-15T14:10:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pkware-provides-free-quantum-safe-data-exposure-ma",
      "article-c00e09aa",
      "c00e09aa",
      "pkware-provides-free-quantum-safe-data-exposure-ma-44f506",
      "pkware-provides-free-quantum-safe-data-exposure-map"
    ]
  },
  {
    "slug": "ukraine-dismantles-deepfake-scam-call-centers-629ae3ca",
    "title": "Ukraine Dismantles Deepfake Scam Call Centers",
    "summary": "Ukrainian law enforcement detained dozens of operators across two fraudulent call center networks employing deepfakes and dating scams for financial theft. The operation also uncovered corruption allegations against public officials facilitating the scam infrastructure. Authorities continue investigating the broader criminal ecosystem to disrupt further social engineering and identity fraud campaigns.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/ukraine-sbu-operation-against-scam-centers",
    "publishedAt": "2026-12-15T14:05:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ukraine-dismantles-deepfake-scam-call-centers",
      "article-629ae3ca",
      "629ae3ca",
      "ukraine-dismantles-deepfake-scam-call-centers-7d575a"
    ]
  },
  {
    "slug": "aviatrix-enables-post-quantum-encryption-by-defaul-1f6c1d8f",
    "title": "Aviatrix Enables Post-Quantum Encryption by Default",
    "summary": "Aviatrix released Cloud Native Security Fabric 10.2, which automatically applies hybrid post-quantum key exchange to all cloud, inter-cloud, and edge connections. The fabric enforces workload boundaries, encrypts every traffic path, and centralizes crypto agility, allowing customers to switch algorithms from a single console. Organizations should upgrade to 10.2 to ensure quantum-safe communications across their environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/viatrix-cloud-native-security-fabric-10-2/",
    "publishedAt": "2026-12-15T14:03:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aviatrix-enables-post-quantum-encryption-by-defaul",
      "article-1f6c1d8f",
      "1f6c1d8f",
      "aviatrix-enables-post-quantum-encryption-by-defaul-55afd9",
      "aviatrix-enables-post-quantum-encryption-by-default"
    ]
  },
  {
    "slug": "act-security-finds-bidirectional-upload-flaw-in-s3-743f3022",
    "title": "Act Security Finds Bidirectional Upload Flaw in S3 Storage",
    "summary": "Act Security identified the PickBucket vulnerability affecting over 30 S3-compatible storage systems. The flaw permits users to retrieve data through upload links, reversing intended one-way access and enabling unauthorized data exfiltration. Affected vendors should apply the published patches or restrict upload link permissions; security teams must audit critical access controls.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/act-security-pickbucket-flaw/",
    "publishedAt": "2026-12-15T14:00:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "act-security-finds-bidirectional-upload-flaw-in-s3",
      "article-743f3022",
      "743f3022",
      "act-security-finds-bidirectional-upload-flaw-in-s3-454ab5",
      "act-security-finds-bidirectional-upload-flaw-in-s3-storage"
    ]
  },
  {
    "slug": "fake-cloudflare-check-enables-system-compromise-0330a30d",
    "title": "Fake Cloudflare Check Enables SYSTEM Compromise",
    "summary": "A phishing lure mimicking a Cloudflare verification triggered a signed binary sideload, granting attackers SYSTEM privileges within two hours. The intrusion exfiltrated registry hives, demonstrating rapid post-exploitation credential harvesting via trusted binary abuse. Huntress SOC contained the breach, emphasizing the need for application allowlisting and behavioral monitoring to detect sideloading anomalies.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/terminalfix-lure-hands-on-keyboard-intrusion",
    "publishedAt": "2026-12-15T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-cloudflare-check-enables-system-compromise",
      "article-0330a30d",
      "0330a30d",
      "fake-cloudflare-check-enables-system-compromise-39c8c4"
    ]
  },
  {
    "slug": "microsoft-issues-emergency-patch-for-boot-failure-0fae5930",
    "title": "Microsoft Issues Emergency Patch for Boot Failure Hotpatch",
    "summary": "Microsoft identified a boot failure triggered by its December 14, 2026 hotpatch, causing error 0xC0000428 on some enterprise PCs. The flaw prevented system startup but was limited to a few internal devices, with no external exploitation reports. Microsoft released an emergency hotpatch to restore boot functionality and advised all users to apply the update immediately.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/microsoft-warns-windows-updates/",
    "publishedAt": "2026-12-15T13:59:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-issues-emergency-patch-for-boot-failure",
      "article-0fae5930",
      "0fae5930",
      "microsoft-issues-emergency-patch-for-boot-failure-2851e3",
      "microsoft-issues-emergency-patch-for-boot-failure-hotpatch"
    ]
  },
  {
    "slug": "malwarebytes-tool-reveals-scammer-data-exploitatio-8c3d0337",
    "title": "Malwarebytes Tool Reveals Scammer Data Exploitation",
    "summary": "Malwarebytes released the Out There tool demonstrating how scammers leverage exposed personal data to craft convincing social engineering messages. The service simulates personalized scam scenarios using publicly available information to illustrate credential theft and fraud risks. Users can assess their digital footprint exposure and implement data minimization practices to reduce targeting effectiveness.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/product/2026/12/out-there-see-what-a-scammer-can-do-with-your-exposed-information",
    "publishedAt": "2026-12-15T13:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "malwarebytes-tool-reveals-scammer-data-exploitatio",
      "article-8c3d0337",
      "8c3d0337",
      "malwarebytes-tool-reveals-scammer-data-exploitatio-4af3e3",
      "malwarebytes-tool-reveals-scammer-data-exploitation"
    ]
  },
  {
    "slug": "apple-releases-december-2026-os-patch-update-fb4774d8",
    "title": "Apple Releases December 2026 OS Patch Update",
    "summary": "Apple issued a December 2026 operating-system update addressing 331 vulnerabilities across its ecosystem. The patch does not contain any vulnerabilities reported as actively exploited, and no zero-day exploits were disclosed at release. Users should install the update immediately for all users to mitigate the identified weaknesses and maintain system security.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33626",
    "publishedAt": "2026-12-15T13:33:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-december-2026-os-patch-update",
      "article-fb4774d8",
      "fb4774d8",
      "apple-releases-december-2026-os-patch-update-57dd85"
    ]
  },
  {
    "slug": "insurance-gaint-metlife-confirms-data-breach-expos-31b56cc6",
    "title": "Insurance Gaint MetLife Confirms Data Breach Exposing Information in US Group Benefits Portals",
    "summary": "MetLife confirmed on Tuesday that a data breach exposed information in its U.S. Group Benefits portals. The New York-based insurer detected the incident on November 18, 2026, and took certain systems offline for less than a day.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/metlife-data-breach/",
    "publishedAt": "2026-12-15T13:27:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "insurance-gaint-metlife-confirms-data-breach-expos",
      "article-31b56cc6",
      "31b56cc6",
      "insurance-gaint-metlife-confirms-data-breach-expos-3302bc",
      "insurance-gaint-metlife-confirms-data-breach-exposing-inform"
    ]
  },
  {
    "slug": "woolworths-breach-halts-online-shopping-empty-shel-cbe24ef6",
    "title": "Woolworths Breach Halts Online Shopping, Empty Shelves",
    "summary": "A cyberattack on Woolworths disrupted online shopping services and caused physical store shelves to be emptied across Australia. The breach exploited vulnerabilities in the retailer’s e-commerce platform, leading to denial of service and potential data compromise, though no customer data leaks were confirmed. Woolworths is investigating the incident, has restored services, and is tightening security controls on its online infrastructure.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/cyberattack-leaves-shelves-empty-and-halts-online-shopping-at-australias-woolworths-grocery-stores/",
    "publishedAt": "2026-12-15T13:24:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "woolworths-breach-halts-online-shopping-empty-shel",
      "article-cbe24ef6",
      "cbe24ef6",
      "woolworths-breach-halts-online-shopping-empty-shel-235a27",
      "woolworths-breach-halts-online-shopping-empty-shelves"
    ]
  },
  {
    "slug": "eu-sanctions-iranian-hackers-for-refrigerator-atta-5b4fe790",
    "title": "EU Sanctions Iranian Hackers for Refrigerator Attacks",
    "summary": "The EU sanctioned three individuals and an IRGC cyber unit for supermarket refrigerator attacks on EU territory. The attacks targeted refrigeration systems to disrupt supply chains, with no reported data exfiltration or system compromise. Sanctions aim to deter future state-sponsored supply-chain attacks; affected entities should monitor threat activity and enforce supply-chain security controls.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/eu-sanctions-iranian-hackers-over-supermarket-refrigerator-attacks/",
    "publishedAt": "2026-12-15T13:19:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "eu-sanctions-iranian-hackers-for-refrigerator-atta",
      "article-5b4fe790",
      "5b4fe790",
      "eu-sanctions-iranian-hackers-for-refrigerator-atta-2f6871",
      "eu-sanctions-iranian-hackers-for-refrigerator-attacks"
    ]
  },
  {
    "slug": "bex-supply-chain-attack-exfiltrates-credentials-vi-44d6a975",
    "title": "Bex Supply Chain Attack Exfiltrates Credentials via GitHub Logs",
    "summary": "Malicious commits in Bex bypassed secret masking, letting attackers exfiltrate cloud and Kubernetes credentials through public GitHub Actions logs. The flaw exploits the platform’s lack of log sanitization, exposing tokens to any observer without authentication. Bex issued a patch enforcing secret masking in all GitHub Actions workflows; teams should audit logs and apply the update.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/bex-compromise",
    "publishedAt": "2026-12-15T13:10:28.506Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "bex-supply-chain-attack-exfiltrates-credentials-vi",
      "article-44d6a975",
      "44d6a975",
      "bex-supply-chain-attack-exfiltrates-credentials-vi-540245",
      "bex-supply-chain-attack-exfiltrates-credentials-via-github-l"
    ]
  },
  {
    "slug": "engine-manufacturer-supply-chain-attack-hits-hundr-81ae6d8e",
    "title": "Engine Manufacturer Supply Chain Attack Hits Hundreds of Customers",
    "summary": "A threat actor compromised the hosting service for SerDia updates, enabling a supply chain attack that impacted hundreds of engine manufacturer customers. The attackers injected malicious code into the update pipeline, potentially delivering unauthorized binaries to downstream users without authentication. The manufacturer released a security advisory urging customers to verify update signatures and apply the latest patches.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/supply-chain-attack-on-engine-manufacturer-impacts-hundreds-of-organizations/",
    "publishedAt": "2026-12-15T12:54:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "engine-manufacturer-supply-chain-attack-hits-hundr",
      "article-81ae6d8e",
      "81ae6d8e",
      "engine-manufacturer-supply-chain-attack-hits-hundr-67b254",
      "engine-manufacturer-supply-chain-attack-hits-hundreds-of-cus"
    ]
  },
  {
    "slug": "2026-cyber-threat-trends-no-soc-can-afford-to-igno-50840e1f",
    "title": "2026 Cyber Threat Trends No SOC Can Afford to Ignore in 2027",
    "summary": "By Q4 2026, EvilTokens and Forg365 accounted for 38.8% of tracked phishing detections in ANY.RUN’s data. Loaders also overtook infostealers in the broader 2026 rankings. For SOC teams, both shifts make it more important to establish what happened after the first alert.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/2026-cyber-threat-trends-no-soc-can.html",
    "publishedAt": "2026-12-15T12:40:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "2026-cyber-threat-trends-no-soc-can-afford-to-igno",
      "article-50840e1f",
      "50840e1f",
      "2026-cyber-threat-trends-no-soc-can-afford-to-igno-76184e",
      "2026-cyber-threat-trends-no-soc-can-afford-to-ignore-in-2027"
    ]
  },
  {
    "slug": "ai-agent-exploits-cve-2026-141110-on-citrix-netsca-0f26f50b",
    "title": "AI Agent Exploits CVE-2026-141110 on Citrix NetScaler",
    "summary": "An agentic threat actor exploited the CVE-2026-141110 flaw in Citrix NetScaler Service Virtual Machine, bypassing authentication to access restricted resources. The vulnerability, scored 9.4 on CVSS, permits unauthenticated remote code execution and configuration theft, and was actively exploited within a six-hour window. Citrix released a patch in an out-of-band update; administrators should apply the fix immediately and verify appliance integrity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/suspected-ai-agent-exploits-critical.html",
    "publishedAt": "2026-12-15T12:35:00.000Z",
    "cves": [
      "CVE-2026-141110"
    ],
    "additionalSources": [],
    "aliases": [
      "ai-agent-exploits-cve-2026-141110-on-citrix-netsca",
      "article-0f26f50b",
      "0f26f50b",
      "ai-agent-exploits-cve-2026-141110-on-citrix-netsca-785004",
      "ai-agent-exploits-cve-2026-141110-on-citrix-netscaler"
    ]
  },
  {
    "slug": "cloudflare-secures-8-6b-ai-compute-deal-62cf1faa",
    "title": "Cloudflare Secures $8.6B AI Compute Deal",
    "summary": "Cloudflare announced a seven-year, $8.6 billion agreement with a leading U.S. AI company to provide CPU compute infrastructure. The contract includes a $7.9 billion CPU compute component and a $750 million cloud services pool-of-funds agreement, reflecting rising CPU demand from AI agents. Cloudflare will expand its infrastructure capacity to support the AI workloads, with no immediate security implications reported.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/cloudflare-8-6-billion-agreement/",
    "publishedAt": "2026-12-15T12:33:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-secures-8-6b-ai-compute-deal",
      "article-62cf1faa",
      "62cf1faa",
      "cloudflare-secures-8-6b-ai-compute-deal-568f38"
    ]
  },
  {
    "slug": "microsoft-365-authenticates-phishing-for-100-brand-4508abef",
    "title": "Microsoft 365 Authenticates Phishing for 100 Brands",
    "summary": "Attackers used Microsoft 365 authentication to send phishing emails spoofing over 100 brands, bypassing SPF, DKIM, and DMARC. The SoftSeal technique exploited properly configured brand mailboxes, enabling attackers to deliver convincing messages that likely increased credential-stealing success. Security teams should enforce stricter domain authentication, monitor anomalous outbound mail, and apply Microsoft’s hardening guidelines to mitigate SoftSeal.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/microsoft-365-softseal-spoofing-phishing/",
    "publishedAt": "2026-12-15T12:31:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-365-authenticates-phishing-for-100-brand",
      "article-4508abef",
      "4508abef",
      "microsoft-365-authenticates-phishing-for-100-brand-7188a4",
      "microsoft-365-authenticates-phishing-for-100-brands"
    ]
  },
  {
    "slug": "apple-fixes-347-vulnerabilities-including-chrome-e-7af6a581",
    "title": "Apple Fixes 347 Vulnerabilities, Including Chrome Exploit",
    "summary": "Apple patched 347 macOS vulnerabilities, including a flaw exploited in Chrome that could allow remote code execution, root privilege escalation, and Gatekeeper bypass. The flaw stems from improper input validation in the browser engine, enabling attackers to execute arbitrary code and elevate privileges. Apple released the update via macOS 14.5; users should install it immediately to mitigate the exploitation vector.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/vulnerability-exploited-in-chrome-among-347-fixed-by-apple/",
    "publishedAt": "2026-12-15T12:28:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-fixes-347-vulnerabilities-including-chrome-e",
      "article-7af6a581",
      "7af6a581",
      "apple-fixes-347-vulnerabilities-including-chrome-e-2e569b",
      "apple-fixes-347-vulnerabilities-including-chrome-exploit"
    ]
  },
  {
    "slug": "apple-fixes-password-capture-flaw-in-iphone-update-9b10c998",
    "title": "Apple Fixes Password-Capture Flaw in iPhone Update",
    "summary": "Apple’s latest iPhone update addresses more than 100 flaws, including a vulnerability that could allow an application to capture passwords typed into other apps. The flaw arises from insufficient isolation between input fields, enabling malicious apps to intercept keystrokes and exfiltrate credentials. Users should install the iOS 17.5 update immediately to eliminate the credential-capture risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/apple-fixes-flaw-that-could-expose-passwords-as-you-type",
    "publishedAt": "2026-12-15T12:21:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-fixes-password-capture-flaw-in-iphone-update",
      "article-9b10c998",
      "9b10c998",
      "apple-fixes-password-capture-flaw-in-iphone-update-7584fa"
    ]
  },
  {
    "slug": "ai-recovers-typing-from-audio-7005e1e5",
    "title": "AI Recovers Typing from Audio",
    "summary": "Researchers showed GPT Astra 6.3 can reconstruct keystrokes from a video, proving typing patterns are recoverable from audio cues. The method exploits subtle acoustic signatures of key presses, allowing passive eavesdroppers to capture sensitive input without device access. No vendor patch is available; organizations should enforce secure audio handling, restrict recording permissions, and monitor for anomalous audio capture.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/ai-recovers-typing-from-audio.html",
    "publishedAt": "2026-12-15T12:03:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-recovers-typing-from-audio",
      "article-7005e1e5",
      "7005e1e5",
      "ai-recovers-typing-from-audio-647c54"
    ]
  },
  {
    "slug": "siemens-comos-buffer-overflow-vulnerability-expose-455f1768",
    "title": "Siemens COMOS Buffer Overflow Vulnerability Exposed",
    "summary": "Siemens COMOS suffers heap-based buffer overflows in PDFium, enabling attackers to run arbitrary code by tricking users into opening crafted PDFs. CVE-2026-2648, with a CVSS score of 8.8, permits unauthenticated remote code execution, threatening industrial control systems. Siemens released an updated COMOS version; apply the patch or upgrade immediately to eliminate the flaw.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-07",
    "publishedAt": "2026-12-15T12:00:00.000Z",
    "cves": [
      "CVE-2026-2648"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-comos-buffer-overflow-vulnerability-expose",
      "article-455f1768",
      "455f1768",
      "siemens-comos-buffer-overflow-vulnerability-expose-418f15",
      "siemens-comos-buffer-overflow-vulnerability-exposed"
    ]
  },
  {
    "slug": "schneider-ples-credential-exposure-vulnerability-347c4373",
    "title": "Schneider PLES Credential Exposure Vulnerability",
    "summary": "Schneider Electric’s PowerLogic Engineering Suite contains insufficiently protected credentials, allowing attackers to gain unauthorized access or modify application data. The flaw, rated CVSS 7.3, exposes sensitive configuration information in critical manufacturing and energy sectors worldwide. Schneider recommends applying the provided remediations or upgrading to the latest PLES version to secure credentials.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-05",
    "publishedAt": "2026-12-15T12:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "schneider-ples-credential-exposure-vulnerability",
      "article-347c4373",
      "347c4373",
      "schneider-ples-credential-exposure-vulnerability-418f15"
    ]
  },
  {
    "slug": "siemens-polarion-vulnerabilities-cve-2026-33859-2a99baaa",
    "title": "Siemens Polarion Vulnerabilities CVE-2026-33859",
    "summary": "Siemens Polarion V2506 contains several critical flaws (CVE-2026-33859) that enable data extraction, denial of service, and arbitrary code execution. The issues include resource exhaustion, SSRF, sensitive data exposure, and path traversal, with a vendor-assigned CVSS score of 8.8. Siemens has released Polarion V2506.4; users should upgrade immediately to mitigate the vulnerabilities.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-08",
    "publishedAt": "2026-12-15T12:00:00.000Z",
    "cves": [
      "CVE-2026-33859"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-polarion-vulnerabilities-cve-2026-33859",
      "article-2a99baaa",
      "2a99baaa",
      "siemens-polarion-vulnerabilities-cve-2026-33859-418f15"
    ]
  },
  {
    "slug": "cisa-adds-two-known-exploited-vulnerabilities-to-c-d99df4a6",
    "title": "CISA Adds Two Known Exploited Vulnerabilities to Catalog",
    "summary": "CISA has added two new vulnerabilities to its Known Exploited Vulnerabilities (KEV) Catalog , based on evidence of active exploitation. CVE-2026-123903 Broadcom VMware vCenter Server Improper Authentication Vulnerability CVE-2026-142119 ONLYOFFICE Workspace Insufficient Verification of Data Authenticity Vulnerability These types of vulnerabilities are a frequent attack vector for malicious cyber actors and pose significant risks to the federal enterprise.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/15/cisa-adds-two-known-exploited-vulnerabilities-catalog",
    "publishedAt": "2026-12-15T12:00:00.000Z",
    "cves": [
      "CVE-2026-123903",
      "CVE-2026-142119"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-two-known-exploited-vulnerabilities-to-c",
      "article-d99df4a6",
      "d99df4a6",
      "cisa-adds-two-known-exploited-vulnerabilities-to-c-4bcad6",
      "cisa-adds-two-known-exploited-vulnerabilities-to-catalog"
    ]
  },
  {
    "slug": "mitsubishi-gx-works3-auth-bypass-vulnerability-cve-d871951c",
    "title": "Mitsubishi GX Works3 Auth Bypass Vulnerability CVE-2026-128787",
    "summary": "A local authentication bypass flaw in Mitsubishi Electric GX Works3’s Block Password function lets attackers open protected project files. CVE-2026-128787 carries a CVSS 8.8 score, enabling tampering, deletion, or destruction of control program data. All GX Works3 releases are affected; users should apply the vendor patch or disable Block Password to mitigate risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-02",
    "publishedAt": "2026-12-15T12:00:00.000Z",
    "cves": [
      "CVE-2026-128787"
    ],
    "additionalSources": [],
    "aliases": [
      "mitsubishi-gx-works3-auth-bypass-vulnerability-cve",
      "article-d871951c",
      "d871951c",
      "mitsubishi-gx-works3-auth-bypass-vulnerability-cve-418f15",
      "mitsubishi-gx-works3-auth-bypass-vulnerability-cve-2026-1287"
    ]
  },
  {
    "slug": "siemens-wibu-codemeter-runtime-vulnerabilities-fix-70a5a2d4",
    "title": "Siemens WIBU CodeMeter Runtime Vulnerabilities Fixed",
    "summary": "Siemens WIBU CodeMeter Runtime in several Siemens industrial products has multiple vulnerabilities, including CVE-2026-81572 through CVE-2026-81576. These flaws affect SIMATIC PCS neo and WinCC OA versions, potentially allowing remote attackers to exploit the runtime, though no active exploitation has been reported. Siemens recommends updating to the latest runtime releases; the patches are available via the vendor’s support portal.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-17",
    "publishedAt": "2026-12-15T12:00:00.000Z",
    "cves": [
      "CVE-2026-81572",
      "CVE-2026-81576"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-wibu-codemeter-runtime-vulnerabilities-fix",
      "article-70a5a2d4",
      "70a5a2d4",
      "siemens-wibu-codemeter-runtime-vulnerabilities-fix-418f15",
      "siemens-wibu-codemeter-runtime-vulnerabilities-fixed"
    ]
  },
  {
    "slug": "siemens-sentron-data-manager-cve-2026-98432-exploi-bf905391",
    "title": "Siemens SENTRON Data Manager CVE-2026-98432 Exploit Risk",
    "summary": "Siemens SENTRON 7KT PAC1261 Data Manager is vulnerable to CVE-2026-98432, a use-after-free in the Linux kernel’s IPv4 TCP handling. The flaw, with a CVSS v3 score of 9.8, permits unauthenticated remote attackers to corrupt memory, cause denial of service, or potentially execute arbitrary code. Siemens is preparing fixes and recommends applying available mitigations for affected versions until patches are released.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-11",
    "publishedAt": "2026-12-15T12:00:00.000Z",
    "cves": [
      "CVE-2026-98432"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-sentron-data-manager-cve-2026-98432-exploi",
      "article-bf905391",
      "bf905391",
      "siemens-sentron-data-manager-cve-2026-98432-exploi-418f15",
      "siemens-sentron-data-manager-cve-2026-98432-exploit-risk"
    ]
  },
  {
    "slug": "schneider-electric-plc-vulnerability-cve-2026-1271-09776127",
    "title": "Schneider Electric PLC Vulnerability CVE-2026-127148",
    "summary": "Schneider Electric products, including Modicon, PacDrive, and EcoStruxure Microgrid, are affected by CVE-2026-127148, a flaw in the CODESYS Control runtime. The vulnerability allows unauthenticated remote code execution, potentially disrupting operations and compromising system integrity, and is classified as critical by the vendor.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-349-04",
    "publishedAt": "2026-12-15T12:00:00.000Z",
    "cves": [
      "CVE-2026-127148"
    ],
    "additionalSources": [],
    "aliases": [
      "schneider-electric-plc-vulnerability-cve-2026-1271",
      "article-09776127",
      "09776127",
      "schneider-electric-plc-vulnerability-cve-2026-1271-418f15",
      "schneider-electric-plc-vulnerability-cve-2026-127148"
    ]
  },
  {
    "slug": "hostile-harbor-phishing-kit-takes-over-microsoft-3-994e0c42",
    "title": "Hostile Harbor Phishing Kit Takes Over Microsoft 365 Accounts in as Little as 18 Seconds",
    "summary": "Hostile Harbor, a phishing kit targeting Microsoft 365, can register an attacker-controlled authenticator in as little as 18 seconds after its first successful sign-in. The timing starts when the kit gains access, not when the victim opens the phishing email.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hostile-harbor-phishing-kit/",
    "publishedAt": "2026-12-15T11:44:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hostile-harbor-phishing-kit-takes-over-microsoft-3",
      "article-994e0c42",
      "994e0c42",
      "hostile-harbor-phishing-kit-takes-over-microsoft-3-421b13",
      "hostile-harbor-phishing-kit-takes-over-microsoft-365-account"
    ]
  },
  {
    "slug": "chrome-dev-161-released-for-android-7dbe795a",
    "title": "Chrome Dev 161 Released for Android",
    "summary": "Google released Chrome Dev 161 for Android, adding new features and bug fixes. The update incorporates multiple platform enhancements and bug fixes, with no security impact reported, and references new Chromium blog posts. Users should install the update via Google Play to benefit from the improvements; no additional action required.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-dev-for-android-update_01792384643.html",
    "publishedAt": "2026-12-15T11:43:32.411Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-dev-161-released-for-android",
      "article-7dbe795a",
      "7dbe795a",
      "chrome-dev-161-released-for-android-2ff069"
    ]
  },
  {
    "slug": "openai-launches-voice-controlled-desktop-interface-bf314cce",
    "title": "OpenAI Launches Voice-Controlled Desktop Interface",
    "summary": "OpenAI launches Skydive, a voice-driven interface that converts spoken or typed commands into real-time desktop actions. The feature uses ChatGPT’s API to parse input and execute system calls, enabling hands-free control without extra hardware. Users activate Skydive via a desktop icon, Dock shortcut, or keyboard trigger, and can disable it by closing the app or revoking permissions.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/openai-skydive-chatgpt-feature/",
    "publishedAt": "2026-12-15T11:41:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openai-launches-voice-controlled-desktop-interface",
      "article-bf314cce",
      "bf314cce",
      "openai-launches-voice-controlled-desktop-interface-7318fe"
    ]
  },
  {
    "slug": "akira-ransomware-disrupted-suspect-arrested-41794d42",
    "title": "Akira Ransomware Disrupted, Suspect Arrested",
    "summary": "Investigators disrupted Akira ransomware operations, arresting a suspect in Romania and seizing over 300 servers and domains. The disruption halted the botnet’s command-and-control infrastructure, preventing further distribution of the Akira ransomware payload and recovering more than $3.2 million in ransom proceeds.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/akira-ransomware-disrupted-bulletproof-hosting-provider-arrested/",
    "publishedAt": "2026-12-15T11:29:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "akira-ransomware-disrupted-suspect-arrested",
      "article-41794d42",
      "41794d42",
      "akira-ransomware-disrupted-suspect-arrested-661b6f"
    ]
  },
  {
    "slug": "woolworths-suffers-180m-sales-loss-from-cyberattac-6b77ca33",
    "title": "Woolworths Suffers $180M Sales Loss from Cyberattack",
    "summary": "Australian retailer Woolworths faced a cyberattack that shut down its online store, causing $180 million in sales loss. The outage lasted several days, disrupting e-commerce operations and customer service, though no data breach was confirmed. Woolworths has deployed incident response teams and is collaborating with law enforcement to investigate and restore services.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/woolworths-reports-180-million-sales-loss-after-cyberattacks/",
    "publishedAt": "2026-12-15T11:14:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "woolworths-suffers-180m-sales-loss-from-cyberattac",
      "article-6b77ca33",
      "6b77ca33",
      "woolworths-suffers-180m-sales-loss-from-cyberattac-1d847a",
      "woolworths-suffers-180m-sales-loss-from-cyberattack"
    ]
  },
  {
    "slug": "red-hat-releases-moderate-gawk-security-update-2adbddce",
    "title": "Red Hat Releases Moderate gawk Security Update",
    "summary": "Red Hat issued a gawk update for Enterprise Linux 9.2 SAP solutions, addressing a moderate-severity vulnerability that could affect script parsing and execution. The flaw stems from improper handling of user-supplied input, potentially allowing attackers to execute arbitrary code within privileged contexts. Customers should apply the RHSA-2026:114430 update immediately to mitigate the risk of privilege escalation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114430",
    "publishedAt": "2026-12-15T11:09:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-moderate-gawk-security-update",
      "article-2adbddce",
      "2adbddce",
      "red-hat-releases-moderate-gawk-security-update-2ef066"
    ]
  },
  {
    "slug": "rhsa-2026-114424-critical-kpatch-patch-4-18-0-477-0ce19d9b",
    "title": "RHSA-2026:114424: Critical: kpatch-patch-4_18_0-477_107_1, kpatch-patch-4_18_0-477_120_1, kpatch-patch-4_18_0-477_130_1, kpatch-patch-4_18_0-477_143_1, kpatch-patch-4_18_0-477_161_1, and kpatch-patch-4_18_0-477_181_1 security update",
    "summary": "An update for kpatch-patch-4_18_0-477_107_1, kpatch-patch-4_18_0-477_120_1, kpatch-patch-4_18_0-477_130_1, kpatch-patch-4_18_0-477_143_1, kpatch-patch-4_18_0-477_161_1, and kpatch-patch-4_18_0-477_181_1 is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114424",
    "publishedAt": "2026-12-15T11:06:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-114424-critical-kpatch-patch-4-18-0-477",
      "article-0ce19d9b",
      "0ce19d9b",
      "rhsa-2026-114424-critical-kpatch-patch-4-18-0-477-2ef066",
      "rhsa-2026-114424-critical-kpatch-patch-4-18-0-477-107-1-kpat"
    ]
  },
  {
    "slug": "red-hat-issues-moderate-gawk-update-for-rhel-9-6-2c0b5326",
    "title": "Red Hat Issues Moderate gawk Update for RHEL 9.6",
    "summary": "Red Hat released a moderate-impact update for the gawk utility on Red Hat Enterprise Linux 9.6 Extended Update Support. The update addresses one or more vulnerabilities with a CVSS base score listed in the CVE references, but no active exploitation has been reported. Administrators should apply the RHSA-2026:115022 patch to mitigate the identified weaknesses and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115022",
    "publishedAt": "2026-12-15T11:05:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-moderate-gawk-update-for-rhel-9-6",
      "article-2c0b5326",
      "2c0b5326",
      "red-hat-issues-moderate-gawk-update-for-rhel-9-6-2ef0cb"
    ]
  },
  {
    "slug": "red-hat-issues-moderate-gawk-update-for-rhel-9-4-s-96d7fd66",
    "title": "Red Hat Issues Moderate gawk Update for RHEL 9.4 SAP",
    "summary": "Red Hat released a moderate-impact update for the gawk utility on Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. The patch addresses vulnerabilities with CVSS base scores listed in the CVE references, though no active exploitation has been reported. Administrators should apply the RHSA-2026:114416 update to mitigate the identified weaknesses and preserve system security.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114416",
    "publishedAt": "2026-12-15T11:03:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-moderate-gawk-update-for-rhel-9-4-s",
      "article-96d7fd66",
      "96d7fd66",
      "red-hat-issues-moderate-gawk-update-for-rhel-9-4-s-2ef066",
      "red-hat-issues-moderate-gawk-update-for-rhel-9-4-sap"
    ]
  },
  {
    "slug": "citizen-developers-need-credential-guardrails-8ff0e0eb",
    "title": "Citizen Developers Need Credential Guardrails",
    "summary": "Citizen developers using AI assistants copy keys into code, logs, and transcripts, raising credential exposure during rapid app builds. Lack of guardrails makes credential rotation slow and risky, while capturing credentials as typed can prevent costly cleanup after leaks. Teams should enforce real-time credential capture, strict access controls, and automated rotation to mitigate citizen-developer risks.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/citizen-developer-security-why-every.html",
    "publishedAt": "2026-12-15T11:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "citizen-developers-need-credential-guardrails",
      "article-8ff0e0eb",
      "8ff0e0eb",
      "citizen-developers-need-credential-guardrails-56ad45"
    ]
  },
  {
    "slug": "rhsa-2026-112666-critical-kpatch-patch-5-14-0-570-a1af1440",
    "title": "RHSA-2026:112666: Critical: kpatch-patch-5_14_0-570_116_1, kpatch-patch-5_14_0-570_135_1, kpatch-patch-5_14_0-570_159_1, kpatch-patch-5_14_0-570_66_1, and kpatch-patch-5_14_0-570_94_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-570_116_1, kpatch-patch-5_14_0-570_135_1, kpatch-patch-5_14_0-570_159_1, kpatch-patch-5_14_0-570_66_1, and kpatch-patch-5_14_0-570_94_1 is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:112666",
    "publishedAt": "2026-12-15T10:54:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-112666-critical-kpatch-patch-5-14-0-570",
      "article-a1af1440",
      "a1af1440",
      "rhsa-2026-112666-critical-kpatch-patch-5-14-0-570-2eef85",
      "rhsa-2026-112666-critical-kpatch-patch-5-14-0-570-116-1-kpat"
    ]
  },
  {
    "slug": "rhsa-2026-115025-important-nodejs22-security-updat-7d623542",
    "title": "RHSA-2026:115025: Important: nodejs22 security update",
    "summary": "An update for nodejs22 is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115025",
    "publishedAt": "2026-12-15T10:51:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115025-important-nodejs22-security-updat",
      "article-7d623542",
      "7d623542",
      "rhsa-2026-115025-important-nodejs22-security-updat-2ef0cb",
      "rhsa-2026-115025-important-nodejs22-security-update"
    ]
  },
  {
    "slug": "malware-found-in-mailbird-windows-installers-bddbb5a1",
    "title": "Malware Found in Mailbird Windows Installers",
    "summary": "Mailbird Next 4.38.2 Windows installers and in-app updates were found to contain malicious code enabling remote access. Modified binaries were distributed under the same version number, allowing attackers to bypass authentication and execute code. Users should verify installer integrity, avoid untrusted sources, and apply the official patch or reinstall from the vendor’s secure channel.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/mailbird-next-windows-4-38-2-malware/",
    "publishedAt": "2026-12-15T10:38:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "malware-found-in-mailbird-windows-installers",
      "article-bddbb5a1",
      "bddbb5a1",
      "malware-found-in-mailbird-windows-installers-3e28cd"
    ]
  },
  {
    "slug": "eve-online-data-leak-reveals-players-real-names-fde68114",
    "title": "EVE Online Data Leak Reveals Players’ Real Names",
    "summary": "A breach of EVE Online’s player database exposed personal identifiers, linking characters to users’ emails, real names, and birth dates. The compromise stemmed from weak access controls and unencrypted personal data, enabling attackers to harvest sensitive information without authentication. Game operators should enforce stricter access policies, encrypt personal data at rest, and notify affected players per data-breach regulations.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/privacy/2026/12/eve-online-breach-exposes-players-real-names",
    "publishedAt": "2026-12-15T10:32:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "eve-online-data-leak-reveals-players-real-names",
      "article-fde68114",
      "fde68114",
      "eve-online-data-leak-reveals-players-real-names-6dc48c"
    ]
  },
  {
    "slug": "ubuntu-perl-cves-enable-dos-and-host-redirection-689679c2",
    "title": "Ubuntu Perl CVEs Enable DoS and Host Redirection",
    "summary": "Ubuntu’s Perl interpreter has three CVEs-CVE-2025-15649, CVE-2026-40558, and a YAML parsing flaw-allowing denial-of-service or arbitrary host connections via crafted ZIP, FTP, or YAML files. Attackers can trigger resource exhaustion or redirect clients to malicious servers, disrupting services without authentication. Ubuntu released updates for 26.04 LTS; users should apply the patches to mitigate the flaws.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9806-1",
    "publishedAt": "2026-12-15T10:09:02.000Z",
    "cves": [
      "CVE-2025-15649",
      "CVE-2026-40558"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-perl-cves-enable-dos-and-host-redirection",
      "article-689679c2",
      "689679c2",
      "ubuntu-perl-cves-enable-dos-and-host-redirection-7e18e9"
    ]
  },
  {
    "slug": "apple-27-3-updates-expand-siri-ai-personal-data-ac-c71075b5",
    "title": "Apple 27.3 Updates Expand Siri AI Personal Data Access",
    "summary": "Apple’s 27.3 update extends Siri’s ability to access personal data across apps like Calendar, Messages, Mail, Safari, Photos. It also adds device-security options and patches flaws that could let malicious apps bypass privacy restrictions to read sensitive data. Install the 27.3 update and audit app permissions to maintain privacy controls.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/apple-27-3-software-updates/",
    "publishedAt": "2026-12-15T10:06:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-27-3-updates-expand-siri-ai-personal-data-ac",
      "article-c71075b5",
      "c71075b5",
      "apple-27-3-updates-expand-siri-ai-personal-data-ac-788d8b",
      "apple-27-3-updates-expand-siri-ai-personal-data-access"
    ]
  },
  {
    "slug": "microsoft-alerts-on-tpm-free-pcs-performance-issue-5d81f322",
    "title": "Microsoft Alerts on TPM-Free PCs Performance Issues",
    "summary": "Microsoft warned that PCs lacking a Trusted Platform Module (TPM) 2.0 may experience freezes and performance degradation after installing the 2026 security updates. The issue stems from the updates’ reliance on TPM-based cryptographic functions, causing resource contention on systems without the hardware module. Microsoft recommends installing TPM 2.0 firmware or applying the forthcoming hotpatch to mitigate freezes and restore stability.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-of-performance-issues-after-november-windows-updates/",
    "publishedAt": "2026-12-15T09:54:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-alerts-on-tpm-free-pcs-performance-issue",
      "article-5d81f322",
      "5d81f322",
      "microsoft-alerts-on-tpm-free-pcs-performance-issue-1f875a",
      "microsoft-alerts-on-tpm-free-pcs-performance-issues"
    ]
  },
  {
    "slug": "critical-aws-ai-application-flaws-could-let-hacker-b18e37a0",
    "title": "Critical AWS AI Application Flaws Could Let Hackers Gain Admin Access and Steal Cloud Data",
    "summary": "Amazon Web Services disclosed three security flaws in its open-source AWS Defect Detection Application on December 14, 2026. Two critical flaws could let authenticated users gain administrator access to the Edge CV Portal or access and modify unauthorized Amazon S3 files.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/aws-ai-application-flaws/",
    "publishedAt": "2026-12-15T09:17:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "critical-aws-ai-application-flaws-could-let-hacker",
      "article-b18e37a0",
      "b18e37a0",
      "critical-aws-ai-application-flaws-could-let-hacker-5f25e1",
      "critical-aws-ai-application-flaws-could-let-hackers-gain-adm"
    ]
  },
  {
    "slug": "hackers-compromise-official-mailbird-installers-an-1463e50b",
    "title": "Hackers Compromise Official Mailbird Installers and Updates to Spread Malware on Windows PCs",
    "summary": "Mailbird says hackers tampered with some official installers and in-app updates for its Mailbird Next email client, spreading malware that could give attackers access to Windows PCs. The software supply chain attack affected a limited number of users who installed or updated to version 4.38.2 on 64-bit Windows.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/mailbird-installers-compromised/",
    "publishedAt": "2026-12-15T09:15:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-compromise-official-mailbird-installers-an",
      "article-1463e50b",
      "1463e50b",
      "hackers-compromise-official-mailbird-installers-an-431b54",
      "hackers-compromise-official-mailbird-installers-and-updates-"
    ]
  },
  {
    "slug": "modsecurity-flaws-leak-secrets-and-crash-apache-se-9e1e64aa",
    "title": "ModSecurity Flaws Leak Secrets and Crash Apache Servers",
    "summary": "Researchers identified critical ModSecurity vulnerabilities that allow attackers to leak server secrets or crash Apache worker processes without authentication. The most severe flaw, rated 9.1 CVSS, targets the mod_security2 module and can be exploited even when administrators use the recommended configuration. Security teams should apply the latest ModSecurity patch and verify configuration settings to prevent data exposure and service disruption.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/modsecurity-vulnerabilities-patched/",
    "publishedAt": "2026-12-15T09:14:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "modsecurity-flaws-leak-secrets-and-crash-apache-se",
      "article-9e1e64aa",
      "9e1e64aa",
      "modsecurity-flaws-leak-secrets-and-crash-apache-se-4f21bc",
      "modsecurity-flaws-leak-secrets-and-crash-apache-servers"
    ]
  },
  {
    "slug": "hackers-automate-nemesiis-exploitation-with-self-s-0e0d33e8",
    "title": "Hackers Automate NemesIIS Exploitation with Self-Spreading Malware",
    "summary": "Attackers now automate the exploitation of Microsoft IIS and ASP.NET systems by deploying self-spreading malware that targets the critical NemesIIS vulnerability CVE-2026-142748. The worm scans networks, identifies vulnerable servers, and leverages the CVSS 9.8 flaw to execute arbitrary code without authentication. Microsoft has issued an out-of-band patch; administrators should apply it immediately and disable unused IIS services to stop propagation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-automate-nemesiis-exploitation-with-self-spreading-malware/",
    "publishedAt": "2026-12-15T08:55:30.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "hackers-automate-nemesiis-exploitation-with-self-s",
      "article-0e0d33e8",
      "0e0d33e8",
      "hackers-automate-nemesiis-exploitation-with-self-s-644e16",
      "hackers-automate-nemesiis-exploitation-with-self-spreading-m"
    ]
  },
  {
    "slug": "microsoft-releases-hotpatch-for-windows-startup-fa-7ad3e0ca",
    "title": "Microsoft Releases Hotpatch for Windows Startup Failures",
    "summary": "Microsoft issued an emergency hotpatch to fix Windows startup failures on devices that had installed KB5135659, KB5143587, or KB5143900 December 2026 updates. The issue was caused by a corrupted system registry entry that prevented the boot loader from loading critical services. Users should apply the hotpatch immediately or roll back the problematic updates to restore normal boot behavior.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-releases-out-of-band-hotpatch-to-fix-windows-startup-issues/",
    "publishedAt": "2026-12-15T08:47:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-releases-hotpatch-for-windows-startup-fa",
      "article-7ad3e0ca",
      "7ad3e0ca",
      "microsoft-releases-hotpatch-for-windows-startup-fa-4b0844",
      "microsoft-releases-hotpatch-for-windows-startup-failures"
    ]
  },
  {
    "slug": "malicious-firefox-extensions-steal-corporate-banki-97041d89",
    "title": "Malicious Firefox Extensions Steal Corporate Banking Credentials",
    "summary": "A set of 19 malicious Firefox add-ons, posing as diagnostic tools, targets Banco do Brasil corporate banking customers. Once installed, the extensions harvest banking credentials, session cookies, and one-time codes, exploiting the add-on vector; no CVE is cited but the flaw enables credential theft. Security teams should block the add-ons via the official store and enforce extension whitelisting.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/19-malicious-firefox-extensions-target.html",
    "publishedAt": "2026-12-15T08:46:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "malicious-firefox-extensions-steal-corporate-banki",
      "article-97041d89",
      "97041d89",
      "malicious-firefox-extensions-steal-corporate-banki-41bbef",
      "malicious-firefox-extensions-steal-corporate-banking-credent"
    ]
  },
  {
    "slug": "australian-police-legal-aid-tafe-breach-exposes-1-0cadafa8",
    "title": "Australian Police, Legal Aid, TAFE Breach Exposes 1,600 Identities",
    "summary": "A cyberattack compromised NSW Police, Legal Aid NSW, and TAFE NSW, exposing email addresses and user IDs of about 1,600 students and staff. The breach involved unauthorized access to internal email systems, with no credential theft reported, underscoring weak perimeter controls and lack of MFA. Security teams should review access logs, enforce MFA, and apply timely patches to exposed services.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cyberattacks-hit-australian-police/",
    "publishedAt": "2026-12-15T08:46:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "australian-police-legal-aid-tafe-breach-exposes-1",
      "article-0cadafa8",
      "0cadafa8",
      "australian-police-legal-aid-tafe-breach-exposes-1-2b9f2d",
      "australian-police-legal-aid-tafe-breach-exposes-1-600-identi"
    ]
  },
  {
    "slug": "deutz-serdia-update-channel-hijacked-for-password-20cad198",
    "title": "DEUTZ SerDia Update Channel Hijacked for Password Theft",
    "summary": "Attackers hijacked the software update channel for DEUTZ SerDia, an engine diagnostic tool, to deliver password-stealing malware to over 1,000 Windows devices. The flaw replaced legitimate update binaries with malicious payloads, enabling credential theft without user interaction and silently propagating across enterprises. Security teams should verify update signatures, enforce integrity checks, and block the compromised server to stop further infections.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-hackers-hijack-software-updates/",
    "publishedAt": "2026-12-15T08:21:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "deutz-serdia-update-channel-hijacked-for-password",
      "article-20cad198",
      "20cad198",
      "deutz-serdia-update-channel-hijacked-for-password-2a0c93",
      "deutz-serdia-update-channel-hijacked-for-password-theft"
    ]
  },
  {
    "slug": "israel-conscripts-young-hackers-into-idf-30dd8dd9",
    "title": "Israel Conscripts Young Hackers into IDF",
    "summary": "Israeli youths are conscripted into the IDF for 32 months, creating a pipeline of technically skilled individuals. Alon Noy served about 150 months, illustrating the program’s long-term commitment and depth of training. The IDF’s structured training fosters advanced hacking skills, raising concerns about potential export to adversarial actors and the proliferation of these capabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/hacker-conversations-alon-noy-growing-generations-of-hackers-for-israel/",
    "publishedAt": "2026-12-15T07:56:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "israel-conscripts-young-hackers-into-idf",
      "article-30dd8dd9",
      "30dd8dd9",
      "israel-conscripts-young-hackers-into-idf-5ec6fa"
    ]
  },
  {
    "slug": "apple-releases-ios-27-3-patch-for-100-security-fla-dd8d52c7",
    "title": "Apple Releases iOS 27.3 Patch for 100+ Security Flaws",
    "summary": "Apple released iOS 27.3 and iPadOS 27.3, fixing more than 100 security flaws that could allow apps to read sensitive data, record keystrokes, or gain root access. The update also addresses vulnerabilities that could crash apps or expose data, mitigating multiple potential exploitation paths. Users should install the latest OS version to ensure protection against these vulnerabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/apple-ios-27-3-fixes-100-security-flaws/",
    "publishedAt": "2026-12-15T07:48:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-ios-27-3-patch-for-100-security-fla",
      "article-dd8d52c7",
      "dd8d52c7",
      "apple-releases-ios-27-3-patch-for-100-security-fla-496e62",
      "apple-releases-ios-27-3-patch-for-100-security-flaws"
    ]
  },
  {
    "slug": "fig-promotes-secops-as-code-standard-591eac35",
    "title": "Fig Promotes SecOps-as-Code Standard",
    "summary": "Fig proposes treating security operations as code, arguing infrastructure reliability is the key metric for investment returns. The company outlines a framework that integrates detection platforms, data pipelines, and toolchains into version-controlled repositories, enabling automated testing and continuous validation. Security teams should adopt 'SecOps-as-Code' to reduce misconfigurations, accelerate incident response, and align operational practices with engineering best practices.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/fig-security-secops-as-code/",
    "publishedAt": "2026-12-15T07:42:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fig-promotes-secops-as-code-standard",
      "article-591eac35",
      "591eac35",
      "fig-promotes-secops-as-code-standard-57126f"
    ]
  },
  {
    "slug": "rhsa-2026-114365-important-expat-security-update-84be576e",
    "title": "RHSA-2026:114365: Important: expat security update",
    "summary": "An update for expat is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114365",
    "publishedAt": "2026-12-15T07:39:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-114365-important-expat-security-update",
      "article-84be576e",
      "84be576e",
      "rhsa-2026-114365-important-expat-security-update-2ef062"
    ]
  },
  {
    "slug": "microsoft-s-msrc-vp-admits-he-didn-t-see-this-year-4472b03a",
    "title": "Microsoft’s MSRC VP admits he didn’t see this year’s vulnerability surge coming",
    "summary": "In this Help Net Security interview, Tom Gallagher, VP of Engineering at Microsoft Security Response Center (MSRC), talks about scaling vulnerability response as report volumes climb. He explains why a high CVE count doesn’t mean more update packages to install, how Microsoft awards bounties when several researchers find the same flaw, and what small IT teams should do before the next Patch Tuesday.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/tom-gallagher-microsoft-scaling-vulnerability-response/",
    "publishedAt": "2026-12-15T07:30:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-s-msrc-vp-admits-he-didn-t-see-this-year",
      "article-4472b03a",
      "4472b03a",
      "microsoft-s-msrc-vp-admits-he-didn-t-see-this-year-13ff9c",
      "microsoft-s-msrc-vp-admits-he-didn-t-see-this-year-s-vulnera"
    ]
  },
  {
    "slug": "barnes-noble-exposes-customer-data-after-provider-4d4143f6",
    "title": "Barnes & Noble Exposes Customer Data After Provider Breach",
    "summary": "Barnes & Noble customers were exposed when hackers breached a third-party service provider linked to the retailer. The breach involved unauthorized access to the provider's systems, leading to exposure of customer names, addresses, and payment details. Barnes & Noble advised affected customers to monitor accounts, change passwords, and offered credit-monitoring services; the provider is implementing additional security controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/barnes-and-noble-discloses-data-breach-exposing-customer-info/",
    "publishedAt": "2026-12-15T07:29:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "barnes-noble-exposes-customer-data-after-provider",
      "article-4d4143f6",
      "4d4143f6",
      "barnes-noble-exposes-customer-data-after-provider-24b72c",
      "barnes-noble-exposes-customer-data-after-provider-breach"
    ]
  },
  {
    "slug": "soar-tools-pricing-and-value-ranked-2027-ecce24d5",
    "title": "SOAR Tools Pricing and Value Ranked 2027",
    "summary": "SOAR pricing is opaque, vendors charge by action volume, user count, integrations, or subscription. The article compares ten 2027 SOAR tools, assessing cost models, feature depth, and scalability for teams. It demonstrates that a cheap platform for a small team can become costly when automation volume scales, urging pricing alignment.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-soar-tools-compared-on-pricing-and-value-in-2027-power-rankings/",
    "publishedAt": "2026-12-15T07:05:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "soar-tools-pricing-and-value-ranked-2027",
      "article-ecce24d5",
      "ecce24d5",
      "soar-tools-pricing-and-value-ranked-2027-a02c40"
    ]
  },
  {
    "slug": "microsoft-sentinel-alternatives-ranked-for-2027-e3afc242",
    "title": "Microsoft Sentinel Alternatives Ranked for 2027",
    "summary": "Microsoft Sentinel, a cloud-native SIEM platform, is not universally adopted, prompting security teams to evaluate alternatives. Factors driving the search include vendor lock-in, escalating consumption pricing, lack of no-code automation, and the need for independent SOAR capabilities. The article ranks ten leading alternatives for 2027, offering a comparative view of features, pricing models, and integration depth.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/10-leading-microsoft-sentinel-alternatives-for-2027-power-rankings/",
    "publishedAt": "2026-12-15T07:01:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-sentinel-alternatives-ranked-for-2027",
      "article-e3afc242",
      "e3afc242",
      "microsoft-sentinel-alternatives-ranked-for-2027-2ce80f"
    ]
  },
  {
    "slug": "open-source-security-requires-rapid-updates-96f3f3eb",
    "title": "Open-Source Security Requires Rapid Updates",
    "summary": "Nearly 85% of enterprise software is open source, placing most risk outside an organization’s direct control. Recent advances in AI enable rapid scanning of open-source projects, uncovering multiple vulnerabilities, including chained impacts, in a fraction of the time compared to traditional methods. Security teams must integrate AI-driven vulnerability discovery into their supply-chain processes and apply patches promptly to mitigate exposure.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/rapidfort-fixing-open-source-vulnerabilities/",
    "publishedAt": "2026-12-15T07:00:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "open-source-security-requires-rapid-updates",
      "article-96f3f3eb",
      "96f3f3eb",
      "open-source-security-requires-rapid-updates-42109a"
    ]
  },
  {
    "slug": "cert-eu-releases-vigilo-ai-pentest-tool-44daef22",
    "title": "CERT-EU Releases Vigilo AI Pentest Tool",
    "summary": "CERT-EU unveiled Vigilo, an open-source AI agent framework that performs automated penetration testing on applications. In white-box mode, the agents analyze source code, confirm bugs against a running instance, and generate fix suggestions, while black-box mode relies on runtime interaction. Users receive a comprehensive report detailing each proven vulnerability, enabling teams to prioritize remediation and improve application security posture.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/vigilo-open-source-ai-penetration-testing/",
    "publishedAt": "2026-12-15T06:30:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cert-eu-releases-vigilo-ai-pentest-tool",
      "article-44daef22",
      "44daef22",
      "cert-eu-releases-vigilo-ai-pentest-tool-483dc1"
    ]
  },
  {
    "slug": "cybersecurity-workforce-study-links-staffing-cuts-086cc781",
    "title": "Cybersecurity Workforce Study Links Staffing Cuts to Breach Risk",
    "summary": "The study surveyed 17,332 professionals worldwide, finding that nearly a third expect budget cuts and hiring restrictions over the next year. 71% believe staffing cuts raise breach risk, while 75% say organizations should be held accountable if a breach follows cuts. Findings underscore the need to maintain adequate staffing to mitigate breach risk, with no technical fix cited.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/isc2-cybersecurity-job-outlook-report/",
    "publishedAt": "2026-12-15T06:00:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cybersecurity-workforce-study-links-staffing-cuts",
      "article-086cc781",
      "086cc781",
      "cybersecurity-workforce-study-links-staffing-cuts-1b70fc",
      "cybersecurity-workforce-study-links-staffing-cuts-to-breach-"
    ]
  },
  {
    "slug": "zdi-26-1268-oracle-database-xml-db-authorization-p-007579dc",
    "title": "ZDI-26-1268: Oracle Database XML DB Authorization Parsing Integer Underflow Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Oracle Database. Authentication is not required to exploit this vulnerability. The following CVEs are assigned: CVE-2026-127507.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1268/",
    "publishedAt": "2026-12-15T06:00:00.000Z",
    "cves": [
      "CVE-2026-127507"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1268-oracle-database-xml-db-authorization-p",
      "article-007579dc",
      "007579dc",
      "zdi-26-1268-oracle-database-xml-db-authorization-p-77f438",
      "zdi-26-1268-oracle-database-xml-db-authorization-parsing-int"
    ]
  },
  {
    "slug": "github-tools-embrace-ai-for-attack-and-defense-ffe8e320",
    "title": "GitHub Tools Embrace AI for Attack and Defense",
    "summary": "Hack The Box researchers reviewed 6,055 publications from 646 sources, finding supply chain compromise the most studied technique in 2026's ten months. Phishing followed, exploitation of public-facing apps grew fastest, reaching 22.8% of offensive research in October versus 8.8% earlier. Findings emphasize a shift toward AI-enabled tools that use or disrupt AI, highlighting the need for supply-chain and application security.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/hack-the-box-offensive-security-research-trends-report/",
    "publishedAt": "2026-12-15T05:30:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-tools-embrace-ai-for-attack-and-defense",
      "article-ffe8e320",
      "ffe8e320",
      "github-tools-embrace-ai-for-attack-and-defense-74f620"
    ]
  },
  {
    "slug": "current-cybersecurity-job-openings-in-germany-and-bc9143d9",
    "title": "Current Cybersecurity Job Openings in Germany and India",
    "summary": "The post lists current cybersecurity job openings in Germany and India, including roles for Cloud Security Engineer and Privileged Access Management Analyst. Positions require cloud architecture assessment, red/purple team exercises, incident response, forensic analysis, and maintaining threat detection monitoring and runbooks. Employers seek candidates with experience in threat detection, monitoring, runbook maintenance, and on-site deployment of security controls.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/15/cybersecurity-jobs-available-right-now-december-15-2026/",
    "publishedAt": "2026-12-15T05:00:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "current-cybersecurity-job-openings-in-germany-and",
      "article-bc9143d9",
      "bc9143d9",
      "current-cybersecurity-job-openings-in-germany-and-3d2f38",
      "current-cybersecurity-job-openings-in-germany-and-india"
    ]
  },
  {
    "slug": "windows-11-update-failure-error-0x800f081f-reporte-fbdf8616",
    "title": "Windows 11 Update Failure Error 0x800f081f Reported",
    "summary": "Microsoft warned that some Windows 11 PCs fail to finish the December 2026 security update, stopping at 99% with error 0x800f081f. The fault, noted in KB5135566, blocks final update installation, leaving systems potentially exposed to unpatched vulnerabilities currently. Microsoft is investigating; users should retry installations and await the forthcoming fix.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/windows-11-systems-fail-to-install-updates/",
    "publishedAt": "2026-12-15T03:08:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-11-update-failure-error-0x800f081f-reporte",
      "article-fbdf8616",
      "fbdf8616",
      "windows-11-update-failure-error-0x800f081f-reporte-482c1c",
      "windows-11-update-failure-error-0x800f081f-reported"
    ]
  },
  {
    "slug": "isc-stormcast-briefing-for-dec-15-2026-a750d57a",
    "title": "ISC Stormcast Briefing for Dec 15, 2026",
    "summary": "The SANS Internet Storm Center released its daily Stormcast briefing for Tuesday, December 15, 2026, summarizing recent cyber threat activity. The briefing covers emerging malware campaigns, phishing trends, and notable infrastructure attacks observed over the past 24 hours. Subscribers can access the full report via the ISC website and incorporate insights into threat intelligence workflows.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33624",
    "publishedAt": "2026-12-15T02:00:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-stormcast-briefing-for-dec-15-2026",
      "article-a750d57a",
      "a750d57a",
      "isc-stormcast-briefing-for-dec-15-2026-57dd85"
    ]
  },
  {
    "slug": "ubuntu-unrar-vulnerabilities-allow-arbitrary-code-6e0cc9a9",
    "title": "Ubuntu UnRAR Vulnerabilities Allow Arbitrary Code Execution",
    "summary": "Ubuntu 16.04 LTS users face UnRAR flaws that mishandle symbolic links and memory during extraction. The CVE-2017-12938, CVE-2017-12940, CVE-2017-12941, and CVE-2017-12942 flaws enable attackers to bypass directory traversal, cause denial of service, or possibly execute arbitrary code via crafted RAR archives. Canonical released updates for Ubuntu 16.04 LTS; apply patches or upgrade to newer releases to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9805-1",
    "publishedAt": "2026-12-15T00:43:04.000Z",
    "cves": [
      "CVE-2017-12938",
      "CVE-2017-12940",
      "CVE-2017-12941",
      "CVE-2017-12942"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-unrar-vulnerabilities-allow-arbitrary-code",
      "article-6e0cc9a9",
      "6e0cc9a9",
      "ubuntu-unrar-vulnerabilities-allow-arbitrary-code-7e18ec",
      "ubuntu-unrar-vulnerabilities-allow-arbitrary-code-execution"
    ]
  },
  {
    "slug": "usn-9804-1-sudo-vulnerabilities-36ca46af",
    "title": "USN-9804-1: Sudo vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS. (CVE-2015-8239) It was discovered that the Sudo log server (sudo_logsrvd) did not properly handle restarted I/O log sessions when exit logging was enabled. A remote attacker could possibly use this issue to cause the Sudo log server to crash, resulting in a denial of service, or prevent command exit events from being logged.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9804-1",
    "publishedAt": "2026-12-15T00:38:03.000Z",
    "cves": [
      "CVE-2015-8239",
      "CVE-2026-149763",
      "CVE-2026-150135"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9804-1-sudo-vulnerabilities",
      "article-36ca46af",
      "36ca46af",
      "usn-9804-1-sudo-vulnerabilities-7e18f0"
    ]
  },
  {
    "slug": "cisco-fmc-exploited-by-cyclops-blink-backdoor-837026a1",
    "title": "Cisco FMC Exploited by Cyclops Blink Backdoor",
    "summary": "Cisco FMC devices were compromised by the Cyclops Blink backdoor, granting attackers privileged access for internal reconnaissance. The flaw stems from missing authentication in the FMC interface, enabling remote code execution and credential theft, and has been actively exploited. Cisco issued an out-of-band patch; operators should update FMC firmware, disable unused services, and monitor traffic for anomalies.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Sophos Threat Research",
    "sourceUrl": "https://www.sophos.com/en-us/blog/additional-details-on-cisco-fmc-attacks-delivering-cyclops-blink",
    "publishedAt": "2026-12-15T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisco-fmc-exploited-by-cyclops-blink-backdoor",
      "article-837026a1",
      "837026a1",
      "cisco-fmc-exploited-by-cyclops-blink-backdoor-5b29f7"
    ]
  },
  {
    "slug": "gitlab-recommends-immediate-upgrade-to-19-6-4-19-5-686138c8",
    "title": "GitLab Recommends Immediate Upgrade to 19.6.4/19.5.11/19.4.13",
    "summary": "GitLab released critical patch versions 19.6.4, 19.5.11, and 19.4.13 for its Community and Enterprise Editions, addressing multiple high-severity vulnerabilities. The update includes fixes for bugs that could lead to unauthorized access or code execution, with CVE references publicly disclosed in the issue tracker. Self-managed installations should upgrade immediately to mitigate exploitation risks, while GitLab.com and Dedicated customers are already protected.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "GitLab Security Releases",
    "sourceUrl": "https://docs.gitlab.com/releases/patches/patch-release-gitlab-19-6-4-released/",
    "publishedAt": "2026-12-15T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gitlab-recommends-immediate-upgrade-to-19-6-4-19-5",
      "article-686138c8",
      "686138c8",
      "gitlab-recommends-immediate-upgrade-to-19-6-4-19-5-75b002",
      "gitlab-recommends-immediate-upgrade-to-19-6-4-19-5-11-19-4-1"
    ]
  },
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
    "slug": "usn-9803-1-lua-vulnerability-9ab1c208",
    "title": "USN-9803-1: Lua vulnerability",
    "summary": "It was discovered that the Lua parser incorrectly handled garbage collection when processing specially crafted Lua scripts. An attacker could possibly use this issue to cause a denial of service or execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9803-1",
    "publishedAt": "2026-12-14T22:04:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9803-1-lua-vulnerability",
      "article-9ab1c208",
      "9ab1c208",
      "usn-9803-1-lua-vulnerability-7e18f4"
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
    "slug": "axis-ssrf-vulnerabilities-fixed-in-ubuntu-updates-900a3b47",
    "title": "Axis SSRF Vulnerabilities Fixed in Ubuntu Updates",
    "summary": "Axis in Ubuntu 20.04, 22.04, 24.04, and 26.04 permits remote SSRF by following HTTP redirects when fetching XML, as described in CVE-2019-0227. The vulnerability also allows unauthenticated SSRF via the admin service and unsafe class loading from SOAP faults, potentially exposing internal resources.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9802-1",
    "publishedAt": "2026-12-14T19:57:47.000Z",
    "cves": [
      "CVE-2019-0227"
    ],
    "additionalSources": [],
    "aliases": [
      "axis-ssrf-vulnerabilities-fixed-in-ubuntu-updates",
      "article-900a3b47",
      "900a3b47",
      "axis-ssrf-vulnerabilities-fixed-in-ubuntu-updates-7e18f8"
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
    "slug": "usn-9801-1-openrefine-vulnerability-cd4bf367",
    "title": "USN-9801-1: OpenRefine vulnerability",
    "summary": "It was discovered that OpenRefine did not properly restrict the URL protocols allowed when creating a project from a URL. An attacker could possibly use this issue to perform server-side request forgery attacks and obtain sensitive information.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9801-1",
    "publishedAt": "2026-12-14T19:27:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9801-1-openrefine-vulnerability",
      "article-cd4bf367",
      "cd4bf367",
      "usn-9801-1-openrefine-vulnerability-7e18fb"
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
    "slug": "red-hat-issues-gcc-security-update-fb0c7463",
    "title": "Red Hat Issues GCC Security Update",
    "summary": "Red Hat released a moderate-impact security update for the GCC compiler on Enterprise Linux 9.4 for SAP Solutions, addressing multiple vulnerabilities. The update mitigates potential code-execution and privilege-escalation flaws, though no public exploit has been reported. Administrators should apply the patch immediately and verify compiler integrity to prevent exploitation of the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114362",
    "publishedAt": "2026-12-14T18:24:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-gcc-security-update",
      "article-fb0c7463",
      "fb0c7463",
      "red-hat-issues-gcc-security-update-2ef062"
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
    "slug": "red-hat-issues-postgresql-15-security-update-fe86e0d4",
    "title": "Red Hat Issues PostgreSQL 15 Security Update",
    "summary": "Red Hat released an important-impact security update for the PostgreSQL 15 module on Enterprise Linux 9.2 for SAP Solutions, addressing critical vulnerabilities. The update fixes authentication bypass and denial-of-service flaws that could allow attackers to gain unauthorized database access. Systems administrators should apply the patch promptly and enforce strict role-based access controls to mitigate exploitation risks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114367",
    "publishedAt": "2026-12-14T18:04:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-postgresql-15-security-update",
      "article-fe86e0d4",
      "fe86e0d4",
      "red-hat-issues-postgresql-15-security-update-2ef062"
    ]
  },
  {
    "slug": "apple-releases-macos-27-3-security-update-84878df3",
    "title": "Apple Releases macOS 27.3 Security Update",
    "summary": "Apple released macOS 27.3 (26C62) to address multiple security issues affecting the operating system. The update patches several memory-corruption and privilege-escalation bugs, including a kernel-level buffer overflow that could allow local attackers to gain root privileges. Users should download and install the macOS 27.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261214e/",
    "publishedAt": "2026-12-14T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-macos-27-3-security-update",
      "article-84878df3",
      "84878df3",
      "apple-releases-macos-27-3-security-update-288a34"
    ]
  },
  {
    "slug": "apple-releases-ipados-26-7-4-security-update-0585916c",
    "title": "Apple Releases iPadOS 26.7.4 Security Update",
    "summary": "Apple issued iPadOS 26.7.4 (23H226) to fix several security vulnerabilities in the mobile operating system. The patch fixes a privilege-escalation flaw in the media framework and a memory-corruption bug in networking that could allow local attackers to execute code. iPad users should update via Settings or iTunes and enable App Sandbox and Gatekeeper.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261214a/",
    "publishedAt": "2026-12-14T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-ipados-26-7-4-security-update",
      "article-0585916c",
      "0585916c",
      "apple-releases-ipados-26-7-4-security-update-288a34"
    ]
  },
  {
    "slug": "apple-releases-app-store-connect-update-b479e9b3",
    "title": "Apple Releases App Store Connect Update",
    "summary": "Apple released an update to App Store Connect, the web-based portal for managing iOS app distribution. The update includes unspecified changes to the interface and backend services, as indicated by the release notes, potentially affecting app submission and metadata management. Users should review the release notes for details and ensure compatibility with existing workflows.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261214i/",
    "publishedAt": "2026-12-14T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-app-store-connect-update",
      "article-b479e9b3",
      "b479e9b3",
      "apple-releases-app-store-connect-update-288a33"
    ]
  },
  {
    "slug": "apple-unveils-xcode-27-3-build-27c47-c469f588",
    "title": "Apple Unveils Xcode 27.3 Build 27C47",
    "summary": "Apple released Xcode 27.3 (build 27C47), the integrated development environment for macOS and iOS development. The release notes indicate updates to the compiler, debugger, and simulator, along with bug fixes, performance improvements, and support for new Swift language features. Developers should download the new version and verify compatibility with existing projects and toolchains.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261214h/",
    "publishedAt": "2026-12-14T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-unveils-xcode-27-3-build-27c47",
      "article-c469f588",
      "c469f588",
      "apple-unveils-xcode-27-3-build-27c47-288a33"
    ]
  },
  {
    "slug": "apple-issues-watchos-27-3-security-update-41702ac2",
    "title": "Apple Issues watchOS 27.3 Security Update",
    "summary": "Apple released watchOS 27.3 (24S310) update, which is part of the company's regular security patch cycle. The update is available through the Apple Watch app and includes a set of unspecified fixes aimed at enhancing device stability and security posture. Users are advised to install the update promptly to maintain optimal device performance.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261214b/",
    "publishedAt": "2026-12-14T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-issues-watchos-27-3-security-update",
      "article-41702ac2",
      "41702ac2",
      "apple-issues-watchos-27-3-security-update-288a34"
    ]
  },
  {
    "slug": "apple-issues-routine-visionos-27-3-update-8a808a54",
    "title": "Apple Issues Routine visionOS 27.3 Update",
    "summary": "Apple released visionOS 27.3, a routine update for its mixed-reality platform. The update includes minor bug fixes, performance improvements, and kernel module updates, with no publicly disclosed security flaws or CVEs, and refines the rendering pipeline to reduce latency and improve frame consistency. Users should install the update via the system settings to maintain compatibility and stability.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261214c/",
    "publishedAt": "2026-12-14T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-issues-routine-visionos-27-3-update",
      "article-8a808a54",
      "8a808a54",
      "apple-issues-routine-visionos-27-3-update-288a34"
    ]
  },
  {
    "slug": "apple-releases-tvos-27-3-update-a9a0d15e",
    "title": "Apple Releases tvOS 27.3 Update",
    "summary": "Apple released tvOS 27.3, version 24K312, as part of routine maintenance. The update includes unspecified fixes and improvements, with no publicly disclosed vulnerabilities or security issues, and is available for all supported devices. Users should download and install the update via the Apple TV settings or the App Store to ensure current security posture.",
    "category": "General",
    "severity": "LOW",
    "source": "Apple Security Updates",
    "sourceUrl": "https://developer.apple.com/news/releases/release-20261214d/",
    "publishedAt": "2026-12-14T18:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-releases-tvos-27-3-update",
      "article-a9a0d15e",
      "a9a0d15e",
      "apple-releases-tvos-27-3-update-288a34"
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
    "slug": "rhsa-2026-114108-important-libfontenc-security-upd-854eaf00",
    "title": "RHSA-2026:114108: Important: libfontenc security update",
    "summary": "An update for libfontenc is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114108",
    "publishedAt": "2026-12-14T17:32:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-114108-important-libfontenc-security-upd",
      "article-854eaf00",
      "854eaf00",
      "rhsa-2026-114108-important-libfontenc-security-upd-2ef05a",
      "rhsa-2026-114108-important-libfontenc-security-update"
    ]
  },
  {
    "slug": "red-hat-releases-libfontenc-security-update-fb7d92eb",
    "title": "Red Hat Releases libfontenc Security Update",
    "summary": "Red Hat released a security update for libfontenc on RHEL 9.8 EUS, fixing vulnerabilities that could enable local privilege escalation. The update is rated Important, with CVSS base scores available via CVE links, indicating moderate to high severity. Red Hat recommends applying the patch immediately; no work-arounds exist, so administrators should update libfontenc to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:114055",
    "publishedAt": "2026-12-14T17:30:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-libfontenc-security-update",
      "article-fb7d92eb",
      "fb7d92eb",
      "red-hat-releases-libfontenc-security-update-2ef057"
    ]
  },
  {
    "slug": "red-hat-releases-rpm-update-for-enterprise-linux-8-66515438",
    "title": "Red Hat Releases rpm Update for Enterprise Linux 8",
    "summary": "Red Hat released an rpm update for Enterprise Linux 8 to fix moderate-severity rpm package flaws. The vulnerabilities enable local privilege escalation via malformed package metadata, with CVSS scores up to 7.0, but no exploitation has been observed. Apply the update through Red Hat’s standard channels to remove the privilege escalation risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113969",
    "publishedAt": "2026-12-14T17:27:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-rpm-update-for-enterprise-linux-8",
      "article-66515438",
      "66515438",
      "red-hat-releases-rpm-update-for-enterprise-linux-8-2ef005"
    ]
  },
  {
    "slug": "rhsa-2026-113908-important-kernel-security-bug-fix-0b6782ee",
    "title": "RHSA-2026:113908: Important: kernel security, bug fix, and enhancement update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113908",
    "publishedAt": "2026-12-14T17:19:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113908-important-kernel-security-bug-fix",
      "article-0b6782ee",
      "0b6782ee",
      "rhsa-2026-113908-important-kernel-security-bug-fix-2ef004",
      "rhsa-2026-113908-important-kernel-security-bug-fix-and-enhan"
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
    "slug": "red-hat-issues-gstreamer1-plugins-good-update-for-b92b9a01",
    "title": "Red Hat Issues gstreamer1-plugins-good Update for Enterprise Linux 9",
    "summary": "Red Hat released a gstreamer1-plugins-good update for Enterprise Linux 9 to remediate important-severity vulnerabilities in the multimedia framework. The flaws allow remote code execution via crafted media files, with CVSS scores up to 8.5, but no active exploitation has been reported. Apply the update through Red Hat’s standard channels to eliminate the remote code execution risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113912",
    "publishedAt": "2026-12-14T17:12:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-gstreamer1-plugins-good-update-for",
      "article-b92b9a01",
      "b92b9a01",
      "red-hat-issues-gstreamer1-plugins-good-update-for-2ef004",
      "red-hat-issues-gstreamer1-plugins-good-update-for-enterprise"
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
    "slug": "microsoft-365-softseal-flaw-enables-spoofing-of-10-f848b122",
    "title": "Microsoft 365 SoftSeal Flaw Enables Spoofing of 100+ Trusted Brands",
    "summary": "Microsoft 365's SoftSeal flaw exposed in October 2026 allowed attackers to spoof over 100 trusted brands, including GitHub and Cisco, tricking users into phishing emails. The vulnerability bypassed SPF, DKIM, and DMARC checks, forging sender addresses that appeared legitimate and bypassed email authentication. Microsoft released a patch; organizations must apply it and strengthen email authentication controls to mitigate the threat.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/microsoft-365-flaw-let-attackers-spoof.html",
    "publishedAt": "2026-12-14T17:01:55.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "BleepingComputer",
        "sourceUrl": "https://www.bleepingcomputer.com/news/security/microsoft-365-flaw-let-hackers-spoof-100-plus-brands-in-phishing-emails/"
      },
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/microsoft-365-softseal-flaw/"
      }
    ],
    "aliases": [
      "microsoft-365-softseal-flaw-enables-spoofing-of-10",
      "article-f848b122",
      "f848b122",
      "microsoft-365-softseal-flaw-enables-spoofing-of-10-641f9c",
      "microsoft-365-softseal-flaw-enables-spoofing-of-100-trusted-"
    ]
  },
  {
    "slug": "mac-endpoint-security-functionality-and-gaps-7b10e2f9",
    "title": "Mac Endpoint Security: Functionality and Gaps",
    "summary": "Apple’s Mac Endpoint Security framework, including Gatekeeper, XProtect, and the Endpoint Security API, protects enterprise devices. However, built-in defenses have limitations, leaving gaps that can be exploited by advanced threats, and businesses must supplement with additional controls. Security teams should deploy third-party endpoint solutions, enforce strict application whitelisting, and monitor API events to close these gaps.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/endpoint-security-in-a-macos-world",
    "publishedAt": "2026-12-14T17:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mac-endpoint-security-functionality-and-gaps",
      "article-7b10e2f9",
      "7b10e2f9",
      "mac-endpoint-security-functionality-and-gaps-54ff20"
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
    "slug": "aurora-ransomware-exploits-vpn-to-encrypt-shares-c223dbc3",
    "title": "Aurora Ransomware Exploits VPN to Encrypt Shares",
    "summary": "Aurora ransomware leveraged compromised VPN credentials to access network shares and encrypt data. The malware used stolen VPN tokens to bypass authentication, enabling remote execution of encryption scripts across multiple file systems, causing widespread data loss. Defenders should enforce MFA on VPN, isolate privileged accounts, apply the latest patch for the VPN software, and restore from backups.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/aurora-ransomware",
    "publishedAt": "2026-12-14T15:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aurora-ransomware-exploits-vpn-to-encrypt-shares",
      "article-c223dbc3",
      "c223dbc3",
      "aurora-ransomware-exploits-vpn-to-encrypt-shares-76fc88"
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
    "slug": "kryptos-logic-supplied-zero-day-exploits-to-intell-526c9e05",
    "title": "Kryptos Logic Supplied Zero-Day Exploits to Intellexa’s Predator Spyware",
    "summary": "Kryptos Logic allegedly supplied zero-day exploits to Intellexa, enabling its Predator spyware to target Android devices worldwide. The undisclosed vulnerabilities allowed remote code execution, data exfiltration, and persistence on affected phones, with no public proof of concept. U.S. Treasury sanctions halted the partnership, regulators opened investigations, and security teams are urged to monitor indicators and apply OS patches.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/researchers-identify-kryptos-logic-as.html",
    "publishedAt": "2026-12-14T13:16:33.000Z",
    "cves": [],
    "additionalSources": [
      {
        "source": "SecurityWeek",
        "sourceUrl": "https://www.securityweek.com/us-security-firm-accused-of-arming-predator-spyware-maker-with-zero-days/"
      }
    ],
    "aliases": [
      "kryptos-logic-supplied-zero-day-exploits-to-intell",
      "article-526c9e05",
      "526c9e05",
      "kryptos-logic-supplied-zero-day-exploits-to-intell-34526a",
      "kryptos-logic-supplied-zero-day-exploits-to-intellexa-s-pred"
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
    "slug": "falcon-blocks-cve-2026-142748-nemesiis-exploit-f615701f",
    "title": "Falcon Blocks CVE-2026-142748 NemesIIS Exploit",
    "summary": "Falcon Platform counters the CVE-2026-142748 vulnerability in NemesIIS by detecting malicious traffic patterns targeting the web server. The flaw allows unauthenticated remote code execution via crafted HTTP requests, and public PoC code has been released. CrowdStrike recommends applying the latest Falcon sensor update and enabling the NemesIIS signature set to block malicious requests.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CrowdStrike",
    "sourceUrl": "https://www.crowdstrike.com/en-us/blog/crowdstrike-falcon-platform-defends-against-nemesiis/",
    "publishedAt": "2026-12-14T08:00:00.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "falcon-blocks-cve-2026-142748-nemesiis-exploit",
      "article-f615701f",
      "f615701f",
      "falcon-blocks-cve-2026-142748-nemesiis-exploit-543b2e"
    ]
  },
  {
    "slug": "vite-cve-2026-140097-remote-code-execution-exploit-b04d4be0",
    "title": "Vite CVE-2026-140097 Remote Code Execution Exploited, Emergency Patch Issued",
    "summary": "Vite's CVE-2026-140097, a remote code execution flaw, was exploited by attackers on exposed development servers, compromising AI and cloud key infrastructure. The vulnerability allows arbitrary code execution, enabling attackers to deploy C2 backdoors and steal sensitive keys and tokens. Vite has issued an emergency patch; security teams must upgrade immediately, verify hardening, and monitor for suspicious activity.",
    "category": "CVE",
    "severity": "HIGH",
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
      },
      {
        "source": "CyberNews AI",
        "sourceUrl": "https://www.cybernewsai.com/blog/cve-2026-140097-vite-dev-server-rce-havoc-c2-kev"
      }
    ],
    "aliases": [
      "vite-cve-2026-140097-remote-code-execution-exploit",
      "article-b04d4be0",
      "b04d4be0",
      "vite-cve-2026-140097-remote-code-execution-exploit-2adc53",
      "vite-cve-2026-140097-remote-code-execution-exploited-emergen"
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
    "slug": "rhsa-2026-113918-important-dbus-security-update-e3b2dede",
    "title": "RHSA-2026:113918: Important: dbus security update",
    "summary": "An update for dbus is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113918",
    "publishedAt": "2026-12-14T06:14:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113918-important-dbus-security-update",
      "article-e3b2dede",
      "e3b2dede",
      "rhsa-2026-113918-important-dbus-security-update-2ef004"
    ]
  },
  {
    "slug": "rhsa-2026-113930-important-unbound-security-update-f9c0392d",
    "title": "RHSA-2026:113930: Important: unbound security update",
    "summary": "An update for unbound is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113930",
    "publishedAt": "2026-12-14T06:14:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113930-important-unbound-security-update",
      "article-f9c0392d",
      "f9c0392d",
      "rhsa-2026-113930-important-unbound-security-update-2ef004"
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
    "slug": "rhsa-2026-113940-important-xorg-x11-server-securit-c7f626d4",
    "title": "RHSA-2026:113940: Important: xorg-x11-server security update",
    "summary": "An update for xorg-x11-server is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113940",
    "publishedAt": "2026-12-14T05:56:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113940-important-xorg-x11-server-securit",
      "article-c7f626d4",
      "c7f626d4",
      "rhsa-2026-113940-important-xorg-x11-server-securit-2ef004",
      "rhsa-2026-113940-important-xorg-x11-server-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-113971-important-openssh-security-update-d8be0342",
    "title": "RHSA-2026:113971: Important: openssh security update",
    "summary": "An update for openssh is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113971",
    "publishedAt": "2026-12-14T05:55:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113971-important-openssh-security-update",
      "article-d8be0342",
      "d8be0342",
      "rhsa-2026-113971-important-openssh-security-update-2ef005"
    ]
  },
  {
    "slug": "red-hat-issues-moderate-rpm-security-update-8a28db84",
    "title": "Red Hat Issues Moderate rpm Security Update",
    "summary": "Red Hat released a moderate-severity rpm update for RHEL 8.8, targeting the package manager component. The update addresses memory corruption and integer overflow bugs, with CVSS scores up to 7.5, potentially allowing local privilege escalation. Administrators should apply the rpm update promptly and immediately monitor for any anomalous system behavior.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113935",
    "publishedAt": "2026-12-14T05:53:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-moderate-rpm-security-update",
      "article-8a28db84",
      "8a28db84",
      "red-hat-issues-moderate-rpm-security-update-2ef004"
    ]
  },
  {
    "slug": "red-hat-releases-low-severity-gnupg2-update-477ced2d",
    "title": "Red Hat Releases Low-Severity gnupg2 Update",
    "summary": "Red Hat issued a low-severity update for gnupg2 on RHEL 9, addressing multiple security bugs. The vulnerabilities involve improper input validation and memory handling, with CVSS scores ranging from 4.0 to 5.0, and pose limited risk without privileged access. Customers should apply the update immediately and verify that gnupg2 functions correctly after installation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113965",
    "publishedAt": "2026-12-14T05:51:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-low-severity-gnupg2-update",
      "article-477ced2d",
      "477ced2d",
      "red-hat-releases-low-severity-gnupg2-update-2ef005"
    ]
  },
  {
    "slug": "python-dns-security-update-for-rhel-9-79835003",
    "title": "Python-dns Security Update for RHEL 9",
    "summary": "Red Hat released a python-dns security update for RHEL 9. The update fixes several vulnerabilities rated Important, potentially preventing denial of service and other exploitation vectors, and mitigate potential denial-of-service attacks on DNS resolvers. System administrators should install the update via the RHEL package manager to maintain DNS service integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113961",
    "publishedAt": "2026-12-14T05:47:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "python-dns-security-update-for-rhel-9",
      "article-79835003",
      "79835003",
      "python-dns-security-update-for-rhel-9-2ef004"
    ]
  },
  {
    "slug": "podman-security-update-for-rhel-10-2-31fec5a0",
    "title": "Podman Security Update for RHEL 10.2",
    "summary": "Red Hat released a podman security update for RHEL 10.2 Extended Update Support. The update addresses multiple vulnerabilities rated Important, though specific CVE identifiers are not listed; the fix mitigates potential privilege escalation and remote code execution risks. Administrators should apply the update immediately via the standard RHEL package manager to secure podman instances.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113953",
    "publishedAt": "2026-12-14T05:35:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "podman-security-update-for-rhel-10-2",
      "article-31fec5a0",
      "31fec5a0",
      "podman-security-update-for-rhel-10-2-2ef004"
    ]
  },
  {
    "slug": "red-hat-releases-xorg-x11-server-update-for-rhel-9-af910aac",
    "title": "Red Hat Releases xorg-x11-server Update for RHEL 9.4",
    "summary": "Red Hat released a security update for the xorg-x11-server package on RHEL 9.4 SAP Solutions, addressing an important vulnerability. The CVSS base score for the flaw is provided via CVE references, indicating a high-severity risk that could enable local privilege escalation. Users should promptly apply the update, installing the latest xorg-x11-server package to close the vulnerability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113941",
    "publishedAt": "2026-12-14T05:34:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-xorg-x11-server-update-for-rhel-9",
      "article-af910aac",
      "af910aac",
      "red-hat-releases-xorg-x11-server-update-for-rhel-9-2ef004",
      "red-hat-releases-xorg-x11-server-update-for-rhel-9-4"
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
    "slug": "red-hat-releases-xorg-x11-server-security-update-9e924a60",
    "title": "Red Hat Releases xorg-x11-server Security Update",
    "summary": "Red Hat issued a security update for the xorg-x11-server package on RHEL 9.2 SAP Solutions, addressing an important vulnerability. The vulnerability’s CVSS base score is listed in the CVE references, indicating a high-severity flaw that could allow local privilege escalation. Customers should apply the update immediately, ensuring the latest xorg-x11-server package is installed to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113939",
    "publishedAt": "2026-12-14T05:30:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-xorg-x11-server-security-update",
      "article-9e924a60",
      "9e924a60",
      "red-hat-releases-xorg-x11-server-security-update-2ef004"
    ]
  },
  {
    "slug": "red-hat-issues-json-glib-security-update-ba8e6a12",
    "title": "Red Hat Issues json-glib Security Update",
    "summary": "Red Hat issued a json-glib security update for Red Enterprise Linux 7 Extended Lifecycle Support, marking the vulnerabilities as Important. The advisory lists CVE references for each flaw, though no specific CVE is highlighted in the title; the update addresses potential memory corruption and denial-of-service issues. Users should install the json-glib update to prevent exploitation of these vulnerabilities.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113960",
    "publishedAt": "2026-12-14T05:26:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-json-glib-security-update",
      "article-ba8e6a12",
      "ba8e6a12",
      "red-hat-issues-json-glib-security-update-2ef004"
    ]
  },
  {
    "slug": "red-hat-issues-podman-security-update-f6d4c0e7",
    "title": "Red Hat Issues Podman Security Update",
    "summary": "Red Hat released a podman security update for Red Enterprise Linux 9, addressing multiple vulnerabilities with an Important security impact rating. The advisory references CVE identifiers for each flaw, but no specific CVE is named in the title; the update mitigates potential privilege escalation and code execution risks. Administrators should apply the podman update immediately to secure container environments.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113952",
    "publishedAt": "2026-12-14T05:26:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-podman-security-update",
      "article-f6d4c0e7",
      "f6d4c0e7",
      "red-hat-issues-podman-security-update-2ef004"
    ]
  },
  {
    "slug": "red-hat-issues-rpm-update-for-rhel-8-6-7e8d890d",
    "title": "Red Hat Issues rpm Update for RHEL 8.6",
    "summary": "Red Hat released an rpm security update for RHEL 8.6, fixing vulnerabilities that could enable local privilege escalation. The update is rated Moderate, with CVSS base scores for each CVE, indicating medium severity but no active exploitation reported. Red Hat recommends applying the patch via official repositories immediately to mitigate the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113933",
    "publishedAt": "2026-12-14T05:15:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-rpm-update-for-rhel-8-6",
      "article-7e8d890d",
      "7e8d890d",
      "red-hat-issues-rpm-update-for-rhel-8-6-2ef004"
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
    "slug": "red-hat-issues-podman-update-for-rhel-9-8-a2e47924",
    "title": "Red Hat Issues Podman Update for RHEL 9.8",
    "summary": "Red Hat released a podman security update for RHEL 9.8 Extended Update Support, fixing vulnerabilities that could enable privilege escalation or denial of service. The update is rated Important, with CVSS base scores for each referenced CVE, indicating high severity but no active exploitation reported. Red Hat advises applying the patch via official repositories immediately to mitigate the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113942",
    "publishedAt": "2026-12-14T05:02:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-podman-update-for-rhel-9-8",
      "article-a2e47924",
      "a2e47924",
      "red-hat-issues-podman-update-for-rhel-9-8-2ef004"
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
    "slug": "rhsa-2026-113949-important-dovecot-security-update-701dee7e",
    "title": "RHSA-2026:113949: Important: dovecot security update",
    "summary": "An update for dovecot is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113949",
    "publishedAt": "2026-12-14T04:59:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113949-important-dovecot-security-update",
      "article-701dee7e",
      "701dee7e",
      "rhsa-2026-113949-important-dovecot-security-update-2ef004"
    ]
  },
  {
    "slug": "rhsa-2026-113934-moderate-rpm-security-update-86aeb87c",
    "title": "RHSA-2026:113934: Moderate: rpm security update",
    "summary": "An update for rpm is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Moderate.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113934",
    "publishedAt": "2026-12-14T04:55:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113934-moderate-rpm-security-update",
      "article-86aeb87c",
      "86aeb87c",
      "rhsa-2026-113934-moderate-rpm-security-update-2ef004"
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
    "slug": "netgear-cve-2024-12847-continues-to-exploit-honeyp-a2ff9d76",
    "title": "Netgear CVE-2024-12847 Continues to Exploit Honeypots",
    "summary": "Netgear routers remain vulnerable to CVE-2024-12847, a CVSS 9.8 flaw that attackers exploit via exposed management interfaces for remote code execution. The flaw still hits honeypots through December 2026, while Operation WrtHug targets ASUS routers, highlighting legacy SOHO threats. SANS ISC advises hardening or decommissioning end-of-life routers, applying vendor patches where available, and segmenting networks to mitigate risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/holiday-router-security-netgear-cve-2024-12847-wrthug-checklist",
    "publishedAt": "2026-12-14T01:15:30.000Z",
    "cves": [
      "CVE-2024-12847"
    ],
    "additionalSources": [],
    "aliases": [
      "netgear-cve-2024-12847-continues-to-exploit-honeyp",
      "article-a2ff9d76",
      "a2ff9d76",
      "netgear-cve-2024-12847-continues-to-exploit-honeyp-4907d1",
      "netgear-cve-2024-12847-continues-to-exploit-honeypots"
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
    "slug": "cisa-adds-four-exploited-flaws-to-kev-5d405436",
    "title": "CISA Adds Four Exploited Flaws to KEV",
    "summary": "CISA listed four actively exploited vulnerabilities-PAN-OS CVE-2026-0342, IIS CVE-2026-105519, TeamCity CVE-2026-136858, and Fortinet CVE-2026-147577-on its KEV database. These flaws expose remote code execution or privilege escalation paths, and attackers have leveraged them in the wild, underscoring the need for immediate patching. Security teams should apply vendor patches, update firmware, and monitor for exploitation indicators to mitigate risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/cisa-kev-alert-panos-iis-teamcity-fortinet-dec10-exploits",
    "publishedAt": "2026-12-13T23:45:10.000Z",
    "cves": [
      "CVE-2026-0342",
      "CVE-2026-105519",
      "CVE-2026-136858",
      "CVE-2026-147577"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-four-exploited-flaws-to-kev",
      "article-5d405436",
      "5d405436",
      "cisa-adds-four-exploited-flaws-to-kev-1479c4"
    ]
  },
  {
    "slug": "plume-castle-exploits-sharepoint-zero-day-cve-2026-5fb8ec41",
    "title": "PLUME CASTLE Exploits SharePoint Zero-Day CVE-2026-56164",
    "summary": "Mandiant exposed a PRC-nexus PLUME CASTLE operation exploiting a zero-day SharePoint flaw (CVE-2026-56164) via a NetScaler bootkit (FLASHHILL/SMOKEHILL) and a fileless .NET payload (COLDSTART). The flaw permits unauthenticated remote code execution with CVSS 9.8, granting attackers full control of SharePoint servers. Microsoft issued an out-of-band patch for CVE-2026-56164; admins should update NetScaler firmware and disable legacy .NET features.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/plume-castle-sharepoint-cve-2026-56164-flashhill-coldstart",
    "publishedAt": "2026-12-13T18:10:15.000Z",
    "cves": [
      "CVE-2026-56164"
    ],
    "additionalSources": [],
    "aliases": [
      "plume-castle-exploits-sharepoint-zero-day-cve-2026",
      "article-5fb8ec41",
      "5fb8ec41",
      "plume-castle-exploits-sharepoint-zero-day-cve-2026-4a11ce",
      "plume-castle-exploits-sharepoint-zero-day-cve-2026-56164"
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
  }
];
