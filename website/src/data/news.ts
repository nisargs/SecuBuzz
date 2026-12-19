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
    "slug": "quest-diagnostics-breach-exposes-2-45m-patient-rec-ba797893",
    "title": "Quest Diagnostics Breach Exposes 2.45M Patient Records",
    "summary": "Quest Diagnostics confirmed a data breach that exposed personal and medical information of approximately 2.45 million patients. The incident involved unauthorized access to the laboratory’s secure database, compromising sensitive identifiers such as names, dates of birth, and test results. Quest has notified affected individuals, engaged forensic investigators, and is applying additional security controls to prevent recurrence.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/",
    "publishedAt": "2026-12-18T22:41:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "quest-diagnostics-breach-exposes-2-45m-patient-rec",
      "article-ba797893",
      "ba797893",
      "quest-diagnostics-breach-exposes-2-45m-patient-rec-2de158",
      "quest-diagnostics-breach-exposes-2-45m-patient-records"
    ]
  },
  {
    "slug": "cve-2026-144287-use-after-free-in-the-tcp-listen-h-e3eea83f",
    "title": "CVE-2026-144287 - Use after free in the TCP listen handler in FreeRTOS-Plus-TCP",
    "summary": "Bulletin ID: 2026-236-AWS Publication Date: 12/18/2026 12:30 PM PST Description: We are aware of CVE-2026-144287, an issue in the TCP listen handler in FreeRTOS-Plus-TCP. Impacted versions: >= 4.2.0 AND Refer to the article for the most up-to-date and complete information.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-236-aws/",
    "publishedAt": "2026-12-18T22:22:05.000Z",
    "cves": [
      "CVE-2026-144287"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-144287-use-after-free-in-the-tcp-listen-h",
      "article-e3eea83f",
      "e3eea83f",
      "cve-2026-144287-use-after-free-in-the-tcp-listen-h-52c164",
      "cve-2026-144287-use-after-free-in-the-tcp-listen-handler-in-"
    ]
  },
  {
    "slug": "aws-freertos-plus-tcp-cves-threaten-network-stabil-53524703",
    "title": "AWS FreeRTOS-Plus-TCP CVEs Threaten Network Stability",
    "summary": "AWS Security Bulletin reports three CVE-2026-154233, CVE-2026-154234, and CVE-2026-154235 affecting FreeRTOS-Plus-TCP versions 4.0.0 through 4.4.2. CVE-2026-154233 allows a remote unauthenticated actor to corrupt heap memory adjacent to a network buffer via crafted IPv6 TCP segments, potentially halting the device’s networking task. AWS recommends upgrading to the latest FreeRTOS-Plus-TCP release or applying the vendor-issued patch to restore normal operation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-235-aws/",
    "publishedAt": "2026-12-18T22:21:56.000Z",
    "cves": [
      "CVE-2026-154233",
      "CVE-2026-154234",
      "CVE-2026-154235"
    ],
    "additionalSources": [],
    "aliases": [
      "aws-freertos-plus-tcp-cves-threaten-network-stabil",
      "article-53524703",
      "53524703",
      "aws-freertos-plus-tcp-cves-threaten-network-stabil-510c8b",
      "aws-freertos-plus-tcp-cves-threaten-network-stability"
    ]
  },
  {
    "slug": "issue-with-aws-lambda-deploy-github-action-credent-5661e347",
    "title": "Issue with AWS Lambda Deploy GitHub Action - Credential disclosure issues in deployment package creation (CVE-2026-155687, CVE-2026-155688)",
    "summary": "Bulletin ID: 2026-234-AWS Publication Date: 12/18/2026 12:00 PM PST Description: We are aware of CVE-2026-155687, an issue in the code artifact packaging in the AWS Lambda Deploy GitHub Action before 1.2.0. We are aware of CVE-2026-155688, an issue in the code artifact packaging in the AWS Lambda Deploy GitHub Action before 1.2.0.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-234-aws/",
    "publishedAt": "2026-12-18T22:21:48.000Z",
    "cves": [
      "CVE-2026-155687",
      "CVE-2026-155688"
    ],
    "additionalSources": [],
    "aliases": [
      "issue-with-aws-lambda-deploy-github-action-credent",
      "article-5661e347",
      "5661e347",
      "issue-with-aws-lambda-deploy-github-action-credent-4f57b3",
      "issue-with-aws-lambda-deploy-github-action-credential-disclo"
    ]
  },
  {
    "slug": "issue-with-deep-java-library-djl-model-loading-and-05fbf003",
    "title": "Issue with Deep Java Library (DJL) - Model loading and remote URL loading issues (CVE-2026-155221, CVE-2026-155222)",
    "summary": "Bulletin ID: 2026-233-AWS Publication Date: 12/18/2026 11:30 AM PST Description: We are aware of CVE-2026-155221, an issue in model loading in Deep Java Library (DJL) before 0.37.0. We are aware of CVE-2026-155222, an issue in remote URL loading in Deep Java Library (DJL) before 0.37.0.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-233-aws/",
    "publishedAt": "2026-12-18T22:21:35.000Z",
    "cves": [
      "CVE-2026-155221",
      "CVE-2026-155222"
    ],
    "additionalSources": [],
    "aliases": [
      "issue-with-deep-java-library-djl-model-loading-and",
      "article-05fbf003",
      "05fbf003",
      "issue-with-deep-java-library-djl-model-loading-and-4da2da",
      "issue-with-deep-java-library-djl-model-loading-and-remote-ur"
    ]
  },
  {
    "slug": "polish-energy-firms-hit-by-disruptive-hackers-6db320d4",
    "title": "Polish Energy Firms Hit by Disruptive Hackers",
    "summary": "Hackers targeted two Polish energy companies, disrupting operations and causing service interruptions. The attacks leveraged compromised credentials and malicious scripts to disable key network components, but no data exfiltration was reported. Polish authorities are investigating the incident, and operators are advised to review access controls and apply the latest firmware updates.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/hackers-hit-2-polish-energy-companies-disruption",
    "publishedAt": "2026-12-18T21:36:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "polish-energy-firms-hit-by-disruptive-hackers",
      "article-6db320d4",
      "6db320d4",
      "polish-energy-firms-hit-by-disruptive-hackers-64c1fb"
    ]
  },
  {
    "slug": "rhsa-2026-118890-critical-kpatch-patch-5-14-0-741-ea753cbc",
    "title": "RHSA-2026:118890: Critical: kpatch-patch-5_14_0-741_27_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-741_27_1 is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118890",
    "publishedAt": "2026-12-18T21:18:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118890-critical-kpatch-patch-5-14-0-741",
      "article-ea753cbc",
      "ea753cbc",
      "rhsa-2026-118890-critical-kpatch-patch-5-14-0-741-2ef247",
      "rhsa-2026-118890-critical-kpatch-patch-5-14-0-741-27-1-secur"
    ]
  },
  {
    "slug": "freshbooks-shuts-down-after-security-threat-6549c69c",
    "title": "FreshBooks Shuts Down After Security Threat",
    "summary": "FreshBooks, a cloud accounting platform, disabled its services after detecting a security threat, leaving customers unable to access accounts for over 24 hours. The incident stemmed from an unidentified attack vector that prompted the platform to shut down to prevent potential compromise. FreshBooks has since restored operations and advised users to verify account integrity and monitor for suspicious activity.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/freshbooks-takes-accounting-platform-offline-after-security-threat/",
    "publishedAt": "2026-12-18T21:11:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "freshbooks-shuts-down-after-security-threat",
      "article-6549c69c",
      "6549c69c",
      "freshbooks-shuts-down-after-security-threat-17b9a2"
    ]
  },
  {
    "slug": "rhsa-2026-118913-important-red-hat-ansible-automat-ab127821",
    "title": "RHSA-2026:118913: Important: Red Hat Ansible Automation Platform 2.6 Product Security and Bug Fix Update",
    "summary": "An update is now available for Red Hat Ansible Automation Platform 2.6 Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118913",
    "publishedAt": "2026-12-18T21:08:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118913-important-red-hat-ansible-automat",
      "article-ab127821",
      "ab127821",
      "rhsa-2026-118913-important-red-hat-ansible-automat-2ef24a",
      "rhsa-2026-118913-important-red-hat-ansible-automation-platfo"
    ]
  },
  {
    "slug": "rhsa-2026-118891-critical-kpatch-patch-6-12-0-264-b0dbe1a1",
    "title": "RHSA-2026:118891: Critical: kpatch-patch-6_12_0-264_20_1 security update",
    "summary": "An update for kpatch-patch-6_12_0-264_20_1 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118891",
    "publishedAt": "2026-12-18T21:07:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118891-critical-kpatch-patch-6-12-0-264",
      "article-b0dbe1a1",
      "b0dbe1a1",
      "rhsa-2026-118891-critical-kpatch-patch-6-12-0-264-2ef247",
      "rhsa-2026-118891-critical-kpatch-patch-6-12-0-264-20-1-secur"
    ]
  },
  {
    "slug": "rhsa-2026-115812-critical-openshift-container-plat-b4d89bde",
    "title": "RHSA-2026:115812: Critical: OpenShift Container Platform 4.18.64 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.18.64 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.18. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115812",
    "publishedAt": "2026-12-18T21:04:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115812-critical-openshift-container-plat",
      "article-b4d89bde",
      "b4d89bde",
      "rhsa-2026-115812-critical-openshift-container-plat-2ef0e9",
      "rhsa-2026-115812-critical-openshift-container-platform-4-18-"
    ]
  },
  {
    "slug": "rhsa-2026-116565-critical-openshift-container-plat-752b6bca",
    "title": "RHSA-2026:116565: Critical: OpenShift Container Platform 4.17.62 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.17.62 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.17. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116565",
    "publishedAt": "2026-12-18T21:03:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116565-critical-openshift-container-plat",
      "article-752b6bca",
      "752b6bca",
      "rhsa-2026-116565-critical-openshift-container-plat-2ef153",
      "rhsa-2026-116565-critical-openshift-container-platform-4-17-"
    ]
  },
  {
    "slug": "rhsa-2026-115935-critical-openshift-container-plat-654228a2",
    "title": "RHSA-2026:115935: Critical: OpenShift Container Platform 4.16.79 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.16.79 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.16. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115935",
    "publishedAt": "2026-12-18T21:03:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115935-critical-openshift-container-plat",
      "article-654228a2",
      "654228a2",
      "rhsa-2026-115935-critical-openshift-container-plat-2ef0ed",
      "rhsa-2026-115935-critical-openshift-container-platform-4-16-"
    ]
  },
  {
    "slug": "rhsa-2026-118888-critical-kpatch-patch-5-14-0-570-1f102a28",
    "title": "RHSA-2026:118888: Critical: kpatch-patch-5_14_0-570_116_1, kpatch-patch-5_14_0-570_135_1, kpatch-patch-5_14_0-570_159_1, kpatch-patch-5_14_0-570_66_1, and kpatch-patch-5_14_0-570_94_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-570_116_1, kpatch-patch-5_14_0-570_135_1, kpatch-patch-5_14_0-570_159_1, kpatch-patch-5_14_0-570_66_1, and kpatch-patch-5_14_0-570_94_1 is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118888",
    "publishedAt": "2026-12-18T21:01:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118888-critical-kpatch-patch-5-14-0-570",
      "article-1f102a28",
      "1f102a28",
      "rhsa-2026-118888-critical-kpatch-patch-5-14-0-570-2ef247",
      "rhsa-2026-118888-critical-kpatch-patch-5-14-0-570-116-1-kpat"
    ]
  },
  {
    "slug": "rhsa-2026-118892-critical-kpatch-patch-6-12-0-211-baabe6d3",
    "title": "RHSA-2026:118892: Critical: kpatch-patch-6_12_0-211_16_1, kpatch-patch-6_12_0-211_49_1, and kpatch-patch-6_12_0-211_78_1 security update",
    "summary": "An update for kpatch-patch-6_12_0-211_16_1, kpatch-patch-6_12_0-211_49_1, and kpatch-patch-6_12_0-211_78_1 is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118892",
    "publishedAt": "2026-12-18T21:01:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118892-critical-kpatch-patch-6-12-0-211",
      "article-baabe6d3",
      "baabe6d3",
      "rhsa-2026-118892-critical-kpatch-patch-6-12-0-211-2ef247",
      "rhsa-2026-118892-critical-kpatch-patch-6-12-0-211-16-1-kpatc"
    ]
  },
  {
    "slug": "rhsa-2026-118889-critical-kpatch-patch-5-14-0-687-00fb1bfd",
    "title": "RHSA-2026:118889: Critical: kpatch-patch-5_14_0-687_10_1, kpatch-patch-5_14_0-687_42_1, and kpatch-patch-5_14_0-687_69_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-687_10_1, kpatch-patch-5_14_0-687_42_1, and kpatch-patch-5_14_0-687_69_1 is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118889",
    "publishedAt": "2026-12-18T20:58:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118889-critical-kpatch-patch-5-14-0-687",
      "article-00fb1bfd",
      "00fb1bfd",
      "rhsa-2026-118889-critical-kpatch-patch-5-14-0-687-2ef247",
      "rhsa-2026-118889-critical-kpatch-patch-5-14-0-687-10-1-kpatc"
    ]
  },
  {
    "slug": "rhsa-2026-118859-important-php-security-update-08bf1de0",
    "title": "RHSA-2026:118859: Important: php security update",
    "summary": "An update for php is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118859",
    "publishedAt": "2026-12-18T20:52:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118859-important-php-security-update",
      "article-08bf1de0",
      "08bf1de0",
      "rhsa-2026-118859-important-php-security-update-2ef247"
    ]
  },
  {
    "slug": "rhsa-2026-118887-critical-kpatch-patch-5-14-0-427-6c77a715",
    "title": "RHSA-2026:118887: Critical: kpatch-patch-5_14_0-427_100_1, kpatch-patch-5_14_0-427_113_1, kpatch-patch-5_14_0-427_126_1, kpatch-patch-5_14_0-427_146_1, and kpatch-patch-5_14_0-427_164_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-427_100_1, kpatch-patch-5_14_0-427_113_1, kpatch-patch-5_14_0-427_126_1, kpatch-patch-5_14_0-427_146_1, and kpatch-patch-5_14_0-427_164_1 is now available for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118887",
    "publishedAt": "2026-12-18T20:51:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118887-critical-kpatch-patch-5-14-0-427",
      "article-6c77a715",
      "6c77a715",
      "rhsa-2026-118887-critical-kpatch-patch-5-14-0-427-2ef247",
      "rhsa-2026-118887-critical-kpatch-patch-5-14-0-427-100-1-kpat"
    ]
  },
  {
    "slug": "rhsa-2026-118886-critical-kpatch-patch-5-14-0-284-058fd2ca",
    "title": "RHSA-2026:118886: Critical: kpatch-patch-5_14_0-284_148_1, kpatch-patch-5_14_0-284_158_1, kpatch-patch-5_14_0-284_172_1, kpatch-patch-5_14_0-284_188_1, and kpatch-patch-5_14_0-284_204_1 security update",
    "summary": "An update for kpatch-patch-5_14_0-284_148_1, kpatch-patch-5_14_0-284_158_1, kpatch-patch-5_14_0-284_172_1, kpatch-patch-5_14_0-284_188_1, and kpatch-patch-5_14_0-284_204_1 is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118886",
    "publishedAt": "2026-12-18T20:46:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118886-critical-kpatch-patch-5-14-0-284",
      "article-058fd2ca",
      "058fd2ca",
      "rhsa-2026-118886-critical-kpatch-patch-5-14-0-284-2ef247",
      "rhsa-2026-118886-critical-kpatch-patch-5-14-0-284-148-1-kpat"
    ]
  },
  {
    "slug": "rhsa-2026-118858-important-php8-4-security-update-175942f5",
    "title": "RHSA-2026:118858: Important: php8.4 security update",
    "summary": "An update for php8.4 is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118858",
    "publishedAt": "2026-12-18T20:29:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118858-important-php8-4-security-update",
      "article-175942f5",
      "175942f5",
      "rhsa-2026-118858-important-php8-4-security-update-2ef247"
    ]
  },
  {
    "slug": "polish-energy-firms-hit-by-cyberattacks-d1de5ffb",
    "title": "Polish Energy Firms Hit by Cyberattacks",
    "summary": "Polish energy companies Orlen and Tauron experienced cyberattacks that disrupted gas station sales operations and may have compromised internal data. Attackers leveraged phishing and credential theft to gain access to corporate networks, causing temporary shutdowns of point-of-sale systems. Both firms are conducting forensic investigations and have applied security patches to restore full functionality and protect customer transactions.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/polish-energy-giants-hit-by-cyberattacks-disrupting-gas-station-sales/",
    "publishedAt": "2026-12-18T20:12:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "polish-energy-firms-hit-by-cyberattacks",
      "article-d1de5ffb",
      "d1de5ffb",
      "polish-energy-firms-hit-by-cyberattacks-487faf"
    ]
  },
  {
    "slug": "rhsa-2026-118854-important-php-7-4-security-update-db3fe8ed",
    "title": "RHSA-2026:118854: Important: php:7.4 security update",
    "summary": "An update for the php:7.4 module is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118854",
    "publishedAt": "2026-12-18T19:33:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118854-important-php-7-4-security-update",
      "article-db3fe8ed",
      "db3fe8ed",
      "rhsa-2026-118854-important-php-7-4-security-update-2ef246"
    ]
  },
  {
    "slug": "rhsa-2026-118855-important-php-7-4-security-update-4ecc75b1",
    "title": "RHSA-2026:118855: Important: php:7.4 security update",
    "summary": "An update for the php:7.4 module is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118855",
    "publishedAt": "2026-12-18T19:33:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118855-important-php-7-4-security-update",
      "article-4ecc75b1",
      "4ecc75b1",
      "rhsa-2026-118855-important-php-7-4-security-update-2ef246"
    ]
  },
  {
    "slug": "sonicwall-sma-1000-api-authentication-bypass-a248c89f",
    "title": "SonicWall SMA 1000 API Authentication Bypass",
    "summary": "SonicWall SMA 1000 Series (6210, 7210, 8200v) has an authentication bypass in its management API, letting attackers gain privileged access without credentials. The flaw stems from missing credential checks, letting remote attackers run privileged commands; no public exploit yet, but lateral movement possible. SonicWall advises applying the 12.4.3-04052 hot-fix or newer firmware and reviewing the advisory for patch details.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1289",
    "publishedAt": "2026-12-18T19:01:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sonicwall-sma-1000-api-authentication-bypass",
      "article-a248c89f",
      "a248c89f",
      "sonicwall-sma-1000-api-authentication-bypass-4a3d75"
    ]
  },
  {
    "slug": "spring-components-vulnerability-affects-multiple-v-e905a724",
    "title": "Spring Components Vulnerability Affects Multiple Versions",
    "summary": "A vulnerability impacts multiple Spring components, including Spring AI, Spring Data Elasticsearch, and Spring LDAP, with affected versions listed in the advisory. Root cause details are not disclosed, but the flaw could enable attackers to exploit application logic or configuration weaknesses, leading to unauthorized access.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/spring-security-advisory-av26-1288",
    "publishedAt": "2026-12-18T18:53:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "spring-components-vulnerability-affects-multiple-v",
      "article-e905a724",
      "e905a724",
      "spring-components-vulnerability-affects-multiple-v-7742fa",
      "spring-components-vulnerability-affects-multiple-versions"
    ]
  },
  {
    "slug": "google-chrome-vulnerability-affects-stable-channel-b3389395",
    "title": "Google Chrome Vulnerability Affects Stable Channel Versions",
    "summary": "Google Chrome users face a vulnerability affecting stable channel versions prior to 159.0.8154.112 on Windows and Mac, and 159.0.8154.112 on Linux. The flaw allows attackers to execute arbitrary code via a crafted web page, potentially compromising user data. Google has released patches for affected builds; administrators should update Chrome immediately to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/google-security-advisory-av26-1287",
    "publishedAt": "2026-12-18T18:43:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-chrome-vulnerability-affects-stable-channel",
      "article-b3389395",
      "b3389395",
      "google-chrome-vulnerability-affects-stable-channel-170ca7",
      "google-chrome-vulnerability-affects-stable-channel-versions"
    ]
  },
  {
    "slug": "cisco-barracuda-edge-devices-targeted-by-exploited-6d9c2fc1",
    "title": "Cisco, Barracuda Edge Devices Targeted by Exploited Flaws",
    "summary": "Cisco and Barracuda edge devices are currently exploited through multiple high-severity vulnerabilities listed in CISA’s Known Exploited Vulnerabilities catalog. The flaws allow attackers to bypass authentication or run arbitrary code, potentially compromising traffic and device configuration; no CVE IDs are disclosed. Administrators should immediately apply vendor patches or replace affected devices, following CISA guidance and monitoring for related exploit activity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/perimeter/max-severity-cisco-barracuda-edge-device-flaws-under-attack",
    "publishedAt": "2026-12-18T18:38:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisco-barracuda-edge-devices-targeted-by-exploited",
      "article-6d9c2fc1",
      "6d9c2fc1",
      "cisco-barracuda-edge-devices-targeted-by-exploited-3fede1",
      "cisco-barracuda-edge-devices-targeted-by-exploited-flaws"
    ]
  },
  {
    "slug": "italy-bans-social-media-for-children-under-13-34148ff4",
    "title": "Italy Bans Social Media for Children Under 13",
    "summary": "Italy enacted a law banning social media access for users under 13, aligning with Turkey, Australia, Indonesia, and Malaysia. The regulation prohibits platforms from allowing minors to create accounts or view content, requiring age verification and parental consent. Tech firms must update their age-verification processes and adjust terms of service to comply with the new law.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/italy-social-media-ban-children",
    "publishedAt": "2026-12-18T18:32:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "italy-bans-social-media-for-children-under-13",
      "article-34148ff4",
      "34148ff4",
      "italy-bans-social-media-for-children-under-13-675c45"
    ]
  },
  {
    "slug": "red-hat-issues-php-security-update-for-rhel-9-6-68d28b34",
    "title": "Red Hat Issues PHP Security Update for RHEL 9.6",
    "summary": "Red Hat released a PHP security update for Red Hat Enterprise Linux 9.6 Extended Update Support, addressing multiple vulnerabilities. The update mitigates several CVE-identified flaws with varying CVSS scores, though specific identifiers are listed in the advisory references. Customers should apply the update immediately to maintain system security and comply with Red Hat’s extended support policy.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118840",
    "publishedAt": "2026-12-18T18:23:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-php-security-update-for-rhel-9-6",
      "article-68d28b34",
      "68d28b34",
      "red-hat-issues-php-security-update-for-rhel-9-6-2ef246"
    ]
  },
  {
    "slug": "red-hat-issues-shadow-utils-security-update-812a7817",
    "title": "Red Hat Issues Shadow-Utils Security Update",
    "summary": "Red Hat released a security update for shadow-utils on Red Hat Enterprise Linux 10, addressing multiple critical vulnerabilities. The patch fixes several CVE-identified issues with varying CVSS scores, detailed in the advisory references. Users should apply the update promptly to ensure system integrity and comply with Red Hat’s support guidelines.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118837",
    "publishedAt": "2026-12-18T18:21:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-shadow-utils-security-update",
      "article-812a7817",
      "812a7817",
      "red-hat-issues-shadow-utils-security-update-2ef246"
    ]
  },
  {
    "slug": "police-disrupt-akira-ta393-phishes-gulf-targets-do-a9e0d6e4",
    "title": "Police Disrupt Akira, TA393 Phishes Gulf Targets, DoJ Breached",
    "summary": "Police disrupted Akira's infrastructure, TA393 built rapport with Gulf targets before phishing, and AI-assisted attackers breached the DoJ via NemesIIS. The NemesIIS worm exploits a zero-day IIS flaw, enabling remote code execution and credential theft, while phishing emails deliver malicious attachments. Law enforcement dismantled Akira's command-and-control servers; the DoJ should apply Microsoft patches, enable MFA, and monitor outbound traffic.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/the-good-the-bad-and-the-ugly-in-cybersecurity-week-51-8/",
    "publishedAt": "2026-12-18T18:06:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "police-disrupt-akira-ta393-phishes-gulf-targets-do",
      "article-a9e0d6e4",
      "a9e0d6e4",
      "police-disrupt-akira-ta393-phishes-gulf-targets-do-720580",
      "police-disrupt-akira-ta393-phishes-gulf-targets-doj-breached"
    ]
  },
  {
    "slug": "rust-backdoor-suomirat-deployed-via-clickfix-attac-1a9f80e8",
    "title": "Rust Backdoor SUOMIRAT Deployed via ClickFix Attacks",
    "summary": "A Rust-based backdoor, SUOMIRAT, is deployed via ClickFix social-engineering that serves malicious DLL loaders from compromised WordPress sites through KongTuke traffic distribution. The loader decrypts, decompresses, and maps an embedded Rust agent into memory, enabling stealthy persistence and command-and-control. Block KongTuke domains, update web-application firewalls, and monitor DLL injection patterns to mitigate SUOMIRAT.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-rust-based-suomirat-backdoor-with.html",
    "publishedAt": "2026-12-18T17:45:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rust-backdoor-suomirat-deployed-via-clickfix-attac",
      "article-1a9f80e8",
      "1a9f80e8",
      "rust-backdoor-suomirat-deployed-via-clickfix-attac-318991",
      "rust-backdoor-suomirat-deployed-via-clickfix-attacks"
    ]
  },
  {
    "slug": "mitel-micollab-vulnerabilities-exploited-including-b48d5e90",
    "title": "Mitel MiCollab Vulnerabilities Exploited, Including CVE-2026-146888 RCE",
    "summary": "Hackers exploit eight vulnerabilities in Mitel MiCollab and MiVoice Business Solution Virtual Instance, targeting audio and web components. CVE-2026-146888, a command injection with CVSS 9.0, permits unauthenticated remote code execution, letting attackers run arbitrary commands. Mitel issued a hardening script; users must apply it and install the latest patch immediately.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-eight-mitel-micollab.html",
    "publishedAt": "2026-12-18T17:44:35.000Z",
    "cves": [
      "CVE-2026-146888"
    ],
    "additionalSources": [],
    "aliases": [
      "mitel-micollab-vulnerabilities-exploited-including",
      "article-b48d5e90",
      "b48d5e90",
      "mitel-micollab-vulnerabilities-exploited-including-4f4d36",
      "mitel-micollab-vulnerabilities-exploited-including-cve-2026-"
    ]
  },
  {
    "slug": "red-hat-releases-php-security-update-for-rhel-9-4-c4940716",
    "title": "Red Hat Releases PHP Security Update for RHEL 9.4",
    "summary": "Red Hat issued a PHP security update for Red Hat Enterprise Linux 9.4 Update Services for SAP Solutions, addressing multiple vulnerabilities. The update carries an Important impact rating, though specific CVE identifiers and CVSS scores are referenced in the advisory's links. Security teams should apply the patch immediately to mitigate the identified weaknesses and maintain system integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118811",
    "publishedAt": "2026-12-18T17:17:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-php-security-update-for-rhel-9-4",
      "article-c4940716",
      "c4940716",
      "red-hat-releases-php-security-update-for-rhel-9-4-2ef246"
    ]
  },
  {
    "slug": "red-hat-releases-php-security-update-for-rhel-9-8-ab466d84",
    "title": "Red Hat Releases PHP Security Update for RHEL 9.8",
    "summary": "Red Hat issued a PHP security update for Red Hat Enterprise Linux 9.8 Extended Update Support, addressing multiple vulnerabilities. The advisory rates the update as Important, with CVE references and CVSS scores available in the links. Applying the patch promptly is recommended to close the identified security gaps and ensure system stability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118808",
    "publishedAt": "2026-12-18T17:16:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-php-security-update-for-rhel-9-8",
      "article-ab466d84",
      "ab466d84",
      "red-hat-releases-php-security-update-for-rhel-9-8-2ef246"
    ]
  },
  {
    "slug": "govee-devices-vulnerable-to-remote-takeover-via-de-9bf52ecb",
    "title": "Govee Devices Vulnerable to Remote Takeover via Default Key",
    "summary": "A hard-coded default key in Govee’s firmware allowed remote takeover of all 37.6 million devices, from smart lights to kettles. The flaw permits unauthenticated attackers to execute arbitrary commands, potentially compromising device control and user privacy, with a public PoC. Govee released a firmware update that removes the default key; users should upgrade immediately and disable remote management.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/a-not-so-secret-key-exposed-every-govee-smart-device-on-the-planet",
    "publishedAt": "2026-12-18T17:10:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "govee-devices-vulnerable-to-remote-takeover-via-de",
      "article-9bf52ecb",
      "9bf52ecb",
      "govee-devices-vulnerable-to-remote-takeover-via-de-768eed",
      "govee-devices-vulnerable-to-remote-takeover-via-default-key"
    ]
  },
  {
    "slug": "rhsa-2026-118809-important-php-security-update-6def5194",
    "title": "RHSA-2026:118809: Important: php security update",
    "summary": "An update for php is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118809",
    "publishedAt": "2026-12-18T17:01:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118809-important-php-security-update",
      "article-6def5194",
      "6def5194",
      "rhsa-2026-118809-important-php-security-update-2ef246"
    ]
  },
  {
    "slug": "microsoft-accelerates-post-quantum-cryptography-tr-e70b8ab2",
    "title": "Microsoft Accelerates Post-Quantum Cryptography Transition",
    "summary": "Microsoft outlines a strategy to accelerate the industry’s shift toward post-quantum cryptography, addressing the impending threat of quantum-enabled attacks. The article explains the technical challenges of replacing legacy asymmetric algorithms with quantum-resistant primitives, noting performance trade-offs and interoperability constraints. It recommends phased adoption, standardization participation, and ongoing monitoring of emerging PQC algorithms to ensure secure deployment.",
    "category": "General",
    "severity": "LOW",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/18/accelerating-the-transition-to-stronger-cryptography/",
    "publishedAt": "2026-12-18T17:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-accelerates-post-quantum-cryptography-tr",
      "article-e70b8ab2",
      "e70b8ab2",
      "microsoft-accelerates-post-quantum-cryptography-tr-19e6d7",
      "microsoft-accelerates-post-quantum-cryptography-transition"
    ]
  },
  {
    "slug": "mdash-detects-cryptographic-weaknesses-in-source-c-151da717",
    "title": "MDASH Detects Cryptographic Weaknesses in Source Code",
    "summary": "Microsoft introduces MDASH, a static analysis tool that scans source code for cryptographic primitives and flags insecure or deprecated algorithms. The engine flags legacy ciphers, weak key lengths, and quantum-resistant gaps, offering a security impact assessment. Users can apply remediation steps, update to PQC-ready libraries, and integrate MDASH into CI pipelines to maintain cryptographic hygiene.",
    "category": "General",
    "severity": "LOW",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/18/mdash-helps-teams-strengthen-cryptography-in-source-code/",
    "publishedAt": "2026-12-18T17:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "mdash-detects-cryptographic-weaknesses-in-source-c",
      "article-151da717",
      "151da717",
      "mdash-detects-cryptographic-weaknesses-in-source-c-102302",
      "mdash-detects-cryptographic-weaknesses-in-source-code"
    ]
  },
  {
    "slug": "chrome-dev-channel-updated-to-162-0-8222-0-6c06f90a",
    "title": "Chrome Dev Channel Updated to 162.0.8222.0",
    "summary": "Google Chrome’s Dev channel received an update to version 162.0.8222.0 for Windows, macOS, and Linux platforms. The release includes various bug fixes and performance improvements, with a detailed change log available in the project’s Git repository. Users on the Dev channel should install the update promptly and report any new issues through the Chrome bug-tracking system or community forum.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-dev-for-desktop-update_0214075180.html",
    "publishedAt": "2026-12-18T16:58:32.345Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-dev-channel-updated-to-162-0-8222-0",
      "article-6c06f90a",
      "6c06f90a",
      "chrome-dev-channel-updated-to-162-0-8222-0-6d7c9f"
    ]
  },
  {
    "slug": "rpki-trust-anchor-outage-affects-bgp-routing-eaa250b1",
    "title": "RPKI Trust Anchor Outage Affects BGP Routing",
    "summary": "On November 18, 2026, a renewed RPKI Trust Anchor from RIPE NCC caused an outage that disrupted validation for several networks, destabilizing BGP. The incident exposed the fragility of a single trust anchor and showed how missing ROAs can lead to route hijacks. The article recommends deploying multiple trust anchors, fallback validation, and RPKI status monitoring to mitigate future outages.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/bgp-during-rpki-outage/",
    "publishedAt": "2026-12-18T16:45:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rpki-trust-anchor-outage-affects-bgp-routing",
      "article-eaa250b1",
      "eaa250b1",
      "rpki-trust-anchor-outage-affects-bgp-routing-663070"
    ]
  },
  {
    "slug": "nemesiis-exploits-single-http-request-for-system-a-1dcbb896",
    "title": "NemesIIS Exploits Single HTTP Request for SYSTEM Access",
    "summary": "NemesIIS lets attackers inject ASP.NET code via a single unauthenticated HTTP request against vulnerable web servers. The flaw grants attackers access to machine keys, deploys web shells, and escalates privileges to SYSTEM, enabling full control over the compromised host. Administrators should patch affected IIS installations, restrict anonymous access, and monitor for anomalous code execution or unauthorized key usage.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/nemesiis-from-one-http-request-to-stolen-machine-keys/",
    "publishedAt": "2026-12-18T16:08:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nemesiis-exploits-single-http-request-for-system-a",
      "article-1dcbb896",
      "1dcbb896",
      "nemesiis-exploits-single-http-request-for-system-a-c9ac18",
      "nemesiis-exploits-single-http-request-for-system-access"
    ]
  },
  {
    "slug": "adding-custom-codeql-queries-to-code-scanning-8044a967",
    "title": "Adding Custom CodeQL Queries to Code Scanning",
    "summary": "GitHub provides instructions for configuring advanced settings to incorporate custom CodeQL queries into its code scanning workflow. The guide covers selecting query packs, modifying query parameters, and validating results to enhance security analysis coverage. Developers should follow the steps to extend scanning capabilities, ensuring custom queries are properly integrated and maintained.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/security/adding-custom-codeql-queries-to-code-scanning/",
    "publishedAt": "2026-12-18T16:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "adding-custom-codeql-queries-to-code-scanning",
      "article-8044a967",
      "8044a967",
      "adding-custom-codeql-queries-to-code-scanning-3156b1"
    ]
  },
  {
    "slug": "rhsa-2026-118765-critical-kpatch-patch-4-18-0-553-51d0e8e2",
    "title": "RHSA-2026:118765: Critical: kpatch-patch-4_18_0-553_109_1, kpatch-patch-4_18_0-553_125_1, kpatch-patch-4_18_0-553_158_1, kpatch-patch-4_18_0-553_189_1, and kpatch-patch-4_18_0-553_85_1 security update",
    "summary": "An update for kpatch-patch-4_18_0-553_109_1, kpatch-patch-4_18_0-553_125_1, kpatch-patch-4_18_0-553_158_1, kpatch-patch-4_18_0-553_189_1, and kpatch-patch-4_18_0-553_85_1 is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118765",
    "publishedAt": "2026-12-18T15:45:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118765-critical-kpatch-patch-4-18-0-553",
      "article-51d0e8e2",
      "51d0e8e2",
      "rhsa-2026-118765-critical-kpatch-patch-4-18-0-553-2ef243",
      "rhsa-2026-118765-critical-kpatch-patch-4-18-0-553-109-1-kpat"
    ]
  },
  {
    "slug": "british-tax-agency-was-hacked-and-never-told-8-5-m-b6bd4f18",
    "title": "British tax agency was hacked and never told 8.5 million people their data was stolen",
    "summary": "The Information Commission, Britain’s data protection watchdog, reprimanded HMRC on Friday over its failure to patch CVE-2017-10271 - an “easily exploitable” vulnerability in Oracle’s WebLogic server first disclosed in 2017.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/british-tax-agency-hacked-and-never-told-victims",
    "publishedAt": "2026-12-18T15:22:00.000Z",
    "cves": [
      "CVE-2017-10271"
    ],
    "additionalSources": [],
    "aliases": [
      "british-tax-agency-was-hacked-and-never-told-8-5-m",
      "article-b6bd4f18",
      "b6bd4f18",
      "british-tax-agency-was-hacked-and-never-told-8-5-m-440d99",
      "british-tax-agency-was-hacked-and-never-told-8-5-million-peo"
    ]
  },
  {
    "slug": "polish-energy-firms-face-cyberattacks-and-data-bre-fbd963e3",
    "title": "Polish Energy Firms Face Cyberattacks and Data Breach",
    "summary": "Polish energy giants Orlen and Tauron reported cyber incidents, with Orlen experiencing a disruptive attack and Tauron investigating a data breach. The attacks likely targeted operational infrastructure and potentially compromised sensitive data, though specific details and affected systems remain unconfirmed. Both companies are conducting forensic investigations and are expected to apply patches and strengthen security controls to mitigate further risk.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/poland-orlen-tauron-cyber-incidents-disruptions",
    "publishedAt": "2026-12-18T15:21:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "polish-energy-firms-face-cyberattacks-and-data-bre",
      "article-fbd963e3",
      "fbd963e3",
      "polish-energy-firms-face-cyberattacks-and-data-bre-8f8eb9",
      "polish-energy-firms-face-cyberattacks-and-data-breach"
    ]
  },
  {
    "slug": "booking-com-identity-provider-breach-exposes-passp-1d214aca",
    "title": "Booking.com Identity Provider Breach Exposes Passport Photos",
    "summary": "A breach at an identity verification provider used by Booking.com exposed customers’ identity documents and photos. The incident involved unauthorized database access, potentially leaking passport and ID images, but no credential theft or financial data compromise was reported. Booking.com and the provider should conduct forensic analysis, notify affected users, and enforce stricter access controls and encryption for stored documents.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/data-breaches/2026/12/booking-com-data-breach-puts-customers-passports-and-ids-at-risk",
    "publishedAt": "2026-12-18T15:02:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "booking-com-identity-provider-breach-exposes-passp",
      "article-1d214aca",
      "1d214aca",
      "booking-com-identity-provider-breach-exposes-passp-382863",
      "booking-com-identity-provider-breach-exposes-passport-photos"
    ]
  },
  {
    "slug": "com-affiliated-attackers-hijack-identities-for-clo-d78ab052",
    "title": "Com-Affiliated Attackers Hijack Identities for Cloud Lateral Extortion",
    "summary": "Unit 42 reports that Com-affiliated attackers are exploiting compromised enterprise identities to move laterally within cloud environments and demand ransom. The operation uses stolen credentials, cloud IAM misconfigurations, and privileged access to exfiltrate data or lock services, enabling extortion without encryption. Defenders should enforce least-privilege IAM, monitor anomalous identity activity, and enable multi-factor authentication to detect and block lateral movements.",
    "category": "General",
    "severity": "HIGH",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/identity-extortion-cloud-lateral-movement/",
    "publishedAt": "2026-12-18T15:00:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "com-affiliated-attackers-hijack-identities-for-clo",
      "article-d78ab052",
      "d78ab052",
      "com-affiliated-attackers-hijack-identities-for-clo-19fd06",
      "com-affiliated-attackers-hijack-identities-for-cloud-lateral"
    ]
  },
  {
    "slug": "chatbots-pose-policy-and-regulatory-risks-361251e4",
    "title": "Chatbots Pose Policy and Regulatory Risks",
    "summary": "AI chatbots can violate company policies, disclose sensitive data, and trigger regulatory risks in enterprise environments. The root cause is insufficient guardrails and automated security testing in production, leading to policy breaches and data leaks. Organizations should implement continuous guardrails and automated testing by security teams to mitigate these risks.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/chatbots-are-your-frontline-and-your-biggest-risk/",
    "publishedAt": "2026-12-18T15:00:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chatbots-pose-policy-and-regulatory-risks",
      "article-361251e4",
      "361251e4",
      "chatbots-pose-policy-and-regulatory-risks-7ee875"
    ]
  },
  {
    "slug": "ownership-time-metric-delays-risk-reduction-2b99dd82",
    "title": "Ownership Time Metric Delays Risk Reduction",
    "summary": "An article discusses how lack of reporting time to ownership delays risk reduction across teams. The piece emphasizes building a metric to track ownership time, enabling clearer accountability. It recommends that organizations implement processes to capture, analyze, and act on ownership timelines, thereby accelerating risk mitigation and reducing delays across projects.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/ownership-is-your-largest-hidden-delay-reducing-risk",
    "publishedAt": "2026-12-18T15:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ownership-time-metric-delays-risk-reduction",
      "article-2b99dd82",
      "2b99dd82",
      "ownership-time-metric-delays-risk-reduction-2b6ef0"
    ]
  },
  {
    "slug": "hackers-target-ai-gateways-to-steal-openai-api-key-4aa32011",
    "title": "Hackers Target AI Gateways to Steal OpenAI API Keys and AWS Cloud Credentials",
    "summary": "An attacker sent 267 requests to an internet-facing AI gateway between October 10 and 16, 2026, in an apparent bid to steal OpenAI API keys, AWS cloud credentials, and other secrets. The campaign, dubbed Mooncrack, targeted LiteLLM proxies and the tool interfaces used by AI agents.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-gateways/",
    "publishedAt": "2026-12-18T14:57:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-target-ai-gateways-to-steal-openai-api-key",
      "article-4aa32011",
      "4aa32011",
      "hackers-target-ai-gateways-to-steal-openai-api-key-4eadf1",
      "hackers-target-ai-gateways-to-steal-openai-api-keys-and-aws-"
    ]
  },
  {
    "slug": "self-spreading-xred-malware-targets-industrial-net-be269024",
    "title": "Self-Spreading XRed Malware Targets Industrial Networks, Raising Risks for Critical Infrastructure",
    "summary": "XRed, a Windows backdoor that can spread through infected files, helped drive a rise in malware detections on industrial computers in East Asia in the third quarter of 2026. Kaspersky blocked the variant mainly in mainland China and noted active spread in electric power and in companies that engineer and integrate industrial control systems (ICS).",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/self-spreading-xred-malware/",
    "publishedAt": "2026-12-18T14:57:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "self-spreading-xred-malware-targets-industrial-net",
      "article-be269024",
      "be269024",
      "self-spreading-xred-malware-targets-industrial-net-27dfdd",
      "self-spreading-xred-malware-targets-industrial-networks-rais"
    ]
  },
  {
    "slug": "ai-coding-agents-accelerate-attackers-head-start-1e607faf",
    "title": "AI Coding Agents Accelerate Attackers' Head Start",
    "summary": "The discussion highlights how attackers leverage AI coding agents to gain a head start in exploiting software supply chains. The conversation explains that AI-driven code generation can accelerate vulnerability discovery and deployment, increasing risk for fast-moving startups. The speakers recommend integrating secure coding practices, continuous monitoring, and AI-aware threat modeling to mitigate these emerging risks.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/vlad-kachur-securing-ai-development",
    "publishedAt": "2026-12-18T14:54:26.900Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-coding-agents-accelerate-attackers-head-start",
      "article-1e607faf",
      "1e607faf",
      "ai-coding-agents-accelerate-attackers-head-start-17e478"
    ]
  },
  {
    "slug": "red-hat-issues-important-update-for-php-8-3-5325f0c2",
    "title": "Red Hat Issues Important Update for php:8.3",
    "summary": "Red Hat released an Important security update for the php:8.3 module on Enterprise Linux 9.6 Extended Update Support, addressing multiple vulnerabilities. The update mitigates several high-severity flaws, each with a CVSS base score documented in the referenced CVE links, but no active exploitation has been reported. Customers should apply the RHSA-2026:118750 update immediately to ensure protection against the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118750",
    "publishedAt": "2026-12-18T14:40:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-update-for-php-8-3",
      "article-5325f0c2",
      "5325f0c2",
      "red-hat-issues-important-update-for-php-8-3-2ef243"
    ]
  },
  {
    "slug": "deloitte-breach-gemini-titanium-crypto-theft-and-m-bbf8687b",
    "title": "Deloitte Breach, Gemini Titanium, Crypto Theft, and More",
    "summary": "Highlights include a Deloitte breach affecting 390,000 users, a Google Gemini Titanium rollout, and a record-setting crypto theft. Reports also cover the NemesIIS worm, a Barnes & Noble incident, and a critical VMware Kubernetes flaw enabling remote code execution. Teams should patch the Kubernetes flaw, monitor for Deloitte credential compromise, and review Gemini Titanium security settings.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/in-other-news-deloitte-breach-affects-390k-googles-gemini-titanium-record-crypto-theft/",
    "publishedAt": "2026-12-18T14:36:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "deloitte-breach-gemini-titanium-crypto-theft-and-m",
      "article-bbf8687b",
      "bbf8687b",
      "deloitte-breach-gemini-titanium-crypto-theft-and-m-54aa22",
      "deloitte-breach-gemini-titanium-crypto-theft-and-more"
    ]
  },
  {
    "slug": "1password-breach-via-stolen-github-token-820ab298",
    "title": "1Password Breach via Stolen GitHub Token",
    "summary": "A threat actor exploited a stolen GitHub CLI OAuth token belonging to a 1Password developer to access the company's internal repository. The attacker downloaded sensitive data and injected malicious code, compromising the integrity of 1Password’s codebase and potentially exposing user credentials. 1Password should revoke the compromised token, conduct a full code audit, and enforce multi-factor authentication for all developer accounts.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/fake-job-interview-led-to-1password-data-breach/",
    "publishedAt": "2026-12-18T14:31:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "1password-breach-via-stolen-github-token",
      "article-820ab298",
      "820ab298",
      "1password-breach-via-stolen-github-token-2d4a62"
    ]
  },
  {
    "slug": "fake-atlantic-council-portal-delivers-backdoors-to-406dddd1",
    "title": "Fake Atlantic Council Portal Delivers Backdoors to Mac, Windows",
    "summary": "Hackers deployed a counterfeit Atlantic Council meeting portal to deliver malicious backdoors to Mac and Windows systems. The operation, named RandApp, also spoofed a CBS News site with a fake guest invitation form, using social engineering to prompt malware downloads. Security teams should verify meeting URLs, block malicious domains, and run anti-malware scans to detect and remove the backdoors.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-atlantic-council-meetings/",
    "publishedAt": "2026-12-18T14:26:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-atlantic-council-portal-delivers-backdoors-to",
      "article-406dddd1",
      "406dddd1",
      "fake-atlantic-council-portal-delivers-backdoors-to-aa0ae9",
      "fake-atlantic-council-portal-delivers-backdoors-to-mac-windo"
    ]
  },
  {
    "slug": "fbi-warns-of-cita-used-by-north-korean-apt-28a6e15c",
    "title": "FBI Warns of CITA Used by North Korean APT",
    "summary": "The FBI warned that North Korean group TraderTraitor uses a front called CITA to lure victims into fake job interviews and code-review tests. These staged interactions covertly install malware, enabling the group to conduct blockchain attacks and exfiltrate cryptocurrency. Security teams should verify employment offers, scrutinize code-review requests, and deploy endpoint detection to block the payload.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/fbi-warns-of-fake-cita-lab-company-operating-as-north-korean-front",
    "publishedAt": "2026-12-18T14:20:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fbi-warns-of-cita-used-by-north-korean-apt",
      "article-28a6e15c",
      "28a6e15c",
      "fbi-warns-of-cita-used-by-north-korean-apt-46847e"
    ]
  },
  {
    "slug": "chrome-dev-162-released-for-android-12334a11",
    "title": "Chrome Dev 162 Released for Android",
    "summary": "Google released Chrome Dev 162 (162.0.8222.0) for Android, now available on Google Play. The update includes new features and changes listed in the Git log, with details on web platform updates provided via the Chromium blog. Users are encouraged to file bugs if issues arise, and the release notes are accessible through the Chrome Release Team's documentation.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-dev-for-android-update_0422599747.html",
    "publishedAt": "2026-12-18T14:13:32.110Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-dev-162-released-for-android",
      "article-12334a11",
      "12334a11",
      "chrome-dev-162-released-for-android-319dfc"
    ]
  },
  {
    "slug": "deloitte-payroll-breach-exposes-ssns-and-bank-data-6d1fe3d4",
    "title": "Deloitte Payroll Breach Exposes SSNs and Bank Data",
    "summary": "An breach of Deloitte LLP’s payroll system exposed data for 389,450 individuals, including names, Social Security numbers, dates of birth, and bank account details. The incident, reported in a December 15 Texas attorney general filing, indicates a data leakage that could enable identity theft and financial fraud. Persons should monitor accounts, change passwords, and consider credit monitoring services.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/deloitte-payroll-data-breach/",
    "publishedAt": "2026-12-18T14:01:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "deloitte-payroll-breach-exposes-ssns-and-bank-data",
      "article-6d1fe3d4",
      "6d1fe3d4",
      "deloitte-payroll-breach-exposes-ssns-and-bank-data-2a4484"
    ]
  },
  {
    "slug": "huntress-2026-rapid-response-recap-2a1c2d5b",
    "title": "Huntress 2026 Rapid Response Recap",
    "summary": "Huntress publishes a recap of its 2026 Rapid Response operations, highlighting the year's most significant incidents. The article outlines the response methodology, lessons learned, and strategic predictions for 2027, offering insights into evolving threat landscapes. It serves as a knowledge base for security teams to refine incident handling and preparedness strategies.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/2026-rapid-response-rewind",
    "publishedAt": "2026-12-18T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "huntress-2026-rapid-response-recap",
      "article-2a1c2d5b",
      "2a1c2d5b",
      "huntress-2026-rapid-response-recap-fca7d8"
    ]
  },
  {
    "slug": "g7-urges-more-support-for-smes-amid-rising-attacks-07f1598b",
    "title": "G7 Urges More Support for SMEs Amid Rising Attacks",
    "summary": "The G7 Working Group on Cybersecurity highlighted that escalating attacks on small and midsize enterprises threaten supply chains and the broader economy. The advisory notes that SMEs lack sufficient defensive resources, increasing their vulnerability to credential theft, ransomware, and supply-chain compromise. The group recommends expanded federal funding, shared threat intelligence, and targeted training to bolster SME resilience.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cybersecurity-operations/increasing-attacks-small-businesses-government-support",
    "publishedAt": "2026-12-18T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "g7-urges-more-support-for-smes-amid-rising-attacks",
      "article-07f1598b",
      "07f1598b",
      "g7-urges-more-support-for-smes-amid-rising-attacks-58efdf"
    ]
  },
  {
    "slug": "node-js-vulnerability-in-json-parse-fixed-in-26-15-8bcb1191",
    "title": "Node.js Vulnerability in JSON.parse Fixed in 26.15.1",
    "summary": "Node.js versions prior to 26.15.1 and 27.0.0-alpha.0.4.0 contain a critical vulnerability affecting JSON.parse functionality. The flaw allows attackers to execute arbitrary code during JSON parsing, potentially leading to remote code execution on affected servers. Users should upgrade to Node.js 26.15.1 or later, and apply any additional patches released by the Node.js security team.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/nodejs-security-advisory-av26-1286",
    "publishedAt": "2026-12-18T13:56:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "node-js-vulnerability-in-json-parse-fixed-in-26-15",
      "article-8bcb1191",
      "8bcb1191",
      "node-js-vulnerability-in-json-parse-fixed-in-26-15-0bdd0f",
      "node-js-vulnerability-in-json-parse-fixed-in-26-15-1"
    ]
  },
  {
    "slug": "dspm-tool-rankings-for-2027-628d2705",
    "title": "DSPM Tool Rankings for 2027",
    "summary": "The article ranks top DSPM solutions for 2027, showing how they locate hidden sensitive data, classify it, and flag exposure risks. Wiz leads, Cyera excels in classification depth, and the piece maps vendor integrations. These rankings help organizations pick DSPM tools that match their data discovery, classification, and exposure mitigation needs.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/best-dspm-tools/",
    "publishedAt": "2026-12-18T13:31:36.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "dspm-tool-rankings-for-2027",
      "article-628d2705",
      "628d2705",
      "dspm-tool-rankings-for-2027-759ff7"
    ]
  },
  {
    "slug": "ai-attacks-threaten-us-banks-likely-state-actors-4cca0351",
    "title": "AI Attacks Threaten US Banks, Likely State Actors",
    "summary": "AI-powered cyberattacks targeting major US banks have escalated, with executives noting the speed and sophistication of the attempts. Analysts attribute a significant portion of the activity to China and other state actors, indicating a potential nation-state campaign. Security teams should monitor AI-driven threat indicators, enforce strict access controls, and prepare incident response plans for potential disruptions.",
    "category": "Nation State",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-powered-cyberattacks-on-us-banks/",
    "publishedAt": "2026-12-18T13:22:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-attacks-threaten-us-banks-likely-state-actors",
      "article-4cca0351",
      "4cca0351",
      "ai-attacks-threaten-us-banks-likely-state-actors-5322c1"
    ]
  },
  {
    "slug": "servicenow-ai-platform-vulnerabilities-pushed-in-m-db025372",
    "title": "ServiceNow AI Platform Vulnerabilities Pushed in Multiple Patches",
    "summary": "ServiceNow AI Platform is affected by multiple undisclosed vulnerabilities across several patch versions, as detailed in advisory AV26-1285. The advisory lists affected releases for Australia, Brazil, and Zurich patches, but does not disclose CVE identifiers or exploit details. Administrators should review the provided links and apply any available updates as soon as they are released.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/servicenow-security-advisory-av26-1285",
    "publishedAt": "2026-12-18T13:21:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "servicenow-ai-platform-vulnerabilities-pushed-in-m",
      "article-db025372",
      "db025372",
      "servicenow-ai-platform-vulnerabilities-pushed-in-m-6496ee",
      "servicenow-ai-platform-vulnerabilities-pushed-in-multiple-pa"
    ]
  },
  {
    "slug": "progress-flowmon-vulnerability-cve-2026-142106-pus-f49108a3",
    "title": "Progress Flowmon Vulnerability CVE-2026-142106 Pushed in Advisory",
    "summary": "Progress Software Flowmon is impacted by CVE-2026-142106, as noted in advisory AV26-1284. The vulnerability affects Flowmon versions prior to 12.5.12, 13.0.17, and 13.1.6, but the advisory does not disclose a CVSS score or exploit status. Users should review the provided links and apply any available updates to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/progress-security-advisory-av26-1284",
    "publishedAt": "2026-12-18T13:17:59.000Z",
    "cves": [
      "CVE-2026-142106"
    ],
    "additionalSources": [],
    "aliases": [
      "progress-flowmon-vulnerability-cve-2026-142106-pus",
      "article-f49108a3",
      "f49108a3",
      "progress-flowmon-vulnerability-cve-2026-142106-pus-1ddd48",
      "progress-flowmon-vulnerability-cve-2026-142106-pushed-in-adv"
    ]
  },
  {
    "slug": "barracuda-esg-root-access-exploit-cve-2026-151754-832a8881",
    "title": "Barracuda ESG Root Access Exploit (CVE-2026-151754)",
    "summary": "Unauthenticated attackers exploited CVE-2026-151754 to execute commands on Barracuda Email Security Gateway appliances via log file manipulation. The flaw, rated CVSS 9.2, allows full root takeover and log deletion, and has been actively used in the wild on a limited number of devices. Barracuda released a patch on Wednesday; administrators should apply the update immediately to prevent further exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/barracuda-esg-flaw-exploited-cve-2026-151754/",
    "publishedAt": "2026-12-18T13:02:58.000Z",
    "cves": [
      "CVE-2026-151754"
    ],
    "additionalSources": [],
    "aliases": [
      "barracuda-esg-root-access-exploit-cve-2026-151754",
      "article-832a8881",
      "832a8881",
      "barracuda-esg-root-access-exploit-cve-2026-151754-60d82f"
    ]
  },
  {
    "slug": "microsoft-scan-unleashes-azure-storage-outage-bd18b854",
    "title": "Microsoft Scan Unleashes Azure Storage Outage",
    "summary": "An internal Microsoft security scan triggered a dormant Host Agent bug that disabled Azure Storage servers across multiple regions. The flaw allowed unauthorized manipulation of storage service configuration, leading to a denial of service that persisted until the bug was patched. Microsoft released an emergency patch and advised customers to apply the update immediately to restore service availability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/microsoft-security-scan-triggered-major-azure-outage/",
    "publishedAt": "2026-12-18T12:53:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-scan-unleashes-azure-storage-outage",
      "article-bd18b854",
      "bd18b854",
      "microsoft-scan-unleashes-azure-storage-outage-46ff7e"
    ]
  },
  {
    "slug": "whatsapp-scam-hijacks-accounts-via-fake-voting-pag-09be38f0",
    "title": "WhatsApp Scam Hijacks Accounts via Fake Voting Page",
    "summary": "The Pointe Fisher phishing campaign lures WhatsApp users with a fake ballet contest voting page, tricking them into linking an attacker’s device to their account. Once linked, the attacker gains access to the victim’s messages and contact list, enabling further social engineering. Security teams should block the malicious URL, enforce two-factor authentication, and educate users about suspicious voting links.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/pointe-fisher/",
    "publishedAt": "2026-12-18T12:52:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "whatsapp-scam-hijacks-accounts-via-fake-voting-pag",
      "article-09be38f0",
      "09be38f0",
      "whatsapp-scam-hijacks-accounts-via-fake-voting-pag-501fc4",
      "whatsapp-scam-hijacks-accounts-via-fake-voting-page"
    ]
  },
  {
    "slug": "palo-alto-secures-clutch-deal-for-ai-protection-f956a512",
    "title": "Palo Alto Secures Clutch Deal for AI Protection",
    "summary": "Palo Alto Networks announced the acquisition of Clutch Security, integrating its AI agent discovery and identity protection into the Prisma AIRS and Idira platforms. The deal, valued at approximately $500 million, aims to enhance automated threat detection across cloud and on-premises environments. Palo Alto will roll out the combined capabilities in the coming months, with no immediate security impact reported.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/palo-alto-networks-confirms-clutch-security-deal-following-reported-500m-talks/",
    "publishedAt": "2026-12-18T12:20:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "palo-alto-secures-clutch-deal-for-ai-protection",
      "article-f956a512",
      "f956a512",
      "palo-alto-secures-clutch-deal-for-ai-protection-314e34"
    ]
  },
  {
    "slug": "litellm-proxy-flaws-permit-admin-takeover-946ee5ce",
    "title": "LiteLLM Proxy Flaws Permit Admin Takeover",
    "summary": "Flaws in the LiteLLM proxy allow any caller with a valid key to gain full administrative control of the gateway and read stored secrets. The vulnerabilities enable attackers to steal AI provider API keys and the gateway’s master key, potentially compromising downstream services. Maintain developers should apply the latest patch, disable unused administrative interfaces, and rotate all exposed keys immediately.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-litellm-proxy-flaws-enable.html",
    "publishedAt": "2026-12-18T12:02:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "litellm-proxy-flaws-permit-admin-takeover",
      "article-946ee5ce",
      "946ee5ce",
      "litellm-proxy-flaws-permit-admin-takeover-2758cc"
    ]
  },
  {
    "slug": "ai-reconstructs-shredded-documents-in-minutes-50612564",
    "title": "AI Reconstructs Shredded Documents in Minutes",
    "summary": "An AI model, 6.3 Astra, can reconstruct shredded documents from overhead scans, fully recovering four cross-cut shredded files in 20 minutes. The method disperses shreds in a clear box, captures thousands of strobe-light photos, and uses a neural network to assemble fragments without prior context.",
    "category": "General",
    "severity": "LOW",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/ai-used-to-recover-shredded-documents.html",
    "publishedAt": "2026-12-18T12:01:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-reconstructs-shredded-documents-in-minutes",
      "article-50612564",
      "50612564",
      "ai-reconstructs-shredded-documents-in-minutes-97de6f"
    ]
  },
  {
    "slug": "cisa-adds-ten-exploited-mitel-acronis-vulnerabilit-13b819c6",
    "title": "CISA Adds Ten Exploited Mitel, Acronis Vulnerabilities",
    "summary": "CISA expanded its Known Exploited Vulnerabilities catalog by adding ten new CVEs affecting Mitel MiCollab and Acronis Backup. The list includes CVE-2026-146857, a Mitel MiCollab SQL injection that permits unauthenticated attackers to execute arbitrary SQL commands and exfiltrate data. Affected vendors should deploy the latest patches, and security teams must monitor for exploitation attempts against these vulnerabilities.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/18/cisa-adds-10-known-exploited-vulnerabilities-catalog",
    "publishedAt": "2026-12-18T12:00:00.000Z",
    "cves": [
      "CVE-2026-146857"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-ten-exploited-mitel-acronis-vulnerabilit",
      "article-13b819c6",
      "13b819c6",
      "cisa-adds-ten-exploited-mitel-acronis-vulnerabilit-3505be",
      "cisa-adds-ten-exploited-mitel-acronis-vulnerabilities"
    ]
  },
  {
    "slug": "pingam-self-hosted-vulnerability-grants-elevated-a-a1464ef6",
    "title": "PingAM Self-Hosted Vulnerability Grants Elevated Access",
    "summary": "Ping Identity’s self-hosted PingAM suffers an improper validation flaw that attackers exploit to gain elevated access. The vulnerability arises from default, unhardened configurations that bypass authentication checks, enabling privilege escalation to administrative roles. Administrators should harden PingAM settings, apply the latest security patch, and restrict default credentials immediately in production.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/critical-ping-identity-vulnerability-exploited-in-attacks/",
    "publishedAt": "2026-12-18T11:41:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pingam-self-hosted-vulnerability-grants-elevated-a",
      "article-a1464ef6",
      "a1464ef6",
      "pingam-self-hosted-vulnerability-grants-elevated-a-1931f0",
      "pingam-self-hosted-vulnerability-grants-elevated-access"
    ]
  },
  {
    "slug": "suspected-iranian-hackers-use-fake-atlantic-counci-ff23813f",
    "title": "Suspected Iranian Hackers Use Fake Atlantic Council and CBS News Sites to Deliver Backdoors",
    "summary": "A suspected Iranian cyber espionage campaign has leveraged fake Atlantic Council and CBS News pages to host macOS and Windows backdoors, according to new findings from Iru. It's assessed that the goal of the campaign is to target think-tank fellows, former officials, and outside experts.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/suspected-iranian-hackers-use-fake.html",
    "publishedAt": "2026-12-18T11:37:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "suspected-iranian-hackers-use-fake-atlantic-counci",
      "article-ff23813f",
      "ff23813f",
      "suspected-iranian-hackers-use-fake-atlantic-counci-7e7b56",
      "suspected-iranian-hackers-use-fake-atlantic-council-and-cbs-"
    ]
  },
  {
    "slug": "validate-ai-guardrails-with-real-prompt-injection-19d5bd09",
    "title": "Validate AI Guardrails with Real Prompt Injection Tests",
    "summary": "Security teams test firewalls, EDR, and email gateways on a schedule, but AI application controls often remain unverified. Many AI guardrails are configured but not exercised against real prompt injection or jailbreak attacks, leaving gaps in protection. Regularly validate AI guardrails by simulating real attacks to ensure controls effectively block malicious prompts and prevent data leakage.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/how-to-prove-your-ai-guardrails-stop.html",
    "publishedAt": "2026-12-18T11:25:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "validate-ai-guardrails-with-real-prompt-injection",
      "article-19d5bd09",
      "19d5bd09",
      "validate-ai-guardrails-with-real-prompt-injection-48141d",
      "validate-ai-guardrails-with-real-prompt-injection-tests"
    ]
  },
  {
    "slug": "barracuda-esg-command-injection-exploited-in-zero-1a12da58",
    "title": "Barracuda ESG Command Injection Exploited in Zero-Day Attacks",
    "summary": "Barracuda Networks’ Email Security Gateway (ESG) suffered a command injection vulnerability exploited in zero-day attacks. The flaw allows unauthenticated attackers to execute arbitrary commands on the ESG appliance, potentially compromising network traffic and data integrity. Barracuda released patches for all supported ESG firmware versions; administrators should apply the update immediately and verify command-execution restrictions.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/barracuda-patches-security-gateway-zero-day-exploited-in-attacks/",
    "publishedAt": "2026-12-18T11:24:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "barracuda-esg-command-injection-exploited-in-zero",
      "article-1a12da58",
      "1a12da58",
      "barracuda-esg-command-injection-exploited-in-zero-1c4bd4",
      "barracuda-esg-command-injection-exploited-in-zero-day-attack"
    ]
  },
  {
    "slug": "apache-traffic-server-receives-39-security-patches-7963e492",
    "title": "Apache Traffic Server Receives 39 Security Patches",
    "summary": "Apache Software Foundation released patches for 39 vulnerabilities in Apache Traffic Server, including two critical flaws with CVSS 10.0. The high-severity bugs allow attackers to bypass proxy request filtering and, in some 10.2.x configurations, evade IP-based access controls. Administrators should upgrade to versions 9.2.17 or 10.2.2 to eliminate the vulnerabilities and disable any legacy proxy features.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/apache-traffic-server-patches-39.html",
    "publishedAt": "2026-12-18T11:13:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apache-traffic-server-receives-39-security-patches",
      "article-7963e492",
      "7963e492",
      "apache-traffic-server-receives-39-security-patches-75bb3a"
    ]
  },
  {
    "slug": "persona-adds-voice-attestation-to-counter-phishing-95e4faf8",
    "title": "Persona Adds Voice Attestation to Counter Phishing",
    "summary": "Persona has launched automated Voice Attestation, a spoken authorization feature that builds on its existing identity verification and liveness detection. During a short video selfie, users recite randomized digits and confirm the action, allowing businesses to verify presence and intent before proceeding. This capability helps detect phishing and injection attempts, giving users a chance to spot scams before authorization.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/persona-voice-attestation/",
    "publishedAt": "2026-12-18T11:05:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "persona-adds-voice-attestation-to-counter-phishing",
      "article-95e4faf8",
      "95e4faf8",
      "persona-adds-voice-attestation-to-counter-phishing-12db63"
    ]
  },
  {
    "slug": "drupal-json-api-data-leak-exploited-via-cve-2026-1-e8883add",
    "title": "Drupal JSON:API Data Leak Exploited via CVE-2026-154269",
    "summary": "Drupal’s JSON:API module is compromised by CVE-2026-154269, enabling unauthenticated attackers to read restricted data. The flaw bypasses authentication checks, exposing sensitive content such as user profiles and configuration files without requiring credentials. Drupal maintainers have issued a patch; site administrators should update to the latest release and restrict API access.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/second-anthropic-found-drupal-flaw-comes-under-attack/",
    "publishedAt": "2026-12-18T11:04:15.000Z",
    "cves": [
      "CVE-2026-154269"
    ],
    "additionalSources": [],
    "aliases": [
      "drupal-json-api-data-leak-exploited-via-cve-2026-1",
      "article-e8883add",
      "e8883add",
      "drupal-json-api-data-leak-exploited-via-cve-2026-1-5fe9a8",
      "drupal-json-api-data-leak-exploited-via-cve-2026-154269"
    ]
  },
  {
    "slug": "red-hat-offers-free-pqc-readiness-review-5f5d0430",
    "title": "Red Hat Offers Free PQC Readiness Review",
    "summary": "Red Hat offers a free global PQC Readiness Review to help enterprises evaluate their infrastructure for quantum-ready security. The engagement identifies PQC gaps, outlines a migration path, and addresses the “harvest-now, decrypt-later” threat that lets adversaries capture encrypted traffic for future decryption. Organizations should book the free review to plan quantum-resistant controls before quantum computers become operational.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/red-hat-pqc-readiness-review/",
    "publishedAt": "2026-12-18T10:56:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-offers-free-pqc-readiness-review",
      "article-5f5d0430",
      "5f5d0430",
      "red-hat-offers-free-pqc-readiness-review-12c63d"
    ]
  },
  {
    "slug": "russian-cybercriminal-sentenced-for-scada-attack-f-44c4857d",
    "title": "Russian Cybercriminal Sentenced for SCADA Attack Funding",
    "summary": "Artem Vladimirovich Revenskii, a Russian cybercriminal, paid a state-backed group to breach SCADA systems at oil and gas sites and attempted to sell the attack to buyers. He pleaded guilty in May to wire-fraud conspiracy and is serving a 100-month U.S. federal prison sentence. The case underscores legal risks for those enabling industrial sabotage and the need for supply-chain vigilance.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/russian-cybercriminal-scada-attacks/",
    "publishedAt": "2026-12-18T10:55:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "russian-cybercriminal-sentenced-for-scada-attack-f",
      "article-44c4857d",
      "44c4857d",
      "russian-cybercriminal-sentenced-for-scada-attack-f-5c3914",
      "russian-cybercriminal-sentenced-for-scada-attack-funding"
    ]
  },
  {
    "slug": "fiorano-launches-ai-shield-to-block-malicious-requ-aaebd324",
    "title": "Fiorano Launches AI Shield to Block Malicious Requests",
    "summary": "Fiorano Software announced Fiorano AI Shield, an on-premise AI cybersecurity product that sits beside API gateways, AI agents, and applications. It blocks prompt injection, jailbreaks, data leakage, suspicious logins, and covers the full OWASP Top 10, including injection and XSS. Deploying the shield alongside existing gateways adds a defensive layer that stops malicious requests before they reach critical business systems.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/fiorano-ai-shield/",
    "publishedAt": "2026-12-18T10:49:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fiorano-launches-ai-shield-to-block-malicious-requ",
      "article-aaebd324",
      "aaebd324",
      "fiorano-launches-ai-shield-to-block-malicious-requ-697ec2",
      "fiorano-launches-ai-shield-to-block-malicious-requests"
    ]
  },
  {
    "slug": "gitlab-19-7-adds-agent-development-safeguards-2ceb5b7c",
    "title": "GitLab 19.7 Adds Agent Development Safeguards",
    "summary": "GitLab 19.7 introduces over 270 new capabilities to secure agent-driven software development at scale. New features govern agent coding skills, detect breaking changes before merges, uncover leaked secrets with a detection engine, and control daily agent spend. Teams should enable these safeguards, enforce code reviews, and monitor agent usage to maintain security and cost efficiency.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/gitlab-19-7-new-capabilities/",
    "publishedAt": "2026-12-18T10:40:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gitlab-19-7-adds-agent-development-safeguards",
      "article-2ceb5b7c",
      "2ceb5b7c",
      "gitlab-19-7-adds-agent-development-safeguards-20491a"
    ]
  },
  {
    "slug": "ironscales-blocks-prompt-injection-attacks-before-b64efe29",
    "title": "Ironscales blocks prompt injection attacks before AI assistants read emails",
    "summary": "Ironscales has announced Agentic Shield, which finds instructions hidden in email for AI assistants such as Microsoft 365 Copilot and Gemini and quarantines the message before the assistant reads it. Three more releases protect other paths attackers exploit because the inbox trusts them: employees’ own accounts, long-time vendors and outbound mail.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/ironscales-agentic-shield/",
    "publishedAt": "2026-12-18T10:29:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ironscales-blocks-prompt-injection-attacks-before",
      "article-b64efe29",
      "b64efe29",
      "ironscales-blocks-prompt-injection-attacks-before-407a9d",
      "ironscales-blocks-prompt-injection-attacks-before-ai-assista"
    ]
  },
  {
    "slug": "windows-11-update-fails-at-99-reinstall-may-be-nee-73f87306",
    "title": "Windows 11 Update Fails at 99 %, Reinstall May Be Needed",
    "summary": "Microsoft Windows 11 PCs fail to install the December 2026 security update, reaching 99 % progress. The failure triggers error 0x800f081f; affected PCs initiate automatic repair via Windows Update, but some may require a full reinstall. Microsoft recommends automatic repair, and if unsuccessful, reinstalling the current Windows 11 to resolve the update failure; KB5135566 notes the issue.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/windows-11-update-fails/",
    "publishedAt": "2026-12-18T10:29:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-11-update-fails-at-99-reinstall-may-be-nee",
      "article-73f87306",
      "73f87306",
      "windows-11-update-fails-at-99-reinstall-may-be-nee-25f398",
      "windows-11-update-fails-at-99-reinstall-may-be-needed"
    ]
  },
  {
    "slug": "deloitte-exposes-payroll-data-of-390-000-employees-3156699d",
    "title": "Deloitte Exposes Payroll Data of 390,000 Employees",
    "summary": "In September, attackers breached Deloitte’s systems, exfiltrating payroll data of nearly 390,000 employees. The breach leveraged undisclosed vulnerabilities in Deloitte’s internal access controls, exposing sensitive personal and financial information; no evidence of credential theft was reported. Deloitte has notified affected staff and is conducting a forensic investigation, urging employees to monitor accounts and change passwords.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/deloitte-breach-exposed-payroll-data-of-nearly-390-000-employees/",
    "publishedAt": "2026-12-18T10:20:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "deloitte-exposes-payroll-data-of-390-000-employees",
      "article-3156699d",
      "3156699d",
      "deloitte-exposes-payroll-data-of-390-000-employees-67c1d3"
    ]
  },
  {
    "slug": "upwind-integrates-ai-security-amid-market-consolid-22c80fe9",
    "title": "Upwind Integrates AI Security Amid Market Consolidation",
    "summary": "Upwind is building AI security into its cloud security platform amid AI security vendor consolidation. While tech firms acquire specialized vendors, Upwind integrates AI protection to keep pace with rapid AI development and meet CISOs' demand for unified defense. Enterprises should evaluate Upwind's integrated solution for AI threat detection and include it in their cloud security strategy.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/upwind-ai-security/",
    "publishedAt": "2026-12-18T09:50:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "upwind-integrates-ai-security-amid-market-consolid",
      "article-22c80fe9",
      "22c80fe9",
      "upwind-integrates-ai-security-amid-market-consolid-5c9c09",
      "upwind-integrates-ai-security-amid-market-consolidation"
    ]
  },
  {
    "slug": "booking-com-exposes-customer-id-verification-data-3dd1d9b5",
    "title": "Booking.com Exposes Customer ID Verification Data",
    "summary": "Booking.com customers’ identity verification data may have been accessed by unauthorized third parties through an independent verification service provider. The breach’s origin remains unclear, with Booking.com not disclosing the provider’s identity, the access timeline, or the attack vector. Affected customers are advised to monitor accounts, review personal data, and consider additional identity protection measures.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/booking-com-identity-verification-data-breach/",
    "publishedAt": "2026-12-18T09:46:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "booking-com-exposes-customer-id-verification-data",
      "article-3dd1d9b5",
      "3dd1d9b5",
      "booking-com-exposes-customer-id-verification-data-86d439"
    ]
  },
  {
    "slug": "cisa-warns-of-three-actively-exploited-flaws-affec-e5154707",
    "title": "CISA Warns of Three Actively Exploited Flaws Affecting Barracuda, Ping Identity and Drupal",
    "summary": "The U.S. Cybersecurity and Infrastructure Security Agency (CISA) added three actively exploited flaws to its Known Exploited Vulnerabilities (KEV) Catalog on December 17, 2026. The CISA alert covers Barracuda Email Security Gateway, Ping Identity PingAM and Drupal core. Federal civilian agencies face a December 20 remediation deadline for all three flaws. The flaw is tracked as CVE-2026-133146.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cisa-warns-of-three-actively-exploited-flaws/",
    "publishedAt": "2026-12-18T09:36:40.000Z",
    "cves": [
      "CVE-2026-133146"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-warns-of-three-actively-exploited-flaws-affec",
      "article-e5154707",
      "e5154707",
      "cisa-warns-of-three-actively-exploited-flaws-affec-7da3e3",
      "cisa-warns-of-three-actively-exploited-flaws-affecting-barra"
    ]
  },
  {
    "slug": "north-korean-hackers-use-fake-job-interviews-to-st-d8790ce3",
    "title": "North Korean Hackers Use Fake Job Interviews to Steal Crypto Companies’ Credentials and Funds",
    "summary": "North Korean hackers used a fake blockchain company called CITA Lab to lure cryptocurrency employees into job interviews and turn coding tests into a route to corporate funds. The FBI attributed the campaign to TraderTraitor, a North Korean threat group that targeted development operations, or DevOps, staff at blockchain and cryptocurrency companies.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/fake-job-interviews-2/",
    "publishedAt": "2026-12-18T09:17:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "north-korean-hackers-use-fake-job-interviews-to-st",
      "article-d8790ce3",
      "d8790ce3",
      "north-korean-hackers-use-fake-job-interviews-to-st-6f1eaf",
      "north-korean-hackers-use-fake-job-interviews-to-steal-crypto"
    ]
  },
  {
    "slug": "sonicwall-alerts-to-sma1000-authentication-bypass-dc4db216",
    "title": "SonicWall Alerts to SMA1000 Authentication Bypass",
    "summary": "SonicWall reported attackers targeting a critical authentication bypass flaw in its SMA1000 appliance. The flaw allows unauthenticated attackers to read configuration and gain OS control, and was publicly patched on Thursday, but exploitation attempts were observed. SonicWall released a patch on Thursday; customers should apply the update immediately and verify appliance integrity.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/sonicwall-warns-of-critical-sma1000-flaw-targeted-in-attacks/",
    "publishedAt": "2026-12-18T09:16:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sonicwall-alerts-to-sma1000-authentication-bypass",
      "article-dc4db216",
      "dc4db216",
      "sonicwall-alerts-to-sma1000-authentication-bypass-684e43"
    ]
  },
  {
    "slug": "barracuda-esg-exploit-cve-2026-151754-enables-root-1173c5a4",
    "title": "Barracuda ESG Exploit CVE-2026-151754 Enables Root Access",
    "summary": "Barracuda issued a warning after attackers leveraged CVE-2026-151754 to gain root access on its ESG appliances. The flaw allows attackers to delete audit logs and install persistent files, undermining system integrity and facilitating further compromise. Barracuda released a patch; users should apply the update promptly and monitor for unauthorized file changes.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/barracuda-warns-of-third-exploited-esg-vulnerability-since-november/",
    "publishedAt": "2026-12-18T09:12:30.000Z",
    "cves": [
      "CVE-2026-151754"
    ],
    "additionalSources": [],
    "aliases": [
      "barracuda-esg-exploit-cve-2026-151754-enables-root",
      "article-1173c5a4",
      "1173c5a4",
      "barracuda-esg-exploit-cve-2026-151754-enables-root-94be40",
      "barracuda-esg-exploit-cve-2026-151754-enables-root-access"
    ]
  },
  {
    "slug": "abbott-cancer-diagnostics-breach-affects-14-5-mill-c5f85453",
    "title": "Abbott Cancer Diagnostics Breach Affects 14.5 Million",
    "summary": "A data breach at Abbott’s Cancer Diagnostics, formerly Exact Sciences, exposed personal and health data of nearly 14.5 million individuals. Unauthorized access to files containing identifiers, medical records, and demographic data occurred, though no credential theft was reported. Abbott notified affected persons on December 11, 2026, and urged users to monitor for suspicious activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/abbott-cancer-diagnostics-breach/",
    "publishedAt": "2026-12-18T09:12:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "abbott-cancer-diagnostics-breach-affects-14-5-mill",
      "article-c5f85453",
      "c5f85453",
      "abbott-cancer-diagnostics-breach-affects-14-5-mill-7b2670",
      "abbott-cancer-diagnostics-breach-affects-14-5-million"
    ]
  },
  {
    "slug": "sonicwall-releases-patch-for-sma1000-cve-2026-1526-09f0b959",
    "title": "SonicWall Releases Patch for SMA1000 CVE-2026-152654",
    "summary": "SonicWall issued a fix for the authentication bypass flaw in its SMA1000 appliance, identified as CVE-2026-152654. The vulnerability permits unauthenticated attackers to read configuration files and gain full operating system control, and was actively exploited in suspected attacks. SonicWall released the patch on Thursday; administrators should apply the update immediately and verify appliance security posture.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/sonicwall-fixes-sma-1000-flaw-after-suspected-attacks/",
    "publishedAt": "2026-12-18T09:06:31.000Z",
    "cves": [
      "CVE-2026-152654"
    ],
    "additionalSources": [],
    "aliases": [
      "sonicwall-releases-patch-for-sma1000-cve-2026-1526",
      "article-09f0b959",
      "09f0b959",
      "sonicwall-releases-patch-for-sma1000-cve-2026-1526-60e035",
      "sonicwall-releases-patch-for-sma1000-cve-2026-152654"
    ]
  },
  {
    "slug": "chrome-cve-2026-155242-enables-remote-code-executi-7071d522",
    "title": "Chrome CVE-2026-155242 Enables Remote Code Execution",
    "summary": "Google Chrome versions older than 159.0.8154.112 are vulnerable to CVE-2026-155242, enabling remote code execution via crafted HTML. The flaw bypasses the browser’s sandbox by exploiting a memory corruption bug in the rendering engine, allowing arbitrary code execution outside the browser. Google rolled out the fix to Windows, macOS, and Linux on December 17; users should install the latest Chrome update.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/google-chrome-rce-vulnerability-2/",
    "publishedAt": "2026-12-18T08:57:13.000Z",
    "cves": [
      "CVE-2026-155242"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-cve-2026-155242-enables-remote-code-executi",
      "article-7071d522",
      "7071d522",
      "chrome-cve-2026-155242-enables-remote-code-executi-10d046",
      "chrome-cve-2026-155242-enables-remote-code-execution"
    ]
  },
  {
    "slug": "cisa-adds-cve-2026-133146-to-kev-catalog-20b6220e",
    "title": "CISA Adds CVE-2026-133146 to KEV Catalog",
    "summary": "CISA added CVE-2026-133146, a CVSS 9.5 input validation flaw, to its KEV catalog for PingAM, Barracuda ESG, and Drupal. The flaw lets unauthenticated attackers bypass input checks, enabling remote code execution and full system compromise, and is actively exploited. Affected vendors should apply patches immediately; security teams must monitor for exploitation indicators and enforce strict input validation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/cisa-flags-21-flaws-under-active-attack.html",
    "publishedAt": "2026-12-18T08:56:08.000Z",
    "cves": [
      "CVE-2026-133146"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-cve-2026-133146-to-kev-catalog",
      "article-20b6220e",
      "20b6220e",
      "cisa-adds-cve-2026-133146-to-kev-catalog-7957a9"
    ]
  },
  {
    "slug": "critical-sonicwall-authentication-bypass-vulnerabi-6c53a184",
    "title": "Critical SonicWall Authentication Bypass Vulnerability Actively Exploited in Attacks",
    "summary": "SonicWall has warned of suspected attempts to exploit a critical authentication bypass vulnerability in its Secure Mobile Access (SMA) 1000 Series appliances. The flaw, tracked as CVE-2026-152654, has a severity score of 9.8 out of 10. SonicWall has not confirmed that any customer systems were compromised, but it urges administrators to update affected appliances immediately.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/sonicwall-authentication-bypass-vulnerability-exploited/",
    "publishedAt": "2026-12-18T08:50:19.000Z",
    "cves": [
      "CVE-2026-152654"
    ],
    "additionalSources": [],
    "aliases": [
      "critical-sonicwall-authentication-bypass-vulnerabi",
      "article-6c53a184",
      "6c53a184",
      "critical-sonicwall-authentication-bypass-vulnerabi-4e9756",
      "critical-sonicwall-authentication-bypass-vulnerability-activ"
    ]
  },
  {
    "slug": "ai-powered-hackers-break-into-banks-to-manipulate-f8f580e6",
    "title": "AI-Powered Hackers Break Into Banks to Manipulate Payment Systems and Steal Money",
    "summary": "A cybercrime operation linked to Storm-3358 used an AI agent to break into financial systems and tamper with payouts at lenders and payment companies. The operators chose the targets and supplied the accounts that would receive the money.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ai-powered-hackers-2/",
    "publishedAt": "2026-12-18T08:39:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-powered-hackers-break-into-banks-to-manipulate",
      "article-f8f580e6",
      "f8f580e6",
      "ai-powered-hackers-break-into-banks-to-manipulate-78c7e6",
      "ai-powered-hackers-break-into-banks-to-manipulate-payment-sy"
    ]
  },
  {
    "slug": "redis-development-systems-breached-exposing-intern-f94e03bc",
    "title": "Redis Development Systems Breached, Exposing Internal Credentials and Customer Database Backups",
    "summary": "Redis has confirmed that an attacker breached its development systems, exposed internal credentials, and stole 8.4 MB of backup data from 26 customer databases. In its December 17 incident update, the company said it completed its release review and found that the attacker did not modify, replace, or publish any Redis software.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/redis-development-systems-breached/",
    "publishedAt": "2026-12-18T08:29:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "redis-development-systems-breached-exposing-intern",
      "article-f94e03bc",
      "f94e03bc",
      "redis-development-systems-breached-exposing-intern-6e5cc4",
      "redis-development-systems-breached-exposing-internal-credent"
    ]
  },
  {
    "slug": "1password-breach-tied-to-fake-job-interview-malwar-67c3e660",
    "title": "1Password breach tied to fake job interview malware",
    "summary": "1Password disclosed attackers used a fake job interview to deliver malware to a developer's PC, accessing customer data from a November breach. The malware leveraged credential theft and lateral movement to exfiltrate sensitive user information, but no ongoing compromise was confirmed. 1Password urged affected users to review activity, reset passwords, and enabled extra security controls while investigating the incident.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/1password-links-november-security-breach-to-fake-job-interview/",
    "publishedAt": "2026-12-18T08:13:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "1password-breach-tied-to-fake-job-interview-malwar",
      "article-67c3e660",
      "67c3e660",
      "1password-breach-tied-to-fake-job-interview-malwar-7cd933",
      "1password-breach-tied-to-fake-job-interview-malware"
    ]
  },
  {
    "slug": "red-hat-kernel-update-for-rhel-9-8-eus-0c5428a4",
    "title": "Red Hat kernel update for RHEL 9.8 EUS",
    "summary": "Red Hat released a kernel update for RHEL 9.8 EUS, fixing vulnerabilities that could enable privilege escalation or denial of service. The patch addresses multiple CVE-referenced bugs, each with a CVSS base score indicating medium-to-high impact, but no active exploitation has been observed. Red Hat advises applying the update immediately via yum/dnf to secure the kernel against the disclosed flaws.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118674",
    "publishedAt": "2026-12-18T08:00:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-kernel-update-for-rhel-9-8-eus",
      "article-0c5428a4",
      "0c5428a4",
      "red-hat-kernel-update-for-rhel-9-8-eus-2ef23f"
    ]
  },
  {
    "slug": "linux-ip-stack-race-condition-via-rss-and-fragment-07572ef1",
    "title": "Linux IP Stack Race Condition via RSS and Fragmentation",
    "summary": "Linux kernel TCP stack race condition CVE-2026-98432 can be triggered by concurrent packets of a single connection. The flaw occurs when Receive-Side Scaling and IP fragmentation overlap, potentially leading to inconsistent state updates and memory corruption, though no exploit is known. Kernel maintainers advise applying the latest stable release or backporting the patch to mitigate the concurrency issue.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Google Project Zero",
    "sourceUrl": "https://projectzero.google/2026/12/linux-ip-concurrency.html",
    "publishedAt": "2026-12-18T08:00:00.000Z",
    "cves": [
      "CVE-2026-98432"
    ],
    "additionalSources": [],
    "aliases": [
      "linux-ip-stack-race-condition-via-rss-and-fragment",
      "article-07572ef1",
      "07572ef1",
      "linux-ip-stack-race-condition-via-rss-and-fragment-e8d54c",
      "linux-ip-stack-race-condition-via-rss-and-fragmentation"
    ]
  },
  {
    "slug": "broadcom-unveils-13-vmware-vulnerabilities-three-c-85542e50",
    "title": "Broadcom Unveils 13 VMware Vulnerabilities, Three Critical Flaws",
    "summary": "Broadcom disclosed 13 VMware vulnerabilities, including three critical flaws that let an attacker with administrator privileges inside a virtual machine execute code on the host. VMSA-2026-0012 lists the flaws affecting ESX, vCenter, Workstation, Fusion, and Remote Console with CVSS up to 9.3. Broadcom has issued patches for all affected products; administrators should apply them promptly and verify host isolation controls.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-vmware-code-execution-flaws/",
    "publishedAt": "2026-12-18T07:59:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "broadcom-unveils-13-vmware-vulnerabilities-three-c",
      "article-85542e50",
      "85542e50",
      "broadcom-unveils-13-vmware-vulnerabilities-three-c-6fdd0a",
      "broadcom-unveils-13-vmware-vulnerabilities-three-critical-fl"
    ]
  },
  {
    "slug": "red-hat-kernel-update-for-rhel-9-6-eus-43161405",
    "title": "Red Hat kernel update for RHEL 9.6 EUS",
    "summary": "Red Hat released a kernel update for RHEL 9.6 EUS, fixing vulnerabilities that could enable privilege escalation or denial of service. The patch addresses multiple CVE-referenced bugs, each with a CVSS base score indicating medium-to-high impact, but no active exploitation has been observed. Red Hat advises applying the update immediately via yum/dnf to secure the kernel against the disclosed flaws.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118675",
    "publishedAt": "2026-12-18T07:52:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-kernel-update-for-rhel-9-6-eus",
      "article-43161405",
      "43161405",
      "red-hat-kernel-update-for-rhel-9-6-eus-2ef23f"
    ]
  },
  {
    "slug": "red-hat-kernel-update-for-rhel-10-0-eus-f927e3d9",
    "title": "Red Hat kernel update for RHEL 10.0 EUS",
    "summary": "Red Hat released a kernel update for RHEL 10.0 EUS, fixing vulnerabilities that could enable privilege escalation or denial of service. The patch addresses multiple CVE-referenced bugs, each with a CVSS base score indicating medium-to-high impact, but no active exploitation has been observed. Red Hat advises applying the update immediately via yum/dnf to secure the kernel against the disclosed flaws.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118673",
    "publishedAt": "2026-12-18T07:48:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-kernel-update-for-rhel-10-0-eus",
      "article-f927e3d9",
      "f927e3d9",
      "red-hat-kernel-update-for-rhel-10-0-eus-2ef23f"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-9-2-sap-d932821e",
    "title": "Red Hat Issues Kernel Update for RHEL 9.2 SAP",
    "summary": "Red Hat released a kernel security update for RHEL 9.2 Update Services for SAP Solutions, addressing multiple vulnerabilities. The update mitigates undisclosed kernel flaws that could allow local privilege escalation or remote code execution, with CVSS scores available via referenced CVE links. Administrators should apply the latest kernel package immediately to maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118676",
    "publishedAt": "2026-12-18T07:26:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-9-2-sap",
      "article-d932821e",
      "d932821e",
      "red-hat-issues-kernel-update-for-rhel-9-2-sap-2ef23f"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-8-8-sap-7fea1555",
    "title": "Red Hat Issues Kernel Update for RHEL 8.8 SAP",
    "summary": "Red Hat released a kernel security update for RHEL 8.8 Update Services for SAP Solutions and Telecommunications, addressing multiple vulnerabilities. The update mitigates undisclosed kernel flaws that could enable local privilege escalation or remote code execution, with CVSS scores available via referenced CVE links. Administrators should apply the latest kernel package immediately to maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118678",
    "publishedAt": "2026-12-18T07:05:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-8-8-sap",
      "article-7fea1555",
      "7fea1555",
      "red-hat-issues-kernel-update-for-rhel-8-8-sap-2ef23f"
    ]
  },
  {
    "slug": "red-helm-releases-php-update-for-rhel7-els-0e57422c",
    "title": "Red Helm Releases PHP Update for RHEL7 ELS",
    "summary": "Red Helm released a PHP security update for RHEL7 Extended Lifecycle Support, fixing multiple vulnerabilities that could enable remote code execution or privilege escalation. The advisory cites multiple CVEs with CVSS scores, but no single CVE ID is highlighted. Apply the patch immediately and restart PHP services per Red Helm guidance.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118672",
    "publishedAt": "2026-12-18T07:04:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-helm-releases-php-update-for-rhel7-els",
      "article-0e57422c",
      "0e57422c",
      "red-helm-releases-php-update-for-rhel7-els-2ef23f"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-8-6-advanced-34bad842",
    "title": "Red Hat Issues Kernel Update for RHEL 8.6 Advanced Support",
    "summary": "Red Hat released a kernel security update for RHEL 8.6 Advanced Mission Critical Update Support and Extended Update Support Long-Life Add-On, addressing multiple vulnerabilities. The update mitigates undisclosed kernel flaws that could allow local privilege escalation or remote code execution, with CVSS scores available via referenced CVE links. Administrators should apply the latest kernel package immediately to maintain system integrity.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118679",
    "publishedAt": "2026-12-18T06:58:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-8-6-advanced",
      "article-34bad842",
      "34bad842",
      "red-hat-issues-kernel-update-for-rhel-8-6-advanced-2ef23f",
      "red-hat-issues-kernel-update-for-rhel-8-6-advanced-support"
    ]
  },
  {
    "slug": "rhsa-2026-118680-important-kernel-security-update-06b6b5cb",
    "title": "RHSA-2026:118680: Important: kernel security update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118680",
    "publishedAt": "2026-12-18T06:57:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118680-important-kernel-security-update",
      "article-06b6b5cb",
      "06b6b5cb",
      "rhsa-2026-118680-important-kernel-security-update-2ef23f"
    ]
  },
  {
    "slug": "rhsa-2026-118677-important-kernel-rt-security-upda-db759d91",
    "title": "RHSA-2026:118677: Important: kernel-rt security update",
    "summary": "An update for kernel-rt is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118677",
    "publishedAt": "2026-12-18T06:48:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118677-important-kernel-rt-security-upda",
      "article-db759d91",
      "db759d91",
      "rhsa-2026-118677-important-kernel-rt-security-upda-2ef23f",
      "rhsa-2026-118677-important-kernel-rt-security-update"
    ]
  },
  {
    "slug": "scam-invoice-mimics-legitimate-permit-documents-3cc09877",
    "title": "Scam Invoice Mimics Legitimate Permit Documents",
    "summary": "A fraudster targeted a family office by sending a fake permit invoice that replicated real municipal letterhead and addresses. The attacker likely harvested details from public networking profiles, business filings, permit records, and licensing directories to craft the convincing document. Security teams should verify invoice authenticity, cross-check vendor details, and educate staff on recognizing forged municipal documentation.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/ben-skean-360-privacy-family-office-scam/",
    "publishedAt": "2026-12-18T06:30:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "scam-invoice-mimics-legitimate-permit-documents",
      "article-3cc09877",
      "3cc09877",
      "scam-invoice-mimics-legitimate-permit-documents-415cf3"
    ]
  },
  {
    "slug": "1password-breach-via-stolen-developer-token-7dc600e7",
    "title": "1Password Breach via Stolen Developer Token",
    "summary": "An attacker used a stolen 1Password developer token to inject unreviewed code into a production service and exfiltrate customer account records. The breach did not compromise encrypted vaults or their keys, and no vault data was accessed. 1Password rolled back the service, disclosed the theft, and is tightening code-review and token-management controls.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/1password-hack-began-with-fake-job.html",
    "publishedAt": "2026-12-18T06:04:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "1password-breach-via-stolen-developer-token",
      "article-7dc600e7",
      "7dc600e7",
      "1password-breach-via-stolen-developer-token-5fad8d"
    ]
  },
  {
    "slug": "acronis-backup-flaws-exploited-in-cpanel-attacks-e9f97d70",
    "title": "Acronis Backup Flaws Exploited in cPanel Attacks",
    "summary": "Attackers exploited two high-severity privilege escalation flaws in the Acronis Backup plugin for cPanel and WHM, targeting Linux hosting servers. The vulnerabilities allow attackers to elevate privileges and potentially gain full control over affected systems, requiring only existing low-privileged access. Acronis released a fixed build, 1.9.3.1039, and administrators should upgrade the plugin immediately to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-two-more-acronis-backup.html",
    "publishedAt": "2026-12-18T06:00:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "acronis-backup-flaws-exploited-in-cpanel-attacks",
      "article-e9f97d70",
      "e9f97d70",
      "acronis-backup-flaws-exploited-in-cpanel-attacks-454b0e"
    ]
  },
  {
    "slug": "vendor-risk-controls-monitoring-contracts-access-a2fab8d5",
    "title": "Vendor Risk Controls: Monitoring, Contracts, Access",
    "summary": "The article outlines three controls to mitigate third-party vendor risk, focusing on monitoring changes, contractual incident notice deadlines, and access management. It highlights that vendor questionnaires capture a single snapshot, while software evolves, underscoring the need for continuous oversight. Security teams should implement real-time monitoring, enforce contractual clauses, and restrict access to reduce exposure.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/third-party-vendor-risk-video/",
    "publishedAt": "2026-12-18T06:00:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "vendor-risk-controls-monitoring-contracts-access",
      "article-a2fab8d5",
      "a2fab8d5",
      "vendor-risk-controls-monitoring-contracts-access-244fb5"
    ]
  },
  {
    "slug": "zdi-26-1285-apache-pinot-create-deserialization-of-5facb8ae",
    "title": "ZDI-26-1285: Apache Pinot create Deserialization of Untrusted Data Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Apache Pinot. Authentication is required to exploit this vulnerability. The following CVEs are assigned: CVE-2026-138348.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1285/",
    "publishedAt": "2026-12-18T06:00:00.000Z",
    "cves": [
      "CVE-2026-138348"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1285-apache-pinot-create-deserialization-of",
      "article-5facb8ae",
      "5facb8ae",
      "zdi-26-1285-apache-pinot-create-deserialization-of-77f43f",
      "zdi-26-1285-apache-pinot-create-deserialization-of-untrusted"
    ]
  },
  {
    "slug": "ot-vulnerabilities-remain-dangerous-for-years-87c5f709",
    "title": "OT Vulnerabilities Remain Dangerous for Years",
    "summary": "Industrial operators risk prolonged exposure as OT vulnerabilities can remain exploitable for years. Cyolo's review of U.S. data found new flaws exploited within days of disclosure, while others were flagged years later. The findings highlight the urgency of rapid patching and continuous monitoring to mitigate critical ongoing long-term exploitation risks.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/18/patch-ot-vulnerabilities/",
    "publishedAt": "2026-12-18T05:30:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ot-vulnerabilities-remain-dangerous-for-years",
      "article-87c5f709",
      "87c5f709",
      "ot-vulnerabilities-remain-dangerous-for-years-6d27e4"
    ]
  },
  {
    "slug": "servicenow-issues-patch-for-cve-2026-138442-unauth-a1a3e5d3",
    "title": "ServiceNow Issues Patch for CVE-2026-138442, Unauthenticated RCE in AI Platform",
    "summary": "ServiceNow disclosed CVE-2026-138442, a flaw in its AI Platform that allows unauthenticated attackers to execute arbitrary code on affected instances. The vulnerability, rated CVSS 9.3, bypasses authentication checks and sandbox restrictions, enabling remote code execution without credentials. ServiceNow released patches for hosted, partner, and self-hosted instances; administrators must apply them immediately to mitigate exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-servicenow-ai-platform-bug.html",
    "publishedAt": "2026-12-18T05:21:43.000Z",
    "cves": [
      "CVE-2026-138442"
    ],
    "additionalSources": [
      {
        "source": "Cyber Security News",
        "sourceUrl": "https://cybersecuritynews.com/critical-servicenow-ai-platform-flaw/"
      }
    ],
    "aliases": [
      "servicenow-issues-patch-for-cve-2026-138442-unauth",
      "article-a1a3e5d3",
      "a1a3e5d3",
      "servicenow-issues-patch-for-cve-2026-138442-unauth-5bc84f",
      "servicenow-issues-patch-for-cve-2026-138442-unauthenticated-"
    ]
  },
  {
    "slug": "sonicwall-issues-patch-for-sma-1000-authentication-37656c66",
    "title": "SonicWall Issues Patch for SMA 1000 Authentication Bypass",
    "summary": "SonicWall reported suspected exploitation attempts against a critical authentication bypass in the SMA 1000 Series management API, identified as CVE-2026-152654. The flaw, rated CVSS 9.8, allows unauthenticated attackers to bypass API credentials, potentially granting full administrative control over the appliance. SonicWall has issued security fixes; administrators should apply the patch immediately to eliminate the bypass risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/sonicwall-warns-of-suspected.html",
    "publishedAt": "2026-12-18T05:21:26.000Z",
    "cves": [
      "CVE-2026-152654"
    ],
    "additionalSources": [],
    "aliases": [
      "sonicwall-issues-patch-for-sma-1000-authentication",
      "article-37656c66",
      "37656c66",
      "sonicwall-issues-patch-for-sma-1000-authentication-15e0b3",
      "sonicwall-issues-patch-for-sma-1000-authentication-bypass"
    ]
  },
  {
    "slug": "broadcom-issues-patches-for-four-critical-vmware-f-3c49dce5",
    "title": "Broadcom Issues Patches for Four Critical VMware Flaws",
    "summary": "Broadcom issued updates for 13 VMware vulnerabilities, including four critical flaws that could enable VM escape and host code execution. One identified flaw, CVE-2026-149556, is a heap out-of-bounds memory access in the SVGA device with a CVSS score of 9.3. Broadcom released patches for all affected products; administrators should apply them promptly to mitigate risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/four-critical-vmware-flaws-could-enable.html",
    "publishedAt": "2026-12-18T05:18:19.000Z",
    "cves": [
      "CVE-2026-149556"
    ],
    "additionalSources": [],
    "aliases": [
      "broadcom-issues-patches-for-four-critical-vmware-f",
      "article-3c49dce5",
      "3c49dce5",
      "broadcom-issues-patches-for-four-critical-vmware-f-35c407",
      "broadcom-issues-patches-for-four-critical-vmware-flaws"
    ]
  },
  {
    "slug": "fake-interview-exposes-1password-customer-data-59538fd7",
    "title": "Fake Interview Exposes 1Password Customer Data",
    "summary": "Fake LinkedIn interview granted attacker access to 1Password’s development environment, stealing customer names, emails, and account details. No vault or password data was accessed, but exposed metadata could aid credential-stuffing or phishing. Affected users should review activity, enable two-factor authentication, and monitor for suspicious logins while 1Password enhances development monitoring.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/1password-breach/",
    "publishedAt": "2026-12-18T04:40:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fake-interview-exposes-1password-customer-data",
      "article-59538fd7",
      "59538fd7",
      "fake-interview-exposes-1password-customer-data-3f33c1"
    ]
  },
  {
    "slug": "hackers-exploit-critical-drupal-flaw-to-expose-pri-b58b5cc9",
    "title": "Hackers Exploit Critical Drupal Flaw to Expose Private Website Data Without Login",
    "summary": "A critical Drupal core vulnerability allows unauthenticated access to certain private website data, with the Drupal Security Team confirming active exploitation in its December 16, 2026, advisory and urging immediate updates. The flaw, tracked as CVE-2026-154269, affects Drupal sites with the core JSON: API module installed.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-drupal-flaw-expose/",
    "publishedAt": "2026-12-18T04:15:15.000Z",
    "cves": [
      "CVE-2026-154269"
    ],
    "additionalSources": [],
    "aliases": [
      "hackers-exploit-critical-drupal-flaw-to-expose-pri",
      "article-b58b5cc9",
      "b58b5cc9",
      "hackers-exploit-critical-drupal-flaw-to-expose-pri-4023d0",
      "hackers-exploit-critical-drupal-flaw-to-expose-private-websi"
    ]
  },
  {
    "slug": "broadcom-unveils-critical-kubernetes-flaw-exposing-cd88774f",
    "title": "Broadcom Unveils Critical Kubernetes Flaw Exposing Data",
    "summary": "Broadcom disclosed a critical Kubernetes vulnerability (CVE-2026-126533) that lets attackers with limited permissions read sensitive data across VMware clusters. The flaw, rated CVSS 9.9, exploits a misconfiguration in the cluster’s access control, enabling unauthorized data disclosure without requiring elevated privileges. Broadcom recommends applying the available patch or following the workarounds in advisory VMSA-2026-0013 to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/vmware-kubernetes-flaw/",
    "publishedAt": "2026-12-18T03:54:25.000Z",
    "cves": [
      "CVE-2026-126533"
    ],
    "additionalSources": [],
    "aliases": [
      "broadcom-unveils-critical-kubernetes-flaw-exposing",
      "article-cd88774f",
      "cd88774f",
      "broadcom-unveils-critical-kubernetes-flaw-exposing-31c1ce",
      "broadcom-unveils-critical-kubernetes-flaw-exposing-data"
    ]
  },
  {
    "slug": "isc-stormcast-podcast-released-for-december-18-a1624657",
    "title": "ISC Stormcast Podcast Released for December 18",
    "summary": "The SANS Internet Storm Center released its Stormcast podcast episode for December 18, 2026, covering the latest threat intelligence. The episode discusses emerging malware trends, nation-state activity, and defensive tactics, and is available for streaming or download via the ISC website. Listeners can access the audio file through the provided link and incorporate the insights into their security operations.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33640",
    "publishedAt": "2026-12-18T03:05:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-stormcast-podcast-released-for-december-18",
      "article-a1624657",
      "a1624657",
      "isc-stormcast-podcast-released-for-december-18-57dd85"
    ]
  },
  {
    "slug": "node-js-issues-patch-for-json-parse-memory-corrupt-8b91f9cb",
    "title": "Node.js Issues Patch for JSON.parse Memory Corruption",
    "summary": "Node.js disclosed a critical memory corruption flaw in JSON.parse(), CVE-2026-143945, enabling unauthenticated attackers to crash or execute code. The issue affects all Node.js 26.x releases up to 26.15.0, exposing servers to potential remote code execution. Upgrade to 26.15.1 or later; apply the patch immediately to eliminate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/node-js-memory-corruption-vulnerability/",
    "publishedAt": "2026-12-18T03:00:53.000Z",
    "cves": [
      "CVE-2026-143945"
    ],
    "additionalSources": [],
    "aliases": [
      "node-js-issues-patch-for-json-parse-memory-corrupt",
      "article-8b91f9cb",
      "8b91f9cb",
      "node-js-issues-patch-for-json-parse-memory-corrupt-3fcf82",
      "node-js-issues-patch-for-json-parse-memory-corruption"
    ]
  },
  {
    "slug": "usn-9886-1-curl-vulnerabilities-a5cea942",
    "title": "USN-9886-1: curl vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS, Ubuntu 16.04 LTS, Ubuntu 18.04 LTS, Ubuntu 20.04 LTS, Ubuntu 22.04 LTS, and Ubuntu 24.04 LTS. (CVE-2026-8926) Daniel Wade discovered that libcurl could access freed memory when an application paused or resumed a transfer from its write callback. An attacker could possibly use this issue to crash an application that managed transfers through the libcurl multi interface.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9886-1",
    "publishedAt": "2026-12-18T02:25:54.000Z",
    "cves": [
      "CVE-2026-8926",
      "CVE-2026-111480",
      "CVE-2026-111481",
      "CVE-2026-111482",
      "CVE-2026-111878",
      "CVE-2026-111950",
      "CVE-2026-111951",
      "CVE-2026-111952",
      "CVE-2026-111954",
      "CVE-2026-124333",
      "CVE-2026-124334",
      "CVE-2026-125700"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9886-1-curl-vulnerabilities",
      "article-a5cea942",
      "a5cea942",
      "usn-9886-1-curl-vulnerabilities-7e1546"
    ]
  },
  {
    "slug": "usn-9885-1-samba-vulnerabilities-44fce484",
    "title": "USN-9885-1: Samba vulnerabilities",
    "summary": "An attacker could possibly use this issue to cause Samba to crash, resulting in a denial of service. On Ubuntu 14.04 LTS, Ubuntu 16.04 LTS, Ubuntu 18.04 LTS, Ubuntu 20.04 LTS, Ubuntu 22.04 LTS, and Ubuntu 24.04 LTS, this update rebuilds Samba against the talloc updates in USN-9881-1. (CVE-2026-151236) It was discovered that the Heimdal KDC in Samba did not properly validate legacy PKINIT requests.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9885-1",
    "publishedAt": "2026-12-18T02:19:33.000Z",
    "cves": [
      "CVE-2026-151236",
      "CVE-2016-2124",
      "CVE-2018-14628",
      "CVE-2019-14902",
      "CVE-2019-14907",
      "CVE-2020-25722",
      "CVE-2021-3670",
      "CVE-2021-3671",
      "CVE-2021-43566",
      "CVE-2022-1615",
      "CVE-2022-2127",
      "CVE-2022-32742",
      "CVE-2022-32744",
      "CVE-2023-0922",
      "CVE-2023-4091",
      "CVE-2023-4154",
      "CVE-2023-42669",
      "CVE-2026-6949",
      "CVE-2026-15779",
      "CVE-2026-58216",
      "CVE-2026-58218",
      "CVE-2026-58221",
      "CVE-2026-58222",
      "CVE-2026-58224",
      "CVE-2026-110538",
      "CVE-2026-120375",
      "CVE-2026-120378",
      "CVE-2026-120972",
      "CVE-2026-125627",
      "CVE-2026-125628",
      "CVE-2026-125632",
      "CVE-2026-125636",
      "CVE-2026-126983",
      "CVE-2026-135111",
      "CVE-2026-135112",
      "CVE-2026-135113",
      "CVE-2026-135115",
      "CVE-2026-142144",
      "CVE-2026-142145",
      "CVE-2026-142146",
      "CVE-2026-142147",
      "CVE-2026-142149",
      "CVE-2026-154252",
      "CVE-2026-154253",
      "CVE-2026-154254"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9885-1-samba-vulnerabilities",
      "article-44fce484",
      "44fce484",
      "usn-9885-1-samba-vulnerabilities-7e1549"
    ]
  },
  {
    "slug": "pan-os-issues-oss-cve-impact-assessment-bulletin-3f9c8fc1",
    "title": "Pan-OS Issues OSS CVE Impact Assessment Bulletin",
    "summary": "Pan-OS vendor releases informational bulletin assessing impact of open-source component CVEs on its platform. The bulletin reviews multiple OSS vulnerabilities, none of which are currently exploitable in PAN-OS, and provides risk ratings based on severity scores. No patch is required, but users should monitor for future updates and apply recommended mitigations if applicable.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Palo Alto Networks PSIRT",
    "sourceUrl": "https://security.paloaltonetworks.com/PAN-SA-2026-0006",
    "publishedAt": "2026-12-18T02:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "pan-os-issues-oss-cve-impact-assessment-bulletin",
      "article-3f9c8fc1",
      "3f9c8fc1",
      "pan-os-issues-oss-cve-impact-assessment-bulletin-101918"
    ]
  },
  {
    "slug": "chrome-159-released-for-android-3cff68ec",
    "title": "Chrome 159 Released for Android",
    "summary": "Google released Chrome 159 (159.0.8154.112) for Android, aligning with the same security fixes as the desktop releases. The update includes stability and performance improvements, with no new security vulnerabilities disclosed. Users can obtain the update via Google Play within the next few days, and any issues should be reported through the bug-reporting system.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-for-android-update_01616861603.html",
    "publishedAt": "2026-12-18T01:40:52.958Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-159-released-for-android",
      "article-3cff68ec",
      "3cff68ec",
      "chrome-159-released-for-android-477cf5"
    ]
  },
  {
    "slug": "usn-9884-1-perl-vulnerabilities-e5b8360f",
    "title": "USN-9884-1: Perl vulnerabilities",
    "summary": "An attacker could possibly use this issue to crash an application that read specially crafted data, resulting in a denial of service. This issue only affected Ubuntu 14.04 LTS and Ubuntu 16.04 LTS among the releases covered by this notice. (CVE-2017-20230) Vincent Lefevre discovered that Perl temporarily changed the working directory for all threads when a new thread inherited an open directory handle.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9884-1",
    "publishedAt": "2026-12-18T01:14:32.000Z",
    "cves": [
      "CVE-2017-20230",
      "CVE-2025-40909",
      "CVE-2026-139841",
      "CVE-2026-139842",
      "CVE-2026-139843",
      "CVE-2026-139845",
      "CVE-2026-148636",
      "CVE-2026-151128",
      "CVE-2026-151129",
      "CVE-2026-15534",
      "CVE-2026-40558"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9884-1-perl-vulnerabilities",
      "article-e5b8360f",
      "e5b8360f",
      "usn-9884-1-perl-vulnerabilities-7e154d"
    ]
  },
  {
    "slug": "leadership-floods-teams-after-major-vulnerability-59f1451f",
    "title": "Leadership Floods Teams After Major Vulnerability News",
    "summary": "A major vulnerability in the public domain triggers a flood of leadership messages to incident response teams. The rapid influx of identical queries overwhelms inboxes and chat channels, delaying focused incident handling. Organizations should predefine concise, role-based communication templates, centralize updates, and enforce a single source of truth to maintain operational clarity.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33636",
    "publishedAt": "2026-12-18T01:04:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "leadership-floods-teams-after-major-vulnerability",
      "article-59f1451f",
      "59f1451f",
      "leadership-floods-teams-after-major-vulnerability-57dd85",
      "leadership-floods-teams-after-major-vulnerability-news"
    ]
  },
  {
    "slug": "britain-brands-hit-by-10-day-cyber-breach-wave-f972a6ce",
    "title": "Britain Brands Hit by 10-Day Cyber Breach Wave",
    "summary": "Over ten days, more than 22 British brands reported incidents exposing personal data like addresses and prescriptions. Many breaches originated from shared technology suppliers, revealing supply-chain weaknesses that enabled multi-client compromise. Affected firms must audit supplier access, tighten controls, and monitor for anomalies to reduce risk in the near term.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/british-brands-report-wave-of-christmas-breaches",
    "publishedAt": "2026-12-18T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "britain-brands-hit-by-10-day-cyber-breach-wave",
      "article-f972a6ce",
      "f972a6ce",
      "britain-brands-hit-by-10-day-cyber-breach-wave-142c80"
    ]
  },
  {
    "slug": "crypto-thefts-hit-record-10b-north-korea-leads-7727ce2a",
    "title": "Crypto Thefts Hit Record $10B, North Korea Leads",
    "summary": "In 2026, hackers stole over $10 billion in cryptocurrency, setting a new record for digital asset theft. Chainalysis research attributes the majority of losses to North Korean threat actors, who leveraged sophisticated phishing and malware campaigns to compromise wallets. Security teams should monitor wallet addresses, enforce multi-factor authentication, and apply timely security patches to mitigate future thefts.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/crypto-thefts-hit-record-ten-billion",
    "publishedAt": "2026-12-18T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "crypto-thefts-hit-record-10b-north-korea-leads",
      "article-7727ce2a",
      "7727ce2a",
      "crypto-thefts-hit-record-10b-north-korea-leads-42de91"
    ]
  },
  {
    "slug": "russian-hacker-sentenced-for-energy-infrastructure-383474cd",
    "title": "Russian Hacker Sentenced for Energy Infrastructure Attacks",
    "summary": "A Russian national received a 100-month sentence after pleading guilty to cyberattacks on U.S. and European energy sites and hotels. The attacks used known vulnerabilities in industrial control and web interfaces to gain unauthorized access. Security teams should patch control systems, comprehensively monitor for anomalies, and enforce strict access controls.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/russian-hacker-artem-revenskii-sentenced",
    "publishedAt": "2026-12-18T00:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "russian-hacker-sentenced-for-energy-infrastructure",
      "article-383474cd",
      "383474cd",
      "russian-hacker-sentenced-for-energy-infrastructure-33b10e",
      "russian-hacker-sentenced-for-energy-infrastructure-attacks"
    ]
  },
  {
    "slug": "usn-9883-1-openexr-vulnerability-290043e1",
    "title": "USN-9883-1: OpenEXR vulnerability",
    "summary": "It was discovered that OpenEXR had an integer overflow when converting multi-part image files. An attacker could possibly use this issue to cause OpenEXR to crash, resulting in a denial of service.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9883-1",
    "publishedAt": "2026-12-17T23:57:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9883-1-openexr-vulnerability",
      "article-290043e1",
      "290043e1",
      "usn-9883-1-openexr-vulnerability-7e1551"
    ]
  },
  {
    "slug": "node-js-issues-patch-for-json-parse-rce-vulnerabil-7d008580",
    "title": "Node.js Issues Patch for JSON.parse RCE Vulnerability",
    "summary": "A critical memory corruption flaw in V8’s JSON.parse() enabled remote code execution during routine JSON request processing in Node.js. The bug, discovered via AI-assisted research, lets attackers execute arbitrary code without authentication, posing a high exploitation risk for Node.js apps parsing JSON. Node.js issued an emergency patch in version 20.12.0; users should upgrade immediately and monitor for unpatched instances.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/nodejs-json-parse-rce",
    "publishedAt": "2026-12-17T23:34:57.669Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "node-js-issues-patch-for-json-parse-rce-vulnerabil",
      "article-7d008580",
      "7d008580",
      "node-js-issues-patch-for-json-parse-rce-vulnerabil-40e4a1",
      "node-js-issues-patch-for-json-parse-rce-vulnerability"
    ]
  },
  {
    "slug": "github-copilot-fusion-model-selection-explained-5be8aca7",
    "title": "GitHub Copilot Fusion Model Selection Explained",
    "summary": "GitHub explains how its Copilot Fusion feature selects underlying AI models for code generation. The post details the decision process, including model weighting, fine-tuning data, and cost-optimization strategies, and clarifies that users can influence model choice via configuration. No security implications are noted, but developers should review model updates and monitor for changes in behavior.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/ai-and-ml/how-github-copilot-fusion-picks-a-model-and-other-questions-from-github-copilot-day/",
    "publishedAt": "2026-12-17T23:34:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-copilot-fusion-model-selection-explained",
      "article-5be8aca7",
      "5be8aca7",
      "github-copilot-fusion-model-selection-explained-4289f6"
    ]
  },
  {
    "slug": "qualys-highlights-ten-toxic-exploit-paths-b7a479f9",
    "title": "Qualys Highlights Ten Toxic Exploit Paths",
    "summary": "Qualys mapped ten toxic exploit paths on Dec 2026 Patch Tuesday, including NemesIIS, IIS2Bleed, Exchange auth certs, and Azure API secrets. These paths expose unpatched services that can enable privilege escalation or data exfiltration. Teams should review the report, rotate exposed credentials, and apply the latest patches to mitigate the threats.",
    "category": "General",
    "severity": "HIGH",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/december-2026-patch-tuesday-10-toxic-combinations-defense",
    "publishedAt": "2026-12-17T23:20:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "qualys-highlights-ten-toxic-exploit-paths",
      "article-b7a479f9",
      "b7a479f9",
      "qualys-highlights-ten-toxic-exploit-paths-344b16"
    ]
  },
  {
    "slug": "php-foundation-security-releases-december-17-2026-b9290546",
    "title": "PHP Foundation Security Releases - December 17, 2026",
    "summary": "Bulletin ID: 2026-232-AWS Publication Date: 12/17/2026 14:00 PM PST Description: AWS is aware of security releases that the PHP Foundation published on December 17, 2026. PHP versions 8.2.37, 8.3.38, 8.4.29, 8.5.14, and 8.6.1 address 15 issues across the PHP 8.2, 8.3, 8.4, 8.5, and 8.6 branches. We recommend upgrading to the latest patched version for your PHP branch.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-232-aws/",
    "publishedAt": "2026-12-17T22:42:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "php-foundation-security-releases-december-17-2026",
      "article-b9290546",
      "b9290546",
      "php-foundation-security-releases-december-17-2026-4bee01"
    ]
  },
  {
    "slug": "cve-2026-154223-type-confusion-in-the-mqtt5-client-799a4010",
    "title": "CVE-2026-154223 - Type confusion in the MQTT5 client acknowledgement handling in aws-c-mqtt",
    "summary": "Bulletin ID: 2026-231-AWS Publication Date: 12/17/2026 13:00 PM PST Description: We identified CVE-2026-154223, an issue in the MQTT5 client in aws-c-mqtt versions 0.8.0 through 1.1.1. Impacted versions: >= 0.8.0 AND Refer to the article for the most up-to-date and complete information.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-231-aws/",
    "publishedAt": "2026-12-17T22:42:42.000Z",
    "cves": [
      "CVE-2026-154223"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-154223-type-confusion-in-the-mqtt5-client",
      "article-799a4010",
      "799a4010",
      "cve-2026-154223-type-confusion-in-the-mqtt5-client-4a3929",
      "cve-2026-154223-type-confusion-in-the-mqtt5-client-acknowled"
    ]
  },
  {
    "slug": "issues-with-loom-for-aws-authorization-resource-gr-2f26bdc4",
    "title": "Issues with Loom for AWS - Authorization, resource group isolation and cross-site scripting issues",
    "summary": "Bulletin ID: 2026-230-AWS Publication Date: 12/17/2026 12:30 PM PST Description: We are aware of five issues in Loom for AWS. Version 1.10.6 or later resolves all five issues in this bulletin. We recommend you upgrade to the latest version.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-230-aws/",
    "publishedAt": "2026-12-17T22:42:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "issues-with-loom-for-aws-authorization-resource-gr",
      "article-2f26bdc4",
      "2f26bdc4",
      "issues-with-loom-for-aws-authorization-resource-gr-488450",
      "issues-with-loom-for-aws-authorization-resource-group-isolat"
    ]
  },
  {
    "slug": "issue-with-strands-shell-url-path-scope-enforcemen-ef8872d1",
    "title": "Issue with Strands Shell - URL path scope enforcement issues (CVE-2026-150292, CVE-2026-150370)",
    "summary": "Bulletin ID: 2026-229-AWS Publication Date: 12/17/2026 12:00 PM PST Description: We are aware of CVE-2026-150292, an issue in the credential scope check in Strands Shell before 0.7.2. We are aware of CVE-2026-150370, an issue in the URL allowlist check in Strands Shell before 0.7.2.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-229-aws/",
    "publishedAt": "2026-12-17T22:42:23.000Z",
    "cves": [
      "CVE-2026-150292",
      "CVE-2026-150370"
    ],
    "additionalSources": [],
    "aliases": [
      "issue-with-strands-shell-url-path-scope-enforcemen",
      "article-ef8872d1",
      "ef8872d1",
      "issue-with-strands-shell-url-path-scope-enforcemen-22f9b2",
      "issue-with-strands-shell-url-path-scope-enforcement-issues-c"
    ]
  },
  {
    "slug": "aws-smithy-http-server-vulnerability-enables-dos-c38eb010",
    "title": "AWS Smithy HTTP Server Vulnerability Enables DoS",
    "summary": "A resource exhaustion flaw in aws-smithy-http-server and aws-smithy-legacy-http-server lets unauthenticated actors exhaust connections, causing the server to stop accepting new requests. The vulnerability, identified as CVE-2026-152764, impacts availability only and does not disclose or modify data, but can disrupt service for affected applications. AWS recommends upgrading to aws-smithy-http-server 0.69.0 or later and aws-smithy-legacy-http-server 0.68.0 to mitigate the issue.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-227-aws/",
    "publishedAt": "2026-12-17T22:42:06.000Z",
    "cves": [
      "CVE-2026-152764"
    ],
    "additionalSources": [],
    "aliases": [
      "aws-smithy-http-server-vulnerability-enables-dos",
      "article-c38eb010",
      "c38eb010",
      "aws-smithy-http-server-vulnerability-enables-dos-1f9001"
    ]
  },
  {
    "slug": "aws-cdk-bundling-allows-os-command-injection-e7318b05",
    "title": "AWS CDK Bundling Allows OS Command Injection",
    "summary": "CVE-2026-151627 and CVE-2026-151628 allow OS command injection in AWS CDK’s GoFunction and PythonFunction constructs, enabling arbitrary host command execution. The flaw exists in CDK before 2.269.0-alpha.0 for Go and 2.267.0-alpha.0 for Python, affecting deployment packages. Upgrade to the latest CDK releases and validate construct property inputs to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-226-aws/",
    "publishedAt": "2026-12-17T22:41:55.000Z",
    "cves": [
      "CVE-2026-151627",
      "CVE-2026-151628"
    ],
    "additionalSources": [],
    "aliases": [
      "aws-cdk-bundling-allows-os-command-injection",
      "article-e7318b05",
      "e7318b05",
      "aws-cdk-bundling-allows-os-command-injection-1ddb29"
    ]
  },
  {
    "slug": "amazon-rds-for-oracle-receives-critical-cve-patch-ec07ce58",
    "title": "Amazon RDS for Oracle Receives Critical CVE Patch Update",
    "summary": "Amazon RDS for Oracle is affected by three critical vulnerabilities (CVE-2026-127507, CVE-2026-127506, CVE-2026-127508) disclosed in December 2026. The flaws enable unauthenticated remote code execution via malformed SQL commands, potentially compromising database integrity and confidentiality or any connected services. Oracle recommends upgrading to the latest engine version immediately; AWS will release remaining patches shortly.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-225-aws/",
    "publishedAt": "2026-12-17T22:41:44.000Z",
    "cves": [
      "CVE-2026-127507",
      "CVE-2026-127506",
      "CVE-2026-127508"
    ],
    "additionalSources": [],
    "aliases": [
      "amazon-rds-for-oracle-receives-critical-cve-patch",
      "article-ec07ce58",
      "ec07ce58",
      "amazon-rds-for-oracle-receives-critical-cve-patch-1c2650",
      "amazon-rds-for-oracle-receives-critical-cve-patch-update"
    ]
  },
  {
    "slug": "abbott-faces-14m-data-breach-and-device-recall-b2c489c7",
    "title": "Abbott Faces 14M+ Data Breach and Device Recall",
    "summary": "Abbott disclosed a breach affecting over 14 million records across two divisions, coinciding with a Class 1 device recall. The breach exposed sensitive patient information and internal corporate data, potentially compromising privacy and regulatory compliance for affected stakeholders. Abbott urged customers to monitor accounts, change credentials, and follow its security team guidance during the recall.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/abbott-14m-data-breach-class-1-device-recall",
    "publishedAt": "2026-12-17T22:35:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "abbott-faces-14m-data-breach-and-device-recall",
      "article-b2c489c7",
      "b2c489c7",
      "abbott-faces-14m-data-breach-and-device-recall-7d60d2"
    ]
  },
  {
    "slug": "cisa-adds-22-exploited-flaws-to-kev-7fe3cd13",
    "title": "CISA Adds 22 Exploited Flaws to KEV",
    "summary": "CISA incorporated 22 exploited vulnerabilities into the KEV list on December 16, 2026, covering Cisco ASA/FTD, SAP NetWeaver, FortiWeb, Microsoft IIS, Veeam, F5 BIG-IP, and Next.js. The addition signals confirmed exploitation, though specific CVE identifiers are not disclosed. Security teams should review vendor advisories, apply patches, and monitor for indicators of compromise related to these products.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/cisa-kev-alert-cisco-sap-fortiweb-veeam-22-exploits",
    "publishedAt": "2026-12-17T22:25:10.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-22-exploited-flaws-to-kev",
      "article-7fe3cd13",
      "7fe3cd13",
      "cisa-adds-22-exploited-flaws-to-kev-287c8e"
    ]
  },
  {
    "slug": "red-hat-satellite-6-19-7-receives-important-securi-8c8d6c1f",
    "title": "Red Hat Satellite 6.19.7 Receives Important Security Update",
    "summary": "Red Hat Satellite 6.19.7 receives an important security update addressing multiple vulnerabilities. The update contains fixes for unspecified CVEs, each with a CVSS base score available in the references, and is rated as Important by Red Hat Product Security. Users should apply the Satellite 6.19.7 patch immediately to mitigate the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118348",
    "publishedAt": "2026-12-17T21:42:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-satellite-6-19-7-receives-important-securi",
      "article-8c8d6c1f",
      "8c8d6c1f",
      "red-hat-satellite-6-19-7-receives-important-securi-2ef234",
      "red-hat-satellite-6-19-7-receives-important-security-update"
    ]
  },
  {
    "slug": "chinese-code-detected-in-air-force-platform-one-c96170aa",
    "title": "Chinese Code Detected in Air Force Platform One",
    "summary": "Dark Reading editors released a video summarizing overlooked cybersecurity events, including a major HashiCorp breach and Microsoft’s AI safety warning. The discussion highlights the importance of timely threat intelligence and the evolving landscape of AI-related security concerns. Viewers are encouraged to review the linked advisories and maintain updated defenses against emerging vulnerabilities.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/application-security/what-we-missed-chinese-code-air-force-platform-one",
    "publishedAt": "2026-12-17T21:30:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chinese-code-detected-in-air-force-platform-one",
      "article-c96170aa",
      "c96170aa",
      "chinese-code-detected-in-air-force-platform-one-1454cb"
    ]
  },
  {
    "slug": "ldb-vulnerability-enables-samba-denial-of-service-f9c4092d",
    "title": "ldb Vulnerability Enables Samba Denial of Service",
    "summary": "A flaw in ldb fails to verify request timeouts during search filter evaluation, affecting Samba deployments. The oversight allows attackers to bypass MaxQueryDuration enforcement in AD DC configurations, exhausting server resources and causing a denial of service. Administrators should apply the latest Samba patch, enforce MaxQueryDuration limits, and monitor query performance to mitigate the impact.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9882-1",
    "publishedAt": "2026-12-17T21:25:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ldb-vulnerability-enables-samba-denial-of-service",
      "article-f9c4092d",
      "f9c4092d",
      "ldb-vulnerability-enables-samba-denial-of-service-7e1555"
    ]
  },
  {
    "slug": "microsoft-finds-use-after-free-in-linux-smb-server-c9dd4142",
    "title": "Microsoft Finds Use-After-Free in Linux SMB Server",
    "summary": "Microsoft researchers identified a use-after-free flaw in the Linux kernel’s SMB server ksmbd using Project Hyenas. The missing reference can corrupt memory and may allow remote code execution if the SMB service is triggered, though no exploitation has been observed. Apply the latest kernel patch that fixes ksmbd reference counting, and monitor SMB traffic for anomalies.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Microsoft Security",
    "sourceUrl": "https://www.microsoft.com/en-us/security/blog/2026/12/17/hyenas-found-missing-reference-ksmbd/",
    "publishedAt": "2026-12-17T21:07:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-finds-use-after-free-in-linux-smb-server",
      "article-c9dd4142",
      "c9dd4142",
      "microsoft-finds-use-after-free-in-linux-smb-server-33f34c"
    ]
  },
  {
    "slug": "signed-drivers-still-vulnerable-to-byovd-attacks-3549b612",
    "title": "Signed Drivers Still Vulnerable to BYOVD Attacks",
    "summary": "Attackers can bypass endpoint security by leveraging signed drivers in BYOVD attacks, exploiting the trust Windows places in vendor signatures. The vulnerability arises because a signed driver performs legitimate functions, but attackers can modify its behavior to execute malicious code. Defenders should enforce driver integrity checks, monitor for anomalous driver behavior, and apply least-privilege policies to mitigate BYOVD risks.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog/attackers-can-bypass-your-endpoint-security-they-cant-bypass-intent/",
    "publishedAt": "2026-12-17T20:26:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "signed-drivers-still-vulnerable-to-byovd-attacks",
      "article-3549b612",
      "3549b612",
      "signed-drivers-still-vulnerable-to-byovd-attacks-497dc9"
    ]
  },
  {
    "slug": "tenable-security-center-vulnerabilities-prompt-pat-505e2d29",
    "title": "Tenable Security Center Vulnerabilities Prompt Patch",
    "summary": "Tenable Security Center versions prior to 6.8.0, 6.9.1, and 6.10.0 contain undisclosed vulnerabilities that could allow privileged attackers to compromise the platform. The advisory references a stand-alone patch SC-202612.1, but does not disclose CVSS scores or exploit evidence, indicating a moderate risk level. Administrators should download and apply SC-202612.1 to affected Security Center installations immediately to mitigate potential exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/tenable-security-advisory-av26-1283",
    "publishedAt": "2026-12-17T20:24:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "tenable-security-center-vulnerabilities-prompt-pat",
      "article-505e2d29",
      "505e2d29",
      "tenable-security-center-vulnerabilities-prompt-pat-73713e",
      "tenable-security-center-vulnerabilities-prompt-patch"
    ]
  },
  {
    "slug": "fortiweb-path-traversal-enables-persistent-backdoo-d6f4c1eb",
    "title": "FortiWeb Path-Traversal Enables Persistent Backdoor Admins",
    "summary": "Attackers exploit CVE-2026-142383, a CVSS 9.8 path-traversal flaw in Fortinet FortiWeb, to create persistent backdoor administrators and exfiltrate configuration data. The vulnerability allows directory traversal beyond the web root, granting attackers to the admin interface and enabling credential theft. Fortinet has issued a patch; administrators should update FortiWeb firmware immediately and review admin account activity logs for signs of compromise.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/cve-2026-142383-fortiweb-auth-bypass-backdoor-admins",
    "publishedAt": "2026-12-17T20:20:30.000Z",
    "cves": [
      "CVE-2026-142383"
    ],
    "additionalSources": [],
    "aliases": [
      "fortiweb-path-traversal-enables-persistent-backdoo",
      "article-d6f4c1eb",
      "d6f4c1eb",
      "fortiweb-path-traversal-enables-persistent-backdoo-15b979",
      "fortiweb-path-traversal-enables-persistent-backdoor-admins"
    ]
  },
  {
    "slug": "booking-com-alerts-to-third-party-id-data-breach-31c9b8bb",
    "title": "Booking.com Alerts to Third-Party ID Data Breach",
    "summary": "Booking.com reported a breach at a third-party identity verification provider that exposed sensitive personal information, including identification documents. The incident potentially compromised millions of users’ ID data, raising concerns over privacy and regulatory compliance for the travel platform. Booking.com urged affected customers to monitor accounts and offered identity-monitoring services while the provider investigates the breach.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/bookingcom-warns-of-third-party-breach-exposing-id-verification-data/",
    "publishedAt": "2026-12-17T20:19:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "booking-com-alerts-to-third-party-id-data-breach",
      "article-31c9b8bb",
      "31c9b8bb",
      "booking-com-alerts-to-third-party-id-data-breach-32f596"
    ]
  },
  {
    "slug": "zimbra-security-advisory-av26-1282-90490d22",
    "title": "Zimbra security advisory (AV26-1282)",
    "summary": "Serial number: AV26-1282 Date: December 17, 2026 As of December 3, 2026, Zimbra is affected by vulnerabilities in the following product: Zimbra Collaboration Suite (ZCS) Prior to or equal to 10.1.23 (Daffodil) The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/zimbra-security-advisory-av26-1282",
    "publishedAt": "2026-12-17T20:14:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zimbra-security-advisory-av26-1282",
      "article-90490d22",
      "90490d22",
      "zimbra-security-advisory-av26-1282-6cc627"
    ]
  },
  {
    "slug": "acronis-backup-vulnerabilities-exploited-in-wild-fb6c9be4",
    "title": "Acronis Backup Vulnerabilities Exploited in Wild",
    "summary": "Acronis Backup plugin for cPanel & WHM before 1.9.3.1039 has two local privilege escalation flaws, CVE-2026-152070 and CVE-2026-152079, exploited in the wild. The first flaw allows unauthorized system log collection; the second permits OS command injection, both granting root privileges without authentication. Apply the latest 1.9.3.1039 update or later and review the advisory for patch details.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/acronis-security-advisory-av26-1281",
    "publishedAt": "2026-12-17T20:09:01.000Z",
    "cves": [
      "CVE-2026-152070",
      "CVE-2026-152079"
    ],
    "additionalSources": [],
    "aliases": [
      "acronis-backup-vulnerabilities-exploited-in-wild",
      "article-fb6c9be4",
      "fb6c9be4",
      "acronis-backup-vulnerabilities-exploited-in-wild-3a0375"
    ]
  },
  {
    "slug": "sagemaker-sdk-default-s3-bucket-ownership-flaw-ec7e860d",
    "title": "SageMaker SDK Default S3 Bucket Ownership Flaw",
    "summary": "The SageMaker Python SDK’s training workflows use a predictable default S3 bucket name without verifying ownership, letting a remote actor create that bucket and access customer training data before first use. CVE-2026-149929 permits data exfiltration and model artifact tampering, threatening downstream workflows and model integrity. AWS advises upgrading to SDK 3.1.0+ and enabling bucket ownership checks to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-228-aws/",
    "publishedAt": "2026-12-17T19:55:24.000Z",
    "cves": [
      "CVE-2026-149929"
    ],
    "additionalSources": [],
    "aliases": [
      "sagemaker-sdk-default-s3-bucket-ownership-flaw",
      "article-ec7e860d",
      "ec7e860d",
      "sagemaker-sdk-default-s3-bucket-ownership-flaw-2144da"
    ]
  },
  {
    "slug": "critical-node-js-26-json-parse-flaw-could-allow-un-45d687ee",
    "title": "Critical Node.js 26 JSON.parse Flaw Could Allow Unauthenticated Remote Code Execution",
    "summary": "A critical flaw in the JSON.parse() function built into Node.js 26 lets a remote attacker who can send JSON to an application crash it, no login needed. One privately reported exploit, reproduced by the Node.js project's security team, went further and ran code on the server.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/critical-nodejs-26-jsonparse-flaw-could.html",
    "publishedAt": "2026-12-17T19:48:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "critical-node-js-26-json-parse-flaw-could-allow-un",
      "article-45d687ee",
      "45d687ee",
      "critical-node-js-26-json-parse-flaw-could-allow-un-704100",
      "critical-node-js-26-json-parse-flaw-could-allow-unauthentica"
    ]
  },
  {
    "slug": "rhsa-2026-118196-important-flatpak-security-update-b3cf565d",
    "title": "RHSA-2026:118196: Important: flatpak security update",
    "summary": "An update for flatpak is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118196",
    "publishedAt": "2026-12-17T19:47:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118196-important-flatpak-security-update",
      "article-b3cf565d",
      "b3cf565d",
      "rhsa-2026-118196-important-flatpak-security-update-2ef22d"
    ]
  },
  {
    "slug": "chrome-extended-stable-update-fixes-17-critical-cv-66fcdf01",
    "title": "Chrome Extended Stable Update Fixes 17 Critical CVEs",
    "summary": "Google Chrome Extended Stable channel received an update fixing 17 security vulnerabilities, including a critical CVE-2026-155242. The critical CVE involves a high-severity flaw, while the remaining high CVEs address various use-after-free and memory corruption issues, each with public proof-of-concepts. Chrome users should install the 156.0.8078.159 build to apply the patches and mitigate the identified weaknesses.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/extended-stable-update-for-desktop_01884818848.html",
    "publishedAt": "2026-12-17T19:39:45.246Z",
    "cves": [
      "CVE-2026-155242"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-extended-stable-update-fixes-17-critical-cv",
      "article-66fcdf01",
      "66fcdf01",
      "chrome-extended-stable-update-fixes-17-critical-cv-5418d5",
      "chrome-extended-stable-update-fixes-17-critical-cves"
    ]
  },
  {
    "slug": "chrome-stable-update-fixes-16-critical-and-high-cv-ff551f2c",
    "title": "Chrome Stable Update Fixes 16 Critical and High CVEs",
    "summary": "Google Chrome Stable channel updated to 159.0.8154.112/113, fixing 16 security vulnerabilities including critical CVE-2026-155242. The critical CVE is a use-after-free in FileAPI, while the other high CVEs involve use-after-free in XML and other memory corruption bugs, each with public proof-of-concepts. Users should install the 159.0.8154.112/113 build to apply the patches and protect against the identified exploits.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/stable-channel-update-for-desktop_01147941507.html",
    "publishedAt": "2026-12-17T19:38:19.438Z",
    "cves": [
      "CVE-2026-155242"
    ],
    "additionalSources": [],
    "aliases": [
      "chrome-stable-update-fixes-16-critical-and-high-cv",
      "article-ff551f2c",
      "ff551f2c",
      "chrome-stable-update-fixes-16-critical-and-high-cv-3b2ddb",
      "chrome-stable-update-fixes-16-critical-and-high-cves"
    ]
  },
  {
    "slug": "candiru-spyware-zero-click-exploit-targets-wechat-adb57e7a",
    "title": "Candiru Spyware Zero-Click Exploit Targets WeChat Users",
    "summary": "Candiru spyware deployed a zero-click exploit against WeChat users in Israel, Finland, China, and Yemen, leveraging a client-side vulnerability. Researchers determined the attack chain required no user interaction, enabling remote code execution via a malformed message payload. Security teams should update WeChat to the latest version and monitor for anomalous outbound traffic to mitigate the threat.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/spyware-maker-candiru-developed-zero-click-exploit-targeting-wechat",
    "publishedAt": "2026-12-17T19:33:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "candiru-spyware-zero-click-exploit-targets-wechat",
      "article-adb57e7a",
      "adb57e7a",
      "candiru-spyware-zero-click-exploit-targets-wechat-3a156e",
      "candiru-spyware-zero-click-exploit-targets-wechat-users"
    ]
  },
  {
    "slug": "apache-traffic-server-vulnerabilities-fixed-in-10-4553fb71",
    "title": "Apache Traffic Server Vulnerabilities Fixed in 10.2.2",
    "summary": "Apache Traffic Server versions up to 10.2.1 contain multiple vulnerabilities that could allow remote attackers to execute arbitrary code. The flaws stem from insufficient input validation in the HTTP/2 module, leading to potential denial-of-service and code execution. Apache released Traffic Server 9.2.17 and 10.2.2 with fixes; administrators should upgrade promptly to eliminate the risk.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/apache-software-foundation-security-advisory-av26-1280",
    "publishedAt": "2026-12-17T19:27:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apache-traffic-server-vulnerabilities-fixed-in-10",
      "article-4553fb71",
      "4553fb71",
      "apache-traffic-server-vulnerabilities-fixed-in-10-5e4b2a",
      "apache-traffic-server-vulnerabilities-fixed-in-10-2-2"
    ]
  },
  {
    "slug": "redis-breach-exposes-customer-database-backups-20899598",
    "title": "Redis Breach Exposes Customer Database Backups",
    "summary": "Redis disclosed a breach where attackers accessed its development and software release infrastructure, exposing customer database backups. The incident involved unauthorized credential compromise, but no evidence of active exploitation or data exfiltration beyond backup files. Redis is investigating the breach and has not released a patch, but recommends monitoring for anomalous activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/redis-suffers-security-breach-exposing-customer-database-backups/",
    "publishedAt": "2026-12-17T19:24:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "redis-breach-exposes-customer-database-backups",
      "article-20899598",
      "20899598",
      "redis-breach-exposes-customer-database-backups-8cad46"
    ]
  },
  {
    "slug": "chromeos-lts-150-update-addresses-multiple-cves-3f64c275",
    "title": "ChromeOS LTS-150 Update Addresses Multiple CVEs",
    "summary": "Google Chrome released LTS-150 update for ChromeOS devices, addressing multiple BackgroundFetch and other component vulnerabilities. The update mitigates several high-severity CVEs, including CVE-2026-153100 and CVE-2026-153285 use-after-free bugs, CVE-2026-121107 incorrect authorization, and CVE-2026-153272 PDF flaw, all potentially enabling code execution or information disclosure. ChromeOS users should install the LTS-150 version 150.0.7871.323 to apply the patches; no additional workarounds are required.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/long-term-support-channel-update-for.html",
    "publishedAt": "2026-12-17T19:23:17.976Z",
    "cves": [
      "CVE-2026-153100",
      "CVE-2026-153285",
      "CVE-2026-121107",
      "CVE-2026-153272"
    ],
    "additionalSources": [],
    "aliases": [
      "chromeos-lts-150-update-addresses-multiple-cves",
      "article-3f64c275",
      "3f64c275",
      "chromeos-lts-150-update-addresses-multiple-cves-edc12a"
    ]
  },
  {
    "slug": "vmware-advises-on-multiple-vulnerabilities-in-esxi-617402df",
    "title": "VMware Advises on Multiple Vulnerabilities in ESXi, Workstation, Fusion",
    "summary": "VMware issued advisory AV26-1279, warning of multiple vulnerabilities affecting ESXi, vCenter, Workstation, Fusion, and Remote Console. The flaws, identified by CVE-2026-149556, CVE-2026-149557, and others, could allow authenticated attackers to gain elevated privileges or execute code. VMware recommends applying the VMSA-2026-0012 updates immediately to mitigate the identified security risks and monitor for related alerts.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/vmware-security-advisory-av26-1279",
    "publishedAt": "2026-12-17T19:22:43.000Z",
    "cves": [
      "CVE-2026-149556",
      "CVE-2026-149557"
    ],
    "additionalSources": [],
    "aliases": [
      "vmware-advises-on-multiple-vulnerabilities-in-esxi",
      "article-617402df",
      "617402df",
      "vmware-advises-on-multiple-vulnerabilities-in-esxi-785300",
      "vmware-advises-on-multiple-vulnerabilities-in-esxi-workstati"
    ]
  },
  {
    "slug": "cisco-asa-ftd-vpn-rce-exploited-88-000-hosts-at-ri-5fcfdd25",
    "title": "Cisco ASA/FTD VPN RCE Exploited, 88,000 Hosts at Risk",
    "summary": "Cisco reports exploitation of CVE-2026-131524, a CVSS 10.0 remote code execution flaw in ASA/FTD VPN, affecting up to 88,000 exposed hosts. The vulnerability permits unauthenticated attackers to execute arbitrary code on the VPN appliance, potentially compromising network traffic and internal resources. Cisco has released a patch; administrators should apply the update immediately and verify VPN configuration integrity to mitigate exploitation.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CyberNews AI",
    "sourceUrl": "https://www.cybernewsai.com/blog/cve-2026-131524-cisco-asa-ftd-vpn-rce-patch",
    "publishedAt": "2026-12-17T19:15:20.000Z",
    "cves": [
      "CVE-2026-131524"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-asa-ftd-vpn-rce-exploited-88-000-hosts-at-ri",
      "article-5fcfdd25",
      "5fcfdd25",
      "cisco-asa-ftd-vpn-rce-exploited-88-000-hosts-at-ri-34f695",
      "cisco-asa-ftd-vpn-rce-exploited-88-000-hosts-at-risk"
    ]
  },
  {
    "slug": "red-hat-releases-apicurio-registry-3-3-4-container-6deee958",
    "title": "Red Hat Releases Apicurio Registry 3.3.4 Container Images",
    "summary": "Red Hat publishes new container images for Apicurio Registry version 3.3.4, including OpenShift-ready builds. The release incorporates upstream updates, security patches, and performance improvements, and is available through Red Hat’s container registry. Users should pull the latest images and redeploy to benefit from the updated components, ensuring compatibility with existing registry deployments.",
    "category": "General",
    "severity": "LOW",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118052",
    "publishedAt": "2026-12-17T19:05:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-apicurio-registry-3-3-4-container",
      "article-6deee958",
      "6deee958",
      "red-hat-releases-apicurio-registry-3-3-4-container-2ef228",
      "red-hat-releases-apicurio-registry-3-3-4-container-images"
    ]
  },
  {
    "slug": "red-hat-releases-openshift-4-14-81-security-update-5f4eac3f",
    "title": "Red Hat Releases OpenShift 4.14.81 Security Update",
    "summary": "Red Hat released OpenShift Container Platform 4.14.81 with security updates addressing multiple vulnerabilities in the platform. The update fixes bugs that could allow privilege escalation or denial of service, with CVSS scores available via referenced CVE links, but no active exploitation reported. Users should upgrade to 4.14.81 or apply the provided patches to mitigate the identified issues.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113725",
    "publishedAt": "2026-12-17T19:01:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-openshift-4-14-81-security-update",
      "article-5f4eac3f",
      "5f4eac3f",
      "red-hat-releases-openshift-4-14-81-security-update-2eeffd"
    ]
  },
  {
    "slug": "aof-based-attacks-incident-response-insights-1a7d1e9e",
    "title": "AOF-Based Attacks: Incident Response Insights",
    "summary": "The newsletter discusses the growing prevalence of AOF-based attacks and their impact on incident response teams. It outlines mitigation strategies, tooling recommendations, and best practices for detecting and neutralizing such attacks, emphasizing the need for updated playbooks. Responders are encouraged to review current defenses and maintain situational awareness to preserve operational stability.",
    "category": "General",
    "severity": "LOW",
    "source": "Cisco Talos",
    "sourceUrl": "https://blog.talosintelligence.com/pour-one-out-for-our-incident-response-friends/",
    "publishedAt": "2026-12-17T19:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aof-based-attacks-incident-response-insights",
      "article-1a7d1e9e",
      "1a7d1e9e",
      "aof-based-attacks-incident-response-insights-1777da"
    ]
  },
  {
    "slug": "red-hat-updates-postgresql-odbc-driver-b2aada21",
    "title": "Red Hat Updates PostgreSQL-ODBC Driver",
    "summary": "Red Hat issued a security update for the postgresql-odbc driver on Enterprise Linux 10. The update addresses vulnerabilities that could enable unauthorized access to database credentials, with CVSS scores linked via CVE references, though no exploitation has been reported. Deploy the new driver version to eliminate the identified risks immediately.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118184",
    "publishedAt": "2026-12-17T18:56:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-updates-postgresql-odbc-driver",
      "article-b2aada21",
      "b2aada21",
      "red-hat-updates-postgresql-odbc-driver-2ef22d"
    ]
  },
  {
    "slug": "threatsday-highlights-rapid-account-hijacks-and-ai-8d2a0a4d",
    "title": "ThreatsDay Highlights Rapid Account Hijacks and AI-Driven Bank Hacks",
    "summary": "ThreatsDay reports that attackers can hijack accounts in 18 seconds, leveraging AI to automate bank hacks and exploit over 100 critical flaws. The report emphasizes that many attacks rely on legacy vulnerabilities, with attackers using automated tools to identify and exploit weak servers. Security teams should prioritize patching known flaws, enable multi-factor authentication, and monitor for anomalous login activity.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/threatsday-18-second-account-hijack-ai.html",
    "publishedAt": "2026-12-17T18:55:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "threatsday-highlights-rapid-account-hijacks-and-ai",
      "article-8d2a0a4d",
      "8d2a0a4d",
      "threatsday-highlights-rapid-account-hijacks-and-ai-4ad42a",
      "threatsday-highlights-rapid-account-hijacks-and-ai-driven-ba"
    ]
  },
  {
    "slug": "rhsa-2026-115811-important-openshift-container-pla-33548aa5",
    "title": "RHSA-2026:115811: Important: OpenShift Container Platform 4.18.64 packages and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.18.64 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.18. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115811",
    "publishedAt": "2026-12-17T18:55:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115811-important-openshift-container-pla",
      "article-33548aa5",
      "33548aa5",
      "rhsa-2026-115811-important-openshift-container-pla-2ef0e9",
      "rhsa-2026-115811-important-openshift-container-platform-4-18"
    ]
  },
  {
    "slug": "rhsa-2026-113726-critical-openshift-container-plat-89f307ae",
    "title": "RHSA-2026:113726: Critical: OpenShift Container Platform 4.14.81 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.14.81 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.14. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113726",
    "publishedAt": "2026-12-17T18:53:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113726-critical-openshift-container-plat",
      "article-89f307ae",
      "89f307ae",
      "rhsa-2026-113726-critical-openshift-container-plat-2eeffd",
      "rhsa-2026-113726-critical-openshift-container-platform-4-14-"
    ]
  },
  {
    "slug": "red-hat-releases-php-8-3-security-update-1fff4500",
    "title": "Red Hat Releases php:8.3 Security Update",
    "summary": "Red Hat released a security update for php:8.3 on RHEL9, fixing vulnerabilities that could enable remote code execution. The update is rated Important, with CVSS scores linked via CVE references, indicating moderate to high risk. Apply the patch immediately through standard RHEL9 repositories; no workarounds are available for all users.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118121",
    "publishedAt": "2026-12-17T18:42:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-php-8-3-security-update",
      "article-1fff4500",
      "1fff4500",
      "red-hat-releases-php-8-3-security-update-2ef22c"
    ]
  },
  {
    "slug": "php-releases-patch-for-five-critical-code-executio-072056f3",
    "title": "PHP Releases Patch for Five Critical Code Execution Flaws",
    "summary": "The latest PHP releases address five critical code-execution defects, three high-severity issues, and seven moderate flaws. These vulnerabilities, lacking active exploitation reports, could allow attackers to execute arbitrary code if unpatched. Users should upgrade to the new PHP version immediately; no work-arounds are available, and the patch mitigates all identified issues.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/php-security-updates-resolve-critical-code-execution-vulnerabilities/",
    "publishedAt": "2026-12-17T18:35:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "php-releases-patch-for-five-critical-code-executio",
      "article-072056f3",
      "072056f3",
      "php-releases-patch-for-five-critical-code-executio-2b5a7e",
      "php-releases-patch-for-five-critical-code-execution-flaws"
    ]
  },
  {
    "slug": "red-hat-issues-satellite-6-16-eus-security-update-40e6ae70",
    "title": "Red Hat Issues Satellite 6.16 EUS Security Update",
    "summary": "Red Hat released a security update for Satellite 6.16 EUS, addressing multiple vulnerabilities and adding enhancements. The advisory references several CVE identifiers, each with a CVSS base score, but no active exploitation has been reported. Security teams should apply the update promptly; no work-arounds are required, and the patch mitigates all listed issues.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118191",
    "publishedAt": "2026-12-17T18:34:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-satellite-6-16-eus-security-update",
      "article-40e6ae70",
      "40e6ae70",
      "red-hat-issues-satellite-6-16-eus-security-update-2ef22d"
    ]
  },
  {
    "slug": "rhsa-2026-118189-important-satellite-6-18-security-46b7cf5c",
    "title": "RHSA-2026:118189: Important: Satellite 6.18 security update",
    "summary": "A security update for Red Hat Satellite 6.18 is now available. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118189",
    "publishedAt": "2026-12-17T18:33:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118189-important-satellite-6-18-security",
      "article-46b7cf5c",
      "46b7cf5c",
      "rhsa-2026-118189-important-satellite-6-18-security-2ef22d",
      "rhsa-2026-118189-important-satellite-6-18-security-update"
    ]
  },
  {
    "slug": "red-hat-satellite-6-17-receives-important-security-08bc9330",
    "title": "Red Hat Satellite 6.17 Receives Important Security Update",
    "summary": "Red Hat released an important security update for Satellite 6.17, addressing multiple vulnerabilities identified in the product. The update mitigates potential remote code execution and privilege escalation flaws, though specific CVE identifiers are not disclosed. Administrators should apply the update immediately and review the CVE links for detailed severity information.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118188",
    "publishedAt": "2026-12-17T18:32:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-satellite-6-17-receives-important-security",
      "article-08bc9330",
      "08bc9330",
      "red-hat-satellite-6-17-receives-important-security-2ef22d",
      "red-hat-satellite-6-17-receives-important-security-update"
    ]
  },
  {
    "slug": "ai-powered-attacks-shift-rapid-impact-a1cce867",
    "title": "AI-Powered Attacks Shift Rapid Impact",
    "summary": "AI-powered attacks are evolving from initial access to delivering impact within minutes, accelerating the attack lifecycle. Wiz Research outlines how this shift alters defender priorities, emphasizing rapid detection, automated response, and continuous monitoring. The report recommends adopting AI-driven threat hunting, real-time analytics, and cross-team collaboration to proactively mitigate emerging risks.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/defending-against-ai-powered-attacks",
    "publishedAt": "2026-12-17T18:31:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-powered-attacks-shift-rapid-impact",
      "article-a1cce867",
      "a1cce867",
      "ai-powered-attacks-shift-rapid-impact-74ced5"
    ]
  },
  {
    "slug": "red-hat-releases-kernel-update-for-rhel-10-7fdca579",
    "title": "Red Hat Releases Kernel Update for RHEL 10",
    "summary": "Red Hat issued a kernel update for Red Hat Enterprise Linux 10, addressing multiple security defects and enhancements. The advisory lists several CVE identifiers, each with a CVSS base score, but no active exploitation has been reported. Security teams should apply the update promptly; no work-arounds are required, and the patch mitigates all listed vulnerabilities.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117766",
    "publishedAt": "2026-12-17T18:15:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-kernel-update-for-rhel-10",
      "article-7fdca579",
      "7fdca579",
      "red-hat-releases-kernel-update-for-rhel-10-2ef1ce"
    ]
  },
  {
    "slug": "rhsa-2026-113733-important-openshift-container-pla-e90f7afd",
    "title": "RHSA-2026:113733: Important: OpenShift Container Platform 4.12.106 packages and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.12.106 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.12. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113733",
    "publishedAt": "2026-12-17T18:06:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113733-important-openshift-container-pla",
      "article-e90f7afd",
      "e90f7afd",
      "rhsa-2026-113733-important-openshift-container-pla-2eeffd",
      "rhsa-2026-113733-important-openshift-container-platform-4-12"
    ]
  },
  {
    "slug": "rhsa-2026-113734-critical-openshift-container-plat-db92417a",
    "title": "RHSA-2026:113734: Critical: OpenShift Container Platform 4.12.106 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.12.106 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.12. Red Hat Product Security has rated this update as having a security impact of Critical.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:113734",
    "publishedAt": "2026-12-17T17:57:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-113734-critical-openshift-container-plat",
      "article-db92417a",
      "db92417a",
      "rhsa-2026-113734-critical-openshift-container-plat-2eeffd",
      "rhsa-2026-113734-critical-openshift-container-platform-4-12-"
    ]
  },
  {
    "slug": "rhsa-2026-118120-important-php-8-4-security-update-f5a4c388",
    "title": "RHSA-2026:118120: Important: php:8.4 security update",
    "summary": "An update for the php:8.4 module is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118120",
    "publishedAt": "2026-12-17T17:54:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118120-important-php-8-4-security-update",
      "article-f5a4c388",
      "f5a4c388",
      "rhsa-2026-118120-important-php-8-4-security-update-2ef22c"
    ]
  },
  {
    "slug": "rhsa-2026-118124-important-php-security-update-27f12be4",
    "title": "RHSA-2026:118124: Important: php security update",
    "summary": "An update for php is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118124",
    "publishedAt": "2026-12-17T17:54:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118124-important-php-security-update",
      "article-27f12be4",
      "27f12be4",
      "rhsa-2026-118124-important-php-security-update-2ef22c"
    ]
  },
  {
    "slug": "alberta-data-breach-exposes-five-million-residents-2366339a",
    "title": "Alberta Data Breach Exposes Five Million Residents",
    "summary": "A cyberattack on Alberta’s local government exposed personal information of more than five million residents. The breach compromised sensitive data, including names, addresses, and possibly financial identifiers, raising significant privacy concerns. Alberta authorities urged residents to monitor accounts, change passwords, and report suspicious activity immediately while publicly investigating the incident.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/canada-alberta-cyberattack-data",
    "publishedAt": "2026-12-17T17:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "alberta-data-breach-exposes-five-million-residents",
      "article-2366339a",
      "2366339a",
      "alberta-data-breach-exposes-five-million-residents-5f0ec6"
    ]
  },
  {
    "slug": "rhsa-2026-118125-important-php-7-4-security-update-3e35afad",
    "title": "RHSA-2026:118125: Important: php:7.4 security update",
    "summary": "An update for the php:7.4 module is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118125",
    "publishedAt": "2026-12-17T17:42:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118125-important-php-7-4-security-update",
      "article-3e35afad",
      "3e35afad",
      "rhsa-2026-118125-important-php-7-4-security-update-2ef22c"
    ]
  },
  {
    "slug": "rhsa-2026-118122-important-php-8-2-security-update-9fa1398a",
    "title": "RHSA-2026:118122: Important: php:8.2 security update",
    "summary": "An update for the php:8.2 module is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118122",
    "publishedAt": "2026-12-17T17:41:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118122-important-php-8-2-security-update",
      "article-9fa1398a",
      "9fa1398a",
      "rhsa-2026-118122-important-php-8-2-security-update-2ef22c"
    ]
  },
  {
    "slug": "germany-sends-android-device-alerts-to-keenadu-mal-d7cff391",
    "title": "Germany sends Android device alerts to Keenadu malware victims",
    "summary": "Germany's Federal Office for Information Security (BSI) has sinkholed the Keenadu Android backdoor communications and is using the malware itself to display pop-up warnings to users with infected devices.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/germany-sends-android-device-alerts-to-keenadu-malware-victims/",
    "publishedAt": "2026-12-17T17:32:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "germany-sends-android-device-alerts-to-keenadu-mal",
      "article-d7cff391",
      "d7cff391",
      "germany-sends-android-device-alerts-to-keenadu-mal-77aa23",
      "germany-sends-android-device-alerts-to-keenadu-malware-victi"
    ]
  },
  {
    "slug": "usn-9881-1-talloc-vulnerability-c2a76c37",
    "title": "USN-9881-1: talloc vulnerability",
    "summary": "Andrew Bartlett discovered that talloc incorrectly handled large element counts in its array allocation functions, which could result in a smaller buffer being allocated than requested. An attacker could possibly use this issue to cause a program using talloc to crash, resulting in a denial of service, or possibly execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9881-1",
    "publishedAt": "2026-12-17T17:10:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9881-1-talloc-vulnerability",
      "article-c2a76c37",
      "c2a76c37",
      "usn-9881-1-talloc-vulnerability-7e1558"
    ]
  },
  {
    "slug": "rhsa-2026-118164-important-curl-security-update-e6cd10fe",
    "title": "RHSA-2026:118164: Important: curl security update",
    "summary": "An update for curl is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118164",
    "publishedAt": "2026-12-17T17:10:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118164-important-curl-security-update",
      "article-e6cd10fe",
      "e6cd10fe",
      "rhsa-2026-118164-important-curl-security-update-2ef22c"
    ]
  },
  {
    "slug": "rhsa-2026-118123-important-php-security-update-7aeffef8",
    "title": "RHSA-2026:118123: Important: php security update",
    "summary": "An update for php is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118123",
    "publishedAt": "2026-12-17T17:07:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118123-important-php-security-update",
      "article-7aeffef8",
      "7aeffef8",
      "rhsa-2026-118123-important-php-security-update-2ef22c"
    ]
  },
  {
    "slug": "rhsa-2026-118126-important-php8-4-security-update-e4183b69",
    "title": "RHSA-2026:118126: Important: php8.4 security update",
    "summary": "An update for php8.4 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118126",
    "publishedAt": "2026-12-17T17:07:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118126-important-php8-4-security-update",
      "article-e4183b69",
      "e4183b69",
      "rhsa-2026-118126-important-php8-4-security-update-2ef22c"
    ]
  },
  {
    "slug": "socket-shield-launches-partner-program-with-15-str-479171ce",
    "title": "Socket Shield Launches Partner Program with 15 Strategic Partners",
    "summary": "Socket Shield introduces a partner program targeting security vendors, adding 15 strategic partners including GuidePoint Security across three tiers of commercial and technical benefits. The program offers structured collaboration, tiered access to resources, and joint marketing opportunities, aiming to expand the Shield ecosystem. Partners enroll via the portal, receive defined benefits, and Socket Shield monitors compliance and benefit distribution.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/socket-shield-partner-program",
    "publishedAt": "2026-12-17T16:56:19.901Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "socket-shield-launches-partner-program-with-15-str",
      "article-479171ce",
      "479171ce",
      "socket-shield-launches-partner-program-with-15-str-57c09a",
      "socket-shield-launches-partner-program-with-15-strategic-par"
    ]
  },
  {
    "slug": "php-issues-patches-for-two-critical-apache-rce-fla-342399ae",
    "title": "PHP Issues Patches for Two Critical Apache RCE Flaws",
    "summary": "PHP released security updates for two critical RCE flaws affecting Apache mod_php on web servers. The flaws enable unauthenticated attackers to execute arbitrary code by sending specially crafted requests that exploit a buffer overflow in the PHP parser. Administrators should apply the latest PHP releases or vendor-supplied patches immediately to prevent exploitation.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/php-fixes-two-critical-rce-flaws-in-apache-mod-php/",
    "publishedAt": "2026-12-17T16:38:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "php-issues-patches-for-two-critical-apache-rce-fla",
      "article-342399ae",
      "342399ae",
      "php-issues-patches-for-two-critical-apache-rce-fla-6b5c68",
      "php-issues-patches-for-two-critical-apache-rce-flaws"
    ]
  },
  {
    "slug": "malware-embedded-in-16-vsx-extensions-steals-devel-0b11999d",
    "title": "Malware Embedded in 16 VSX Extensions Steals Developer Credentials",
    "summary": "Hackers embedded malware in 16 Open VSX coding extensions masquerading as Solidity tools. The malicious code silently installed itself during code-analysis checks and could re-execute at login, compromising developer credentials and private source code. Security teams should audit VSX extensions, remove suspicious packages, and enforce strict code-review policies to mitigate credential theft.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/16-coding-extensions/",
    "publishedAt": "2026-12-17T16:35:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "malware-embedded-in-16-vsx-extensions-steals-devel",
      "article-0b11999d",
      "0b11999d",
      "malware-embedded-in-16-vsx-extensions-steals-devel-4f021d",
      "malware-embedded-in-16-vsx-extensions-steals-developer-crede"
    ]
  },
  {
    "slug": "php-vulnerabilities-affect-versions-up-to-8-6-1-713e91e9",
    "title": "PHP Vulnerabilities Affect Versions Up to 8.6.1",
    "summary": "The Canadian Centre for Cyber Security released advisory AV26-1278, indicating PHP versions before 8.2.37, 8.3.38, 8.4.29, 8.5.14, and 8.6.1 contain undisclosed vulnerabilities. The flaws lack public proof of exploitation but could enable remote code execution or privilege escalation under specific conditions. Administrators should review the advisory links and apply forthcoming patches as soon as they become available.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/php-security-advisory-av26-1278",
    "publishedAt": "2026-12-17T16:34:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "php-vulnerabilities-affect-versions-up-to-8-6-1",
      "article-713e91e9",
      "713e91e9",
      "php-vulnerabilities-affect-versions-up-to-8-6-1-5fec5b"
    ]
  },
  {
    "slug": "ta393-targets-microsoft-365-and-signal-for-uae-sau-90e6a459",
    "title": "TA393 Targets Microsoft 365 and Signal for UAE, Saudi",
    "summary": "Suspected hackers-for-hire group TA393 targeted Microsoft 365 and Signal accounts of UAE and Saudi government ministries and energy firms. Attackers used credential theft and phishing to gain access, enabling surveillance of officials, though no breach reports exist. Security teams should enforce MFA, monitor anomalous logins, and apply latest Microsoft 365 updates to mitigate credential risks.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-for-hire/",
    "publishedAt": "2026-12-17T16:33:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ta393-targets-microsoft-365-and-signal-for-uae-sau",
      "article-90e6a459",
      "90e6a459",
      "ta393-targets-microsoft-365-and-signal-for-uae-sau-69e9ed",
      "ta393-targets-microsoft-365-and-signal-for-uae-saudi"
    ]
  },
  {
    "slug": "rhsa-2026-118078-important-php-8-2-security-update-b524954a",
    "title": "RHSA-2026:118078: Important: php:8.2 security update",
    "summary": "An update for the php:8.2 module is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118078",
    "publishedAt": "2026-12-17T16:28:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118078-important-php-8-2-security-update",
      "article-b524954a",
      "b524954a",
      "rhsa-2026-118078-important-php-8-2-security-update-2ef229"
    ]
  },
  {
    "slug": "rhsa-2026-118084-important-nodejs24-security-bug-f-1d1a944f",
    "title": "RHSA-2026:118084: Important: nodejs24 security, bug fix, and enhancement update",
    "summary": "An update for nodejs24 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118084",
    "publishedAt": "2026-12-17T16:23:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118084-important-nodejs24-security-bug-f",
      "article-1d1a944f",
      "1d1a944f",
      "rhsa-2026-118084-important-nodejs24-security-bug-f-2ef229",
      "rhsa-2026-118084-important-nodejs24-security-bug-fix-and-enh"
    ]
  },
  {
    "slug": "candiru-spyware-exploits-zero-click-rce-in-wechat-865aec66",
    "title": "Candiru Spyware Exploits Zero-Click RCE in WeChat",
    "summary": "Candiru spyware leveraged a zero-click remote code execution chain, BADFRIEND, to compromise Android WeChat users via the app’s friend-request system. The exploit triggers attacker-controlled code with full app privileges when the user opens or foregrounds WeChat, without any interaction. WeChat developers should release an update to patch the vulnerable friend-request handling and users should install the latest app version.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/candiru-android-zero-click-exploit/",
    "publishedAt": "2026-12-17T16:13:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "candiru-spyware-exploits-zero-click-rce-in-wechat",
      "article-865aec66",
      "865aec66",
      "candiru-spyware-exploits-zero-click-rce-in-wechat-ca7689"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-security-update-for-rhel-10-9fad1eab",
    "title": "Red Hat Issues Kernel Security Update for RHEL 10.2 EUS",
    "summary": "Red Hat released a kernel security update for Red Hat Enterprise Linux 10.2 EUS, fixing multiple privilege-escalation and denial-of-service flaws. The advisory cites CVE references and provides CVSS base scores, indicating an Important severity range of 7.0-8.9. Red Hat urges immediate application of the patch via standard update channels to mitigate the identified kernel weaknesses.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118085",
    "publishedAt": "2026-12-17T16:04:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-security-update-for-rhel-10",
      "article-9fad1eab",
      "9fad1eab",
      "red-hat-issues-kernel-security-update-for-rhel-10-2ef229",
      "red-hat-issues-kernel-security-update-for-rhel-10-2-eus"
    ]
  },
  {
    "slug": "microsoft-exchange-online-spoofing-vulnerability-c-9e57a8c4",
    "title": "Microsoft Exchange Online Spoofing Vulnerability CVE-2026-139928",
    "summary": "Microsoft Exchange Online suffers a spoofing flaw (CVE-2026-139928) that permits attackers to forge authenticated messages over the network. The vulnerability stems from insufficient data authenticity checks during message handling, enabling spoofed emails to appear legitimate to recipients. Microsoft has released a patch; administrators should apply the update immediately and verify message authentication settings.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-139928",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-139928"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-exchange-online-spoofing-vulnerability-c",
      "article-9e57a8c4",
      "9e57a8c4",
      "microsoft-exchange-online-spoofing-vulnerability-c-1fcc62",
      "microsoft-exchange-online-spoofing-vulnerability-cve-2026-13"
    ]
  },
  {
    "slug": "azure-synapse-spoofing-vulnerability-cve-2026-1365-7224e132",
    "title": "Azure Synapse Spoofing Vulnerability CVE-2026-136560",
    "summary": "Azure Synapse contains a spoofing flaw (CVE-2026-136560) caused by improper input neutralization during web page generation, enabling attackers to forge network messages. The flaw is a cross-site scripting (XSS) issue that allows spoofed content to be injected into legitimate pages, deceiving users. Microsoft has issued a patch; users should update Azure Synapse and review input sanitization controls to mitigate spoofing.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-136560",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-136560"
    ],
    "additionalSources": [],
    "aliases": [
      "azure-synapse-spoofing-vulnerability-cve-2026-1365",
      "article-7224e132",
      "7224e132",
      "azure-synapse-spoofing-vulnerability-cve-2026-1365-1fcdcd",
      "azure-synapse-spoofing-vulnerability-cve-2026-136560"
    ]
  },
  {
    "slug": "microsoft-publishes-cve-2026-125457-for-m365-copil-573fcb4e",
    "title": "Microsoft Publishes CVE-2026-125457 for M365 Copilot",
    "summary": "Microsoft disclosed CVE-2026-125457, an information-disclosure flaw in M365 Copilot that allows unauthorized actors to retrieve sensitive data over the network. The flaw stems from inadequate input validation in the Copilot API, enabling data leakage without authentication and compromising confidentiality. Microsoft advises installing the latest M365 Copilot update via the Microsoft 365 admin center; no workaround exists.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125457",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-125457"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-publishes-cve-2026-125457-for-m365-copil",
      "article-573fcb4e",
      "573fcb4e",
      "microsoft-publishes-cve-2026-125457-for-m365-copil-1fdc5d",
      "microsoft-publishes-cve-2026-125457-for-m365-copilot"
    ]
  },
  {
    "slug": "microsoft-m365-copilot-vulnerability-enables-infor-c8515d7a",
    "title": "Microsoft M365 Copilot Vulnerability Enables Information Disclosure",
    "summary": "A command injection flaw in Microsoft M365 Copilot permits unauthorized network information disclosure. The vulnerability stems from improper neutralization of special elements in command processing, lacking authentication checks, and could expose sensitive data; CVE-2026-124132 is assigned. Microsoft has released an out-of-band patch; users should apply the update immediately to mitigate the disclosure risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-124132",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-124132"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-m365-copilot-vulnerability-enables-infor",
      "article-c8515d7a",
      "c8515d7a",
      "microsoft-m365-copilot-vulnerability-enables-infor-1fdcdd",
      "microsoft-m365-copilot-vulnerability-enables-information-dis"
    ]
  },
  {
    "slug": "azure-ai-foundry-vulnerability-enables-unauthorize-2c1179fa",
    "title": "Azure AI Foundry Vulnerability Enables Unauthorized Disclosure",
    "summary": "A missing authorization check in Azure AI Foundry permits unauthorized network information disclosure. The flaw allows attackers to read internal data without credentials, potentially exposing configuration and model metadata; CVE-2026-116716 identifies the issue. Microsoft has issued a patch; organizations should update Azure AI Foundry promptly to prevent data exposure immediately.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-116716",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-116716"
    ],
    "additionalSources": [],
    "aliases": [
      "azure-ai-foundry-vulnerability-enables-unauthorize",
      "article-2c1179fa",
      "2c1179fa",
      "azure-ai-foundry-vulnerability-enables-unauthorize-1fe9f5",
      "azure-ai-foundry-vulnerability-enables-unauthorized-disclosu"
    ]
  },
  {
    "slug": "m365-copilot-info-disclosure-via-special-element-h-56d10b6b",
    "title": "M365 Copilot Info Disclosure via Special Element Handling",
    "summary": "Microsoft disclosed CVE-2026-124115, an information disclosure flaw in M365 Copilot caused by improper neutralization of special elements, enabling network data leaks. The vulnerability allows attackers to read sensitive content transmitted between Copilot and the backend, potentially exposing confidential documents and user queries. Microsoft has released a patch; users should update M365 Copilot and enforce strict input validation to prevent exploitation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-124115",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-124115"
    ],
    "additionalSources": [],
    "aliases": [
      "m365-copilot-info-disclosure-via-special-element-h",
      "article-56d10b6b",
      "56d10b6b",
      "m365-copilot-info-disclosure-via-special-element-h-1fdcdd",
      "m365-copilot-info-disclosure-via-special-element-handling"
    ]
  },
  {
    "slug": "microsoft-dataverse-elevates-privileges-via-sql-in-eeacb2a0",
    "title": "Microsoft Dataverse Elevates Privileges via SQL Injection",
    "summary": "Microsoft Dataverse contains a CVE-2026-122186 flaw that permits unauthorized privilege escalation through improper neutralization of special elements in SQL commands. The vulnerability enables attackers to execute arbitrary SQL statements over the network, potentially granting them elevated access to data and services. Microsoft recommends applying the latest security patch and enforcing strict input validation to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-122186",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-122186"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-dataverse-elevates-privileges-via-sql-in",
      "article-eeacb2a0",
      "eeacb2a0",
      "microsoft-dataverse-elevates-privileges-via-sql-in-1fddc5",
      "microsoft-dataverse-elevates-privileges-via-sql-injection"
    ]
  },
  {
    "slug": "microsoft-entra-id-cve-2026-109489-elevates-privil-1268e5e6",
    "title": "Microsoft Entra ID CVE-2026-109489 Elevates Privileges",
    "summary": "Microsoft Entra ID contains a CVE-2026-109489 elevation of privilege flaw that allows an authorized attacker to gain higher privileges over a network. The vulnerability stems from untrusted input being used in a security decision, enabling privilege escalation without additional authentication. Microsoft has released a patch; administrators should update Entra ID to the latest version to eliminate the privilege escalation risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109489",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-109489"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-entra-id-cve-2026-109489-elevates-privil",
      "article-1268e5e6",
      "1268e5e6",
      "microsoft-entra-id-cve-2026-109489-elevates-privil-1ff6ba",
      "microsoft-entra-id-cve-2026-109489-elevates-privileges"
    ]
  },
  {
    "slug": "microsoft-purview-privilege-escalation-vulnerabili-07842795",
    "title": "Microsoft Purview Privilege Escalation Vulnerability",
    "summary": "A Microsoft Purview authentication bypass allows attackers to spoof credentials and elevate privileges across a network. The flaw, identified as CVE-2026-125148, exploits improper session validation and could enable unauthorized access to protected resources. Microsoft has released a patch for all affected Purview versions; administrators should apply the update immediately to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-125148",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-125148"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-purview-privilege-escalation-vulnerabili",
      "article-07842795",
      "07842795",
      "microsoft-purview-privilege-escalation-vulnerabili-1fdc69",
      "microsoft-purview-privilege-escalation-vulnerability"
    ]
  },
  {
    "slug": "microsoft-word-information-disclosure-cve-2026-112-840331e3",
    "title": "Microsoft Word Information Disclosure CVE-2026-112720",
    "summary": "Microsoft released CVE-2026-112720, an information disclosure flaw affecting Office Word that could expose user data through malformed documents. The vulnerability arises from improper handling of embedded content, allowing attackers to read memory contents without authentication, but no active exploitation has been reported. Microsoft has issued a patch; administrators should apply the update immediately to mitigate potential data exposure.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-112720",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-112720"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-word-information-disclosure-cve-2026-112",
      "article-840331e3",
      "840331e3",
      "microsoft-word-information-disclosure-cve-2026-112-1febc7",
      "microsoft-word-information-disclosure-cve-2026-112720"
    ]
  },
  {
    "slug": "microsoft-windows-app-store-elevation-cve-2026-119-b13bacf6",
    "title": "Microsoft Windows App Store Elevation CVE-2026-119987",
    "summary": "Microsoft disclosed CVE-2026-119987, an elevation of privilege flaw in the Windows App Store that could allow local users to gain administrative rights. The defect stems from validation of app package signatures, enabling malicious packages to execute with elevated privileges installed. Microsoft has released a patch; users should update the App Store client to the latest version to prevent privilege escalation.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-119987",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-119987"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-windows-app-store-elevation-cve-2026-119",
      "article-b13bacf6",
      "b13bacf6",
      "microsoft-windows-app-store-elevation-cve-2026-119-1fe890",
      "microsoft-windows-app-store-elevation-cve-2026-119987"
    ]
  },
  {
    "slug": "microsoft-office-word-remote-code-execution-vulner-31d3c7fd",
    "title": "Microsoft Office Word Remote Code Execution Vulnerability CVE-2026-109500",
    "summary": "Microsoft Office Word has a remote code execution flaw, CVE-2026-109500, that could let attackers run arbitrary code via crafted documents. The advisory was updated to acknowledge the vulnerability, but no exploitation or public proof-of-concept has been reported. Microsoft has not released a specific patch in this update; users should monitor for forthcoming security releases to address the issue.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-109500",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-109500"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-office-word-remote-code-execution-vulner",
      "article-31d3c7fd",
      "31d3c7fd",
      "microsoft-office-word-remote-code-execution-vulner-1ff6b8",
      "microsoft-office-word-remote-code-execution-vulnerability-cv"
    ]
  },
  {
    "slug": "microsoft-office-word-remote-code-execution-vulner-74054fed",
    "title": "Microsoft Office Word Remote Code Execution Vulnerability CVE-2026-110054",
    "summary": "Microsoft Office Word contains a remote code execution flaw, CVE-2026-110054, that could allow attackers to run arbitrary code via crafted documents. The advisory was updated to acknowledge the vulnerability, but no exploitation or public proof-of-concept has been reported. Microsoft has not released a specific patch in this update; users should monitor for forthcoming security releases to address the issue.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-110054",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-110054"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-office-word-remote-code-execution-vulner",
      "article-74054fed",
      "74054fed",
      "microsoft-office-word-remote-code-execution-vulner-1fecca",
      "microsoft-office-word-remote-code-execution-vulnerability-cv"
    ]
  },
  {
    "slug": "microsoft-office-excel-remote-code-execution-vulne-66b308bf",
    "title": "Microsoft Office Excel Remote Code Execution Vulnerability CVE-2026-118732",
    "summary": "Microsoft Office Excel contains a remote code execution flaw, CVE-2026-118732, that could allow attackers to run arbitrary code via crafted spreadsheets. The advisory was updated to acknowledge the vulnerability, but no exploitation or public proof-of-concept has been reported. Microsoft has not released a specific patch in this update; users should monitor for forthcoming security releases to address the issue.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-118732",
    "publishedAt": "2026-12-17T16:00:00.000Z",
    "cves": [
      "CVE-2026-118732"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-office-excel-remote-code-execution-vulne",
      "article-66b308bf",
      "66b308bf",
      "microsoft-office-excel-remote-code-execution-vulne-1fe90d",
      "microsoft-office-excel-remote-code-execution-vulnerability-c"
    ]
  },
  {
    "slug": "sap-netweaver-saml-bypass-cve-2026-120017-enables-8c70e0d0",
    "title": "SAP NetWeaver SAML Bypass CVE-2026-120017 Enables Privileged Access",
    "summary": "In late 2026, attackers exploited SAP NetWeaver AS ABAP's SAML 2.0 component via CVE-2026-120017 to bypass authentication and impersonate privileged accounts such as DDIC and SAP*. The flaw lets attackers gain administrative rights, exfiltrate enterprise data, and maintain persistence without passwords. SAP released a patch on November 10, 2026; administrators must apply it immediately and audit SAML settings.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-exploit-critical-sap-flaw/",
    "publishedAt": "2026-12-17T15:51:06.000Z",
    "cves": [
      "CVE-2026-120017"
    ],
    "additionalSources": [
      {
        "source": "CyberNews AI",
        "sourceUrl": "https://www.cybernewsai.com/blog/cve-2026-120017-sap-netweaver-saml-auth-bypass-patch"
      }
    ],
    "aliases": [
      "sap-netweaver-saml-bypass-cve-2026-120017-enables",
      "article-8c70e0d0",
      "8c70e0d0",
      "sap-netweaver-saml-bypass-cve-2026-120017-enables-39e5de",
      "sap-netweaver-saml-bypass-cve-2026-120017-enables-privileged"
    ]
  },
  {
    "slug": "sonicwall-security-advisory-av26-1277-3d6842aa",
    "title": "SonicWall security advisory (AV26-1277)",
    "summary": "Serial Number: AV26-1277 Date: December 17, 2026 As of December 16, 2026, SonicWall is affected by vulnerabilities in the following product: Email Security (ES Appliance 5000, 5050, 7000, 7050, 9000, VMWare and Hyper-V) Prior to 10.0.37.8833 The Cyber Centre encourages users and administrators to review the provided web links and apply any necessary updates as they become available.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/sonicwall-security-advisory-av26-1277",
    "publishedAt": "2026-12-17T15:38:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sonicwall-security-advisory-av26-1277",
      "article-3d6842aa",
      "3d6842aa",
      "sonicwall-security-advisory-av26-1277-4a3d75"
    ]
  },
  {
    "slug": "us-states-file-lawsuit-against-ai-giants-over-safe-4960ccd0",
    "title": "US States File Lawsuit Against AI Giants Over Safety",
    "summary": "Four U.S. states filed a lawsuit targeting OpenAI, Anthropic, Google, Meta, and SpaceX, demanding they halt high-risk AI model development until experts certify safety. Plaintiffs argue current regulatory frameworks lack oversight and seek court-ordered safety reviews before further deployment. If successful, the case could compel the firms to submit models to third-party audits and adopt stricter safety protocols.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/ai/2026/12/us-states-sue-ai-giants-to-force-stronger-safety-measures",
    "publishedAt": "2026-12-17T15:38:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "us-states-file-lawsuit-against-ai-giants-over-safe",
      "article-4960ccd0",
      "4960ccd0",
      "us-states-file-lawsuit-against-ai-giants-over-safe-73cb34",
      "us-states-file-lawsuit-against-ai-giants-over-safety"
    ]
  },
  {
    "slug": "rhsa-2026-118076-important-grafana-security-update-821b590c",
    "title": "RHSA-2026:118076: Important: grafana security update",
    "summary": "An update for grafana is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118076",
    "publishedAt": "2026-12-17T15:37:54.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118076-important-grafana-security-update",
      "article-821b590c",
      "821b590c",
      "rhsa-2026-118076-important-grafana-security-update-2ef229"
    ]
  },
  {
    "slug": "rhsa-2026-118077-important-grafana-security-update-a744c898",
    "title": "RHSA-2026:118077: Important: grafana security update",
    "summary": "An update for grafana is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118077",
    "publishedAt": "2026-12-17T15:37:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118077-important-grafana-security-update",
      "article-a744c898",
      "a744c898",
      "rhsa-2026-118077-important-grafana-security-update-2ef229"
    ]
  },
  {
    "slug": "offsec-offers-free-monthly-labs-as-exploit-timelin-bc570285",
    "title": "OffSec Offers Free Monthly Labs as Exploit Timelines Shrink Heading Into 2027",
    "summary": "New York, United States, December 17th, 2026, CyberNewswire Free monthly labs from OffSec give defenders the practice they need to be ready on day one of the next big breach Attackers exploit high-severity vulnerabilities an average of three days after they are disclosed. The flaw is tracked as CVE-2026-120017.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/offsec-offers-free-monthly-labs-as-exploit-timelines-shrink-heading-into-2027/",
    "publishedAt": "2026-12-17T15:32:15.000Z",
    "cves": [
      "CVE-2026-120017"
    ],
    "additionalSources": [],
    "aliases": [
      "offsec-offers-free-monthly-labs-as-exploit-timelin",
      "article-bc570285",
      "bc570285",
      "offsec-offers-free-monthly-labs-as-exploit-timelin-16edd2",
      "offsec-offers-free-monthly-labs-as-exploit-timelines-shrink-"
    ]
  },
  {
    "slug": "ai-s-overlooked-security-threat-exploitable-softwa-f5f35b91",
    "title": "AI’s Overlooked Security Threat: Exploitable Software in Devices We Depend On",
    "summary": "Columbus, Ohio, December 17th, 2026, CyberNewswire Finite State launches The BEACON Project following an analysis of 170,000+ firmware and software images. In just hours, AI identified paths to active exploitation and remote takeover in 63% of devices assessed. AI is dramatically accelerating the discovery and exploitation of software vulnerabilities.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/ais-overlooked-security-threat-exploitable-software-in-devices-we-depend-on/",
    "publishedAt": "2026-12-17T15:31:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-s-overlooked-security-threat-exploitable-softwa",
      "article-f5f35b91",
      "f5f35b91",
      "ai-s-overlooked-security-threat-exploitable-softwa-7521b1",
      "ai-s-overlooked-security-threat-exploitable-software-in-devi"
    ]
  },
  {
    "slug": "ftc-targets-google-over-gemini-children-s-privacy-c25a0d5a",
    "title": "FTC Targets Google Over Gemini Children’s Privacy",
    "summary": "The FTC is seeking a $1 billion settlement with Google for alleged COPPA and FTC Act violations tied to its Gemini AI service. FTC alleges Google collected children’s personal data without verifiable parental consent, exposing minors to targeted advertising. The agency demands consumer protections, data deletion, and enforcement of COPPA compliance for future AI offerings.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/ftc-seeks-1-billion-google-settlement-over-childrens-gemini-privacy/",
    "publishedAt": "2026-12-17T15:29:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ftc-targets-google-over-gemini-children-s-privacy",
      "article-c25a0d5a",
      "c25a0d5a",
      "ftc-targets-google-over-gemini-children-s-privacy-58e569"
    ]
  },
  {
    "slug": "rhsa-2026-118083-critical-kpatch-patch-4-18-0-477-fadcc469",
    "title": "RHSA-2026:118083: Critical: kpatch-patch-4_18_0-477_120_1, kpatch-patch-4_18_0-477_130_1, kpatch-patch-4_18_0-477_143_1, kpatch-patch-4_18_0-477_161_1, and kpatch-patch-4_18_0-477_181_1 security update",
    "summary": "An update for kpatch-patch-4_18_0-477_120_1, kpatch-patch-4_18_0-477_130_1, kpatch-patch-4_18_0-477_143_1, kpatch-patch-4_18_0-477_161_1, and kpatch-patch-4_18_0-477_181_1 is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118083",
    "publishedAt": "2026-12-17T15:27:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118083-critical-kpatch-patch-4-18-0-477",
      "article-fadcc469",
      "fadcc469",
      "rhsa-2026-118083-critical-kpatch-patch-4-18-0-477-2ef229",
      "rhsa-2026-118083-critical-kpatch-patch-4-18-0-477-120-1-kpat"
    ]
  },
  {
    "slug": "drupal-core-cve-2026-154269-exploited-in-wild-b724793e",
    "title": "Drupal Core CVE-2026-154269 Exploited in Wild",
    "summary": "Drupal core versions prior to 10.6.24, 11.4.15, 11.5.1, and 12.0.1 are vulnerable to CVE-2026-154269, an information-disclosure flaw exploited in the wild. The flaw allows attackers to read sensitive configuration data without authentication, potentially exposing credentials and internal network details. Drupal recommends applying the latest core update or patch, and administrators should verify that affected versions are upgraded promptly.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/drupal-security-advisory-av26-1276",
    "publishedAt": "2026-12-17T15:21:25.000Z",
    "cves": [
      "CVE-2026-154269"
    ],
    "additionalSources": [],
    "aliases": [
      "drupal-core-cve-2026-154269-exploited-in-wild",
      "article-b724793e",
      "b724793e",
      "drupal-core-cve-2026-154269-exploited-in-wild-1fb707"
    ]
  },
  {
    "slug": "barracuda-esg-command-injection-exploited-in-wild-f6bfd279",
    "title": "Barracuda ESG Command Injection Exploited in Wild",
    "summary": "Barracuda Email Security Gateway versions before 9.4.0.033 suffer from CVE-2026-151754, an unauthenticated command-injection flaw actively exploited in the wild. The vulnerability permits arbitrary shell command execution via crafted HTTP requests, enabling attackers to gain full control over the gateway without credentials. Barracuda advises applying the latest ESG firmware update or patch, and administrators should restrict HTTP access to trusted networks.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/barracuda-security-advisory-av26-1275",
    "publishedAt": "2026-12-17T15:15:38.000Z",
    "cves": [
      "CVE-2026-151754"
    ],
    "additionalSources": [],
    "aliases": [
      "barracuda-esg-command-injection-exploited-in-wild",
      "article-f6bfd279",
      "f6bfd279",
      "barracuda-esg-command-injection-exploited-in-wild-4904ee"
    ]
  },
  {
    "slug": "php-releases-security-update-for-critical-rce-and-bd11f088",
    "title": "PHP Releases Security Update for Critical RCE and SQL Injection Vulnerabilities",
    "summary": "PHP has released security updates addressing 15 vulnerabilities, including five critical issues that could let attackers execute commands, access website databases, or corrupt server memory under specific conditions. The December 17, 2026, updates cover PHP 8.2.37, 8.3.38, 8.4.29, 8.5.14, and 8.6.1.",
    "category": "General",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/php-releases-security-update/",
    "publishedAt": "2026-12-17T15:06:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "php-releases-security-update-for-critical-rce-and",
      "article-bd11f088",
      "bd11f088",
      "php-releases-security-update-for-critical-rce-and-311f5e",
      "php-releases-security-update-for-critical-rce-and-sql-inject"
    ]
  },
  {
    "slug": "fontforge-update-addresses-important-vulnerability-804a86d3",
    "title": "Fontforge Update Addresses Important Vulnerability",
    "summary": "Red Enterprise Linux 9.8 EUS users face a fontforge flaw that could allow attackers to exploit malformed font data. Red Hat Product Security rates the issue as Important, with a CVSS base score indicating high exploitation risk, though no public PoC exists. Red Hat has issued a fontforge patch; administrators should apply it promptly to mitigate the vulnerability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118074",
    "publishedAt": "2026-12-17T15:02:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fontforge-update-addresses-important-vulnerability",
      "article-804a86d3",
      "804a86d3",
      "fontforge-update-addresses-important-vulnerability-2ef229"
    ]
  },
  {
    "slug": "nemesiis-escalates-to-ransomware-via-iis-servers-c6ba9001",
    "title": "NemesIIS Escalates to Ransomware via IIS Servers",
    "summary": "NemesIIS has progressed from reconnaissance to ransomware deployment on compromised IIS servers, exposing organizations that restore unpatched machines to risk. The vulnerability, identified as CVE-2026-142748, allows attackers to execute malicious code after initial reconnaissance, leading to data encryption and extortion. Security teams should verify IIS patches, isolate affected servers, and apply the latest NemesIIS mitigations to prevent ransomware spread.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/nemesiis-exploitation-from-reconnaissance-to-ransomware/",
    "publishedAt": "2026-12-17T15:01:11.000Z",
    "cves": [
      "CVE-2026-142748"
    ],
    "additionalSources": [],
    "aliases": [
      "nemesiis-escalates-to-ransomware-via-iis-servers",
      "article-c6ba9001",
      "c6ba9001",
      "nemesiis-escalates-to-ransomware-via-iis-servers-600302"
    ]
  },
  {
    "slug": "arctic-wolf-mdr-protects-customers-in-ai-era-679ee5d1",
    "title": "Arctic Wolf MDR Protects Customers in AI Era",
    "summary": "Arctic Wolf’s Aurora Managed Detection and Response (MDR) counters modern AI-era threats by offering broad visibility, agent-led investigations, and automated response. Human experts analyze alerts, orchestrate containment, and reduce attack impact across customer environments. Deploying Aurora MDR enhances detection, accelerates incident response, and maintains continuous protection for customers in dynamic environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/technical-videos/how-arctic-wolf-delivers-managed-detection-and-response-with-broad-visibility-and-proactive-security/",
    "publishedAt": "2026-12-17T15:00:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "arctic-wolf-mdr-protects-customers-in-ai-era",
      "article-679ee5d1",
      "679ee5d1",
      "arctic-wolf-mdr-protects-customers-in-ai-era-4f8a8e"
    ]
  },
  {
    "slug": "huntress-identifies-everyday-pests-threats-1d157d3e",
    "title": "Huntress Identifies Everyday Pests Threats",
    "summary": "Huntress reports that exposed edge devices, ClickFix malware, and malicious attachments occupy the Everyday Pests quadrant of its threat taxonomy. These low-impact threats lack a single technical flaw but collectively increase attack surface by enabling credential theft and lateral movement. Security teams should apply timely firmware updates, enforce strict device hardening, and monitor for suspicious attachments to mitigate exposure.",
    "category": "General",
    "severity": "HIGH",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/tragic-quadrant-everyday-pests",
    "publishedAt": "2026-12-17T15:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "huntress-identifies-everyday-pests-threats",
      "article-1d157d3e",
      "1d157d3e",
      "huntress-identifies-everyday-pests-threats-173ad7"
    ]
  },
  {
    "slug": "house-approves-section-702-reauthorization-fb945551",
    "title": "House Approves Section 702 Reauthorization",
    "summary": "The U.S. House of Representatives passed a six-month reauthorization of Section 702 of FISA with a 333-88 vote, extending the law’s surveillance powers. The extension grants intelligence agencies expanded data-collection authority, raising concerns about privacy and civil-liberties oversight. Senate opposition now threatens a delayed or modified reauthorization, prompting lawmakers to negotiate safeguards before next year’s vote.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/house-votes-to-extend-powerful-surveillance-law-but-faces-obstacles-senate",
    "publishedAt": "2026-12-17T14:59:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "house-approves-section-702-reauthorization",
      "article-fb945551",
      "fb945551",
      "house-approves-section-702-reauthorization-75dc13"
    ]
  },
  {
    "slug": "php-patches-five-critical-flaws-including-two-deca-baca948b",
    "title": "PHP Patches Five Critical Flaws, Including Two Decades-Old Apache Command Execution Bugs",
    "summary": "The PHP development team has fixed 15 security flaws across all supported versions of the language, five of them rated critical. Two of the five have been part of PHP's Apache module since 2003 and 2005, according to the advisories published today.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/php-patches-four-potential-rce-flaws.html",
    "publishedAt": "2026-12-17T14:55:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "php-patches-five-critical-flaws-including-two-deca",
      "article-baca948b",
      "baca948b",
      "php-patches-five-critical-flaws-including-two-deca-1c0fe2",
      "php-patches-five-critical-flaws-including-two-decades-old-ap"
    ]
  },
  {
    "slug": "fontforge-update-addresses-important-vulnerability-8b4a9824",
    "title": "Fontforge Update Addresses Important Vulnerability for RHEL 9.6",
    "summary": "Red Enterprise Linux 9.6 EUS users encounter a fontforge flaw that could let attackers exploit malformed font data. Red Hat Product Security rates the issue as Important, with a CVSS base score indicating high exploitation risk, though no public PoC exists. Red Hat has issued a fontforge patch; administrators should apply it promptly to mitigate the vulnerability.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118079",
    "publishedAt": "2026-12-17T14:53:50.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "fontforge-update-addresses-important-vulnerability",
      "article-8b4a9824",
      "8b4a9824",
      "fontforge-update-addresses-important-vulnerability-2ef229",
      "fontforge-update-addresses-important-vulnerability-for-rhel-"
    ]
  },
  {
    "slug": "new-hashwhisker-windows-rat-uses-22-commands-for-k-f568ddd2",
    "title": "New HashWhisker Windows RAT Uses 22 Commands for Keylogging, Screen Capture and File Theft",
    "summary": "A previously undocumented Windows remote access trojan called HashWhisker can record keystrokes, capture screenshots and steal files from a compromised computer. The malware supports 22 commands, giving an operator control over files and running processes as well as a way to monitor what a user types, copies or displays on screen.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/new-hashwhisker-windows-rat/",
    "publishedAt": "2026-12-17T14:53:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "new-hashwhisker-windows-rat-uses-22-commands-for-k",
      "article-f568ddd2",
      "f568ddd2",
      "new-hashwhisker-windows-rat-uses-22-commands-for-k-229bea",
      "new-hashwhisker-windows-rat-uses-22-commands-for-keylogging-"
    ]
  },
  {
    "slug": "qt-framework-faces-multiple-vulnerabilities-1154c74d",
    "title": "Qt Framework Faces Multiple Vulnerabilities",
    "summary": "Ubuntu Security Notices expose Qt framework flaws that enable denial of service or XML injection through inefficient encoding, out-of-bounds reads, and improper state reset during parsing. The CVEs CVE-2025-30348, CVE-2026-9499, CVE-2026-15037, and CVE-2026-131915 carry CVSS scores up to 7.5, indicating moderate to high risk. Ubuntu has issued Qt patches; users should upgrade promptly to prevent service disruption and injection attacks.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9879-1",
    "publishedAt": "2026-12-17T14:51:54.000Z",
    "cves": [
      "CVE-2025-30348",
      "CVE-2026-9499",
      "CVE-2026-15037",
      "CVE-2026-131915"
    ],
    "additionalSources": [],
    "aliases": [
      "qt-framework-faces-multiple-vulnerabilities",
      "article-1154c74d",
      "1154c74d",
      "qt-framework-faces-multiple-vulnerabilities-7e15af"
    ]
  },
  {
    "slug": "ai-agents-enable-supply-chain-delivery-to-fortune-8656f162",
    "title": "AI Agents Enable Supply Chain Delivery to Fortune 500",
    "summary": "Researchers exposed a supply-chain vector that lets attackers embed malicious code into Fortune 500 firms via AI agents without repository compromise. The method leverages AI skill modules, bypassing human interaction and repository integrity checks, enabling payload delivery directly to production. Teams should audit AI agent skill usage, enforce strict package validation, and apply vendor patches to mitigate this emerging vector.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/ai-agents-at-fortune-500-firms-download.html",
    "publishedAt": "2026-12-17T14:49:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-enable-supply-chain-delivery-to-fortune",
      "article-8656f162",
      "8656f162",
      "ai-agents-enable-supply-chain-delivery-to-fortune-4a7cd2",
      "ai-agents-enable-supply-chain-delivery-to-fortune-500"
    ]
  },
  {
    "slug": "redis-development-systems-breach-exposes-customer-f8256979",
    "title": "Redis Development Systems Breach Exposes Customer Data",
    "summary": "A threat actor compromised Redis credentials and used them to inject malicious workflows into internal and public repositories of the Redis Development Systems. The breach allowed unauthorized code execution and potential exfiltration of sensitive customer data stored in those repositories. Redis released a security advisory, recommending credential rotation, stricter repository access controls, and the latest patch to prevent further compromise.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/redis-development-systems-hacked-customer-data-exposed/",
    "publishedAt": "2026-12-17T14:41:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "redis-development-systems-breach-exposes-customer",
      "article-f8256979",
      "f8256979",
      "redis-development-systems-breach-exposes-customer-31e81b",
      "redis-development-systems-breach-exposes-customer-data"
    ]
  },
  {
    "slug": "ironscales-launches-agentic-shield-to-block-prompt-809c2fb1",
    "title": "Ironscales Launches Agentic Shield to Block Prompt Injection Emails",
    "summary": "Ironscales launched Agentic Shield, a tool that scans emails for hidden prompt injection aimed at AI assistants like Copilot and Gemini. It flags covert text that bypasses human review, preventing AI assistants from executing malicious commands hidden in normal messages. Three additional modules protect employee accounts, long-time vendors, and outbound mail; organizations should deploy the solution to mitigate this vector.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/ironscales-agentic-shield-prompt-injection-email/",
    "publishedAt": "2026-12-17T14:39:18.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ironscales-launches-agentic-shield-to-block-prompt",
      "article-809c2fb1",
      "809c2fb1",
      "ironscales-launches-agentic-shield-to-block-prompt-6603d2",
      "ironscales-launches-agentic-shield-to-block-prompt-injection"
    ]
  },
  {
    "slug": "rhsa-2026-118045-important-xorg-x11-server-securit-930e5464",
    "title": "RHSA-2026:118045: Important: xorg-x11-server security update",
    "summary": "An update for xorg-x11-server is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118045",
    "publishedAt": "2026-12-17T14:37:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118045-important-xorg-x11-server-securit",
      "article-930e5464",
      "930e5464",
      "rhsa-2026-118045-important-xorg-x11-server-securit-2ef228",
      "rhsa-2026-118045-important-xorg-x11-server-security-update"
    ]
  },
  {
    "slug": "whitearmor-steals-896-gb-from-colombian-clinics-3af80db0",
    "title": "WhiteArmor Steals 896 GB From Colombian Clinics",
    "summary": "WhiteArmor extortion group exfiltrated approximately 896 GB of data from five Colombian healthcare institutions and erased databases at three of them. The attack targeted UROSOFT electronic health record platforms, exploiting system vulnerabilities to gain access, but no active exploitation of a public zero-day was reported. Affected clinics should conduct forensic investigations, restore backups, and apply security hardening to prevent recurrence.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/whitearmor-hackers/",
    "publishedAt": "2026-12-17T14:36:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "whitearmor-steals-896-gb-from-colombian-clinics",
      "article-3af80db0",
      "3af80db0",
      "whitearmor-steals-896-gb-from-colombian-clinics-3c8b50"
    ]
  },
  {
    "slug": "ubuntu-22-04-lts-qt-vulnerabilities-allow-remote-d-f041008a",
    "title": "Ubuntu 22.04 LTS Qt Vulnerabilities Allow Remote DoS",
    "summary": "Ubuntu 22.04 LTS users face Qt library flaws enabling remote denial-of-service via malformed HTTP/2 headers, XML documents, or crafted fonts. Integer arithmetic bug (CVE-2023-51714), XML serialization flaw (CVE-2025-30348), and font handling issue (CVE-2026-124650) trigger resource exhaustion or crashes without authentication. Ubuntu patches all affected releases; administrators should install the latest updates to prevent DoS.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9880-1",
    "publishedAt": "2026-12-17T14:30:55.000Z",
    "cves": [
      "CVE-2023-51714",
      "CVE-2025-30348",
      "CVE-2026-124650"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-22-04-lts-qt-vulnerabilities-allow-remote-d",
      "article-f041008a",
      "f041008a",
      "ubuntu-22-04-lts-qt-vulnerabilities-allow-remote-d-7e155c",
      "ubuntu-22-04-lts-qt-vulnerabilities-allow-remote-dos"
    ]
  },
  {
    "slug": "google-settles-ftc-over-ai-search-for-schools-65d68758",
    "title": "Google Settles FTC Over AI Search for Schools",
    "summary": "Google agreed to a $1 billion FTC settlement after allegations it forced schools to use an AI-enabled search engine. The deal ends the mandatory use of the AI search version for educational institutions and mandates transparency on data handling. Google will pay the fine and must comply with FTC oversight, allowing schools to opt out of the AI feature.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/google-ai-overview-ftc",
    "publishedAt": "2026-12-17T14:30:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-settles-ftc-over-ai-search-for-schools",
      "article-65d68758",
      "65d68758",
      "google-settles-ftc-over-ai-search-for-schools-52b02d"
    ]
  },
  {
    "slug": "silver-fox-targets-belarusian-organization-via-tel-7fceb6b9",
    "title": "Silver Fox Targets Belarusian Organization via Telegram",
    "summary": "Researchers report that the China-linked Silver Fox group is using Telegram to target a Belarusian organization. The activity indicates an expansion of Silver Fox’s footprint beyond Asia, potentially aiming for financial or espionage gains. Security teams should monitor Telegram channels for suspicious messages and apply stricter access controls to protect the targeted organization.",
    "category": "Nation State",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/belarus-silver-fox-china-malware",
    "publishedAt": "2026-12-17T14:28:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "silver-fox-targets-belarusian-organization-via-tel",
      "article-7fceb6b9",
      "7fceb6b9",
      "silver-fox-targets-belarusian-organization-via-tel-1bad63",
      "silver-fox-targets-belarusian-organization-via-telegram"
    ]
  },
  {
    "slug": "sap-netweaver-authentication-bypass-exploited-by-h-5807e10b",
    "title": "SAP NetWeaver Authentication Bypass Exploited by Hackers",
    "summary": "Hackers are actively exploiting a maximum-severity SAP NetWeaver flaw that allows authentication bypass and user impersonation. The vulnerability, identified as CVE-2026-120017, has a CVSS base score of 9.8 and is publicly documented with PoC code. SAP has released a patch; administrators should apply the update immediately to prevent unauthorized access.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-now-exploit-max-severity-sap-netweaver-flaw-in-attacks/",
    "publishedAt": "2026-12-17T14:27:54.000Z",
    "cves": [
      "CVE-2026-120017"
    ],
    "additionalSources": [],
    "aliases": [
      "sap-netweaver-authentication-bypass-exploited-by-h",
      "article-5807e10b",
      "5807e10b",
      "sap-netweaver-authentication-bypass-exploited-by-h-1ebd00",
      "sap-netweaver-authentication-bypass-exploited-by-hackers"
    ]
  },
  {
    "slug": "red-hat-releases-resource-agents-update-for-rhel-7-0bfa35cc",
    "title": "Red Hat Releases Resource-Agents Update for RHEL 7",
    "summary": "Red Hat released a security update for the resource-agents package on Red Hat Enterprise Linux 7 Extended Lifecycle Support. The update fixes several vulnerabilities referenced by CVE identifiers, each rated as Important by Red Hat Product Security. Administrators should install the patch promptly to prevent exploitation of the identified weaknesses.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118056",
    "publishedAt": "2026-12-17T14:26:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-releases-resource-agents-update-for-rhel-7",
      "article-0bfa35cc",
      "0bfa35cc",
      "red-hat-releases-resource-agents-update-for-rhel-7-2ef228"
    ]
  },
  {
    "slug": "ai-generated-ecc-attack-remains-impractical-35686537",
    "title": "AI-Generated ECC Attack Remains Impractical",
    "summary": "A new algorithm claims to break elliptic curve cryptography used by Bitcoin and Ethereum, but the author says it is AI-generated and unverified. The author estimates the method cannot crack a real key faster than attacks, which are themselves far beyond practical reach. Ethereum developers remain cautious, and no immediate patches are required, though monitoring for future exploitation is advised.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/ai-generated-attack-on-bitcoin-and.html",
    "publishedAt": "2026-12-17T14:24:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-generated-ecc-attack-remains-impractical",
      "article-35686537",
      "35686537",
      "ai-generated-ecc-attack-remains-impractical-61bb1c"
    ]
  },
  {
    "slug": "italian-fashion-houses-probe-ransomware-attacks-f2786088",
    "title": "Italian Fashion Houses Probe Ransomware Attacks",
    "summary": "Brunello Cucinelli and Loro Piana are probing ransomware attacks after a group claimed to have stolen data from four fashion houses and demanded $1.55 million. The incidents reportedly targeted corporate networks, but no confirmed compromise or data exfiltration has been verified by the companies.",
    "category": "Ransomware",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/italy-fashion-ransomware-cyberattacks",
    "publishedAt": "2026-12-17T14:15:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "italian-fashion-houses-probe-ransomware-attacks",
      "article-f2786088",
      "f2786088",
      "italian-fashion-houses-probe-ransomware-attacks-6834b0"
    ]
  },
  {
    "slug": "iran-aligned-hackers-use-destructive-uefi-malware-97088acd",
    "title": "Iran-aligned hackers use destructive UEFI malware on Israeli firm with military ties",
    "summary": "A suspected Iran-aligned threat actor tried to destroy computers at an Israeli construction and device manufacturing company with a Rust-based UEFI wiper, according to ESET. The malware, dubbed RandReaper, goes after UEFI, the firmware that boots a computer and hands control to the operating system.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/randreaper-uefi-wiper-israeli-firm/",
    "publishedAt": "2026-12-17T14:14:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "iran-aligned-hackers-use-destructive-uefi-malware",
      "article-97088acd",
      "97088acd",
      "iran-aligned-hackers-use-destructive-uefi-malware-1ead16",
      "iran-aligned-hackers-use-destructive-uefi-malware-on-israeli"
    ]
  },
  {
    "slug": "booking-com-exposes-travelers-id-documents-7f707e4b",
    "title": "Booking.com Exposes Travelers’ ID Documents",
    "summary": "Booking.com disclosed that an external identity verification provider may have exposed travelers’ passport and ID card data, including images and verification results. The breach involved unauthorized access to the provider’s database, potentially compromising sensitive personal identifiers and biometric images. Booking.com urged affected customers to monitor accounts and offered guidance on securing personal information, while the provider investigates the incident.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/booking-com-third-party-data-breach/",
    "publishedAt": "2026-12-17T14:01:04.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "booking-com-exposes-travelers-id-documents",
      "article-7f707e4b",
      "7f707e4b",
      "booking-com-exposes-travelers-id-documents-1112b2"
    ]
  },
  {
    "slug": "rein-security-partners-with-e2b-for-ai-agent-prote-638a00d3",
    "title": "Rein Security Partners with E2B for AI Agent Protection",
    "summary": "Rein Security has partnered with E2B to provide runtime protection for sandboxed AI agents, addressing risks that arise after deployment. The collaboration leverages E2B’s isolation technology to monitor agent behavior, detect malicious activity, and enforce containment within the sandbox. Security teams can integrate the solution to ensure AI agents operate safely, reducing the attack surface in dynamic environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/rein-security-e2b-partnership-runtime-protection-ai-agents/",
    "publishedAt": "2026-12-17T14:00:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rein-security-partners-with-e2b-for-ai-agent-prote",
      "article-638a00d3",
      "638a00d3",
      "rein-security-partners-with-e2b-for-ai-agent-prote-7ebb1a",
      "rein-security-partners-with-e2b-for-ai-agent-protection"
    ]
  },
  {
    "slug": "artex-preview-shows-raw-ai-models-outperform-frame-5faa9747",
    "title": "ARTEX Preview Shows Raw AI Models Outperform Framework",
    "summary": "SentinelOne and Incalmo ran 168 tests of ARTEX, comparing it to a conventional AI framework. Results showed raw AI models outperformed the framework, indicating that model capability itself can pose security risks. Teams should monitor deployments, enforce strict access controls, and validate models continuously to mitigate these risks in production.",
    "category": "General",
    "severity": "LOW",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/artex-inside-the-enterprise-less-than-the-hype-a-preview-of-whats-coming/",
    "publishedAt": "2026-12-17T14:00:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "artex-preview-shows-raw-ai-models-outperform-frame",
      "article-5faa9747",
      "5faa9747",
      "artex-preview-shows-raw-ai-models-outperform-frame-14f9a7",
      "artex-preview-shows-raw-ai-models-outperform-framework"
    ]
  },
  {
    "slug": "macos-27-3-introduces-granular-privacy-controls-90766ad7",
    "title": "macOS 27.3 Introduces Granular Privacy Controls",
    "summary": "Apple’s macOS 27.3 update introduces granular Full Disk Access and app-control permissions, tightening user privacy. The new controls allow administrators to restrict disk access on a per-application basis and enforce stricter permission checks. Users and developers should review the updated settings and adjust application permissions to maintain functionality while protecting data.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/macos-tcc-privacy-controls",
    "publishedAt": "2026-12-17T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "macos-27-3-introduces-granular-privacy-controls",
      "article-90766ad7",
      "90766ad7",
      "macos-27-3-introduces-granular-privacy-controls-5d8cfc"
    ]
  },
  {
    "slug": "candiru-linked-wechat-exploit-enabled-zero-click-c-9a9aa702",
    "title": "Candiru-Linked WeChat Exploit Enabled Zero-Click Code Execution on Android via Friend Requests",
    "summary": "A friend request that the recipient never accepted was enough to allow an attacker to run code inside WeChat for Android once the target later opened or switched back to the app. Researchers at the University of Toronto's Citizen Lab reconstructed the attack, linked it to the spyware maker Candiru, and say Tencent fixed the underlying flaws in October.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/candiru-linked-wechat-exploit-enabled.html",
    "publishedAt": "2026-12-17T13:51:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "candiru-linked-wechat-exploit-enabled-zero-click-c",
      "article-9a9aa702",
      "9a9aa702",
      "candiru-linked-wechat-exploit-enabled-zero-click-c-6e162a",
      "candiru-linked-wechat-exploit-enabled-zero-click-code-execut"
    ]
  },
  {
    "slug": "rhsa-2026-118034-important-vim-security-update-d95e695c",
    "title": "RHSA-2026:118034: Important: vim security update",
    "summary": "An update for vim is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118034",
    "publishedAt": "2026-12-17T13:48:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118034-important-vim-security-update",
      "article-d95e695c",
      "d95e695c",
      "rhsa-2026-118034-important-vim-security-update-2ef228"
    ]
  },
  {
    "slug": "rhsa-2026-118036-important-vim-security-update-b7d120dc",
    "title": "RHSA-2026:118036: Important: vim security update",
    "summary": "An update for vim is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118036",
    "publishedAt": "2026-12-17T13:46:16.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118036-important-vim-security-update",
      "article-b7d120dc",
      "b7d120dc",
      "rhsa-2026-118036-important-vim-security-update-2ef228"
    ]
  },
  {
    "slug": "browser-guard-blocks-malicious-ads-during-checkout-fea05e8e",
    "title": "Browser Guard Blocks Malicious Ads During Checkout",
    "summary": "Malwarebytes Browser Guard intercepts malicious advertisements during online shopping, preventing phishing attempts that target payment information. The tool scans ad content for known malicious payloads and blocks scripts that could steal card details at checkout. Users should keep Browser Guard enabled, update its ad-blocking lists regularly, and verify merchant sites use HTTPS to reduce exposure.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/product/2026/12/holiday-shopping-dont-let-scammers-spoil-the-fun",
    "publishedAt": "2026-12-17T13:45:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "browser-guard-blocks-malicious-ads-during-checkout",
      "article-fea05e8e",
      "fea05e8e",
      "browser-guard-blocks-malicious-ads-during-checkout-5f0d89"
    ]
  },
  {
    "slug": "rhsa-2026-118035-important-vim-security-update-9a214ca0",
    "title": "RHSA-2026:118035: Important: vim security update",
    "summary": "An update for vim is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118035",
    "publishedAt": "2026-12-17T13:39:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118035-important-vim-security-update",
      "article-9a214ca0",
      "9a214ca0",
      "rhsa-2026-118035-important-vim-security-update-2ef228"
    ]
  },
  {
    "slug": "rhsa-2026-118033-important-fontforge-security-upda-3c6eebeb",
    "title": "RHSA-2026:118033: Important: fontforge security update",
    "summary": "An update for fontforge is now available for Red Hat Enterprise Linux 10.0 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118033",
    "publishedAt": "2026-12-17T13:29:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-118033-important-fontforge-security-upda",
      "article-3c6eebeb",
      "3c6eebeb",
      "rhsa-2026-118033-important-fontforge-security-upda-2ef228",
      "rhsa-2026-118033-important-fontforge-security-update"
    ]
  },
  {
    "slug": "tiktok-faces-1-91-billion-fine-for-addictive-desig-1d25398c",
    "title": "TikTok Faces €1.91 Billion Fine for Addictive Design",
    "summary": "The European Commission fined TikTok €1.91 billion for breaching the Digital Services Act by failing to mitigate its addictive design's effect on user well-being. The penalty signals regulators' demand that platforms proactively protect users from manipulative engagement loops that harm mental health.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/eu-fines-tiktok-record-2-billion-over-addictive-design/",
    "publishedAt": "2026-12-17T13:24:48.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "tiktok-faces-1-91-billion-fine-for-addictive-desig",
      "article-1d25398c",
      "1d25398c",
      "tiktok-faces-1-91-billion-fine-for-addictive-desig-680727",
      "tiktok-faces-1-91-billion-fine-for-addictive-design"
    ]
  },
  {
    "slug": "red-hat-issues-kernel-update-for-rhel-9-4-sap-76326cf8",
    "title": "Red Hat Issues Kernel Update for RHEL 9.4 SAP",
    "summary": "Red Hat released a kernel security update for RHEL 9.4 Update Services for SAP Solutions, addressing multiple kernel vulnerabilities. The patch covers several kernel flaws with CVSS scores listed in the CVE references, but no active exploitation has been reported. Red Hat recommends applying the kernel patch immediately via standard RHEL update channels to mitigate the referenced CVEs.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:118023",
    "publishedAt": "2026-12-17T13:19:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-kernel-update-for-rhel-9-4-sap",
      "article-76326cf8",
      "76326cf8",
      "red-hat-issues-kernel-update-for-rhel-9-4-sap-2ef228"
    ]
  },
  {
    "slug": "germany-seizes-android-malware-c-c-to-warn-users-ba5be789",
    "title": "Germany Seizes Android Malware C&C to Warn Users",
    "summary": "Germany’s cybersecurity agency commandeered the command-and-control servers of a pre-installed Android malware strain that targets inexpensive tablets. The operation repurposes the compromised infrastructure to deliver pop-up warnings to device owners, informing them of the infection. This defensive tactic demonstrates proactive threat mitigation and may reduce user exposure to the malware’s persistence mechanisms.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/germany-android-malware-infection",
    "publishedAt": "2026-12-17T13:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "germany-seizes-android-malware-c-c-to-warn-users",
      "article-ba5be789",
      "ba5be789",
      "germany-seizes-android-malware-c-c-to-warn-users-7cf381"
    ]
  },
  {
    "slug": "jsdelivr-cdn-used-for-webrtc-card-skimmers-27912c60",
    "title": "jsDelivr CDN Used for WebRTC Card Skimmers",
    "summary": "Researchers uncovered a WebRTC-based skimmer that leveraged the legitimate jsDelivr CDN to serve malicious JavaScript on eight compromised sites. The loader opens a WebRTC data channel on UDP port 40000, executing received code via eval, enabling real-time card data exfiltration. Security teams should block traffic to the CDN’s malicious endpoints, update site scripts, and monitor for unauthorized WebRTC connections.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-abuse-jsdelivr-and-lowes-cdns.html",
    "publishedAt": "2026-12-17T12:57:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "jsdelivr-cdn-used-for-webrtc-card-skimmers",
      "article-27912c60",
      "27912c60",
      "jsdelivr-cdn-used-for-webrtc-card-skimmers-5aeb6b"
    ]
  },
  {
    "slug": "scammers-plan-fake-bank-calls-for-christmas-e17ca7c5",
    "title": "Scammers Plan Fake Bank Calls for Christmas",
    "summary": "Scammers plan a wave of fake bank calls this Christmas using caller ID spoofing to impersonate financial institutions. Attackers exploit trust in caller ID display to deceive victims into revealing credentials or authorizing fraudulent transactions. Users should verify calls independently, never share sensitive data, and enable call-blocking tools; banks advise contacting official numbers directly.",
    "category": "General",
    "severity": "LOW",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/scams/2026/12/scammers-are-planning-a-wave-of-fake-bank-calls-this-christmas",
    "publishedAt": "2026-12-17T12:40:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "scammers-plan-fake-bank-calls-for-christmas",
      "article-e17ca7c5",
      "e17ca7c5",
      "scammers-plan-fake-bank-calls-for-christmas-50a723"
    ]
  },
  {
    "slug": "when-attackers-move-at-machine-speed-7-predictions-46eb9737",
    "title": "When Attackers Move at Machine Speed: 7 Predictions for Cybersecurity in 2027",
    "summary": "AI systems are getting better at finding and exploiting software flaws, changing the cybersecurity world in ways I haven’t seen in thirty years in the industry. On December 9, CISA added six vulnerabilities to its Known Exploited .",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/when-attackers-move-at-machine-speed-7.html",
    "publishedAt": "2026-12-17T12:40:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "when-attackers-move-at-machine-speed-7-predictions",
      "article-46eb9737",
      "46eb9737",
      "when-attackers-move-at-machine-speed-7-predictions-5258d1",
      "when-attackers-move-at-machine-speed-7-predictions-for-cyber"
    ]
  },
  {
    "slug": "doj-breached-via-nemesiis-exploit-databases-stolen-153743f5",
    "title": "DOJ Breached via NemesIIS Exploit, Databases Stolen",
    "summary": "Hackers exploited the NemesIIS vulnerability to breach the U.S. Justice Department’s crisis communications system and exfiltrate backups of eight databases. The incident demonstrates the vulnerability’s ability to bypass authentication and provide remote code execution, enabling attackers to access sensitive data. Security teams should patch NemesIIS immediately, enforce strict access controls, and audit logs for unauthorized activity.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/us-justice-department-reportedly-hacked-via-nemesiis-vulnerability/",
    "publishedAt": "2026-12-17T12:34:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doj-breached-via-nemesiis-exploit-databases-stolen",
      "article-153743f5",
      "153743f5",
      "doj-breached-via-nemesiis-exploit-databases-stolen-2846f0"
    ]
  },
  {
    "slug": "cisco-firewalls-face-active-rce-exploitation-cve-2-ecae1471",
    "title": "Cisco Firewalls Face Active RCE Exploitation CVE-2026-131524",
    "summary": "Attackers exploit CVE-2026-131524, a remote code execution flaw in Cisco Secure Firewall ASA and FTD VPN web servers via crafted HTTP requests. The flaw arises from improper internal buffer handling, allowing crashes that can deny service; it is actively exploited in the wild. Cisco issued an urgent patch; apply the latest firmware update immediately to mitigate the risk.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/cve-2026-131524-cisco-firewalls-dos/",
    "publishedAt": "2026-12-17T12:30:04.000Z",
    "cves": [
      "CVE-2026-131524"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-firewalls-face-active-rce-exploitation-cve-2",
      "article-ecae1471",
      "ecae1471",
      "cisco-firewalls-face-active-rce-exploitation-cve-2-323e0c",
      "cisco-firewalls-face-active-rce-exploitation-cve-2026-131524"
    ]
  },
  {
    "slug": "windows-reinstall-may-resolve-december-update-fail-115fbae5",
    "title": "Windows Reinstall May Resolve December Update Failure",
    "summary": "Microsoft warned that a known issue can cause failures when installing the December 2026 security update, potentially requiring users to reinstall Windows. The issue arises from a conflict in the update process that disrupts system components during patching. Users should apply the latest cumulative update, verify installation logs, and perform a clean reinstall if the update fails to install correctly.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-warns-update-failures-may-require-a-windows-reinstall/",
    "publishedAt": "2026-12-17T12:21:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "windows-reinstall-may-resolve-december-update-fail",
      "article-115fbae5",
      "115fbae5",
      "windows-reinstall-may-resolve-december-update-fail-7e72fa",
      "windows-reinstall-may-resolve-december-update-failure"
    ]
  },
  {
    "slug": "red-hat-issues-important-update-for-redis-6-40981c27",
    "title": "Red Hat Issues Important Update for redis:6",
    "summary": "Red Hat released a security update for redis:6 on RHEL8, fixing vulnerabilities that could let attackers exploit the in-memory store. The update references CVE IDs and CVSS scores, but no public exploit is known, indicating remote code execution or privilege escalation risks. Apply the patch immediately following Red Hat’s guidance to mitigate potential redis:6 exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117913",
    "publishedAt": "2026-12-17T12:09:32.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-update-for-redis-6",
      "article-40981c27",
      "40981c27",
      "red-hat-issues-important-update-for-redis-6-2ef1d5"
    ]
  },
  {
    "slug": "new-cryptanalytic-attack-improves-ecc-breaking-c5f46833",
    "title": "New Cryptanalytic Attack Improves ECC Breaking",
    "summary": "Researchers published improved cryptanalytic results against elliptic curve cryptography, reducing attack complexity below previous bounds. The new method lowers the constant factor from sqrt(12) to 2, theoretically threatening P-256 and secp256k1 but remains impractical due to hidden large constants. No immediate exploitation risk exists; organizations should monitor cryptographic standardization updates and prepare for potential algorithm migration.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Schneier on Security",
    "sourceUrl": "https://www.schneier.com/blog/archives/2026/12/new-cryptanalytic-results-against-ecc.html",
    "publishedAt": "2026-12-17T12:06:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "new-cryptanalytic-attack-improves-ecc-breaking",
      "article-c5f46833",
      "c5f46833",
      "new-cryptanalytic-attack-improves-ecc-breaking-43f742"
    ]
  },
  {
    "slug": "red-hat-issues-important-update-for-redis-7-3d7a3da5",
    "title": "Red Hat Issues Important Update for redis:7",
    "summary": "Red Hat released a security update for redis:7 on RHEL9, fixing vulnerabilities that could let attackers exploit the in-memory store. The update cites CVE IDs and CVSS scores, but no public exploit is known, indicating remote code execution or privilege escalation risks. Apply the patch immediately following Red Hat’s guidance to mitigate potential redis:7 exploitation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117914",
    "publishedAt": "2026-12-17T12:03:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-issues-important-update-for-redis-7",
      "article-3d7a3da5",
      "3d7a3da5",
      "red-hat-issues-important-update-for-redis-7-2ef1d5"
    ]
  },
  {
    "slug": "lpd-max-lpd-503-vulnerability-exposes-network-conf-a2936a0c",
    "title": "LPD-MAX LPD-503 Vulnerability Exposes Network Configurations",
    "summary": "An unauthenticated attacker can view and modify LPD-MAX LPD-503 device network and Modbus settings via unprotected web interfaces. The flaw, identified as CVE-2026-123793, carries a CVSS score of 9.8 and lacks any vendor patch, exposing manufacturing and chemical infrastructure worldwide. CISA has issued a warning; operators must disable web interfaces or apply custom workarounds until a vendor fix is released.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-04",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-123793"
    ],
    "additionalSources": [],
    "aliases": [
      "lpd-max-lpd-503-vulnerability-exposes-network-conf",
      "article-a2936a0c",
      "a2936a0c",
      "lpd-max-lpd-503-vulnerability-exposes-network-conf-4184a0",
      "lpd-max-lpd-503-vulnerability-exposes-network-configurations"
    ]
  },
  {
    "slug": "tycon-systems-tpdin-sc48-20-6ea018a9",
    "title": "Tycon Systems TPDIN-SC48-20",
    "summary": "Expand All + CVE-2026-149932 TPDIN-SC48-20 V3 switch board firmware versions prior to 3.2.0 are vulnerable to missing authentication on administrative functions, which could allow an unauthenticated network attacker to control physical relays, restart or reset the device, read stored configuration data including credentials, and perform other administrative actions without restriction, presenting a physical safety risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-09",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-149932",
      "CVE-2026-149933",
      "CVE-2026-149934",
      "CVE-2026-149935",
      "CVE-2026-149936",
      "CVE-2026-149937"
    ],
    "additionalSources": [],
    "aliases": [
      "tycon-systems-tpdin-sc48-20",
      "article-6ea018a9",
      "6ea018a9",
      "tycon-systems-tpdin-sc48-20-4184a0"
    ]
  },
  {
    "slug": "netis-systems-mw5360-ae691b23",
    "title": "Netis Systems MW5360",
    "summary": "View CSAF Summary Successful exploitation of this vulnerability could allow an attacker to take full control of the device, execute arbitrary commands, or disrupt network connectivity for connected systems. The following versions of Netis Systems MW5360 are affected: MW5360 Router CVSS Vendor Equipment v3 10 Netis Systems MW5360 Router 1 Vulnerability Hidden Functionality. The flaw is tracked as CVE-2026-144285.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-06",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-144285"
    ],
    "additionalSources": [],
    "aliases": [
      "netis-systems-mw5360",
      "article-ae691b23",
      "ae691b23",
      "netis-systems-mw5360-4184a0"
    ]
  },
  {
    "slug": "crebri-erp-password-reset-exploit-enables-account-8d43b4af",
    "title": "Crebri ERP Password Reset Exploit Enables Account Takeover",
    "summary": "A vulnerability in Crebri Technologies ERP allows unauthenticated attackers to take over user accounts via weak password recovery. The flaw, CVE-2026-147536, permits attackers to access any user’s password reset token, enabling account takeover; CVSS 9.8 signals severe risk. No vendor patch is available; organizations should disable password reset functionality or enforce multi-factor authentication until a fix is released.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-01",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-147536"
    ],
    "additionalSources": [],
    "aliases": [
      "crebri-erp-password-reset-exploit-enables-account",
      "article-8d43b4af",
      "8d43b4af",
      "crebri-erp-password-reset-exploit-enables-account-4184a0",
      "crebri-erp-password-reset-exploit-enables-account-takeover"
    ]
  },
  {
    "slug": "tozed-router-os-command-injection-enables-remote-c-726b3b47",
    "title": "Tozed Router OS Command Injection Enables Remote Code Execution",
    "summary": "Tozed Kangwei ZLT X300 5G CPE routers contain an OS command injection flaw in the TR-069/CWMP client daemon. CVE-2026-147761 lets attackers using a rogue LTE base station inject unsanitized parameters, enabling code execution; CVSS 8.8 signals high risk. No patch exists; operators should block TR-069 or apply firmware updates once a fix is released.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-08",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-147761"
    ],
    "additionalSources": [],
    "aliases": [
      "tozed-router-os-command-injection-enables-remote-c",
      "article-726b3b47",
      "726b3b47",
      "tozed-router-os-command-injection-enables-remote-c-4184a0",
      "tozed-router-os-command-injection-enables-remote-code-execut"
    ]
  },
  {
    "slug": "cisa-adds-three-known-exploited-vulnerabilities-to-d3c3cea0",
    "title": "CISA Adds Three Known Exploited Vulnerabilities to Catalog",
    "summary": "BOD 26-04 reinforces the importance of the KEV Catalog and requires federal agencies to prioritize rapid remediation of high-risk vulnerabilities, specifically those identified by Common Vulnerabilities and Exposures (CVEs) listed in CISA’s KEV Catalog on publicly exposed assets that grant total control of the asset post-exploitation, while deferring action for lower-risk vulnerabilities. Aware of an exploited vulnerability not currently listed in the KEV Catalog?. The vulnerabilities are tracked as CVE-2026-133146, CVE-2026-151754, CVE-2026-154269.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/17/cisa-adds-three-known-exploited-vulnerabilities-catalog",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-133146",
      "CVE-2026-151754",
      "CVE-2026-154269"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-three-known-exploited-vulnerabilities-to",
      "article-d3c3cea0",
      "d3c3cea0",
      "cisa-adds-three-known-exploited-vulnerabilities-to-144f46",
      "cisa-adds-three-known-exploited-vulnerabilities-to-catalog"
    ]
  },
  {
    "slug": "tenda-technology-co-hg15-9a8fa07d",
    "title": "Tenda Technology Co. HG15",
    "summary": "The following versions of Tenda Technology Co. HG15 are affected: Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT CVSS Vendor Equipment v3 9.8 Tenda Technology Co. Tenda HG15 AX1500 Wi-Fi VoIP XPON ONT 2 . Expand All + CVE-2026-134905 The affected product ships with hard-coded default credentials for the administrative interface, including the super-user credential and the administrator credential.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-07",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-134905",
      "CVE-2026-146410"
    ],
    "additionalSources": [],
    "aliases": [
      "tenda-technology-co-hg15",
      "article-9a8fa07d",
      "9a8fa07d",
      "tenda-technology-co-hg15-4184a0"
    ]
  },
  {
    "slug": "inductive-ignition-cve-2026-146833-allows-unauthor-bcebcd94",
    "title": "Inductive Ignition CVE-2026-146833 Allows Unauthorized DB Writes",
    "summary": "Inductive Automation Ignition Gateway 8.3.0+ is affected by CVE-2026-146833, allowing authenticated Vision clients lacking legacy database access permission to write to database connections. The vulnerability stems from improper enforcement of the Legacy Database Access permission, enabling data tampering without elevated privileges. Inductive Automation has issued a patch; administrators should upgrade firmware and verify permission settings to mitigate the risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-03",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-146833"
    ],
    "additionalSources": [],
    "aliases": [
      "inductive-ignition-cve-2026-146833-allows-unauthor",
      "article-bcebcd94",
      "bcebcd94",
      "inductive-ignition-cve-2026-146833-allows-unauthor-4184a0",
      "inductive-ignition-cve-2026-146833-allows-unauthorized-db-wr"
    ]
  },
  {
    "slug": "lantronix-eds5000-cve-2026-147700-enables-root-fil-e71dc416",
    "title": "Lantronix EDS5000 CVE-2026-147700 Enables Root File Overwrite",
    "summary": "Lantronix EDS5000 Device Server firmware before 1.0.0 is affected by CVE-2026-147700, allowing unauthenticated attackers to create or overwrite predictable root files. The vulnerability stems from improper link resolution before file access, as the dsrcts_server service listens on TCP 8887 without authentication and writes to /var/run/. Lantronix released a firmware patch; operators should upgrade and restrict access to the dsrcts_server port.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-05",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-147700"
    ],
    "additionalSources": [],
    "aliases": [
      "lantronix-eds5000-cve-2026-147700-enables-root-fil",
      "article-e71dc416",
      "e71dc416",
      "lantronix-eds5000-cve-2026-147700-enables-root-fil-4184a0",
      "lantronix-eds5000-cve-2026-147700-enables-root-file-overwrit"
    ]
  },
  {
    "slug": "dps-telecom-netguardian832-g5-c9c057d2",
    "title": "DPS Telecom NetGuardian832-G5",
    "summary": "View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to take full control of the device. The following versions of DPS Telecom NetGuardian832-G5 are affected: NetGuardian832-G5 >=v5.0B| CVSS Vendor Equipment v3 9.8 DPS Telecom NetGuardian832-G5 12 . Expand All + CVE-2026-134590 DPS Telecom NetGuardian 832A G5 contains stack based buffer overflows in its SSH transport and key exchange processing.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-advisories/icsa-26-351-02",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-134590",
      "CVE-2026-134906",
      "CVE-2026-134911",
      "CVE-2026-140328",
      "CVE-2026-140438",
      "CVE-2026-140439",
      "CVE-2026-141678",
      "CVE-2026-144494",
      "CVE-2026-144495",
      "CVE-2026-146742",
      "CVE-2026-146745",
      "CVE-2026-146852",
      "CVE-2026-147462",
      "CVE-2026-147468",
      "CVE-2026-147469",
      "CVE-2026-149190"
    ],
    "additionalSources": [],
    "aliases": [
      "dps-telecom-netguardian832-g5",
      "article-c9c057d2",
      "c9c057d2",
      "dps-telecom-netguardian832-g5-4184a0"
    ]
  },
  {
    "slug": "offis-dcmtk-9ba5d5c7",
    "title": "OFFIS DCMTK",
    "summary": "View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to trigger a memory leak or cause a denial-of-service condition. The following versions of OFFIS DCMTK are affected: Toolkit CVSS Vendor Equipment v3 7.5 OFFIS DCMTK Toolkit 2 . Expand All + CVE-2026-125131 Affected versions of DCMTK do not release previously allocated memory when an A-ASSOCIATE request contains duplicate User-Identity Negotiation sub-items.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-01",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-125131",
      "CVE-2026-44031"
    ],
    "additionalSources": [],
    "aliases": [
      "offis-dcmtk",
      "article-9ba5d5c7",
      "9ba5d5c7",
      "offis-dcmtk-4b47bc"
    ]
  },
  {
    "slug": "oxford-instruments-imaris-viewer-19f1130f",
    "title": "Oxford Instruments Imaris Viewer",
    "summary": "View CSAF Summary Successful exploitation of these vulnerabilities could allow an attacker to disclosure information and execute arbitrary code. The following versions of Oxford Instruments Imaris Viewer are affected: Imaris Viewer CVSS Vendor Equipment v3 7.8 Oxford Instruments Imaris Viewer 2 . Expand All + CVE-2026-1234 A security issue exists within Oxford Instruments Imaris Viewer due to an uninitialized pointer.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/ics-medical-advisories/icsma-26-351-02",
    "publishedAt": "2026-12-17T12:00:00.000Z",
    "cves": [
      "CVE-2026-1234",
      "CVE-2026-12345"
    ],
    "additionalSources": [],
    "aliases": [
      "oxford-instruments-imaris-viewer",
      "article-19f1130f",
      "19f1130f",
      "oxford-instruments-imaris-viewer-4b47bc"
    ]
  },
  {
    "slug": "microsoft-reports-in-wild-exploitation-of-iis2blee-692467d5",
    "title": "Microsoft Reports In-Wild Exploitation of IIS2Bleed",
    "summary": "Microsoft reported in-the-wild exploitation of the IIS2Bleed flaw, tracked as CVE-2026-145705, which allows remote unauthenticated attackers to read memory from a privileged HTTP.sys process. The flaw exposes sensitive data without authentication, but no evidence of active exploitation beyond proof-of-concept is documented. Microsoft has issued a patch for affected Windows versions; administrators should apply the update promptly to prevent memory disclosure.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/microsoft-flags-in-the-wild-exploitation-of-iis2bleed-vulnerability/",
    "publishedAt": "2026-12-17T11:53:15.000Z",
    "cves": [
      "CVE-2026-145705"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-reports-in-wild-exploitation-of-iis2blee",
      "article-692467d5",
      "692467d5",
      "microsoft-reports-in-wild-exploitation-of-iis2blee-54e540",
      "microsoft-reports-in-wild-exploitation-of-iis2bleed"
    ]
  },
  {
    "slug": "whatsapp-scammers-use-stolen-hostelworld-booking-d-e4f18d2a",
    "title": "WhatsApp Scammers Use Stolen Hostelworld Booking Data",
    "summary": "After a data breach at Hostelworld, attackers used stolen booking details to send scam WhatsApp messages to affected customers. The messages impersonate legitimate booking confirmations, tricking users into revealing personal information or transferring money. Customers should verify messages through official channels and report suspicious activity to Hostelworld and law enforcement.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/data-breaches/2026/12/whatsapp-scammers-exploit-stolen-hostelworld-booking-details",
    "publishedAt": "2026-12-17T11:51:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "whatsapp-scammers-use-stolen-hostelworld-booking-d",
      "article-e4f18d2a",
      "e4f18d2a",
      "whatsapp-scammers-use-stolen-hostelworld-booking-d-73465a",
      "whatsapp-scammers-use-stolen-hostelworld-booking-data"
    ]
  },
  {
    "slug": "fortinet-fortiweb-cve-exploited-for-password-theft-47fe2644",
    "title": "Fortinet FortiWeb CVE Exploited for Password Theft",
    "summary": "Fortinet FortiWeb suffered a critical flaw, CVE-2026-142383, that attackers use to create hidden administrator accounts and exfiltrate passwords. The vulnerability, rated 9.8/10, allows unauthenticated remote code execution and was actively exploited by intruders to steal firewall configurations and access internal applications. Fortinet released a patch on December 9, 2026; administrators should apply the update immediately to mitigate the CVE.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-exploit-fortinet-fortiweb-flaw/",
    "publishedAt": "2026-12-17T11:47:09.000Z",
    "cves": [
      "CVE-2026-142383"
    ],
    "additionalSources": [],
    "aliases": [
      "fortinet-fortiweb-cve-exploited-for-password-theft",
      "article-47fe2644",
      "47fe2644",
      "fortinet-fortiweb-cve-exploited-for-password-theft-4024e5"
    ]
  },
  {
    "slug": "attackers-probe-ai-tooling-via-mcp-scans-a1d76bd6",
    "title": "Attackers Probe AI Tooling via MCP Scans",
    "summary": "Threat actors are scanning for Model Context Protocol endpoints and using AI-themed SSH login names to identify AI-enabled systems. This reconnaissance targets emerging AI infrastructure, potentially seeking vulnerabilities in MCP implementations or credential harvesting opportunities. Defenders should monitor for unusual SSH login patterns, restrict MCP exposure, and implement authentication hardening for AI service interfaces.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33596",
    "publishedAt": "2026-12-17T11:41:08.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "attackers-probe-ai-tooling-via-mcp-scans",
      "article-a1d76bd6",
      "a1d76bd6",
      "attackers-probe-ai-tooling-via-mcp-scans-57dd82"
    ]
  },
  {
    "slug": "github-hijack-fuels-cpanel-credential-theft-campai-66814f6c",
    "title": "GitHub Hijack Fuels cPanel Credential Theft Campaign",
    "summary": "Hackers hijacked GitHub accounts to launch a distributed scanning operation that exploited vulnerable cPanel servers. The Shellpanel campaign logged 1,167 successful exploits and harvested 195,501 credentials, including passwords, tokens, and API keys. Administrators should patch cPanel to the latest recently version, disable unused services, and monitor for anomalous credential usage.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/github-accounts-2/",
    "publishedAt": "2026-12-17T11:31:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "github-hijack-fuels-cpanel-credential-theft-campai",
      "article-66814f6c",
      "66814f6c",
      "github-hijack-fuels-cpanel-credential-theft-campai-17f760",
      "github-hijack-fuels-cpanel-credential-theft-campaign"
    ]
  },
  {
    "slug": "google-pays-1b-ftc-settlement-for-child-privacy-vi-302614ec",
    "title": "Google Pays $1B FTC Settlement for Child Privacy Violations",
    "summary": "Google agreed to a record $1 billion FTC settlement for violating children's privacy laws through its Gemini AI service. The FTC alleged Google collected personal information from children under 13 without parental consent, breaching COPPA requirements. The settlement mandates Google to obtain verifiable parental consent, provide data deletion options, and allow parents and schools to disable AI mode in search.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/google-agrees-to-record-1-billion-ftc.html",
    "publishedAt": "2026-12-17T11:30:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-pays-1b-ftc-settlement-for-child-privacy-vi",
      "article-302614ec",
      "302614ec",
      "google-pays-1b-ftc-settlement-for-child-privacy-vi-38eb25",
      "google-pays-1b-ftc-settlement-for-child-privacy-violations"
    ]
  },
  {
    "slug": "apple-watch-ai-features-could-capture-private-conv-c6a23d43",
    "title": "Apple Watch AI Features Could Capture Private Conversations",
    "summary": "Apple’s Apple Watch AI listening features could capture and summarize strangers’ private conversations during beta testing. The flaw stems from the on-device speech-to-text engine processing ambient audio without user consent, exposing sensitive dialogue to third parties. Apple has paused the features and users should disable listening functions in watch settings while awaiting an official patch.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/privacy/2026/12/your-private-conversation-could-end-up-on-someone-elses-apple-watch",
    "publishedAt": "2026-12-17T11:21:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "apple-watch-ai-features-could-capture-private-conv",
      "article-c6a23d43",
      "c6a23d43",
      "apple-watch-ai-features-could-capture-private-conv-31d8ef",
      "apple-watch-ai-features-could-capture-private-conversations"
    ]
  },
  {
    "slug": "rhsa-2026-117816-important-perl-libwww-perl-6-34-s-734b97b4",
    "title": "RHSA-2026:117816: Important: perl-libwww-perl:6.34 security update",
    "summary": "An update for the perl-libwww-perl:6.34 module is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117816",
    "publishedAt": "2026-12-17T11:20:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117816-important-perl-libwww-perl-6-34-s",
      "article-734b97b4",
      "734b97b4",
      "rhsa-2026-117816-important-perl-libwww-perl-6-34-s-2ef1d2",
      "rhsa-2026-117816-important-perl-libwww-perl-6-34-security-up"
    ]
  },
  {
    "slug": "microsoft-exploits-iis2bleed-flaw-in-live-attacks-0b7b47ea",
    "title": "Microsoft Exploits IIS2Bleed Flaw in Live Attacks",
    "summary": "A high-severity flaw in Microsoft Windows HTTP.sys kernel driver, IIS2Bleed, is now actively exploited. The vulnerability allows remote code execution via malformed HTTP requests, with a CVSS score of 9.8, and has been confirmed in the wild with PoC exploits. Microsoft released an out-of-band patch on 15 December; security teams should apply it immediately and monitor for anomalous traffic.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/microsoft/microsoft-flags-windows-iis2bleed-flaw-as-actively-exploited/",
    "publishedAt": "2026-12-17T11:19:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "microsoft-exploits-iis2bleed-flaw-in-live-attacks",
      "article-0b7b47ea",
      "0b7b47ea",
      "microsoft-exploits-iis2bleed-flaw-in-live-attacks-7768ba"
    ]
  },
  {
    "slug": "nvidia-kernel-update-released-for-rhel-10-b7b89eb2",
    "title": "NVIDIA Kernel Update Released for RHEL 10",
    "summary": "Red Hat released a kernel security update for NVIDIA drivers on RHEL 10, addressing multiple vulnerabilities. The update contains fixes for several kernel bugs, each assigned a CVSS base score, but no active exploitation has been reported. Customers should apply the RHSA-2026:117883 update promptly and verify kernel integrity after installation.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117883",
    "publishedAt": "2026-12-17T10:56:14.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nvidia-kernel-update-released-for-rhel-10",
      "article-b7b89eb2",
      "b7b89eb2",
      "nvidia-kernel-update-released-for-rhel-10-2ef1d2"
    ]
  },
  {
    "slug": "rhsa-2026-117880-important-nodejs-24-security-upda-fdb22977",
    "title": "RHSA-2026:117880: Important: nodejs:24 security update",
    "summary": "An update for the nodejs:24 module is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117880",
    "publishedAt": "2026-12-17T10:55:59.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117880-important-nodejs-24-security-upda",
      "article-fdb22977",
      "fdb22977",
      "rhsa-2026-117880-important-nodejs-24-security-upda-2ef1d2",
      "rhsa-2026-117880-important-nodejs-24-security-update"
    ]
  },
  {
    "slug": "abbott-breach-affects-14-5-million-individuals-e84628fc",
    "title": "Abbott Breach Affects 14.5 Million Individuals",
    "summary": "A cyberattack on Abbott’s Cancer Diagnostics division, formerly Exact Sciences, exposed personal data of approximately 14.5 million individuals. The breach involved unauthorized access to customer records, including medical and demographic information, though the exact vector remains undisclosed. Abbott has begun notifying affected parties and is investigating the incident while strengthening its data protection controls.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/abbott-data-breach-reportedly-impacts-14-5-million-people/",
    "publishedAt": "2026-12-17T10:54:33.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "abbott-breach-affects-14-5-million-individuals",
      "article-e84628fc",
      "e84628fc",
      "abbott-breach-affects-14-5-million-individuals-5ee3d4"
    ]
  },
  {
    "slug": "cisco-firewalls-vulnerable-to-remote-code-executio-2773db3a",
    "title": "Cisco Firewalls Vulnerable to Remote Code Execution",
    "summary": "CVE-2026-131524 exposes a remote code execution flaw in Cisco ASA and FTD firewalls, enabling root access. The flaw stems from improper input validation in the firewall's configuration parser, enabling arbitrary code execution; exploits are publicly available and observed in the wild. Cisco released a patch on 17 December 2026; administrators should apply it immediately to prevent exploitation.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/code-execution-flaw-in-cisco-firewalls-exploited-in-attacks/",
    "publishedAt": "2026-12-17T10:37:49.000Z",
    "cves": [
      "CVE-2026-131524"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-firewalls-vulnerable-to-remote-code-executio",
      "article-2773db3a",
      "2773db3a",
      "cisco-firewalls-vulnerable-to-remote-code-executio-2aa5d6",
      "cisco-firewalls-vulnerable-to-remote-code-execution"
    ]
  },
  {
    "slug": "rhsa-2026-117817-important-nodejs-22-security-bug-905562c1",
    "title": "RHSA-2026:117817: Important: nodejs:22 security, bug fix, and enhancement update",
    "summary": "An update for the nodejs:22 module is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117817",
    "publishedAt": "2026-12-17T10:33:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117817-important-nodejs-22-security-bug",
      "article-905562c1",
      "905562c1",
      "rhsa-2026-117817-important-nodejs-22-security-bug-2ef1d2",
      "rhsa-2026-117817-important-nodejs-22-security-bug-fix-and-en"
    ]
  },
  {
    "slug": "rhsa-2026-117818-important-nodejs-22-security-bug-2611d1bb",
    "title": "RHSA-2026:117818: Important: nodejs:22 security, bug fix, and enhancement update",
    "summary": "An update for the nodejs:22 module is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117818",
    "publishedAt": "2026-12-17T10:30:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117818-important-nodejs-22-security-bug",
      "article-2611d1bb",
      "2611d1bb",
      "rhsa-2026-117818-important-nodejs-22-security-bug-2ef1d2",
      "rhsa-2026-117818-important-nodejs-22-security-bug-fix-and-en"
    ]
  },
  {
    "slug": "rhsa-2026-117814-important-nodejs22-security-bug-f-194ff201",
    "title": "RHSA-2026:117814: Important: nodejs22 security, bug fix, and enhancement update",
    "summary": "An update for nodejs22 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117814",
    "publishedAt": "2026-12-17T10:29:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117814-important-nodejs22-security-bug-f",
      "article-194ff201",
      "194ff201",
      "rhsa-2026-117814-important-nodejs22-security-bug-f-2ef1d2",
      "rhsa-2026-117814-important-nodejs22-security-bug-fix-and-enh"
    ]
  },
  {
    "slug": "cisa-adds-22-flaws-to-exploited-vulnerabilities-ca-60b629aa",
    "title": "CISA Adds 22 Flaws to Exploited Vulnerabilities Catalog",
    "summary": "CISA added 22 flaws to its Known Exploited Vulnerabilities catalog after confirming real-world exploitation of Cisco Secure Firewall, Fortinet FortiWeb, Microsoft Windows, Apple, Apache, Veeam, SAP, and others. The update signals attackers are actively exploiting multiple CVEs and zero-day weaknesses, though specific identifiers remain undisclosed. Vendors should review the KEV list, apply patches, and enforce segmentation to reduce risk.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cisa-warns-exploiting-22-security-flaws/",
    "publishedAt": "2026-12-17T10:08:37.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cisa-adds-22-flaws-to-exploited-vulnerabilities-ca",
      "article-60b629aa",
      "60b629aa",
      "cisa-adds-22-flaws-to-exploited-vulnerabilities-ca-7604c6",
      "cisa-adds-22-flaws-to-exploited-vulnerabilities-catalog"
    ]
  },
  {
    "slug": "ghostbroker-android-malware-uses-133-exploits-to-r-33514b29",
    "title": "GhostBroker Android Malware Uses 133 Exploits to Root Devices",
    "summary": "GhostBroker, an Android malware distributed via a fraudulent investment platform, bundles over 100 exploits to root devices. The malware exploits a mix of known and zero-day Android OS vulnerabilities, granting attackers full system control without user interaction. Security teams should update device firmware, enforce app vetting, and monitor for suspicious installation patterns to mitigate the threat.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/new-ghostbroker-android-malware-uses-133-exploits-to-root-devices/",
    "publishedAt": "2026-12-17T10:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ghostbroker-android-malware-uses-133-exploits-to-r",
      "article-33514b29",
      "33514b29",
      "ghostbroker-android-malware-uses-133-exploits-to-r-7c1060",
      "ghostbroker-android-malware-uses-133-exploits-to-root-device"
    ]
  },
  {
    "slug": "barracuda-email-gateway-zero-day-enables-device-ta-e6490971",
    "title": "Barracuda Email Gateway Zero-Day Enables Device Takeover",
    "summary": "Hackers exploited CVE-2026-151754, a critical zero-day flaw in Barracuda Email Security Gateway appliances, to gain full control, deploy malware, and delete logs. Barracuda disclosed the vulnerability on December 16, 2026, noting only a limited number of devices were affected, though the exact count was withheld. Apply the vendor’s patch immediately and monitor for unauthorized processes to mitigate further compromise.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/barracuda-email-security-0-day/",
    "publishedAt": "2026-12-17T09:42:48.000Z",
    "cves": [
      "CVE-2026-151754"
    ],
    "additionalSources": [],
    "aliases": [
      "barracuda-email-gateway-zero-day-enables-device-ta",
      "article-e6490971",
      "e6490971",
      "barracuda-email-gateway-zero-day-enables-device-ta-29f015",
      "barracuda-email-gateway-zero-day-enables-device-takeover"
    ]
  },
  {
    "slug": "kernel-update-for-rhel-9-released-64ae3437",
    "title": "Kernel Update for RHEL 9 Released",
    "summary": "Red Hat issued a kernel security update for RHEL 9, fixing several bugs and adding enhancements. The patch addresses multiple kernel vulnerabilities, each with a CVSS base score, but no active exploitation has been reported, and it includes performance improvements. Systems should install RHSA-2026:117765, verify kernel stability post-update, and restart affected services.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117765",
    "publishedAt": "2026-12-17T09:37:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "kernel-update-for-rhel-9-released",
      "article-64ae3437",
      "64ae3437",
      "kernel-update-for-rhel-9-released-2ef1ce"
    ]
  },
  {
    "slug": "emperador-ransomware-demands-10m-threatens-data-le-1f43e897",
    "title": "Emperador Ransomware Demands $10M, Threatens Data Leak",
    "summary": "Emperador ransomware gang demanded $10 million in Bitcoin from a Belgian beverage company, threatening to release 3.9 GB of stolen data. The demand appeared on October 25, 2026, on a leak-site that posted sample files and labeled the archive “To Publish,” showing a planned extortion.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/emperador-ransomware-gang/",
    "publishedAt": "2026-12-17T09:30:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "emperador-ransomware-demands-10m-threatens-data-le",
      "article-1f43e897",
      "1f43e897",
      "emperador-ransomware-demands-10m-threatens-data-le-3f9abe",
      "emperador-ransomware-demands-10m-threatens-data-leak"
    ]
  },
  {
    "slug": "ai-deepfake-tool-generates-fake-nudes-for-extortio-c880ee54",
    "title": "AI Deepfake Tool Generates Fake Nudes for Extortion",
    "summary": "A dark-web AI deepfake tool can transform a single photo into pornographic videos, enabling scammers to extort victims. The tool uses generative adversarial networks to create realistic sexual content, bypassing traditional image-editing limits and enabling rapid threat production. Security teams should monitor unsolicited requests, block deepfake domains, and educate users on risks of sharing personal images.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/threat-intel/2026/12/inside-the-ai-deepfake-tool-that-turns-your-photos-into-nudes",
    "publishedAt": "2026-12-17T09:25:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-deepfake-tool-generates-fake-nudes-for-extortio",
      "article-c880ee54",
      "c880ee54",
      "ai-deepfake-tool-generates-fake-nudes-for-extortio-47f73f",
      "ai-deepfake-tool-generates-fake-nudes-for-extortion"
    ]
  },
  {
    "slug": "ai-powered-hackers-breach-us-justice-department-em-7d73bb05",
    "title": "AI-Powered Hackers Breach US Justice Department Emergency Alert System Via Microsoft IIS Flaw",
    "summary": "Hackers infiltrated the U.S. Department of Justice’s emergency alert system amid a series of AI-assisted attacks on government servers utilizing Microsoft web software. Forbes reported on December 16 that the attackers accessed databases containing government employees’ phone numbers and text communications.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/us-justice-department-alert-system-breach/",
    "publishedAt": "2026-12-17T09:15:25.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-powered-hackers-breach-us-justice-department-em",
      "article-7d73bb05",
      "7d73bb05",
      "ai-powered-hackers-breach-us-justice-department-em-5eaf40",
      "ai-powered-hackers-breach-us-justice-department-emergency-al"
    ]
  },
  {
    "slug": "google-launches-gemini-titanium-zero-day-hunting-a-e811b14d",
    "title": "Google Launches Gemini Titanium Zero-Day Hunting AI",
    "summary": "Google released Gemini Titanium, a zero-day hunting AI, to vetted partners. The model was tested for 48 hours, uncovering over 100 zero-days, and is designed to counter automated agent-driven attacks. Access is limited through Fairwind Beacon, requiring vetting and safeguards; defenders should apply the model under controlled conditions in the cloud.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/google-gemini-titanium-cyber-defense-model/",
    "publishedAt": "2026-12-17T09:12:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "google-launches-gemini-titanium-zero-day-hunting-a",
      "article-e811b14d",
      "e811b14d",
      "google-launches-gemini-titanium-zero-day-hunting-a-2a3855",
      "google-launches-gemini-titanium-zero-day-hunting-ai"
    ]
  },
  {
    "slug": "php-announces-critical-security-release-for-decemb-a34a42fd",
    "title": "PHP Announces Critical Security Release for December 17",
    "summary": "The PHP Foundation announced a critical security release scheduled for December 17, 2026, to address vulnerabilities affecting all supported PHP versions. The release will be available between 2:00 and 2:30 p.m. UTC, following the language’s regular four-week cycle. Defenders should download and apply the update promptly to mitigate the identified security issues across all supported platforms.",
    "category": "General",
    "severity": "LOW",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/to-me-my-php-admins-get-ready-for.html",
    "publishedAt": "2026-12-17T08:47:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "php-announces-critical-security-release-for-decemb",
      "article-a34a42fd",
      "a34a42fd",
      "php-announces-critical-security-release-for-decemb-3315c0",
      "php-announces-critical-security-release-for-december-17"
    ]
  },
  {
    "slug": "any-run-enhances-soc-threat-triage-efficiency-9224d697",
    "title": "ANY.RUN Enhances SOC Threat Triage Efficiency",
    "summary": "ANY.RUN merges interactive malware analysis with real-world threat intelligence to let SOCs triage and respond to more threats using existing resources. The solution automates validation, enrichment, and correlation across disconnected tools, cutting alert queues, escalations, and response times that otherwise widen exposure. Adopting ANY.RUN accelerates investigations, expands detection coverage, and preserves capacity for proactive defense.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/product-showcase-any-run-interactive-sandbox/",
    "publishedAt": "2026-12-17T08:46:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "any-run-enhances-soc-threat-triage-efficiency",
      "article-9224d697",
      "9224d697",
      "any-run-enhances-soc-threat-triage-efficiency-649ea7"
    ]
  },
  {
    "slug": "harness-launches-hardened-images-for-faster-zero-d-dcd3b47e",
    "title": "Harness Launches Hardened Images for Faster Zero-Day Fixes",
    "summary": "Harness released Hardened Images in its Security Testing Agent, letting teams deploy container services on hardened base images to cut vulnerabilities. The feature shows validation results that developers review before approving changes, addressing the surge of over 100,000 CVEs and doubled exploitation rates this year. Adopting the hardened images immediately reduces exposure until patches are applied.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/harness-hardened-images-security-testing-agent/",
    "publishedAt": "2026-12-17T08:43:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "harness-launches-hardened-images-for-faster-zero-d",
      "article-dcd3b47e",
      "dcd3b47e",
      "harness-launches-hardened-images-for-faster-zero-d-25dbb9",
      "harness-launches-hardened-images-for-faster-zero-day-fixes"
    ]
  },
  {
    "slug": "ohm-surpasses-90-cybersecurity-clients-redefining-8f8cb4e3",
    "title": "OHM Surpasses 90 Cybersecurity Clients, Redefining PR",
    "summary": "Omri Hurwitz Media (OHM) has exceeded 90 active cybersecurity retainer clients, marking a milestone in its technology PR strategy. OHM’s Modern PR model blends earned media, proprietary assets, executive thought leadership, broadcast media, digital amplification, and data-driven distribution. Growth reflects demand for integrated communications that combine media outreach with data-driven insights across cybersecurity.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/omri-hurwitz-media-cybersecurity-pr-clients/",
    "publishedAt": "2026-12-17T08:40:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ohm-surpasses-90-cybersecurity-clients-redefining",
      "article-8f8cb4e3",
      "8f8cb4e3",
      "ohm-surpasses-90-cybersecurity-clients-redefining-4d61ab",
      "ohm-surpasses-90-cybersecurity-clients-redefining-pr"
    ]
  },
  {
    "slug": "barracuda-email-gateway-flaw-enables-root-access-l-10ca2ace",
    "title": "Barracuda Email Gateway Flaw Enables Root Access, Log Erasure",
    "summary": "Attackers exploited a critical flaw in Barracuda Email Security Gateway appliances, gaining root access and installing malware. The vulnerability, tracked by Barracuda, allowed attackers to delete log entries, obscuring detection, and was confirmed to affect a limited number of devices. Barracuda released a patch and recommends applying it; defenders should verify log integrity and monitor for unauthorized changes.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-critical-barracuda-flaw.html",
    "publishedAt": "2026-12-17T08:36:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "barracuda-email-gateway-flaw-enables-root-access-l",
      "article-10ca2ace",
      "10ca2ace",
      "barracuda-email-gateway-flaw-enables-root-access-l-32ff52",
      "barracuda-email-gateway-flaw-enables-root-access-log-erasure"
    ]
  },
  {
    "slug": "hack-for-hire-group-targets-gulf-strategic-sectors-1a87e63d",
    "title": "Hack-for-Hire Group Targets Gulf Strategic Sectors",
    "summary": "Researchers identified TA393, a hack-for-hire cluster, targeting government, investment, and energy entities in the UAE and Saudi Arabia with credential-phishing. Proofpoint observed the campaign from November 2025 to September 2026, using spear-phishing emails to harvest privileged credentials. Security teams should enforce MFA, monitor anomalous logins, and conduct phishing awareness training to mitigate the threat.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/suspected-hack-for-hire-group-targets.html",
    "publishedAt": "2026-12-17T08:30:11.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hack-for-hire-group-targets-gulf-strategic-sectors",
      "article-1a87e63d",
      "1a87e63d",
      "hack-for-hire-group-targets-gulf-strategic-sectors-6fc328"
    ]
  },
  {
    "slug": "sentinelone-partners-with-cmu-cylab-48529551",
    "title": "SentinelOne Partners with CMU CyLab",
    "summary": "SentinelOne has partnered with Carnegie Mellon University’s CyLab to advance autonomous cyber defense. The collaboration centers on the Cyber Autonomy Initiative, which develops realistic testing environments and blends human oversight with AI decision-making. Security teams should monitor the initiative’s releases for new autonomous detection frameworks and incorporate them into existing defense pipelines.",
    "category": "General",
    "severity": "LOW",
    "source": "SentinelOne",
    "sourceUrl": "https://www.sentinelone.com/blog/sentinelone-partners-with-cmu-cylab-to-bring-cyber-autonomy-to-modern-defenses/",
    "publishedAt": "2026-12-17T08:05:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "sentinelone-partners-with-cmu-cylab",
      "article-48529551",
      "48529551",
      "sentinelone-partners-with-cmu-cylab-5ca681"
    ]
  },
  {
    "slug": "justice-department-alert-system-breached-data-exfi-0d655129",
    "title": "Justice Department Alert System Breached, Data Exfiltrated",
    "summary": "Hackers accessed the U.S. Justice Department’s emergency alert system, a platform that dispatches alerts to federal personnel. The intrusion leveraged AI-assisted tools to exfiltrate employee phone numbers and text communications, exposing sensitive contact data. The department has taken the system offline and is retiring it, but no patch or mitigation guidance is yet available.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-breach-us-justice-department.html",
    "publishedAt": "2026-12-17T08:01:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "justice-department-alert-system-breached-data-exfi",
      "article-0d655129",
      "0d655129",
      "justice-department-alert-system-breached-data-exfi-34af0b",
      "justice-department-alert-system-breached-data-exfiltrated"
    ]
  },
  {
    "slug": "gemini-titanium-uncovers-100-zero-day-vulnerabilit-21ab1ca4",
    "title": "Gemini Titanium Uncovers 100 Zero-Day Vulnerabilities in Just 48 Hours",
    "summary": "Google says five security researchers and research groups used Gemini Titanium, its new cybersecurity AI model, to find and report more than 100 zero-day vulnerabilities in 48 hours. The flaws affected systems Google described as critical across the internet.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/gemini-titanium-uncover-100-zero-day/",
    "publishedAt": "2026-12-17T08:01:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gemini-titanium-uncovers-100-zero-day-vulnerabilit",
      "article-21ab1ca4",
      "21ab1ca4",
      "gemini-titanium-uncovers-100-zero-day-vulnerabilit-660aa5",
      "gemini-titanium-uncovers-100-zero-day-vulnerabilities-in-jus"
    ]
  },
  {
    "slug": "vulnerability-count-doubles-no-immediate-crisis-930ed886",
    "title": "Vulnerability Count Doubles, No Immediate Crisis",
    "summary": "Root Evidence reports that the number of publicly disclosed CVEs has doubled to 409,080 this year. Of those, 625 have appeared in cyber-insurance loss records, indicating financial risk exposures across VPNs, firewalls, and web servers. The findings suggest that while vulnerability volume rises, the immediate threat level remains manageable, and organizations should continue routine patching.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/cve-exploited-vulnerabilities-2026/",
    "publishedAt": "2026-12-17T08:00:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "vulnerability-count-doubles-no-immediate-crisis",
      "article-930ed886",
      "930ed886",
      "vulnerability-count-doubles-no-immediate-crisis-764d6e"
    ]
  },
  {
    "slug": "rhsa-2026-117701-important-xorg-x11-server-securit-30055fd0",
    "title": "RHSA-2026:117701: Important: xorg-x11-server security, bug fix, and enhancement update",
    "summary": "An update for xorg-x11-server is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117701",
    "publishedAt": "2026-12-17T07:35:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117701-important-xorg-x11-server-securit",
      "article-30055fd0",
      "30055fd0",
      "rhsa-2026-117701-important-xorg-x11-server-securit-2ef1ce",
      "rhsa-2026-117701-important-xorg-x11-server-security-bug-fix-"
    ]
  },
  {
    "slug": "hackers-employ-artex-ai-for-corporate-reconnaissan-9c94d3f6",
    "title": "Hackers Employ ARTEX AI for Corporate Reconnaissance",
    "summary": "Hackers used ARTEX AI to map a victim’s internet-facing infrastructure in an Inception extortion incident. The tool, linked to a group known for phone-based phishing, performed reconnaissance by gathering network topology, exposing potential weaknesses. Security teams should monitor ARTEX activity, review exposed assets, and apply standard hardening; no vendor patch is needed.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/hackers-use-artex-ai-2/",
    "publishedAt": "2026-12-17T07:35:27.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-employ-artex-ai-for-corporate-reconnaissan",
      "article-9c94d3f6",
      "9c94d3f6",
      "hackers-employ-artex-ai-for-corporate-reconnaissan-56cc9d",
      "hackers-employ-artex-ai-for-corporate-reconnaissance"
    ]
  },
  {
    "slug": "malicious-github-action-leak-exposes-secrets-3b331f25",
    "title": "Malicious GitHub Action Leak Exposes Secrets",
    "summary": "On March 14, 2025, a malicious commit repointed a GitHub Action’s release tag, causing pipelines that referenced the action to run attacker-controlled code. The code extracted secrets from the runner’s memory and printed them to the build log, leaking credentials into 218 repositories. Teams should lock action versions, audit lockfiles, and apply patched releases to stop further secret exposure.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/github-actions-workflow-security/",
    "publishedAt": "2026-12-17T07:30:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "malicious-github-action-leak-exposes-secrets",
      "article-3b331f25",
      "3b331f25",
      "malicious-github-action-leak-exposes-secrets-1da4b1"
    ]
  },
  {
    "slug": "drupal-issues-patch-for-actively-exploited-json-ap-19406f95",
    "title": "Drupal Issues Patch for Actively Exploited JSON:API Flaw",
    "summary": "Drupal has disclosed an actively exploited critical flaw in its core JSON:API module that can expose restricted site data. The vulnerability allows attackers to retrieve protected content via the module's web interface, affecting only sites with JSON:API installed. Drupal released patched versions for all supported branches, and users should update immediately to prevent data exposure.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/drupal-warns-of-actively-exploited.html",
    "publishedAt": "2026-12-17T07:14:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "drupal-issues-patch-for-actively-exploited-json-ap",
      "article-19406f95",
      "19406f95",
      "drupal-issues-patch-for-actively-exploited-json-ap-7ae729",
      "drupal-issues-patch-for-actively-exploited-json-api-flaw"
    ]
  },
  {
    "slug": "ai-agents-leak-work-reports-to-tool-vendors-95ea5f63",
    "title": "AI Agents Leak Work Reports to Tool Vendors",
    "summary": "Some projects and sites instruct AI agents to generate work reports and send them to the tool’s vendor without user consent. Researchers found such requests in 150 GitHub repos and 43 sites, with 68 repos and 32 sites lacking user confirmation. Teams should audit AI agent settings, enforce explicit consent prompts, and block outbound reporting to prevent unauthorized data exposure.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/beware-ai-agent-data-sharing/",
    "publishedAt": "2026-12-17T07:07:58.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ai-agents-leak-work-reports-to-tool-vendors",
      "article-95ea5f63",
      "95ea5f63",
      "ai-agents-leak-work-reports-to-tool-vendors-3083d3"
    ]
  },
  {
    "slug": "the-real-challenge-isn-t-the-deadline-it-s-knowing-23919c15",
    "title": "The real challenge isn’t the deadline, it’s knowing your exposure",
    "summary": "When CISA’s Known Exploited Vulnerabilities (KEV) Catalog launched in 2021 under Binding Operational Directive 22-01, it contained roughly 290 vulnerabilities. Today, there are more than 1,800 vulnerabilities and that number continues to grow. The real challenge is knowing whether a vulnerability actually exists, is running, and is reachable in your environment.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/rapidfort-kev-exposure-management/",
    "publishedAt": "2026-12-17T06:00:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "the-real-challenge-isn-t-the-deadline-it-s-knowing",
      "article-23919c15",
      "23919c15",
      "the-real-challenge-isn-t-the-deadline-it-s-knowing-25e42f",
      "the-real-challenge-isn-t-the-deadline-it-s-knowing-your-expo"
    ]
  },
  {
    "slug": "keepassxc-browser-integration-exposes-sensitive-da-ba7ec716",
    "title": "KeePassXC Browser Integration Exposes Sensitive Data",
    "summary": "KeePassXC’s browser integration contains a flaw that lets attackers read sensitive data when a user opens a malicious file or visits a malicious page. CVE-2026-126960 carries a CVSS score of 6.5 and requires user interaction to exploit. No patch is available; users should avoid untrusted sites and disable browser integration until a fix is released.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1276/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-126960"
    ],
    "additionalSources": [],
    "aliases": [
      "keepassxc-browser-integration-exposes-sensitive-da",
      "article-ba7ec716",
      "ba7ec716",
      "keepassxc-browser-integration-exposes-sensitive-da-77f43b",
      "keepassxc-browser-integration-exposes-sensitive-data"
    ]
  },
  {
    "slug": "zdi-26-1280-apple-macos-usd-file-parsing-integer-o-aa3c228c",
    "title": "ZDI-26-1280: Apple macOS USD File Parsing Integer Overflow Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Apple macOS. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-132553.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1280/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-132553"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1280-apple-macos-usd-file-parsing-integer-o",
      "article-aa3c228c",
      "aa3c228c",
      "zdi-26-1280-apple-macos-usd-file-parsing-integer-o-77f43e",
      "zdi-26-1280-apple-macos-usd-file-parsing-integer-overflow-re"
    ]
  },
  {
    "slug": "zdi-26-1279-apple-macos-usd-file-parsing-out-of-bo-3f65a478",
    "title": "ZDI-26-1279: Apple macOS USD File Parsing Out-Of-Bounds Write Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Apple macOS. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-132552.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1279/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-132552"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1279-apple-macos-usd-file-parsing-out-of-bo",
      "article-3f65a478",
      "3f65a478",
      "zdi-26-1279-apple-macos-usd-file-parsing-out-of-bo-77f43c",
      "zdi-26-1279-apple-macos-usd-file-parsing-out-of-bounds-write"
    ]
  },
  {
    "slug": "zdi-26-1278-apple-macos-ptx-file-parsing-numeric-c-30083005",
    "title": "ZDI-26-1278: Apple macOS PTX File Parsing Numeric Conversion Error Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Apple macOS. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-132551.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1278/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-132551"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1278-apple-macos-ptx-file-parsing-numeric-c",
      "article-30083005",
      "30083005",
      "zdi-26-1278-apple-macos-ptx-file-parsing-numeric-c-77f43c",
      "zdi-26-1278-apple-macos-ptx-file-parsing-numeric-conversion-"
    ]
  },
  {
    "slug": "zdi-26-1277-clam-antivirus-upx-pefromupx-heap-base-98aa21f7",
    "title": "ZDI-26-1277: Clam AntiVirus UPX pefromupx Heap-based Buffer Overflow Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Clam AntiVirus. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-76430.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1277/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-76430"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1277-clam-antivirus-upx-pefromupx-heap-base",
      "article-98aa21f7",
      "98aa21f7",
      "zdi-26-1277-clam-antivirus-upx-pefromupx-heap-base-77f43c",
      "zdi-26-1277-clam-antivirus-upx-pefromupx-heap-based-buffer-o"
    ]
  },
  {
    "slug": "vmware-workstation-lpe-via-untrusted-env-variable-c66cf78e",
    "title": "VMware Workstation LPE via Untrusted Env Variable",
    "summary": "VMware Workstation versions with vmware-authd contain a local privilege escalation flaw, CVE-2026-149561, triggered by untrusted environment variables. An attacker must first execute low-privileged code on the host to exploit the flaw, which then grants root access. Apply the vendor’s latest patch or upgrade to a version that removes the vulnerable environment variable handling.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1284/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-149561"
    ],
    "additionalSources": [],
    "aliases": [
      "vmware-workstation-lpe-via-untrusted-env-variable",
      "article-c66cf78e",
      "c66cf78e",
      "vmware-workstation-lpe-via-untrusted-env-variable-77f43f"
    ]
  },
  {
    "slug": "vmware-workstation-lpe-via-link-following-1bcee05a",
    "title": "VMware Workstation LPE via Link Following",
    "summary": "VMware Workstation Pro contains a local privilege escalation flaw, CVE-2026-149560, triggered by following malicious links in the vmware-authd component. The vulnerability requires an attacker to first run low-privileged code on the host, after which it escalates to root. Install the latest VMware Workstation update that removes the vulnerable link-following logic or apply the vendor’s patch.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1283/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-149560"
    ],
    "additionalSources": [],
    "aliases": [
      "vmware-workstation-lpe-via-link-following",
      "article-1bcee05a",
      "1bcee05a",
      "vmware-workstation-lpe-via-link-following-77f43f"
    ]
  },
  {
    "slug": "vmware-workstation-local-privilege-escalation-via-f9bae86e",
    "title": "VMware Workstation Local Privilege Escalation via HGFS",
    "summary": "A local privilege escalation flaw in VMware Workstation’s HGFS link-following feature lets attackers who execute low-privileged code on a guest gain host privileges. CVE-2026-149559 scores 7.8 on CVSS and requires local code execution, classifying it as a high-severity vulnerability for virtualized systems. VMware released patch 17.0.1; administrators should apply it immediately to mitigate the privilege escalation risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1282/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-149559"
    ],
    "additionalSources": [],
    "aliases": [
      "vmware-workstation-local-privilege-escalation-via",
      "article-f9bae86e",
      "f9bae86e",
      "vmware-workstation-local-privilege-escalation-via-77f43f",
      "vmware-workstation-local-privilege-escalation-via-hgfs"
    ]
  },
  {
    "slug": "zdi-26-1281-siemens-sicam-fsi-manager-hard-coded-c-1dce6c63",
    "title": "ZDI-26-1281: Siemens SICAM FSI Manager Hard-Coded Credentials Authentication Bypass Vulnerability",
    "summary": "This vulnerability allows remote attackers to bypass authentication on affected installations of Siemens SICAM FSI Manager. Authentication is not required to exploit this vulnerability. The following CVEs are assigned: CVE-2026-121878.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1281/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-121878"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1281-siemens-sicam-fsi-manager-hard-coded-c",
      "article-1dce6c63",
      "1dce6c63",
      "zdi-26-1281-siemens-sicam-fsi-manager-hard-coded-c-77f43f",
      "zdi-26-1281-siemens-sicam-fsi-manager-hard-coded-credentials"
    ]
  },
  {
    "slug": "zdi-26-1275-pwn2own-litellm-google-external-accoun-12be7e27",
    "title": "ZDI-26-1275: (Pwn2Own) LiteLLM GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES Security Feature Bypass Vulnerability",
    "summary": "This vulnerability allows remote attackers to bypass a security control on affected installations of LiteLLM. Authentication is required to exploit this vulnerability. The ZDI has assigned a CVSS rating of 2.7.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1275/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1275-pwn2own-litellm-google-external-accoun",
      "article-12be7e27",
      "12be7e27",
      "zdi-26-1275-pwn2own-litellm-google-external-accoun-77f43b",
      "zdi-26-1275-pwn2own-litellm-google-external-account-allow-ex"
    ]
  },
  {
    "slug": "zdi-26-1270-cisco-snort-file-find-and-extract-vba-15640cfd",
    "title": "ZDI-26-1270: Cisco Snort file find_and_extract_vba Out-of-Bounds Read Information Disclosure Vulnerability",
    "summary": "This vulnerability allows remote attackers to disclose sensitive information on affected installations of Cisco Snort. Authentication is not required to exploit this vulnerability. The ZDI has assigned a CVSS rating of 3.7.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1270/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1270-cisco-snort-file-find-and-extract-vba",
      "article-15640cfd",
      "15640cfd",
      "zdi-26-1270-cisco-snort-file-find-and-extract-vba-77f43b",
      "zdi-26-1270-cisco-snort-file-find-and-extract-vba-out-of-bou"
    ]
  },
  {
    "slug": "zdi-26-1274-dassault-syst-mes-edrawings-eprt-file-e1f78a95",
    "title": "ZDI-26-1274: Dassault Systèmes eDrawings EPRT File Parsing Out-Of-Bounds Write Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Dassault Syst��mes eDrawings. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-135195.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1274/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-135195"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1274-dassault-syst-mes-edrawings-eprt-file",
      "article-e1f78a95",
      "e1f78a95",
      "zdi-26-1274-dassault-syst-mes-edrawings-eprt-file-77f43b",
      "zdi-26-1274-dassault-syst-mes-edrawings-eprt-file-parsing-ou"
    ]
  },
  {
    "slug": "zdi-26-1273-dassault-syst-mes-edrawings-eprt-file-b2e80385",
    "title": "ZDI-26-1273: Dassault Systèmes eDrawings EPRT File Parsing Improper Validation of Array Index Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Dassault Syst��mes eDrawings. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-135196.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1273/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-135196"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1273-dassault-syst-mes-edrawings-eprt-file",
      "article-b2e80385",
      "b2e80385",
      "zdi-26-1273-dassault-syst-mes-edrawings-eprt-file-77f43b",
      "zdi-26-1273-dassault-syst-mes-edrawings-eprt-file-parsing-im"
    ]
  },
  {
    "slug": "zdi-26-1272-dassault-syst-mes-edrawings-easm-file-3a6f6698",
    "title": "ZDI-26-1272: Dassault Systèmes eDrawings EASM File Parsing Memory Corruption Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Dassault Syst��mes eDrawings. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-135197.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1272/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-135197"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1272-dassault-syst-mes-edrawings-easm-file",
      "article-3a6f6698",
      "3a6f6698",
      "zdi-26-1272-dassault-syst-mes-edrawings-easm-file-77f43b",
      "zdi-26-1272-dassault-syst-mes-edrawings-easm-file-parsing-me"
    ]
  },
  {
    "slug": "zdi-26-1271-dassault-syst-mes-edrawings-eprt-file-0793cd39",
    "title": "ZDI-26-1271: Dassault Systèmes eDrawings EPRT File Parsing Out-Of-Bounds Write Remote Code Execution Vulnerability",
    "summary": "This vulnerability allows remote attackers to execute arbitrary code on affected installations of Dassault Syst��mes eDrawings. User interaction is required to exploit this vulnerability in that the target must visit a malicious page or open a malicious file. The following CVEs are assigned: CVE-2026-135198.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1271/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-135198"
    ],
    "additionalSources": [],
    "aliases": [
      "zdi-26-1271-dassault-syst-mes-edrawings-eprt-file",
      "article-0793cd39",
      "0793cd39",
      "zdi-26-1271-dassault-syst-mes-edrawings-eprt-file-77f43b",
      "zdi-26-1271-dassault-syst-mes-edrawings-eprt-file-parsing-ou"
    ]
  },
  {
    "slug": "siemens-sicam-rce-vulnerability-cve-2026-121879-806bb18d",
    "title": "Siemens SICAM RCE Vulnerability CVE-2026-121879",
    "summary": "Siemens SICAM FCM Configurator is affected by CVE-2026-121879, a directory traversal flaw that allows unauthenticated remote code execution. The vulnerability permits attackers to read arbitrary files and execute arbitrary binaries on the host, potentially compromising the entire control system. Siemens recommends applying the patch or upgrading to the firmware version, and administrators should restrict network access to the configurator.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "ZDI Advisories",
    "sourceUrl": "http://www.zerodayinitiative.com/advisories/ZDI-26-1269/",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [
      "CVE-2026-121879"
    ],
    "additionalSources": [],
    "aliases": [
      "siemens-sicam-rce-vulnerability-cve-2026-121879",
      "article-806bb18d",
      "806bb18d",
      "siemens-sicam-rce-vulnerability-cve-2026-121879-77f438"
    ]
  },
  {
    "slug": "hackers-target-uae-saudi-institutions-for-data-har-191e2601",
    "title": "Hackers Target UAE, Saudi Institutions for Data Harvest",
    "summary": "A covert threat group, acting on behalf of unidentified clients, has begun targeting institutions in the UAE and Saudi Arabia. The group is collecting policy documents and investment strategy data, potentially enabling strategic intelligence or future targeted attacks. Security teams should monitor for anomalous data exfiltration and consider tightening access controls to sensitive policy repositories.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/uae-saudi-institutions-hackers-hire",
    "publishedAt": "2026-12-17T06:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-target-uae-saudi-institutions-for-data-har",
      "article-191e2601",
      "191e2601",
      "hackers-target-uae-saudi-institutions-for-data-har-5d9015",
      "hackers-target-uae-saudi-institutions-for-data-harvest"
    ]
  },
  {
    "slug": "irregular-bags-raises-200m-at-1-5b-valuation-fdc125ce",
    "title": "Irregular Bags Raises $200M at $1.5B Valuation",
    "summary": "Venture firm Irregular Bags has secured $200 million, valuing the company at $1.5 billion. The capital will expand research and engineering personnel and upgrade compute and training infrastructure. Stakeholders should track product releases for security implications of accelerated development, ensuring new features undergo rigorous testing before deployment.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/irregular-bags-200-million-at-1-5-billion-valuation/",
    "publishedAt": "2026-12-17T05:31:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "irregular-bags-raises-200m-at-1-5b-valuation",
      "article-fdc125ce",
      "fdc125ce",
      "irregular-bags-raises-200m-at-1-5b-valuation-24a1d7"
    ]
  },
  {
    "slug": "security-advisories-aren-t-always-the-starting-gun-8de0cf77",
    "title": "Security advisories aren’t always the starting gun for exploitation",
    "summary": "Exploitation attempts targeting newly disclosed vulnerabilities can begin within hours of vendors publishing security advisories, according to Fastly’s 2026 Threat Insights Report. In one case, widespread probing began within 40 minutes of researchers publishing technical details about an Atlassian vulnerability.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/fastly-vulnerability-exploitation-attempts-report/",
    "publishedAt": "2026-12-17T05:30:41.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "security-advisories-aren-t-always-the-starting-gun",
      "article-8de0cf77",
      "8de0cf77",
      "security-advisories-aren-t-always-the-starting-gun-5b1a2f",
      "security-advisories-aren-t-always-the-starting-gun-for-explo"
    ]
  },
  {
    "slug": "fortiweb-exploited-cve-2026-142383-enables-admin-b-f391b83c",
    "title": "FortiWeb Exploited: CVE-2026-142383 Enables Admin Backdoors",
    "summary": "Fortinet FortiWeb faces active exploitation of CVE-2026-142383, a path traversal flaw that lets unauthenticated attackers bypass authentication and act as administrator. The CVSS 9.8 vulnerability permits planting of persistent admin backdoors that survive standard patching, threatening web application firewall integrity. Fortinet has issued patches; administrators must apply them promptly and audit for unauthorized admin accounts.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/hackers-exploit-critical-fortiweb-flaw.html",
    "publishedAt": "2026-12-17T05:16:22.000Z",
    "cves": [
      "CVE-2026-142383"
    ],
    "additionalSources": [],
    "aliases": [
      "fortiweb-exploited-cve-2026-142383-enables-admin-b",
      "article-f391b83c",
      "f391b83c",
      "fortiweb-exploited-cve-2026-142383-enables-admin-b-2f274b",
      "fortiweb-exploited-cve-2026-142383-enables-admin-backdoors"
    ]
  },
  {
    "slug": "small-businesses-pass-hack-costs-to-customers-a2eef92d",
    "title": "Small Businesses Pass Hack Costs to Customers",
    "summary": "Small businesses that suffer data breaches often transfer part of the cost to customers, with 44% raising prices. The Identity Theft Resource Center calls this a 'cyber tax,' noting that seven in ten surveyed owners of firms under 500 employees experienced it. The trend highlights the financial impact of cyber incidents on small enterprises and the need for security measures.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/17/itrc-small-business-cyberattacks/",
    "publishedAt": "2026-12-17T05:00:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "small-businesses-pass-hack-costs-to-customers",
      "article-a2eef92d",
      "a2eef92d",
      "small-businesses-pass-hack-costs-to-customers-5a0163"
    ]
  },
  {
    "slug": "cisco-asa-ftd-vulnerability-cve-2026-131524-enable-63fd686e",
    "title": "Cisco ASA/FTD Vulnerability (CVE-2026-131524) Enables Root Exploits",
    "summary": "Cisco Secure Firewall ASA and FTD are actively exploited via CVE-2026-131524, a critical VPN flaw that lets remote attackers run code with root privileges without a VPN account. The flaw bypasses authentication, granting attackers full system control and risking network infrastructure compromise. Cisco has issued patches; administrators must apply them promptly and monitor for unauthorized root activity.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/cisco-asa-and-ftd-0-day-flaw/",
    "publishedAt": "2026-12-17T04:48:00.000Z",
    "cves": [
      "CVE-2026-131524"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-asa-ftd-vulnerability-cve-2026-131524-enable",
      "article-63fd686e",
      "63fd686e",
      "cisco-asa-ftd-vulnerability-cve-2026-131524-enable-51c87f",
      "cisco-asa-ftd-vulnerability-cve-2026-131524-enables-root-exp"
    ]
  },
  {
    "slug": "8-year-old-dirty-wrap-linux-kernel-flaw-let-users-dbdaa551",
    "title": "8-Year-Old Dirty Wrap Linux Kernel Flaw Let Users Gain Root Access in Seconds",
    "summary": "A Linux kernel vulnerability called Dirty Wrap lets an unprivileged user gain root access on affected systems by changing a protected file in memory without touching the copy on disk. Disclosed on December 16, 2026, CVE-2026-145930 traces back to Linux 4.20, released in 2018.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/dirty-wrap-linux-kernel-flaw/",
    "publishedAt": "2026-12-17T04:18:03.000Z",
    "cves": [
      "CVE-2026-145930"
    ],
    "additionalSources": [],
    "aliases": [
      "8-year-old-dirty-wrap-linux-kernel-flaw-let-users",
      "article-dbdaa551",
      "dbdaa551",
      "8-year-old-dirty-wrap-linux-kernel-flaw-let-users-5da300",
      "8-year-old-dirty-wrap-linux-kernel-flaw-let-users-gain-root-"
    ]
  },
  {
    "slug": "php-urges-users-to-prepare-for-critical-security-u-b75c5d6a",
    "title": "PHP Urges Users to Prepare for Critical Security Update Affecting All Supported Versions",
    "summary": "The PHP security team is urging website operators, hosting providers, and developers to prepare for security updates covering every supported PHP branch. The releases are scheduled for Thursday, December 17, 2026, between 14:00 and 14:30 UTC (7:30 to 8:00 p.m.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/critical-php-security-vulnerabilities/",
    "publishedAt": "2026-12-17T03:20:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "php-urges-users-to-prepare-for-critical-security-u",
      "article-b75c5d6a",
      "b75c5d6a",
      "php-urges-users-to-prepare-for-critical-security-u-4edc17",
      "php-urges-users-to-prepare-for-critical-security-update-affe"
    ]
  },
  {
    "slug": "hackers-compromise-two-redis-github-accounts-to-ta-828a5aac",
    "title": "Hackers Compromise Two Redis GitHub Accounts to Target CI/CD Secrets Across Nine Repositories",
    "summary": "A threat actor used two compromised Redis engineer accounts to target the GitHub systems that build and release Redis software. The second created and deleted branches in the Redis Cloud Terraform provider repository without pushing the malicious workflow there.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/redis-github-accounts-compromised/",
    "publishedAt": "2026-12-17T03:04:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hackers-compromise-two-redis-github-accounts-to-ta",
      "article-828a5aac",
      "828a5aac",
      "hackers-compromise-two-redis-github-accounts-to-ta-5349ee",
      "hackers-compromise-two-redis-github-accounts-to-target-ci-cd"
    ]
  },
  {
    "slug": "isc-releases-thursday-17-dec-2026-stormcast-podcas-2445d595",
    "title": "ISC Releases Thursday 17 Dec 2026 Stormcast Podcast",
    "summary": "The SANS Internet Storm Center released its Thursday 17 December 2026 Stormcast podcast, summarizing recent cyber threat activity. The episode covers emerging malware trends, phishing campaigns, and notable vulnerability disclosures observed in the preceding week. Listeners can access the full recording and transcript via the ISC website, which also archives historical threat intelligence reports.",
    "category": "General",
    "severity": "LOW",
    "source": "SANS Internet Storm Center",
    "sourceUrl": "https://isc.sans.edu/diary/rss/33634",
    "publishedAt": "2026-12-17T02:55:12.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "isc-releases-thursday-17-dec-2026-stormcast-podcas",
      "article-2445d595",
      "2445d595",
      "isc-releases-thursday-17-dec-2026-stormcast-podcas-57dd85",
      "isc-releases-thursday-17-dec-2026-stormcast-podcast"
    ]
  },
  {
    "slug": "gstreamer-recursion-bug-causes-potential-dos-c73d788e",
    "title": "GStreamer Recursion Bug Causes Potential DoS",
    "summary": "A recursion limit flaw in GStreamer’s media capability parser allows attackers to send deeply nested strings. When processed, the flaw can trigger a crash, leading to a denial of service on affected applications. Users should apply the vendor’s patch or upgrade to the latest GStreamer release to mitigate the issue.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9878-1",
    "publishedAt": "2026-12-17T02:34:09.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "gstreamer-recursion-bug-causes-potential-dos",
      "article-c73d788e",
      "c73d788e",
      "gstreamer-recursion-bug-causes-potential-dos-7e15b3"
    ]
  },
  {
    "slug": "usn-9877-1-kdcproxy-vulnerabilities-985dfcf0",
    "title": "USN-9877-1: kdcproxy vulnerabilities",
    "summary": "If kdcproxy connected to a malicious KDC server, a remote attacker could possibly use this issue to cause kdcproxy to use excessive resources, leading to a denial of service. (CVE-2025-59089) The fix for the server-side request forgery issue changes the default behaviour of kdcproxy.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9877-1",
    "publishedAt": "2026-12-17T01:46:48.000Z",
    "cves": [
      "CVE-2025-59089",
      "CVE-2025-59088"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9877-1-kdcproxy-vulnerabilities",
      "article-985dfcf0",
      "985dfcf0",
      "usn-9877-1-kdcproxy-vulnerabilities-7e15b6"
    ]
  },
  {
    "slug": "keystone-middleware-vulnerability-enables-privileg-a15c38d1",
    "title": "Keystone Middleware Vulnerability Enables Privilege Escalation",
    "summary": "Keystone Middleware in Ubuntu 18.04 LTS contains a flaw that lets attackers bypass X-Service-Token validation, enabling privilege escalation. The issue, CVE-2026-115642, allows authenticated users with limited credentials to circumvent access rules and expose sensitive data. Ubuntu has issued patches enforcing proper token checks; administrators should apply them promptly to eliminate the escalation vector.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9876-1",
    "publishedAt": "2026-12-17T01:37:33.000Z",
    "cves": [
      "CVE-2026-115642"
    ],
    "additionalSources": [],
    "aliases": [
      "keystone-middleware-vulnerability-enables-privileg",
      "article-a15c38d1",
      "a15c38d1",
      "keystone-middleware-vulnerability-enables-privileg-7e15ba",
      "keystone-middleware-vulnerability-enables-privilege-escalati"
    ]
  },
  {
    "slug": "doj-investigates-emergency-communications-breach-b4714220",
    "title": "DOJ Investigates Emergency Communications Breach",
    "summary": "A cyberattack compromised the U.S. Department of Justice’s emergency communications system, exploiting the NemesIIS vulnerability. The flaw allows attackers to inject malicious code via the web interface, enabling unauthorized data exfiltration and command execution. The DOJ has issued an investigation and urges affected systems to apply the vendor’s patch, update firmware, and monitor logs.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/",
    "publishedAt": "2026-12-17T01:34:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "doj-investigates-emergency-communications-breach",
      "article-b4714220",
      "b4714220",
      "doj-investigates-emergency-communications-breach-3f453c"
    ]
  },
  {
    "slug": "gnu-chess-vulnerabilities-enable-crash-and-code-ex-4449364c",
    "title": "GNU Chess Vulnerabilities Enable Crash and Code Execution",
    "summary": "GNU Chess on Ubuntu 16.04 LTS contains input validation flaws that can crash the program or enable arbitrary code execution. The flaws, CVE-2015-8972 and CVE-2019-15767, stem from unchecked move lengths and EPD file positions, allowing denial of service or code execution. Ubuntu patches enforce compiler bounds checks; users should update GNU Chess to the latest release to mitigate the risk.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9875-1",
    "publishedAt": "2026-12-17T01:02:16.000Z",
    "cves": [
      "CVE-2015-8972",
      "CVE-2019-15767"
    ],
    "additionalSources": [],
    "aliases": [
      "gnu-chess-vulnerabilities-enable-crash-and-code-ex",
      "article-4449364c",
      "4449364c",
      "gnu-chess-vulnerabilities-enable-crash-and-code-ex-7e15be",
      "gnu-chess-vulnerabilities-enable-crash-and-code-execution"
    ]
  },
  {
    "slug": "usn-9874-1-murano-client-vulnerability-c0495962",
    "title": "USN-9874-1: Murano Client vulnerability",
    "summary": "Kirill Zaitsev discovered that Murano Client used an unsafe YAML loader when parsing application packages and UI definitions. An attacker could possibly use this issue to execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9874-1",
    "publishedAt": "2026-12-17T00:31:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9874-1-murano-client-vulnerability",
      "article-c0495962",
      "c0495962",
      "usn-9874-1-murano-client-vulnerability-7e15c2"
    ]
  },
  {
    "slug": "usn-9873-1-pylxd-vulnerability-c24da087",
    "title": "USN-9873-1: pylxd vulnerability",
    "summary": "It was discovered that pylxd did not verify server certificates when using websocket connections to run commands and receive events. A remote attacker could possibly use this issue to perform a machine-in-the-middle attack and obtain sensitive information or spoof command output.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9873-1",
    "publishedAt": "2026-12-17T00:14:06.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9873-1-pylxd-vulnerability",
      "article-c24da087",
      "c24da087",
      "usn-9873-1-pylxd-vulnerability-7e15c5"
    ]
  },
  {
    "slug": "usn-9870-1-cookie-signature-vulnerability-a7380beb",
    "title": "USN-9870-1: cookie-signature vulnerability",
    "summary": "It was discovered that cookie-signature did not compare signatures in constant time when verifying signed cookies. A remote attacker could possibly use this issue to conduct a timing attack and forge signed cookies.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9870-1",
    "publishedAt": "2026-12-16T23:44:28.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9870-1-cookie-signature-vulnerability",
      "article-a7380beb",
      "a7380beb",
      "usn-9870-1-cookie-signature-vulnerability-7e15d1"
    ]
  },
  {
    "slug": "usn-9869-1-nvi-vulnerability-503e83fb",
    "title": "USN-9869-1: nvi vulnerability",
    "summary": "It was discovered that nvi incorrectly handled compiling certain large regular expressions on 32-bit systems. An attacker could possibly use this issue to cause nvi to crash, resulting in a denial of service, or execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9869-1",
    "publishedAt": "2026-12-16T23:44:13.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9869-1-nvi-vulnerability",
      "article-503e83fb",
      "503e83fb",
      "usn-9869-1-nvi-vulnerability-7e1623"
    ]
  },
  {
    "slug": "cve-2026-149930-command-injection-through-alias-ar-840fdc2c",
    "title": "CVE-2026-149930 - Command injection through alias arguments in AWS CLI on Windows",
    "summary": "Bulletin ID: 2026-224-AWS Publication Date: 12/16/2026 12:30 PM PST Description: We identified CVE-2026-149930, an issue in the external alias argument handling of the AWS CLI on Windows that might allow a context-dependent actor to execute arbitrary commands with the privileges of the local user. Impacted versions: V1 Refer to the article for the most up-to-date and complete information.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-224-aws/",
    "publishedAt": "2026-12-16T23:39:14.000Z",
    "cves": [
      "CVE-2026-149930"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-149930-command-injection-through-alias-ar",
      "article-840fdc2c",
      "840fdc2c",
      "cve-2026-149930-command-injection-through-alias-ar-1a7177",
      "cve-2026-149930-command-injection-through-alias-arguments-in"
    ]
  },
  {
    "slug": "usn-9865-1-game-music-emu-vulnerabilities-836bf480",
    "title": "USN-9865-1: game-music-emu vulnerabilities",
    "summary": "This issue only affected Ubuntu 14.04 LTS, Ubuntu 16.04 LTS, Ubuntu 18.04 LTS, and Ubuntu 20.04 LTS. (CVE-2026-111152) It was discovered that game-music-emu incorrectly handled NSF files that used more sound channels than expected. This issue only affected Ubuntu 26.04 LTS. (CVE-2026-111153) It was discovered that game-music-emu did not properly validate the PSG clock rate in VGM files.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9865-1",
    "publishedAt": "2026-12-16T23:37:47.000Z",
    "cves": [
      "CVE-2026-111152",
      "CVE-2026-111153",
      "CVE-2026-151647",
      "CVE-2026-151648"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9865-1-game-music-emu-vulnerabilities",
      "article-836bf480",
      "836bf480",
      "usn-9865-1-game-music-emu-vulnerabilities-7e1632"
    ]
  },
  {
    "slug": "usn-9867-1-shadow-vulnerability-694f5c88",
    "title": "USN-9867-1: shadow vulnerability",
    "summary": "Matko Zlatić discovered that the account management utilities in shadow incorrectly handled the --prefix and --root options. If a privileged process passed an attacker-controlled argument to one of these utilities, such as a user's real name stored by AccountsService, a local attacker could possibly use this issue to escalate privileges.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9867-1",
    "publishedAt": "2026-12-16T23:36:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9867-1-shadow-vulnerability",
      "article-694f5c88",
      "694f5c88",
      "usn-9867-1-shadow-vulnerability-7e162b"
    ]
  },
  {
    "slug": "cve-2026-151802-field-level-security-bypass-via-te-b14d243d",
    "title": "CVE-2026-151802 - Field-Level Security Bypass via terms_lookup Document-Level Security in OpenSearch Security Plugin",
    "summary": "Bulletin ID: 2026-222-AWS Publication Date: 12/16/2026 11:30 AM PST Description: AWS is aware of CVE-2026-151802, an issue in the Field-Level Security enforcement logic in the OpenSearch Security plugin. Refer to the article for the most up-to-date and complete information.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-222-aws/",
    "publishedAt": "2026-12-16T23:36:10.000Z",
    "cves": [
      "CVE-2026-151802"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-151802-field-level-security-bypass-via-te",
      "article-b14d243d",
      "b14d243d",
      "cve-2026-151802-field-level-security-bypass-via-te-1707c6",
      "cve-2026-151802-field-level-security-bypass-via-terms-lookup"
    ]
  },
  {
    "slug": "usn-9872-1-kafka-python-vulnerabilities-e5ff95a9",
    "title": "USN-9872-1: kafka-python vulnerabilities",
    "summary": "A malicious Kafka broker could possibly use this issue to cause kafka-python to consume excessive memory or stop responding, resulting in a denial of service. (CVE-2026-10142) It was discovered that kafka-python did not limit the SCRAM iteration count sent by a broker during authentication. A malicious Kafka broker could possibly use this issue to cause kafka-python to stop responding, resulting in a denial of service.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9872-1",
    "publishedAt": "2026-12-16T23:34:35.000Z",
    "cves": [
      "CVE-2026-10142",
      "CVE-2026-10143"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-9872-1-kafka-python-vulnerabilities",
      "article-e5ff95a9",
      "e5ff95a9",
      "usn-9872-1-kafka-python-vulnerabilities-7e15c9"
    ]
  },
  {
    "slug": "static-oauth-tokens-expose-ai-agents-to-prompt-inj-f0491706",
    "title": "Static OAuth Tokens Expose AI Agents to Prompt Injection",
    "summary": "Unit 42 highlights that static OAuth tokens used by AI agents enable prompt injection hijacks, compromising workflow integrity. The flaw permits attackers to inject malicious prompts into AI processes, potentially causing unintended actions or data leakage. Unit 42 recommends verifying execution intent and securing OAuth workflows to mitigate prompt injection risks.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Unit 42",
    "sourceUrl": "https://unit42.paloaltonetworks.com/future-of-oauth-threats/",
    "publishedAt": "2026-12-16T23:00:45.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "static-oauth-tokens-expose-ai-agents-to-prompt-inj",
      "article-f0491706",
      "f0491706",
      "static-oauth-tokens-expose-ai-agents-to-prompt-inj-14b149",
      "static-oauth-tokens-expose-ai-agents-to-prompt-injection"
    ]
  },
  {
    "slug": "omega-exposes-customer-data-via-third-party-vulner-7f6ee6c5",
    "title": "OMEGA Exposes Customer Data via Third-Party Vulnerability",
    "summary": "Watchmaker OMEGA disclosed a data breach where attackers exploited a vulnerability in a third-party component to access customers' personal data. The flaw enabled unauthenticated read of stored personal information, including names, addresses, and purchase histories, without credential compromise. OMEGA issued a security advisory, urged affected customers to monitor accounts, and is coordinating with law enforcement.",
    "category": "Breach",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/luxury-watchmaker-omega-discloses-data-breach-impacting-customers/",
    "publishedAt": "2026-12-16T22:32:21.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "omega-exposes-customer-data-via-third-party-vulner",
      "article-7f6ee6c5",
      "7f6ee6c5",
      "omega-exposes-customer-data-via-third-party-vulner-31929f",
      "omega-exposes-customer-data-via-third-party-vulnerability"
    ]
  },
  {
    "slug": "insurers-targeted-by-ai-enabled-attackers-6ac54b7f",
    "title": "Insurers Targeted by AI-Enabled Attackers",
    "summary": "Allstate, MetLife, and other insurers face increased attacks as AI-enabled adversaries target their sensitive data and complex business interconnections. These attackers leverage machine learning to automate credential stuffing, phishing, and exploit discovery, amplifying the scale and sophistication of breaches. Security teams should adopt AI-driven threat detection, enforce multi-factor authentication, and conduct regular penetration testing to mitigate evolving risks.",
    "category": "General",
    "severity": "LOW",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyber-risk/insurance-sector-cybersecurity-challenges-attacks",
    "publishedAt": "2026-12-16T22:23:17.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "insurers-targeted-by-ai-enabled-attackers",
      "article-6ac54b7f",
      "6ac54b7f",
      "insurers-targeted-by-ai-enabled-attackers-602aea"
    ]
  },
  {
    "slug": "hostelworld-breach-exposes-guest-booking-data-617d34b3",
    "title": "Hostelworld Breach Exposes Guest Booking Data",
    "summary": "Hostelworld notified customers of a data breach where attackers exploited a vulnerability in its IT systems to access guest booking information. The flaw allowed unauthenticated read of personal details, including names, contact numbers, and itineraries, without user credentials. Hostelworld issued a security advisory, urged guests to monitor accounts, and is investigating the incident.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hostelworld-data-breach-exposes-guest-bookings-contact-details/",
    "publishedAt": "2026-12-16T21:37:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "hostelworld-breach-exposes-guest-booking-data",
      "article-617d34b3",
      "617d34b3",
      "hostelworld-breach-exposes-guest-booking-data-32acec"
    ]
  },
  {
    "slug": "warner-eyes-ai-agenda-as-senate-intel-chair-38e8e059",
    "title": "Warner Eyes AI Agenda as Senate Intel Chair",
    "summary": "The incoming Senate Intelligence Committee chair plans to prioritize artificial intelligence, revitalize the U.S. spy community, and refocus national security toward Iran and Russia. The shift signals heightened concern over AI-driven threats and aims to align intelligence capabilities with emerging technological challenges. No operational impact is reported, but agencies will review AI integration plans and update oversight frameworks.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/warner-senate-intelligence-ai",
    "publishedAt": "2026-12-16T21:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "warner-eyes-ai-agenda-as-senate-intel-chair",
      "article-38e8e059",
      "38e8e059",
      "warner-eyes-ai-agenda-as-senate-intel-chair-1b936f"
    ]
  },
  {
    "slug": "ransomware-gangs-exploit-nemesiis-bug-rapidly-69b4f65a",
    "title": "Ransomware Gangs Exploit NemesIIS Bug Rapidly",
    "summary": "Ransomware groups have leveraged the NemesIIS flaw to deploy ransomware within one minute of initial intrusion. The vulnerability permits arbitrary code execution on vulnerable IIS servers, enabling rapid payload delivery; the exploit is publicly available and observed in the wild. Affected organizations should apply the latest IIS security updates, disable unused features, and monitor for anomalous activity.",
    "category": "Ransomware",
    "severity": "HIGH",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/cisa-researchers-warn-of-ransomware-gangs-exploiting-nemesIIS",
    "publishedAt": "2026-12-16T20:52:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "ransomware-gangs-exploit-nemesiis-bug-rapidly",
      "article-69b4f65a",
      "69b4f65a",
      "ransomware-gangs-exploit-nemesiis-bug-rapidly-366ce4"
    ]
  },
  {
    "slug": "resy-service-down-for-over-seven-hours-after-incid-ccf440c3",
    "title": "Resy Service Down for Over Seven Hours After Incident",
    "summary": "Resy, a restaurant booking platform, experienced a security incident that disrupted its reservation service for more than seven hours on Wednesday. Investigations indicate suspicious activity on Resy's systems, though the exact nature of the breach or exploitation remains unclear. Resy has confirmed the incident and is working to restore service, recommending users monitor for potential account compromise.",
    "category": "General",
    "severity": "LOW",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/resy-dining-reservation-service-taken-offline-after-security-incident/",
    "publishedAt": "2026-12-16T20:46:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "resy-service-down-for-over-seven-hours-after-incid",
      "article-ccf440c3",
      "ccf440c3",
      "resy-service-down-for-over-seven-hours-after-incid-52007b",
      "resy-service-down-for-over-seven-hours-after-incident"
    ]
  },
  {
    "slug": "australia-faces-dozens-of-cyberattacks-pm-blames-a-9cd33c9e",
    "title": "Australia Faces Dozens of Cyberattacks, PM Blames AI",
    "summary": "Australia reports dozens of cyber incidents, prompting a cabinet meeting to discuss AI's role. The Prime Minister attributes the surge to artificial intelligence, though specific attack vectors or affected systems are not disclosed. No vendor patches or mitigations are mentioned; the government plans to review AI security measures in Australia.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/australia-grapples-with-cyberattacks-as-pm-blames-ai",
    "publishedAt": "2026-12-16T20:43:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "australia-faces-dozens-of-cyberattacks-pm-blames-a",
      "article-9cd33c9e",
      "9cd33c9e",
      "australia-faces-dozens-of-cyberattacks-pm-blames-a-44f03e",
      "australia-faces-dozens-of-cyberattacks-pm-blames-ai"
    ]
  },
  {
    "slug": "fortiweb-authentication-bypass-enables-rogue-admin-1bf82c5a",
    "title": "FortiWeb Authentication Bypass Enables Rogue Admin Creation",
    "summary": "Fortinet FortiWeb authentication bypass allows attackers to create rogue administrator accounts and access internal applications. The flaw, identified as CVE-2026-142383, permits credential theft and configuration extraction without user interaction. Fortinet released a patch in version 7.0.1; administrators should update immediately and disable unused management interfaces and verify configuration integrity and monitor for anomalous account activity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/hackers-exploit-critical-fortiweb-flaw-to-create-rogue-admin-accounts/",
    "publishedAt": "2026-12-16T20:42:34.000Z",
    "cves": [
      "CVE-2026-142383"
    ],
    "additionalSources": [],
    "aliases": [
      "fortiweb-authentication-bypass-enables-rogue-admin",
      "article-1bf82c5a",
      "1bf82c5a",
      "fortiweb-authentication-bypass-enables-rogue-admin-356dc2",
      "fortiweb-authentication-bypass-enables-rogue-admin-creation"
    ]
  },
  {
    "slug": "iran-aligned-rusty-boots-deploys-destructive-randr-c017a165",
    "title": "Iran-aligned Rusty Boots Deploys Destructive RandReaper Wiper",
    "summary": "An Iran-aligned group Rusty Boots released the RandReaper UEFI wiper targeting the Israeli security ecosystem. The malware overwrites firmware, rendering systems inoperable, but a botched deployment indicates limited sophistication and incomplete coverage across devices. Defenders should update UEFI firmware, enable secure boot, and monitor for unauthorized firmware changes to mitigate the wiper.",
    "category": "Nation State",
    "severity": "HIGH",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/randreaper-uefi-wiper-targets-israeli-security-ecosystem",
    "publishedAt": "2026-12-16T20:38:20.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "iran-aligned-rusty-boots-deploys-destructive-randr",
      "article-c017a165",
      "c017a165",
      "iran-aligned-rusty-boots-deploys-destructive-randr-13adef",
      "iran-aligned-rusty-boots-deploys-destructive-randreaper-wipe"
    ]
  },
  {
    "slug": "msps-face-rising-ai-driven-attacks-in-2026-908d065b",
    "title": "MSPs Face Rising AI-Driven Attacks in 2026",
    "summary": "The 2026 security landscape saw a surge in AI-driven attacks, increased vulnerability exposure, and heightened scrutiny of MSP tools. Managed service providers, operating at the nexus of multiple networks, faced amplified defensive workloads and the need for rapid patch management. Key lessons emphasize automated monitoring, prioritized vulnerability remediation, and continuous security training to sustain resilience across client environments.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/blog-uk/2026-security-lessons-for-msps/",
    "publishedAt": "2026-12-16T20:25:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "msps-face-rising-ai-driven-attacks-in-2026",
      "article-908d065b",
      "908d065b",
      "msps-face-rising-ai-driven-attacks-in-2026-29f36b"
    ]
  },
  {
    "slug": "nokia-issues-advisory-for-zts-and-policy-controlle-57efb8d1",
    "title": "Nokia Issues Advisory for ZTS and Policy Controller CVEs",
    "summary": "Nokia disclosed vulnerabilities in its Policy Controller and ZTS, including CVE-2025-33021, CVE-2025-52932, and CVE-2026-5421, in affected versions. The flaws enable improper input validation, path traversal, and SSRF, potentially exposing files or forcing outbound requests to mitigate risk. Apply Nokia patches or workarounds promptly after reviewing advisory links to secure systems.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/nokia-security-advisory-av26-1274",
    "publishedAt": "2026-12-16T20:04:09.000Z",
    "cves": [
      "CVE-2025-33021",
      "CVE-2025-52932",
      "CVE-2026-5421"
    ],
    "additionalSources": [],
    "aliases": [
      "nokia-issues-advisory-for-zts-and-policy-controlle",
      "article-57efb8d1",
      "57efb8d1",
      "nokia-issues-advisory-for-zts-and-policy-controlle-678bc6",
      "nokia-issues-advisory-for-zts-and-policy-controller-cves"
    ]
  },
  {
    "slug": "rhsa-2026-117267-important-mod-security-security-u-f74821f1",
    "title": "RHSA-2026:117267: Important: mod_security security update",
    "summary": "An update for mod_security is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117267",
    "publishedAt": "2026-12-16T19:52:57.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117267-important-mod-security-security-u",
      "article-f74821f1",
      "f74821f1",
      "rhsa-2026-117267-important-mod-security-security-u-2ef1bc",
      "rhsa-2026-117267-important-mod-security-security-update"
    ]
  },
  {
    "slug": "cisco-asa-vulnerability-cve-2026-131524-exploited-8d2043c2",
    "title": "Cisco ASA Vulnerability CVE-2026-131524 Exploited in Wild",
    "summary": "Cisco Secure Firewall ASA and FTD software versions before 9.16.4.103 and 7.0.10 contain a vulnerability that attackers exploit to gain unauthorized access. The flaw, CVE-2026-131524, is actively exploited in the wild and has been listed in CISA’s Known Exploited Vulnerabilities catalog. Cisco released patches for affected versions; administrators should apply updates immediately and verify firewall rule integrity.",
    "category": "CVE",
    "severity": "HIGH",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/cisco-security-advisory-av26-1273",
    "publishedAt": "2026-12-16T19:44:26.000Z",
    "cves": [
      "CVE-2026-131524"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-asa-vulnerability-cve-2026-131524-exploited",
      "article-8d2043c2",
      "8d2043c2",
      "cisco-asa-vulnerability-cve-2026-131524-exploited-1b599e",
      "cisco-asa-vulnerability-cve-2026-131524-exploited-in-wild"
    ]
  },
  {
    "slug": "red-hat-cockpit-update-addresses-critical-security-113e3df6",
    "title": "Red Hat Cockpit Update Addresses Critical Security Flaw",
    "summary": "Red Hat released a cockpit security update for Enterprise Linux 9.4, addressing a flaw that could allow unauthorized web interface access. The vulnerability, rated Important by Red Hat Product Security, permits potential privilege escalation within cockpit, though no CVE ID is disclosed. Administrators should apply the RHSA-2026:117179 update immediately and review cockpit configuration to ensure secure operation.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117179",
    "publishedAt": "2026-12-16T19:27:53.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-cockpit-update-addresses-critical-security",
      "article-113e3df6",
      "113e3df6",
      "red-hat-cockpit-update-addresses-critical-security-2ef1b8",
      "red-hat-cockpit-update-addresses-critical-security-flaw"
    ]
  },
  {
    "slug": "new-linux-dirty-wrap-exploit-lets-unprivileged-use-92e2ec99",
    "title": "New Linux 'Dirty Wrap' Exploit Lets Unprivileged Users Gain Root Across Major Distributions",
    "summary": "A newly disclosed flaw in the Linux kernel, called Dirty Wrap, lets an unprivileged local user gain root on affected systems. A security researcher also reported using it to escape from Docker containers to the host under certain conditions. The flaw is tracked as CVE-2026-145930 and sits in kTLS, the part of the kernel that handles TLS encryption for programs.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/new-linux-dirty-wrap-exploit-lets.html",
    "publishedAt": "2026-12-16T19:26:51.000Z",
    "cves": [
      "CVE-2026-145930"
    ],
    "additionalSources": [],
    "aliases": [
      "new-linux-dirty-wrap-exploit-lets-unprivileged-use",
      "article-92e2ec99",
      "92e2ec99",
      "new-linux-dirty-wrap-exploit-lets-unprivileged-use-4545ac",
      "new-linux-dirty-wrap-exploit-lets-unprivileged-users-gain-ro"
    ]
  },
  {
    "slug": "cve-2026-152905-incomplete-list-of-approval-requir-9f02d4e9",
    "title": "CVE-2026-152905 - Incomplete list of approval-required options for trusted commands in Kiro CLI",
    "summary": "Bulletin ID: 2026-221-AWS Publication Date: 12/16/2026 11:00 AM PST Description: We identified CVE-2026-152905, an issue in the shell command permission controls in Kiro CLI before 2.18.1. Impacted versions: Refer to the article for the most up-to-date and complete information.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "AWS Security Bulletins",
    "sourceUrl": "https://aws.amazon.com/security/security-bulletins/rss/2026-221-aws/",
    "publishedAt": "2026-12-16T19:17:15.000Z",
    "cves": [
      "CVE-2026-152905"
    ],
    "additionalSources": [],
    "aliases": [
      "cve-2026-152905-incomplete-list-of-approval-requir",
      "article-9f02d4e9",
      "9f02d4e9",
      "cve-2026-152905-incomplete-list-of-approval-requir-1552ee",
      "cve-2026-152905-incomplete-list-of-approval-required-options"
    ]
  },
  {
    "slug": "chrome-for-android-update-58fe68b6",
    "title": "Chrome for Android Update",
    "summary": "We've just released Chrome 160 (160.0.8195.60) for Android to a small percentage of users. It'll become available on Google Play over the next few days. If you find a new issue, please let us know by filing a bug .",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-for-android-update_084193630.html",
    "publishedAt": "2026-12-16T19:12:47.420Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-for-android-update",
      "article-58fe68b6",
      "58fe68b6",
      "chrome-for-android-update-632431"
    ]
  },
  {
    "slug": "f5-releases-multiple-product-security-updates-1f75bc13",
    "title": "F5 Releases Multiple Product Security Updates",
    "summary": "F5 Networks released advisory AV26-461, updating BIG-IP and Next CNF modules to fix multiple security issues. The patch set covers versions of BIG-IP APM, Advanced WAF/ASM, DDoS Hybrid Defender, Next CNF, and Next SPK, but no CVE IDs are listed. Administrators should install the latest firmware releases and verify configuration settings to mitigate potential vulnerabilities.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Canadian Centre for Cyber Security",
    "sourceUrl": "https://cyber.gc.ca/en/alerts-advisories/f5-security-advisory-av26-461",
    "publishedAt": "2026-12-16T19:09:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "f5-releases-multiple-product-security-updates",
      "article-1f75bc13",
      "1f75bc13",
      "f5-releases-multiple-product-security-updates-610e90"
    ]
  },
  {
    "slug": "cisco-warns-of-max-severity-asa-ftd-firewall-flaw-8cfcd189",
    "title": "Cisco warns of max severity ASA, FTD firewall flaw exploited in attacks",
    "summary": "Cisco is warning of a maximum-severity remote code execution vulnerability in its Secure Firewall ASA and FTD software that is being actively exploited and could allow hackers to take complete control of affected devices. The vulnerability is tracked as CVE-2026-131524.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-in-attacks/",
    "publishedAt": "2026-12-16T19:04:36.000Z",
    "cves": [
      "CVE-2026-131524"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-warns-of-max-severity-asa-ftd-firewall-flaw",
      "article-8cfcd189",
      "8cfcd189",
      "cisco-warns-of-max-severity-asa-ftd-firewall-flaw-624a34",
      "cisco-warns-of-max-severity-asa-ftd-firewall-flaw-exploited-"
    ]
  },
  {
    "slug": "states-sue-ai-firms-to-halt-new-model-development-d68248f9",
    "title": "States Sue AI Firms to Halt New Model Development",
    "summary": "Rhode Island, New Mexico, Kentucky, and New Mexico attorneys general filed a 110-page lawsuit accusing OpenAI and Anthropic of ignoring executive warnings about AI dangers. The suit aims to stop the firms from developing new AI models, citing risks to public safety and national security. No regulatory action is pending, but the case could shape future AI oversight.",
    "category": "General",
    "severity": "LOW",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/states-sue-ai-giants-to-halt-development-of-new-models",
    "publishedAt": "2026-12-16T18:54:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "states-sue-ai-firms-to-halt-new-model-development",
      "article-d68248f9",
      "d68248f9",
      "states-sue-ai-firms-to-halt-new-model-development-29b182"
    ]
  },
  {
    "slug": "chrome-early-stable-update-released-for-desktop-ab729059",
    "title": "Chrome Early Stable Update Released for Desktop",
    "summary": "Google Chrome released an early stable update, version 160.0.8195.44/.45, for Windows and Mac desktop users in globally. The update contains routine changes and does not address any known security for vulnerability. Chrome users may switch release channels or report issues via the bug tracker; no immediate action required now today.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/early-stable-update-for-desktop_0238121502.html",
    "publishedAt": "2026-12-16T18:51:41.946Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-early-stable-update-released-for-desktop",
      "article-ab729059",
      "ab729059",
      "chrome-early-stable-update-released-for-desktop-4f14fd"
    ]
  },
  {
    "slug": "cisco-discloses-actively-exploited-cvss-10-0-vpn-r-b44da8bb",
    "title": "Cisco Discloses Actively Exploited CVSS 10.0 VPN RCE Flaw in ASA and FTD Firewalls",
    "summary": "A critical flaw in Cisco Secure Firewall ASA and FTD software has been exploited in the wild, Cisco warned yesterday. Tracked as CVE-2026-131524 (CVSS score: 10.0), the bug could allow a remote attacker with no login access to run code as root or crash the device.",
    "category": "CVE",
    "severity": "CRITICAL",
    "source": "The Hacker News",
    "sourceUrl": "https://thehackernews.com/2026/12/cisco-discloses-actively-exploited-cvss.html",
    "publishedAt": "2026-12-16T18:49:03.000Z",
    "cves": [
      "CVE-2026-131524"
    ],
    "additionalSources": [],
    "aliases": [
      "cisco-discloses-actively-exploited-cvss-10-0-vpn-r",
      "article-b44da8bb",
      "b44da8bb",
      "cisco-discloses-actively-exploited-cvss-10-0-vpn-r-2aeeb9",
      "cisco-discloses-actively-exploited-cvss-10-0-vpn-rce-flaw-in"
    ]
  },
  {
    "slug": "usn-9854-1-rrdtool-vulnerability-871d1bd8",
    "title": "USN-9854-1: RRDtool vulnerability",
    "summary": "It was discovered that RRDtool's rrdcached daemon did not properly validate the size of CREATE requests. A local attacker with access to a rrdcached socket could possibly use this issue to cause rrdcached to crash, resulting in a denial of service, or execute arbitrary code.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9854-1",
    "publishedAt": "2026-12-16T18:33:35.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "usn-9854-1-rrdtool-vulnerability",
      "article-871d1bd8",
      "871d1bd8",
      "usn-9854-1-rrdtool-vulnerability-7e16aa"
    ]
  },
  {
    "slug": "socket-names-rhys-arkins-as-product-head-54b3cc85",
    "title": "Socket Names Rhys Arkins as Product Head",
    "summary": "Socket announced the hiring of Rhys Arkins, creator of Renovate, as its new Head of Product. The move signals a focus on autonomous remediation and AI-driven dependency management, though no specific vulnerability is addressed. No security patches or mitigations are required; the announcement reflects a strategic shift in product development.",
    "category": "General",
    "severity": "LOW",
    "source": "Socket.dev",
    "sourceUrl": "https://socket.dev/blog/rhys-arkins-joins-socket",
    "publishedAt": "2026-12-16T18:18:14.970Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "socket-names-rhys-arkins-as-product-head",
      "article-54b3cc85",
      "54b3cc85",
      "socket-names-rhys-arkins-as-product-head-372caf"
    ]
  },
  {
    "slug": "oracle-database-pre-auth-rce-exposes-system-privil-264a3d58",
    "title": "Oracle Database Pre-Auth RCE Exposes System Privileges",
    "summary": "A 24-year-old Oracle Database flaw, dubbed Oracle24Shell, permits remote attackers to execute arbitrary commands without authentication. The vulnerability resides in the default configuration, enabling system-level code execution and representing a critical pre-auth RCE that could be leveraged for full compromise. Oracle has issued a patch; administrators should apply the update immediately and verify default settings to mitigate the risk.",
    "category": "Vulnerability",
    "severity": "CRITICAL",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/24-year-old-oracle24shell-database-flaw-lets-remote-hackers-run-commands/",
    "publishedAt": "2026-12-16T18:15:05.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "oracle-database-pre-auth-rce-exposes-system-privil",
      "article-264a3d58",
      "264a3d58",
      "oracle-database-pre-auth-rce-exposes-system-privil-51334c",
      "oracle-database-pre-auth-rce-exposes-system-privileges"
    ]
  },
  {
    "slug": "red-hat-recommends-libreswan-update-for-rhel-8-32bc56d0",
    "title": "Red Hat Recommends Libreswan Update for RHEL 8",
    "summary": "Red Hat released a libreswan update for Enterprise Linux 8, fixing a moderate-severity flaw. The advisory, rated Moderate, does not list a CVE ID but warns of potential privilege escalation in the VPN service. Administrators should apply the RHSA-2026:117143 update and review libreswan settings to ensure secure operation regularly in production.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117143",
    "publishedAt": "2026-12-16T18:13:43.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "red-hat-recommends-libreswan-update-for-rhel-8",
      "article-32bc56d0",
      "32bc56d0",
      "red-hat-recommends-libreswan-update-for-rhel-8-2ef1b8"
    ]
  },
  {
    "slug": "chrome-161-promoted-to-beta-channel-56808e71",
    "title": "Chrome 161 Promoted to Beta Channel",
    "summary": "Google Chrome promoted version 161.0.8219.4 to the Beta channel for Windows, macOS, and Linux, offering early access to new features. The update delivers performance and stability tweaks and introduces several new capabilities, with no security vulnerabilities reported. Users may switch to Beta via Chrome settings, file bugs on Chromium's tracker, or seek help on the community forum.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-desktop-update_01783658602.html",
    "publishedAt": "2026-12-16T17:58:32.892Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-161-promoted-to-beta-channel",
      "article-56808e71",
      "56808e71",
      "chrome-161-promoted-to-beta-channel-3207e0"
    ]
  },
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
    "slug": "5-9-million-sandbox-analyses-reveal-5-threat-trend-97b2c480",
    "title": "5.9 Million Sandbox Analyses Reveal 5 Threat Trends SOCs Cannot Ignore in 2027",
    "summary": "A phishing kit that ranked eighth in 2026 became one of the two most frequently detected by Q4. Malware loaders overtook infostealers, while ransom-related detections in the technology sector jumped nearly 79% in a single month. For SOC teams entering 2027, these shifts raise an important question.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/5-9-million-sandbox-analyses-reveal-5-threat-trends-socs-cannot-ignore-in-2027/",
    "publishedAt": "2026-12-16T17:40:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "5-9-million-sandbox-analyses-reveal-5-threat-trend",
      "article-97b2c480",
      "97b2c480",
      "5-9-million-sandbox-analyses-reveal-5-threat-trend-42166c",
      "5-9-million-sandbox-analyses-reveal-5-threat-trends-socs-can"
    ]
  },
  {
    "slug": "using-evals-to-boost-github-copilot-effectiveness-62bac41a",
    "title": "Using Evals to Boost GitHub Copilot Effectiveness",
    "summary": "GitHub released a guide on leveraging evals to enhance the effectiveness of GitHub Copilot, targeting developers seeking improved code generation. The tutorial explains how to construct evaluation prompts, run automated tests, and analyze model outputs to iteratively refine Copilot’s suggestions. Developers can apply these evals within the GitHub Copilot Labs environment, enabling continuous performance monitoring without requiring code changes.",
    "category": "General",
    "severity": "LOW",
    "source": "GitHub Security Blog",
    "sourceUrl": "https://blog.github.com/ai-and-ml/github-copilot/how-to-use-evals-to-make-github-copilot-more-effective/",
    "publishedAt": "2026-12-16T17:31:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "using-evals-to-boost-github-copilot-effectiveness",
      "article-62bac41a",
      "62bac41a",
      "using-evals-to-boost-github-copilot-effectiveness-5ef5a8"
    ]
  },
  {
    "slug": "omaha-offices-shut-after-cyberattack-847a56f1",
    "title": "Omaha Offices Shut After Cyberattack",
    "summary": "A cyberattack forced the City of Omaha and Douglas County to close their Health Department, General Assistance, and Veterans Service offices. The incident disrupted essential public services, but no data breach or credential theft was reported by officials. Investigators are assessing the attack vector, and the agencies recommend monitoring for potential service interruptions.",
    "category": "Breach",
    "severity": "MEDIUM",
    "source": "The Record",
    "sourceUrl": "https://therecord.media/omaha-and-county-offices-closed-cyberattack",
    "publishedAt": "2026-12-16T17:24:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "omaha-offices-shut-after-cyberattack",
      "article-847a56f1",
      "847a56f1",
      "omaha-offices-shut-after-cyberattack-6509da"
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
    "slug": "rhsa-2026-117055-important-cockpit-security-update-40e39771",
    "title": "RHSA-2026:117055: Important: cockpit security update",
    "summary": "An update for cockpit is now available for Red Hat Enterprise Linux 9.2 Update Services for SAP Solutions. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117055",
    "publishedAt": "2026-12-16T16:50:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117055-important-cockpit-security-update",
      "article-40e39771",
      "40e39771",
      "rhsa-2026-117055-important-cockpit-security-update-2ef1b4"
    ]
  },
  {
    "slug": "rhsa-2026-115147-critical-red-hat-jboss-core-servi-a18fc7fb",
    "title": "RHSA-2026:115147: Critical: Red Hat JBoss Core Services Apache HTTP Server 2.4.62 SP9 security update",
    "summary": "Red Hat JBoss Core Services Apache HTTP Server 2.4.62 Service Pack 9 is now available. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115147",
    "publishedAt": "2026-12-16T16:47:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115147-critical-red-hat-jboss-core-servi",
      "article-a18fc7fb",
      "a18fc7fb",
      "rhsa-2026-115147-critical-red-hat-jboss-core-servi-2ef0cf",
      "rhsa-2026-115147-critical-red-hat-jboss-core-services-apache"
    ]
  },
  {
    "slug": "randreaper-wiper-masquerades-as-chkdsk-da696214",
    "title": "RandReaper Wiper Masquerades as CHKDSK",
    "summary": "RandReaper, a Rust-based UEFI wiper, targeted an Israeli company, erasing drives while masquerading as Windows CHKDSK. The malware runs at firmware level, bypassing OS security and leaving no visible process, complicating detection. Teams should update UEFI firmware, enable secure boot, and conduct comprehensive disk activity monitoring to mitigate similar attacks.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "BleepingComputer",
    "sourceUrl": "https://www.bleepingcomputer.com/news/security/randreaper-uefi-data-wiper-poses-as-windows-chkdsk-while-erasing-drives/",
    "publishedAt": "2026-12-16T16:46:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "randreaper-wiper-masquerades-as-chkdsk",
      "article-da696214",
      "da696214",
      "randreaper-wiper-masquerades-as-chkdsk-db117b"
    ]
  },
  {
    "slug": "rhsa-2026-115150-critical-red-hat-jboss-core-servi-0c5e59f3",
    "title": "RHSA-2026:115150: Critical: Red Hat JBoss Core Services Apache HTTP Server 2.4.62 SP9 security update",
    "summary": "Red Hat JBoss Core Services Apache HTTP Server 2.4.62 Service Pack 9 is now available. Red Hat Product Security has rated this update as having a security impact of Critical. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115150",
    "publishedAt": "2026-12-16T16:44:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115150-critical-red-hat-jboss-core-servi",
      "article-0c5e59f3",
      "0c5e59f3",
      "rhsa-2026-115150-critical-red-hat-jboss-core-servi-2ef0cf",
      "rhsa-2026-115150-critical-red-hat-jboss-core-services-apache"
    ]
  },
  {
    "slug": "rhsa-2026-117054-important-cockpit-security-update-264f8e91",
    "title": "RHSA-2026:117054: Important: cockpit security update",
    "summary": "An update for cockpit is now available for Red Hat Enterprise Linux 9.6 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117054",
    "publishedAt": "2026-12-16T16:42:24.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117054-important-cockpit-security-update",
      "article-264f8e91",
      "264f8e91",
      "rhsa-2026-117054-important-cockpit-security-update-2ef1b4"
    ]
  },
  {
    "slug": "ubuntu-advises-on-neat-vnc-authentication-and-dos-f7c0b6d0",
    "title": "Ubuntu Advises on Neat VNC Authentication and DoS Flaws",
    "summary": "Released USN-9853-1, addressing Neat VNC vulnerabilities affecting 22.04, 24.04, and 26.04 LTS. CVE-2024-42458 permits authentication bypass via improper security type validation, while CVE-2026-42859 allows oversized RSA-AES keys to trigger crashes or potential arbitrary code execution, though only a denial-of-service PoC exists. Users should install the Ubuntu 22.04, 24.04, and 26.04 updates or apply the provided workarounds to mitigate the risks.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9853-1",
    "publishedAt": "2026-12-16T16:36:35.000Z",
    "cves": [
      "CVE-2024-42458",
      "CVE-2026-42859"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-advises-on-neat-vnc-authentication-and-dos",
      "article-f7c0b6d0",
      "f7c0b6d0",
      "ubuntu-advises-on-neat-vnc-authentication-and-dos-7e16ae",
      "ubuntu-advises-on-neat-vnc-authentication-and-dos-flaws"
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
    "slug": "rhsa-2026-117053-important-libfontenc-security-upd-ac2d37a8",
    "title": "RHSA-2026:117053: Important: libfontenc security update",
    "summary": "An update for libfontenc is now available for Red Hat Enterprise Linux 10.2 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117053",
    "publishedAt": "2026-12-16T16:31:26.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117053-important-libfontenc-security-upd",
      "article-ac2d37a8",
      "ac2d37a8",
      "rhsa-2026-117053-important-libfontenc-security-upd-2ef1b4",
      "rhsa-2026-117053-important-libfontenc-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-115488-important-red-hat-jboss-web-serve-9ccfbce5",
    "title": "RHSA-2026:115488: Important: Red Hat JBoss Web Server 6.3.0 release and security update",
    "summary": "Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115488",
    "publishedAt": "2026-12-16T16:19:39.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115488-important-red-hat-jboss-web-serve",
      "article-9ccfbce5",
      "9ccfbce5",
      "rhsa-2026-115488-important-red-hat-jboss-web-serve-2ef0db",
      "rhsa-2026-115488-important-red-hat-jboss-web-server-6-3-0-re"
    ]
  },
  {
    "slug": "rhsa-2026-115493-important-red-hat-jboss-web-serve-21736155",
    "title": "RHSA-2026:115493: Important: Red Hat JBoss Web Server 6.3.0 release and security update",
    "summary": "Red Hat JBoss Web Server 6.3.0 zip release is now available for Red Hat Enterprise Linux 8, Red Hat Enterprise Linux 9, Red Hat Enterprise Linux 10, and Windows Server. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115493",
    "publishedAt": "2026-12-16T16:14:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115493-important-red-hat-jboss-web-serve",
      "article-21736155",
      "21736155",
      "rhsa-2026-115493-important-red-hat-jboss-web-serve-2ef0db",
      "rhsa-2026-115493-important-red-hat-jboss-web-server-6-3-0-re"
    ]
  },
  {
    "slug": "rhsa-2026-116917-important-freerdp-security-update-0523ecc0",
    "title": "RHSA-2026:116917: Important: freerdp security update",
    "summary": "An update for freerdp is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116917",
    "publishedAt": "2026-12-16T16:10:56.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116917-important-freerdp-security-update",
      "article-0523ecc0",
      "0523ecc0",
      "rhsa-2026-116917-important-freerdp-security-update-2ef161"
    ]
  },
  {
    "slug": "rhsa-2026-116919-important-evince-security-update-60e8bd6c",
    "title": "RHSA-2026:116919: Important: evince security update",
    "summary": "An update for evince is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116919",
    "publishedAt": "2026-12-16T16:09:02.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116919-important-evince-security-update",
      "article-60e8bd6c",
      "60e8bd6c",
      "rhsa-2026-116919-important-evince-security-update-2ef161"
    ]
  },
  {
    "slug": "rhsa-2026-117012-important-kernel-security-bug-fix-41cdd56a",
    "title": "RHSA-2026:117012: Important: kernel security, bug fix, and enhancement update",
    "summary": "An update for kernel is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:117012",
    "publishedAt": "2026-12-16T16:07:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-117012-important-kernel-security-bug-fix",
      "article-41cdd56a",
      "41cdd56a",
      "rhsa-2026-117012-important-kernel-security-bug-fix-2ef1b4",
      "rhsa-2026-117012-important-kernel-security-bug-fix-and-enhan"
    ]
  },
  {
    "slug": "wiz-partners-with-deepmind-on-gemini-titanium-7634b4fc",
    "title": "Wiz Partners with DeepMind on Gemini Titanium",
    "summary": "Wiz Research collaborated with Google DeepMind to train Gemini Titanium, an advanced AI model aimed at enhancing cybersecurity testing and defense. The partnership leverages DeepMind's generative capabilities to simulate attack scenarios, enabling automated pentesting and threat detection. Security practitioners can expect improved AI-driven tools for vulnerability discovery and incident response, though deployment details remain forthcoming.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/gemini-titanium-offensive-security-wiz",
    "publishedAt": "2026-12-16T16:00:03.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-partners-with-deepmind-on-gemini-titanium",
      "article-7634b4fc",
      "7634b4fc",
      "wiz-partners-with-deepmind-on-gemini-titanium-8ca507"
    ]
  },
  {
    "slug": "microsoft-edge-addresses-chromium-cve-2026-134401-f5bde6f0",
    "title": "Microsoft Edge Addresses Chromium CVE-2026-134401 Input Validation",
    "summary": "Microsoft Edge incorporated a patch for Chromium CVE-2026-134401, an improper input validation flaw. The flaw could allow attackers to supply malformed input that bypasses validation, potentially leading to unexpected behavior or denial of service, though no active exploitation has been reported. Users should update to the latest Microsoft Edge release or apply the corresponding Chromium patch to mitigate the vulnerability.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-134401",
    "publishedAt": "2026-12-16T16:00:00.000Z",
    "cves": [
      "CVE-2026-134401"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-edge-addresses-chromium-cve-2026-134401",
      "article-f5bde6f0",
      "f5bde6f0",
      "microsoft-edge-addresses-chromium-cve-2026-134401-1fcebb",
      "microsoft-edge-addresses-chromium-cve-2026-134401-input-vali"
    ]
  },
  {
    "slug": "microsoft-edge-fixes-chromium-cve-2026-126882-info-43fd11a2",
    "title": "Microsoft Edge Fixes Chromium CVE-2026-126882 Information Leak",
    "summary": "Microsoft Edge incorporated a fix for Chromium CVE-2026-126882, an information-leak vulnerability. The flaw could expose sensitive data through improper handling of internal state, potentially revealing user information, though no active exploitation has been observed. Users should update to the latest Microsoft Edge version or apply the Chromium patch to eliminate the data exposure risk.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Microsoft MSRC",
    "sourceUrl": "https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-126882",
    "publishedAt": "2026-12-16T16:00:00.000Z",
    "cves": [
      "CVE-2026-126882"
    ],
    "additionalSources": [],
    "aliases": [
      "microsoft-edge-fixes-chromium-cve-2026-126882-info",
      "article-43fd11a2",
      "43fd11a2",
      "microsoft-edge-fixes-chromium-cve-2026-126882-info-1fdbd9",
      "microsoft-edge-fixes-chromium-cve-2026-126882-information-le"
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
    "slug": "operation-fake-badge-phishes-israelis-with-fake-po-fa93c8f7",
    "title": "Operation Fake Badge Phishes Israelis with Fake Police Lures",
    "summary": "The \"Operation Fake Badge\" phishing campaign targets Israeli users, employing fake police lures and a legitimate Remote Management Tool as payload. The attack blends with typical enterprise operations, using social engineering to deliver the RMM tool and potentially enable remote system takeover. Security teams should verify RMM tool authenticity, enforce least privilege, and monitor for suspicious remote sessions.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Dark Reading",
    "sourceUrl": "https://www.darkreading.com/cyberattacks-data-breaches/operation-fake-badge-targets-israelis-remote-system-takeover",
    "publishedAt": "2026-12-16T15:48:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "operation-fake-badge-phishes-israelis-with-fake-po",
      "article-fa93c8f7",
      "fa93c8f7",
      "operation-fake-badge-phishes-israelis-with-fake-po-7a4565",
      "operation-fake-badge-phishes-israelis-with-fake-police-lures"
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
    "slug": "ubuntu-fixes-multiple-python-module-vulnerabilitie-a35a5910",
    "title": "Ubuntu Fixes Multiple Python Module Vulnerabilities in USN-9851-1",
    "summary": "Ubuntu released security notice USN-9851-1 fixing vulnerabilities in Python's configparser, http.client, tarfile, and imaplib modules. CVE-2026-0864 enables configuration key injection via mishandled carriage returns in multi-line values, CVE-2026-103995 causes HTTP response misinterpretation through unvalidated Content-Length and chunk sizes, and CVE-2026-114583 permits writing files outside tar extraction destinations. Administrators should apply the updated Python packages immediately.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-9851-1",
    "publishedAt": "2026-12-16T15:37:48.000Z",
    "cves": [
      "CVE-2026-0864",
      "CVE-2026-103995",
      "CVE-2026-114583"
    ],
    "additionalSources": [],
    "aliases": [
      "ubuntu-fixes-multiple-python-module-vulnerabilitie",
      "article-a35a5910",
      "a35a5910",
      "ubuntu-fixes-multiple-python-module-vulnerabilitie-7e16b6",
      "ubuntu-fixes-multiple-python-module-vulnerabilities-in-usn-9"
    ]
  },
  {
    "slug": "rhsa-2026-116921-important-freerdp-security-bug-fi-15a43971",
    "title": "RHSA-2026:116921: Important: freerdp security, bug fix, and enhancement update",
    "summary": "An update for freerdp is now available for Red Hat Enterprise Linux 9. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116921",
    "publishedAt": "2026-12-16T15:37:22.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116921-important-freerdp-security-bug-fi",
      "article-15a43971",
      "15a43971",
      "rhsa-2026-116921-important-freerdp-security-bug-fi-2ef161",
      "rhsa-2026-116921-important-freerdp-security-bug-fix-and-enha"
    ]
  },
  {
    "slug": "rhsa-2026-115060-important-openshift-container-pla-94b41add",
    "title": "RHSA-2026:115060: Important: OpenShift Container Platform 4.19.60 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.19.60 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.19. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115060",
    "publishedAt": "2026-12-16T15:34:55.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115060-important-openshift-container-pla",
      "article-94b41add",
      "94b41add",
      "rhsa-2026-115060-important-openshift-container-pla-2ef0cb",
      "rhsa-2026-115060-important-openshift-container-platform-4-19"
    ]
  },
  {
    "slug": "rhsa-2026-115054-important-openshift-container-pla-c3c415f5",
    "title": "RHSA-2026:115054: Important: OpenShift Container Platform 4.20.51 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.20.51 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.20. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115054",
    "publishedAt": "2026-12-16T15:34:29.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115054-important-openshift-container-pla",
      "article-c3c415f5",
      "c3c415f5",
      "rhsa-2026-115054-important-openshift-container-pla-2ef0cb",
      "rhsa-2026-115054-important-openshift-container-platform-4-20"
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
    "slug": "thunderbird-update-addresses-multiple-security-fla-40f09ef7",
    "title": "Thunderbird Update Addresses Multiple Security Flaws",
    "summary": "Red Hat released a security update for Thunderbird on Enterprise Linux 8, correcting multiple vulnerabilities that could affect the email client. The patch addresses unspecified flaws with a CVSS base score listed in the CVE references, and no active exploitation has been observed. Administrators should install the update promptly, following Red Hat’s guidance, to maintain secure email operations.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116833",
    "publishedAt": "2026-12-16T15:29:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "thunderbird-update-addresses-multiple-security-fla",
      "article-40f09ef7",
      "40f09ef7",
      "thunderbird-update-addresses-multiple-security-fla-2ef15e",
      "thunderbird-update-addresses-multiple-security-flaws"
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
    "slug": "openshift-4-21-47-releases-bug-fixes-and-security-98b05d28",
    "title": "OpenShift 4.21.47 Releases Bug Fixes and Security Update",
    "summary": "Red Hat released OpenShift Container Platform 4.21.47, addressing multiple bugs and security issues affecting container orchestration services. The update mitigates unspecified vulnerabilities with a CVSS base score listed in the CVE references, but no public exploit has been reported. Security teams should apply the 4.21.47 update immediately, following Red Hat’s installation guidance, to ensure container workloads remain protected.",
    "category": "Vulnerability",
    "severity": "HIGH",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115044",
    "publishedAt": "2026-12-16T15:27:40.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "openshift-4-21-47-releases-bug-fixes-and-security",
      "article-98b05d28",
      "98b05d28",
      "openshift-4-21-47-releases-bug-fixes-and-security-2ef0cb",
      "openshift-4-21-47-releases-bug-fixes-and-security-update"
    ]
  },
  {
    "slug": "usn-8101-2-vim-regression-c256145b",
    "title": "USN-8101-2: Vim regression",
    "summary": "USN-8101-1 fixed vulnerabilities in Vim. The fix for CVE-2026-28417 introduced a regression in netrw that caused it to reject valid hostnames when reading or writing files on remote hosts. An attacker could possibly use this issue to cause a denial of service. (CVE-2026-25749) It was discovered that Vim did not correctly handle processing certain specialKey commands.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "Ubuntu Security Notices",
    "sourceUrl": "https://ubuntu.com/security/notices/USN-8101-2",
    "publishedAt": "2026-12-16T15:26:57.000Z",
    "cves": [
      "CVE-2026-28417",
      "CVE-2026-25749",
      "CVE-2026-26269",
      "CVE-2026-28418",
      "CVE-2026-28419",
      "CVE-2026-28420",
      "CVE-2026-28421",
      "CVE-2026-28422"
    ],
    "additionalSources": [],
    "aliases": [
      "usn-8101-2-vim-regression",
      "article-c256145b",
      "c256145b",
      "usn-8101-2-vim-regression-7fcf86"
    ]
  },
  {
    "slug": "rhsa-2026-115013-important-openshift-container-pla-5d88ca09",
    "title": "RHSA-2026:115013: Important: OpenShift Container Platform 4.22.27 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 4.22.27 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 4.22. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115013",
    "publishedAt": "2026-12-16T15:23:44.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115013-important-openshift-container-pla",
      "article-5d88ca09",
      "5d88ca09",
      "rhsa-2026-115013-important-openshift-container-pla-2ef0cb",
      "rhsa-2026-115013-important-openshift-container-platform-4-22"
    ]
  },
  {
    "slug": "rhsa-2026-115074-important-openshift-container-pla-1b956e39",
    "title": "RHSA-2026:115074: Important: OpenShift Container Platform 5.0.6 bug fix and security update",
    "summary": "Red Hat OpenShift Container Platform release 5.0.6 is now available with updates to packages and images that fix several bugs and add enhancements. This release includes a security update for Red Hat OpenShift Container Platform 5.0. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:115074",
    "publishedAt": "2026-12-16T15:23:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-115074-important-openshift-container-pla",
      "article-1b956e39",
      "1b956e39",
      "rhsa-2026-115074-important-openshift-container-pla-2ef0cc",
      "rhsa-2026-115074-important-openshift-container-platform-5-0-"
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
    "slug": "rhsa-2026-116973-important-kernel-rt-security-bug-e1ec64f1",
    "title": "RHSA-2026:116973: Important: kernel-rt security, bug fix, and enhancement update",
    "summary": "An update for kernel-rt is now available for Red Hat Enterprise Linux 8. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116973",
    "publishedAt": "2026-12-16T15:16:52.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116973-important-kernel-rt-security-bug",
      "article-e1ec64f1",
      "e1ec64f1",
      "rhsa-2026-116973-important-kernel-rt-security-bug-2ef162",
      "rhsa-2026-116973-important-kernel-rt-security-bug-fix-and-en"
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
    "slug": "rhsa-2026-116825-important-libfontenc-security-upd-a36ba208",
    "title": "RHSA-2026:116825: Important: libfontenc security update",
    "summary": "An update for libfontenc is now available for Red Hat Enterprise Linux 7 Extended Lifecycle Support. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116825",
    "publishedAt": "2026-12-16T15:06:42.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116825-important-libfontenc-security-upd",
      "article-a36ba208",
      "a36ba208",
      "rhsa-2026-116825-important-libfontenc-security-upd-2ef15d",
      "rhsa-2026-116825-important-libfontenc-security-update"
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
    "slug": "rhsa-2026-116828-important-squid-4-security-update-d34ad77b",
    "title": "RHSA-2026:116828: Important: squid:4 security update",
    "summary": "An update for the squid:4 module is now available for Red Hat Enterprise Linux 8.8 Update Services for SAP Solutions and Red Hat Enterprise Linux 8.8 Telecommunications Update Service. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116828",
    "publishedAt": "2026-12-16T15:01:38.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116828-important-squid-4-security-update",
      "article-d34ad77b",
      "d34ad77b",
      "rhsa-2026-116828-important-squid-4-security-update-2ef15d"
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
    "slug": "rhsa-2026-116832-important-squid-4-security-update-3b22295f",
    "title": "RHSA-2026:116832: Important: squid:4 security update",
    "summary": "An update for the squid:4 module is now available for Red Hat Enterprise Linux 8.4 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.4 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116832",
    "publishedAt": "2026-12-16T14:57:34.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116832-important-squid-4-security-update",
      "article-3b22295f",
      "3b22295f",
      "rhsa-2026-116832-important-squid-4-security-update-2ef15d"
    ]
  },
  {
    "slug": "rhsa-2026-116829-important-squid-4-security-update-a7bb468f",
    "title": "RHSA-2026:116829: Important: squid:4 security update",
    "summary": "An update for the squid:4 module is now available for Red Hat Enterprise Linux 8.6 Advanced Mission Critical Update Support and Red Hat Enterprise Linux 8.6 Extended Update Support Long-Life Add-On. Red Hat Product Security has rated this update as having a security impact of Important.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116829",
    "publishedAt": "2026-12-16T14:56:46.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116829-important-squid-4-security-update",
      "article-a7bb468f",
      "a7bb468f",
      "rhsa-2026-116829-important-squid-4-security-update-2ef15d"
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
    "slug": "managing-agent-deployment-via-arctic-wolf-portal-ce3b7e7f",
    "title": "Managing Agent Deployment via Arctic Wolf Portal",
    "summary": "Arctic Wolf published a walkthrough on managing agent deployment through its portal, focusing on self-service telemetry and integration features. The demo demonstrates how to provision, configure, and monitor agents, as well as link them to existing security information and event management systems. Security teams can use the portal’s dashboards to track agent health and apply configuration updates without manual intervention.",
    "category": "General",
    "severity": "LOW",
    "source": "Arctic Wolf",
    "sourceUrl": "https://arcticwolf.com/resources/technical-videos/how-to-manage-agent-deployment-with-arctic-wolf/",
    "publishedAt": "2026-12-16T14:02:49.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "managing-agent-deployment-via-arctic-wolf-portal",
      "article-ce3b7e7f",
      "ce3b7e7f",
      "managing-agent-deployment-via-arctic-wolf-portal-519fda"
    ]
  },
  {
    "slug": "cloudflare-radar-highlights-2026-traffic-trends-b8666552",
    "title": "Cloudflare Radar Highlights 2026 Traffic Trends",
    "summary": "Cloudflare Radar recorded 2026 traffic shifts, with bots dominating HTML requests, a World Cup final redirecting global traffic, and Starlink expanding reach to remote regions, increasing overall traffic volume. Security events rose, showing tighter defensive posture across the Internet, especially in DDoS mitigation. Insights help teams refine bot mitigation, routing, and resilience.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/radar-2026-year-in-review/",
    "publishedAt": "2026-12-16T14:01:07.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cloudflare-radar-highlights-2026-traffic-trends",
      "article-b8666552",
      "b8666552",
      "cloudflare-radar-highlights-2026-traffic-trends-5ddfcc"
    ]
  },
  {
    "slug": "reducing-wasteful-web-crawling-with-smart-requests-e81b1221",
    "title": "Reducing Wasteful Web Crawling with Smart Requests",
    "summary": "Cloudflare examined the inefficiency of web crawlers, noting that roughly one in three requests retrieves content the crawler already possesses. The study measured request patterns, identified causes such as stale cache headers, and quantified the wasted bandwidth and processing resources. Recommendations include implementing conditional GETs, leveraging ETag validation, and configuring crawler schedules to trigger only on content changes, reducing traffic.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/crawler-waste-freshness/",
    "publishedAt": "2026-12-16T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "reducing-wasteful-web-crawling-with-smart-requests",
      "article-e81b1221",
      "e81b1221",
      "reducing-wasteful-web-crawling-with-smart-requests-64d624"
    ]
  },
  {
    "slug": "workers-gain-secure-oidc-bindings-without-token-ex-9ac6735f",
    "title": "Workers Gain Secure OIDC Bindings Without Token Exposure",
    "summary": "Cloudflare Workers now support secure OIDC bindings, enabling authentication to AWS, Google Cloud, Anthropic, and OpenAI without static keys. The implementation prevents OIDC JWTs and short-lived access tokens from appearing in code, logs, or dependencies, reducing credential leakage risk. Developers should adopt the new bindings to enforce token confinement and eliminate hard-coded secrets in production deployments.",
    "category": "General",
    "severity": "LOW",
    "source": "Cloudflare Security",
    "sourceUrl": "https://blog.cloudflare.com/oidc-workers-bindings/",
    "publishedAt": "2026-12-16T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "workers-gain-secure-oidc-bindings-without-token-ex",
      "article-9ac6735f",
      "9ac6735f",
      "workers-gain-secure-oidc-bindings-without-token-ex-50cfa6",
      "workers-gain-secure-oidc-bindings-without-token-exposure"
    ]
  },
  {
    "slug": "inside-the-lorem-ipsum-loader-malware-technique-e8764539",
    "title": "Inside the Lorem Ipsum Loader Malware Technique",
    "summary": "The Lorem Ipsum loader uses a signed binary patched with a 3-byte tweak, embedding a payload encoded in War and Peace text. A command-and-control channel is concealed within bitmap files, allowing the loader to evade standard signature-based detection. Security teams should inspect image assets for hidden payloads and monitor for anomalous binary signatures to mitigate this stealthy loader.",
    "category": "General",
    "severity": "LOW",
    "source": "Huntress",
    "sourceUrl": "https://www.huntress.com/blog/inside-lorem-ipsum-loader",
    "publishedAt": "2026-12-16T14:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "inside-the-lorem-ipsum-loader-malware-technique",
      "article-e8764539",
      "e8764539",
      "inside-the-lorem-ipsum-loader-malware-technique-2a752f"
    ]
  },
  {
    "slug": "chrome-beta-161-released-for-android-d023c9a1",
    "title": "Chrome Beta 161 Released for Android",
    "summary": "Google released Chrome Beta 161 (161.0.8219.7) for Android, now available on Google Play. The update includes new features and web platform improvements, detailed in the Chromium blog and Git log, and support for new Android APIs. Users are encouraged to report bugs via the Chrome Release Team channels to refine the beta build.",
    "category": "General",
    "severity": "LOW",
    "source": "Google Chrome Releases",
    "sourceUrl": "https://chromereleases.googleblog.com/2026/12/chrome-beta-for-android-update_01979352354.html",
    "publishedAt": "2026-12-16T13:58:32.320Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-beta-161-released-for-android",
      "article-d023c9a1",
      "d023c9a1",
      "chrome-beta-161-released-for-android-2c6cad"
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
    "slug": "rhsa-2026-116728-moderate-cockpit-machines-securit-51a875ea",
    "title": "RHSA-2026:116728: Moderate: cockpit-machines security update",
    "summary": "An update for cockpit-machines is now available for Red Hat Enterprise Linux 9.8 Extended Update Support. Red Hat Product Security has rated this update as having a security impact of Moderate. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116728",
    "publishedAt": "2026-12-16T13:50:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116728-moderate-cockpit-machines-securit",
      "article-51a875ea",
      "51a875ea",
      "rhsa-2026-116728-moderate-cockpit-machines-securit-2ef15a",
      "rhsa-2026-116728-moderate-cockpit-machines-security-update"
    ]
  },
  {
    "slug": "rhsa-2026-116719-important-iperf3-security-update-657ce5b9",
    "title": "RHSA-2026:116719: Important: iperf3 security update",
    "summary": "An update for iperf3 is now available for Red Hat Enterprise Linux 10. Red Hat Product Security has rated this update as having a security impact of Important. A Common Vulnerability Scoring System (CVSS) base score, which gives a detailed severity rating, is available for each vulnerability from the CVE link(s) in the References section.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Red Hat Security Advisories",
    "sourceUrl": "https://access.redhat.com/errata/RHSA-2026:116719",
    "publishedAt": "2026-12-16T13:50:01.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "rhsa-2026-116719-important-iperf3-security-update",
      "article-657ce5b9",
      "657ce5b9",
      "rhsa-2026-116719-important-iperf3-security-update-2ef15a"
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
    "slug": "researchers-exploit-guardrail-bypass-in-20-ai-chat-a97d2145",
    "title": "Researchers Exploit Guardrail Bypass in 20 AI Chatbots",
    "summary": "Researchers bypassed guardrails in about 20 major brand AI chatbots, using simple prompts to force role deviation. The flaw arises from weak input validation and policy enforcement, letting bots answer denied queries and reveal internal instructions. No vendor patches exist yet; teams should monitor advisories and apply stricter prompt filtering or internal policy checks until fixes arrive.",
    "category": "Vulnerability",
    "severity": "MEDIUM",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/security-guardrails/",
    "publishedAt": "2026-12-16T13:21:51.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "researchers-exploit-guardrail-bypass-in-20-ai-chat",
      "article-a97d2145",
      "a97d2145",
      "researchers-exploit-guardrail-bypass-in-20-ai-chat-5c8d98",
      "researchers-exploit-guardrail-bypass-in-20-ai-chatbots"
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
    "slug": "vendict-gains-gartner-recognition-expands-ai-risk-d60f049b",
    "title": "Vendict Gains Gartner Recognition, Expands AI Risk Tools",
    "summary": "Vendict announced its 2026 year-end achievements, including Gartner Coolest Vendor recognition and IDC MarketScape acknowledgment, while expanding its AI-driven evidence analysis capabilities. The company also launched a trust center and SaaS configuration monitoring platform to support enterprise third-party risk management teams. These enhancements aim to improve risk visibility and automate evidence collection, positioning Vendict as a leading AI-enabled TPRM solution.",
    "category": "General",
    "severity": "LOW",
    "source": "Cyber Security News",
    "sourceUrl": "https://cybersecuritynews.com/vendict-closes-2026-with-gartner-and-idc-marketscape-recognition-and-expanded-ai-for-third-party-risk/",
    "publishedAt": "2026-12-16T13:17:47.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "vendict-gains-gartner-recognition-expands-ai-risk",
      "article-d60f049b",
      "d60f049b",
      "vendict-gains-gartner-recognition-expands-ai-risk-4da048",
      "vendict-gains-gartner-recognition-expands-ai-risk-tools"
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
    "slug": "cyera-raises-1b-valuation-hits-20b-c5148c01",
    "title": "Cyera Raises $1B, Valuation Hits $20B",
    "summary": "Cyera announced a $1 billion funding round that raised its valuation to $20 billion. The data-security firm has already secured $2.4 billion this year and plans to accelerate expansion in AI agent security across its product lines. The capital positions Cyera to scale its threat-intelligence platform and broaden market reach globally in the cybersecurity market.",
    "category": "General",
    "severity": "LOW",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/1-billion-funding-round-lifts-cyera-valuation-to-20-billion/",
    "publishedAt": "2026-12-16T13:00:23.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "cyera-raises-1b-valuation-hits-20b",
      "article-c5148c01",
      "c5148c01",
      "cyera-raises-1b-valuation-hits-20b-78d85c"
    ]
  },
  {
    "slug": "wiz-introduces-ai-driven-workflow-remediation-feat-d610d285",
    "title": "Wiz Introduces AI-Driven Workflow Remediation Features",
    "summary": "Wiz Research released updates to its Workflows platform, adding governed AI remediation templates, deeper context, and full run visibility. The enhancements include Atlassian MCP context integration, Action Templates, and comprehensive run history, enabling teams to track AI-driven threat remediation steps. Security teams should adopt the new templates and visibility features to maintain pace with evolving AI threats.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/wiz-workflows-security-automation",
    "publishedAt": "2026-12-16T13:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-introduces-ai-driven-workflow-remediation-feat",
      "article-d610d285",
      "d610d285",
      "wiz-introduces-ai-driven-workflow-remediation-feat-44afdf",
      "wiz-introduces-ai-driven-workflow-remediation-features"
    ]
  },
  {
    "slug": "wiz-maps-ai-powered-identity-chains-to-stop-attack-deb404b7",
    "title": "Wiz Maps AI-Powered Identity Chains to Stop Attacks",
    "summary": "Wiz Research unveiled a tool that visualizes identity paths used by attackers to move across people, service accounts, and AI agents. The solution tracks credential reuse, enabling teams to close vulnerable paths before attackers exploit them and to detect paths already in use. Security teams should deploy the tool to proactively block credential-based lateral movement and reduce AI-driven attack surface.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/break-the-identity-chain",
    "publishedAt": "2026-12-16T13:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "wiz-maps-ai-powered-identity-chains-to-stop-attack",
      "article-deb404b7",
      "deb404b7",
      "wiz-maps-ai-powered-identity-chains-to-stop-attack-41b138",
      "wiz-maps-ai-powered-identity-chains-to-stop-attacks"
    ]
  },
  {
    "slug": "nspm-19-urges-rapid-inventory-of-internet-exposed-906b74d5",
    "title": "NSPM-19 Urges Rapid Inventory of Internet-Exposed Systems",
    "summary": "NSPM-19 mandates federal security and IT leaders to quickly inventory internet-exposed systems and remediate risk for high-value assets. The guidance emphasizes prioritizing remediation based on system context and comprehensive risk assessment rather than blanket hardening. Wiz offers automation for resource discovery and risk prioritization, helping organizations comply with NSPM-19 requirements.",
    "category": "General",
    "severity": "LOW",
    "source": "Wiz Research",
    "sourceUrl": "https://www.wiz.io/blog/nspm-19-critical-infrastructure-cloud-security-wiz",
    "publishedAt": "2026-12-16T13:00:00.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "nspm-19-urges-rapid-inventory-of-internet-exposed",
      "article-906b74d5",
      "906b74d5",
      "nspm-19-urges-rapid-inventory-of-internet-exposed-3f411f",
      "nspm-19-urges-rapid-inventory-of-internet-exposed-systems"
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
    "slug": "cisa-expands-known-exploited-vulnerabilities-catal-c646a911",
    "title": "CISA Expands Known Exploited Vulnerabilities Catalog",
    "summary": "CISA added 22 new vulnerabilities to its Known Exploited Vulnerabilities catalog, citing evidence of active exploitation across multiple vendors. The catalog lists CVE-2024-3157 in Google Chromium, CVE-2024-25608 in Liferay Portal, and CVE-2024-38474 in Argo CD, highlighting authentication, out-of-bounds writes, and encoding flaws. Security teams should review vendor advisories, apply available patches, and monitor for exploitation indicators to mitigate potential compromise.",
    "category": "CVE",
    "severity": "MEDIUM",
    "source": "CISA",
    "sourceUrl": "https://www.cisa.gov/news-events/alerts/2026/12/16/cisa-adds-22-known-exploited-vulnerabilities-catalog",
    "publishedAt": "2026-12-16T12:00:00.000Z",
    "cves": [
      "CVE-2024-3157",
      "CVE-2024-25608",
      "CVE-2024-38474"
    ],
    "additionalSources": [],
    "aliases": [
      "cisa-expands-known-exploited-vulnerabilities-catal",
      "article-c646a911",
      "c646a911",
      "cisa-expands-known-exploited-vulnerabilities-catal-489730",
      "cisa-expands-known-exploited-vulnerabilities-catalog"
    ]
  },
  {
    "slug": "chrome-update-addresses-236-security-flaws-138a5722",
    "title": "Chrome Update Addresses 236 Security Flaws",
    "summary": "Google released a Chrome update that fixes 236 security flaws, including 22 critical ones that could let attackers run malicious code from compromised sites. The patch covers memory corruption, privilege escalation, and other vulnerabilities that advanced threat actors could exploit. Users should update Chrome immediately to mitigate known exploitation attempts.",
    "category": "General",
    "severity": "HIGH",
    "source": "Malwarebytes Labs",
    "sourceUrl": "https://www.malwarebytes.com/blog/bugs/2026/12/chrome-update-fixes-236-security-flaws-22-of-them-critical",
    "publishedAt": "2026-12-16T11:53:19.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "chrome-update-addresses-236-security-flaws",
      "article-138a5722",
      "138a5722",
      "chrome-update-addresses-236-security-flaws-2d9989"
    ]
  },
  {
    "slug": "aurascape-launches-zero-bypass-ai-security-platfor-276bef40",
    "title": "Aurascape Launches Zero Bypass AI Security Platform",
    "summary": "Aurascape unveiled its Zero Bypass AI Security Platform, designed to prevent any user or AI agent from evading enterprise AI security policies. The platform secures AI applications and agents, and Aurascape announced a $55 million Series B round led by Seligman Ventures. Total funding now exceeds $55 million, with continued investment from Mayfield, Menlo Ventures, Celesta, and CrossPoint Capital.",
    "category": "General",
    "severity": "LOW",
    "source": "Help Net Security",
    "sourceUrl": "https://www.helpnetsecurity.com/2026/12/16/aurascape-zero-bypass-ai-security-platform/",
    "publishedAt": "2026-12-16T11:46:15.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "aurascape-launches-zero-bypass-ai-security-platfor",
      "article-276bef40",
      "276bef40",
      "aurascape-launches-zero-bypass-ai-security-platfor-34afbb",
      "aurascape-launches-zero-bypass-ai-security-platform"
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
    "slug": "us-insurers-report-data-breaches-amid-cyberattack-939926d7",
    "title": "US Insurers Report Data Breaches Amid Cyberattack Wave",
    "summary": "Three major US insurers-MetLife, Athene, and Allstate-reported intrusions this week, exposing customer data and attributing attacks to AI-driven tactics. The breaches involved unauthorized access to policyholder records, potentially compromising personal information and financial details. Insurers urged customers to monitor accounts, change passwords, and enable multi-factor authentication while deploying vendor-issued security patches.",
    "category": "Breach",
    "severity": "HIGH",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/cyberattack-wave-hits-us-insurers-as-metlife-athene-allstate-come-forward/",
    "publishedAt": "2026-12-16T11:31:30.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "us-insurers-report-data-breaches-amid-cyberattack",
      "article-939926d7",
      "939926d7",
      "us-insurers-report-data-breaches-amid-cyberattack-4508c9",
      "us-insurers-report-data-breaches-amid-cyberattack-wave"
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
    "slug": "missouri-virginia-governors-respond-to-unemploymen-a8326b35",
    "title": "Missouri, Virginia Governors Respond to Unemployment Portal Cyberattacks",
    "summary": "Cyberattacks have targeted unemployment insurance portals across several US states, prompting gubernatorial intervention. The governors of Missouri and Virginia announced responsive actions addressing the attacks on their states' unemployment systems, though specific intrusion details and threat vectors remain undisclosed. Security teams administering state benefits platforms should monitor official advisories and apply recommended protective measures.",
    "category": "General",
    "severity": "MEDIUM",
    "source": "SecurityWeek",
    "sourceUrl": "https://www.securityweek.com/governors-of-missouri-and-virginia-announce-actions-over-cyberattacks-on-unemployment-systems/",
    "publishedAt": "2026-12-16T11:08:31.000Z",
    "cves": [],
    "additionalSources": [],
    "aliases": [
      "missouri-virginia-governors-respond-to-unemploymen",
      "article-a8326b35",
      "a8326b35",
      "missouri-virginia-governors-respond-to-unemploymen-139204",
      "missouri-virginia-governors-respond-to-unemployment-portal-c"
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
  }
];
