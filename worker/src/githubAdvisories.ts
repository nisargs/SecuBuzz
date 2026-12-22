export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-150361",
    "cveID": "CVE-2026-150361",
    "slug": "cve-2026-150361",
    "vendor": "Pip",
    "product": "zeep",
    "name": "zeep: XML Signature Wrapping in WS-Security signature verification",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-347",
    "ransomware": false,
    "description": "zeep's WS-Security signature verification (zeep.wsse.signature.Signature, MemorySignature, BinarySignature and verify_envelope()) is vulnerable to XML Signature Wrapping (XSW). Verification checked that the signature was cryptographically valid for the elements it referenced, but not that those elements were the ones the application processes.",
    "requiredAction": "Upgrade zeep to version 5.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-26xg-pprf-xrpv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150361"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145164",
    "cveID": "CVE-2026-145164",
    "slug": "cve-2026-145164",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Nested feed items multiply media objects in getFeed()",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "Applications that read RSS or Atom feeds from untrusted input with domutils' getFeed(), including through htmlparser2's parseFeed(), are affected. getFeed() collected item and entry elements at any depth, and the media elements at any depth below each of them.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-67qx-9g9r-35qr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145164"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129313",
    "cveID": "CVE-2026-129313",
    "slug": "cve-2026-129313",
    "vendor": "npm",
    "product": "@enclave-vm/core",
    "name": "@enclave-vm/core: Sidecar policy allowComposites: false can be bypassed",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-693",
    "ransomware": false,
    "description": "With the reference sidecar enabled and allowComposites: false (the default at STRICT and SECURE), a script could still make the host resolve a composite of stored references. The policy was applied where a composite is built by the + operator, not where it is resolved.",
    "requiredAction": "Upgrade @enclave-vm/core to version 2.19.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5hp9-7522-fv96"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129313"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145156",
    "cveID": "CVE-2026-145156",
    "slug": "cve-2026-145156",
    "vendor": "npm",
    "product": "sanitize-html",
    "name": "sanitize-html: SMIL attributeName extra-colon bypass (e.g. \"xlink:href:x\") allows javascript: URI injection (XSS); incomplete fix of GHSA-374f-7chj-9948",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "sanitize-html 2.18.0 and 2.18.1 (latest) still let a SMIL <animate> or <set> element animate a link's xlink:href to a javascript: URL when attributeName has an extra colon, for example attributeName=\"xlink:href:x\".",
    "requiredAction": "Upgrade sanitize-html to version 2.18.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8g6g-w2rq-xcmc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145156"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102648",
    "cveID": "CVE-2026-102648",
    "slug": "cve-2026-102648",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.opendj:opendj-dsml-servlet",
    "name": "OpenDJ isInternalAddress IPv6 Transition Address Bypass",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-184",
    "ransomware": false,
    "description": "The DSMLv2 gateway (opendj-dsml-servlet) can fetch xsd:anyURI values server-side. Since 5.1.2 this feature is disabled by default, and when it is enabled the gateway refuses URIs whose host resolves to a loopback, link-local, private or reserved address (GHSA-68r5-9hpg-7qw9). That check is incomplete: some IPv6 address forms that carry an IPv4 address inside them are not recognized as internal.",
    "requiredAction": "Upgrade org.openidentityplatform.opendj:opendj-dsml-servlet to version 5.2.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-97x5-8pm7-xfp7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102648"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102689",
    "cveID": "CVE-2026-102689",
    "slug": "cve-2026-102689",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-shared",
    "name": "OpenAM: Stored/pre-auth SSRF bypass via IPv6 transition addresses (NAT64/6to4/Teredo)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "OpenAM 16.1.2 added a URL validator that is meant to stop server-side request forgery (SSRF) through URLs that OpenAM fetches on a client's behalf: the sector_identifier_uri supplied during OpenID Connect dynamic client registration (CVE-2026-63467) and the callback URL registered through the entitlement listener REST endpoint (CVE-2026-63484). The address check in that validator is incomplete.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-shared to version 16.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xq25-2x9w-94w9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102689"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104878",
    "cveID": "CVE-2026-104878",
    "slug": "cve-2026-104878",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-federation-library",
    "name": "OpenAM: unauthenticated federation-management operations via Liberty ID-FF endpoints",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "OpenAM's legacy Liberty ID-FF (Liberty Alliance 1.x) federation endpoints — the SOAP receiver and the HTTP-Redirect binding servlets — accept federation-management requests without authenticating the caller.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-federation-library to version 16.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qcqm-7432-wg7r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104878"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104197",
    "cveID": "CVE-2026-104197",
    "slug": "cve-2026-104197",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-entitlements",
    "name": "OpenAM: arbitrary class loading and instantiation via the entitlement applications REST endpoint",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-470",
    "ransomware": false,
    "description": "The entitlement applications (policy set) REST endpoint under /json/{realm}/applications lets the caller configure several extension points of a policy set by Java class name.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-entitlements to version 16.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6jpj-522x-53vv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104197"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-86600",
    "cveID": "CVE-2026-86600",
    "slug": "cve-2026-86600",
    "vendor": "npm",
    "product": "snowflake-sdk",
    "name": "Snowflake drivers: Workload identity attestation generated before login host validation",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-441",
    "ransomware": false,
    "description": "In affected Snowflake drivers, WORKLOAD_IDENTITY authentication requests a cloud workload-identity token and attaches it to the login request without verifying that the configured host is a Snowflake endpoint. An attacker who can modify the connection configuration can cause the driver to mint a fresh attestation and send it to a host they control.",
    "requiredAction": "Upgrade snowflake-sdk to version 3.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q57w-g8rw-8595"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86600"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-149154",
    "cveID": "CVE-2026-149154",
    "slug": "cve-2026-149154",
    "vendor": "Go",
    "product": "netbird · netbirdio",
    "name": "NetBird: Arbitrary Root File Read via Unauthenticated NetBird Daemon Socket",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.5,
    "severity": "Medium",
    "cwe": "CWE-73",
    "ransomware": false,
    "description": "Any unprivileged local user can make the NetBird daemon read arbitrary files as root. The daemon socket at /var/run/netbird.sock accepts unauthenticated local requests. By setting an arbitrary path through RegisterUILog and then requesting a debug bundle, an attacker can cause the root-privileged daemon to include that file in the bundle and upload it to an attacker-controlled loopback endpoint.",
    "requiredAction": "Upgrade netbird · netbirdio to version 0.76.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-28q5-j9qm-gx35"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149154"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77565",
    "cveID": "CVE-2026-77565",
    "slug": "cve-2026-77565",
    "vendor": "Go",
    "product": "devguard · l3montree-dev",
    "name": "DevGuard may allow adding arbitrary users to an organization without their consent",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 2.1,
    "severity": "Low",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "The organization “change role” endpoint grants a role to any user ID passed in the URL path without verifying that the user was ever invited to, or is already a member of, the organization: OrgController.ChangeRole (controllers/org_controller.go:282-316) immediately revokes and (re)grants the role for the supplied userID. It never checks for an existing invitation or membership.",
    "requiredAction": "Upgrade devguard · l3montree-dev to version 1.9.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m62h-gqp7-9jrw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77565"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102343",
    "cveID": "CVE-2026-102343",
    "slug": "cve-2026-102343",
    "vendor": "npm",
    "product": "chrome-devtools-axi",
    "name": "chrome-devtools-axi: DNS rebinding against the unauthenticated local bridge yields full control of the user's Chrome session via arbitrary CDP commands",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.3,
    "severity": "High",
    "cwe": "CWE-290",
    "ransomware": false,
    "description": "chrome-devtools-axi runs a long-lived local \"bridge\" HTTP server (default that proxies requests straight into chrome-devtools-mcp, which drives a real Chrome instance over the Chrome DevTools Protocol (CDP).",
    "requiredAction": "Upgrade chrome-devtools-axi to version 0.1.27 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x439-jhfh-v9x2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102343"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-102288",
    "cveID": "CVE-2026-102288",
    "slug": "cve-2026-102288",
    "vendor": "Rust (Cargo)",
    "product": "crw-server",
    "name": "fastCRW: Admin and metrics routes are not covered by API key authentication, and CORS defaults to permissive",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.3,
    "severity": "High",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "In crw-server before 0.26.1 the API key authentication layer was applied only to the API router. Three operational routes were mounted on the base router and therefore sat outside that boundary: - POST /admin/breakers/reset - GET /metrics - GET /metrics/renderer-breakers On a deployment that had API keys configured, these three routes were still reachable with no credential.",
    "requiredAction": "Upgrade crw-server to version 0.26.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qq8c-fch4-cxq7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-102288"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-97386",
    "cveID": "CVE-2026-97386",
    "slug": "cve-2026-97386",
    "vendor": "Pip",
    "product": "AbstractIntegratedModule",
    "name": "AbstractIntegratedModule: Pickle loads Security Vulnerability in the P2P Layer",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 9.2,
    "severity": "Critical",
    "cwe": "CWE-502",
    "ransomware": false,
    "description": "- Vulnerabilities and Impacts AbstractIntegratedModule has a Vulnerability in its P2P Layer using Socket based comms, The Vulnerability includes: - Vulnerability — pickle.loads() before signature verification (line 6797) CONFIRMED.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cj6c-8r52-wgg4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-97386"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-97385",
    "cveID": "CVE-2026-97385",
    "slug": "cve-2026-97385",
    "vendor": "Pip",
    "product": "AbstractIntegratedModule",
    "name": "AbstractIntegratedModule: Any IPs Allowed in specific edge Case Security Vulnerability in the P2P Layer",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "- Vulnerabilities and Impacts AbstractIntegratedModule has a Vulnerability in its P2P Layer using Socket based comms, The Vulnerability includes: ✅ Vulnerability — allowed_ips empty = allow all (line 5714) CONFIRMED.",
    "requiredAction": "Upgrade AbstractIntegratedModule to version 0.8.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-38q3-4r84-crr8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-97385"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-97384",
    "cveID": "CVE-2026-97384",
    "slug": "cve-2026-97384",
    "vendor": "Pip",
    "product": "AbstractIntegratedModule",
    "name": "AbstractIntegratedModule: Unrestricted binding Security Vulnerability in the P2P Layer",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 0,
    "severity": "Low",
    "cwe": "CWE-668",
    "ransomware": false,
    "description": "- AbstractIntegratedModule has a Vulnerability in its P2P Layer using Socket based comms, The Vulnerability includes: - Vulnerability — binds to 0.0.0.0 (line 6010) CONFIRMED. No IP restriction at the bind level in beta version.",
    "requiredAction": "Upgrade AbstractIntegratedModule to version 0.8.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qmjv-pqjf-57mh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-97384"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85735",
    "cveID": "CVE-2026-85735",
    "slug": "cve-2026-85735",
    "vendor": "Pip",
    "product": "mcp-shell-server",
    "name": "mcp-shell-server: Allowlisted `git` permits arbitrary command execution via unfiltered `git -c` config keys (core.fsmonitor, diff.external)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "mcp-shell-server runs shell commands for MCP clients and relies on a command allowlist plus per command argument hardening to stay safe. The project explicitly promises that even when git is on the allowlist, it cannot be used to run arbitrary commands.",
    "requiredAction": "Upgrade mcp-shell-server to version 1.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-56qh-7rgp-wfgr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85735"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63488",
    "cveID": "CVE-2026-63488",
    "slug": "cve-2026-63488",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-core",
    "name": "OpenAM: Pre-authentication LDAP injection (certificate authentication)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-90",
    "ransomware": false,
    "description": "The certificate authentication module builds LDAP search filters from certificate Subject DN attribute values (e.g. CN, UID) by direct string concatenation, without RFC 4515 escaping (AMCertStore.setSearchFilter). An attacker who can present a client certificate with LDAP filter metacharacters (*, (, ), \\) in its Subject DN can inject into the filter.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-core to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q49f-qmq2-hgc9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63488"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63487",
    "cveID": "CVE-2026-63487",
    "slug": "cve-2026-63487",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-entitlements",
    "name": "OpenAM: LDAP injection in entitlement REST API",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-90",
    "ransomware": false,
    "description": "The entitlement REST API (/ws/1/entitlement/privilege) builds LDAP search filters by directly concatenating the user-supplied filter query-parameter value, without RFC 4515 escaping (SearchFilter.getFilter). Any authenticated user can inject LDAP filter metacharacters (*, (, ), \\) into the entitlement/policy search filter.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-entitlements to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vm58-h4v3-qw6w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63487"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63485",
    "cveID": "CVE-2026-63485",
    "slug": "cve-2026-63485",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-certs",
    "name": "OpenAM has pre-authentication SSRF (CRL Distribution Point fetch)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "When CRL checking is enabled in the certificate authentication module, OpenAM fetches the CRL Distribution Point URL taken from a presented client certificate before completing PKIX trust-chain validation.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-certs to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4cw7-9wf6-5536"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63485"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63484",
    "cveID": "CVE-2026-63484",
    "slug": "cve-2026-63484",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-rest",
    "name": "OpenAM has stored SSRF via entitlement listener registration",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "The entitlement listener REST endpoint (POST /openam/ws/1/entitlement/listener) registers a client-supplied url as a policy-change notification callback without validating its scheme, host or address.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-rest to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g499-5qm8-4grm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63484"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63468",
    "cveID": "CVE-2026-63468",
    "slug": "cve-2026-63468",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-entitlements",
    "name": "OpenAM has remote code execution via XACML policy import",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-470",
    "ransomware": false,
    "description": "The XACML policy import endpoint (/xacml/policies) instantiates arbitrary classes from attacker-controlled XACML XML. XACMLPrivilegeUtils.createDefaultObject() calls Class.forName(className).newInstance(), where className is taken from the DataType attribute of <AttributeValue> elements in the imported policy, with no allowlist.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-entitlements to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f4gj-9m66-8rcx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63468"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63467",
    "cveID": "CVE-2026-63467",
    "slug": "cve-2026-63467",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-oauth2",
    "name": "OpenAM has SSRF in OIDC dynamic client registration",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "The OpenID Connect dynamic client registration endpoint (POST /oauth2/connect/register) fetches the client-supplied sector_identifier_uri without validating the URL's scheme, host, or address. This lets an attacker make the server issue an HTTP GET to an arbitrary URL — a server-side request forgery (SSRF).",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-oauth2 to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7c7p-4mff-c9vg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63467"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63463",
    "cveID": "CVE-2026-63463",
    "slug": "cve-2026-63463",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-core",
    "name": "OpenAM has unauthenticated stored SSRF (JAXRPC notification registration)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.3,
    "severity": "High",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "An unauthenticated attacker can register an arbitrary callback URL via the legacy JAXRPC endpoint (/jaxrpc/*, methods registerNotificationURL / registerNotificationURL_idrepo). OpenAM then sends a server-side HTTP POST to every registered URL on each service-configuration change, resulting in a persistent, stored server-side request forgery (SSRF).",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-core to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w858-46wv-v45w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63463"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63347",
    "cveID": "CVE-2026-63347",
    "slug": "cve-2026-63347",
    "vendor": "Pip",
    "product": "suricata-update",
    "name": "suricata-update: rule archive path traversal allows arbitrary file write",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "suricata-update's embedded-file handling for downloaded rule archives did not confine destination paths for files referenced by rule keywords such as lua, filemd5, filesha1, and filesha256. A malicious tar or zip rule archive can reference members containing ../ so that suricata-update writes attacker-controlled files outside the configured rules directory. Upgrade to suricata-update 1.3.8.",
    "requiredAction": "Upgrade suricata-update to version 1.3.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6v4p-4w5x-9fp2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63347"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-81874",
    "cveID": "CVE-2026-81874",
    "slug": "cve-2026-81874",
    "vendor": "npm",
    "product": "keyguard-express",
    "name": "KeyGuard Express has cross-tenant authorization bypass in org-scoped admin tokens",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "keyguard-express supports two admin token roles: owner (full access) and org_admin (intended to be scoped to a single organization). The middleware requireOrgAccess only verified that a calling token had an organization assigned to it — it did not verify that the organization matched the specific resource being acted on.",
    "requiredAction": "Upgrade keyguard-express to version 0.4.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f3h5-h6ch-chp2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81874"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62366",
    "cveID": "CVE-2026-62366",
    "slug": "cve-2026-62366",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.opendj:opendj-core",
    "name": "OpenDJ has unauthenticated stack exhaustion when decoding an LDAP search filter (DoS)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "The LDAP search-filter BER decoder recurses over nested AND/OR/NOT components without a depth limit. The existing nesting limit is enforced only during filter evaluation, which runs after decoding. An unauthenticated client can send a single small SearchRequest with a deeply nested filter that overflows the JVM stack (StackOverflowError) at message-decode time, before any authorization check.",
    "requiredAction": "Upgrade org.openidentityplatform.opendj:opendj-core to version 5.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rv4q-c6mr-wxp7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62366"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63479",
    "cveID": "CVE-2026-63479",
    "slug": "cve-2026-63479",
    "vendor": "Go",
    "product": "devguard · l3montree-dev",
    "name": "DevGuard: Broken Object-Level Authorization on GET endpoints leaks dependency-vulnerability details and release SBOMs/VEX across tenants (including private assets)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "DevGuard's multi-tenant backend exposes several read (GET) endpoints that look up resources—dependency vulnerabilities and releases—by a raw UUID taken from the URL path, without verifying that the UUID belongs to the organization/project/asset identified in the same URL, or to the authenticated user.",
    "requiredAction": "Upgrade devguard · l3montree-dev to version 1.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rc2h-3q45-5h55"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63479"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62261",
    "cveID": "CVE-2026-62261",
    "slug": "cve-2026-62261",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-scripting",
    "name": "OpenAM: Groovy script sandbox escape leads to authenticated RCE",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 9.9,
    "severity": "Critical",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "OpenAM sandboxes Groovy scripts with org.kohsuke.groovy.sandbox, which only intercepts runtime calls. The Groovy compiler is configured with no AST-transform restriction, so compile-time annotations such as @groovy.transform.ASTTest and @Grab execute arbitrary code during compilation, before the runtime sandbox applies.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-scripting to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5hgj-6j53-p729"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62261"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-61787",
    "cveID": "CVE-2026-61787",
    "slug": "cve-2026-61787",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.openam:openam-idpdiscovery",
    "name": "OpenAM has Open Redirect in SAML2/IDFF IDP Discovery Endpoints",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-601",
    "ransomware": false,
    "description": "Summary. The SAML 2.0 / ID-FF IDP discovery reader and writer endpoints redirect the browser without validating the destination, allowing an attacker to redirect users from a trusted OpenAM domain to an arbitrary external site. Affected endpoints. /saml2reader, /saml2writer, /idffreader, /idffwriter (CookieReaderServlet / CookieWriterServlet). No authentication required. Impact.",
    "requiredAction": "Upgrade org.openidentityplatform.openam:openam-idpdiscovery to version 16.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2pf8-52jh-5x3m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-61787"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145165",
    "cveID": "CVE-2026-145165",
    "slug": "cve-2026-145165",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Many nodes from deeply nested or wide documents cause excessive CPU use in removeSubsets()",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Applications that pass many nodes of untrusted HTML or XML documents to domutils' removeSubsets() are affected. css-select calls it on the context nodes whenever a query is given an array of roots, such as selectAll(query, nodes) and cheerio's .find().",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-42h4-gpjh-8xhf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145165"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145168",
    "cveID": "CVE-2026-145168",
    "slug": "cve-2026-145168",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Deeply nested documents make find() and findAll() take quadratic time",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Applications that search untrusted HTML or XML documents with domutils' find() or findAll(), or with the helpers built on find() (filter(), getElements(), getElementsByTagName(), getElementsByClassName() and getElementsByTagType()), are affected.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qx47-vpjg-465w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145168"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145167",
    "cveID": "CVE-2026-145167",
    "slug": "cve-2026-145167",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Deeply nested documents overflow the call stack during text extraction",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-674",
    "ransomware": false,
    "description": "Applications that extract text from untrusted HTML or XML documents with domutils' getText(), textContent() or innerText() are affected. These functions called themselves once per level of the document, so a deeply nested document exhausts the JavaScript call stack and makes them throw a RangeError. On Node.js with its default stack size, 10,000 nested tags (30 KB) are enough for domutils 4.0.2.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f3vc-4w2g-4762"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145167"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145166",
    "cveID": "CVE-2026-145166",
    "slug": "cve-2026-145166",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Deeply nested documents overflow the call stack in findOne(), existsOne() and getElementById()",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-674",
    "ransomware": false,
    "description": "Applications that search untrusted HTML or XML documents with domutils' findOne(), existsOne() or getElementById() are affected. These functions recursed once per level of the document, so a deeply nested document exhausts the JavaScript call stack and makes them throw a RangeError. On Node.js with its default stack size, 20,000 nested tags (60 KB) are enough for domutils 4.0.2.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5pwf-qwq7-cwxj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145166"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145158",
    "cveID": "CVE-2026-145158",
    "slug": "cve-2026-145158",
    "vendor": "npm",
    "product": "domutils",
    "name": "domutils: Comparing the positions of deeply nested nodes takes quadratic time",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Applications that call domutils' compareDocumentPosition() or uniqueSort() on nodes of untrusted HTML or XML documents are affected. compareDocumentPosition() built each node's chain of ancestors with unshift(), which moves every entry already in the chain, so comparing two nodes took time quadratic in their depth.",
    "requiredAction": "Upgrade domutils to version 4.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pvqx-4ghw-x6gp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145158"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-154431",
    "cveID": "CVE-2026-154431",
    "slug": "cve-2026-154431",
    "vendor": "npm",
    "product": "@hono/aws-lambda",
    "name": "Hono: AWS Lambda adapters put the `Host` header into the request URL without a check, leading to path confusion behind an Application Load Balancer",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "The AWS Lambda adapter joined the Host header and the path as text to build the request URL, and did not check the Host value. A value such as x/admin# changed the path that Hono routes on.",
    "requiredAction": "Upgrade @hono/aws-lambda to version 1.0.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fchq-xxfc-3c5m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-154431"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-152641",
    "cveID": "CVE-2026-152641",
    "slug": "cve-2026-152641",
    "vendor": "Composer",
    "product": "contao/core-bundle",
    "name": "Contao: Stored cross-site scripting via the CSV import",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Backend users who can edit list or table content elements can inject arbitrary HTML via the CSV import.",
    "requiredAction": "Upgrade contao/core-bundle to version 5.3.56 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mrxc-hhfq-r2qm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-152641"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-150312",
    "cveID": "CVE-2026-150312",
    "slug": "cve-2026-150312",
    "vendor": "Pip",
    "product": "pypdf",
    "name": " pypdf allows excessive memory use through crafted CMap entries",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "An attacker who uses this vulnerability can craft a PDF which leads to large memory usage. This requires loading the cmaps of the file, where too large entries were only rejected after already splitting the input. This has been fixed in pypdf==7.2.0. If you cannot upgrade yet, consider applying the changes from PR #4531.",
    "requiredAction": "Upgrade pypdf to version 7.2.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vxwm-8m4v-3m2w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-150312"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-147643",
    "cveID": "CVE-2026-147643",
    "slug": "cve-2026-147643",
    "vendor": "Composer",
    "product": "guzzlehttp/guzzle",
    "name": "Guzzle: Reparsed URI string can bypass host-based checks",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "In affected versions, the client can parse a URI string twice: as given, and again from the string form of the URI it built. When another PSR-7 implementation supplies that URI, through the uri_factory option or a base_uri object, it can hold a host that is not a valid URI host, and the second parse can then read another host or port. The request is sent there. The issue is fixed in 8.5.5.",
    "requiredAction": "Upgrade guzzlehttp/guzzle to version 8.5.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2g6w-c7gx-fxj8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-147643"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145650",
    "cveID": "CVE-2026-145650",
    "slug": "cve-2026-145650",
    "vendor": "npm",
    "product": "pnpm",
    "name": "pnpm v12 global-virtual-store escape: dependency manifest version path traversal writes files outside the store",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "On the Rust pnpm v12 install path, a dependency's package.json version string is copied verbatim into the global-virtual-store slot directory and never checked for path traversal.",
    "requiredAction": "Upgrade pnpm to version 12.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jg5c-8mvg-5wph"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145650"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144776",
    "cveID": "CVE-2026-144776",
    "slug": "cve-2026-144776",
    "vendor": "npm",
    "product": "es-toolkit",
    "name": "es-toolkit `compat` `template` compiles attacker-controlled options into executable source (three injection sites)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "template in es-toolkit/compat assembles the body of a JavaScript function as a string and compiles it with new Function. Three separate values taken from the caller's options object are spliced into that source with no validation: 1. options.variable — spliced into the generated function's parameter list 2. the keys of options.imports — passed to new Function as parameter names 3.",
    "requiredAction": "Upgrade es-toolkit to version 1.53.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mc5p-3gj7-h877"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144776"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144684",
    "cveID": "CVE-2026-144684",
    "slug": "cve-2026-144684",
    "vendor": "npm",
    "product": "postcss-selector-parser",
    "name": "postcss-selector-parser: Quadratic complexity in selector parsing allows CPU exhaustion",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Four code paths made selector parsing quadratic, so a crafted selector of tens of kilobytes can occupy a CPU core for seconds (a 48 KB selector takes about 21 s). Only services that parse untrusted selectors synchronously are exposed. Build-time use on trusted CSS is not affected.",
    "requiredAction": "Upgrade postcss-selector-parser to version 6.1.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-67xj-gfww-g738"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144684"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141598",
    "cveID": "CVE-2026-141598",
    "slug": "cve-2026-141598",
    "vendor": "Pip",
    "product": "wcmatch",
    "name": "Wildcard Match: Polynomial-time ReDoS when matching untrusted paths against patterns with several `**` (`GLOBSTAR`)",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "When the GLOBSTAR flag is enabled, matching a long path against a pattern that has three or more separated by other text, such as /src//test//.py, takes time that grows as a high power of the path length. A path of a few kilobytes can keep one CPU core busy for seconds to minutes.",
    "requiredAction": "Upgrade wcmatch to version 13.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5fhc-4v76-7q52"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141598"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141323",
    "cveID": "CVE-2026-141323",
    "slug": "cve-2026-141323",
    "vendor": "npm",
    "product": "better-auth",
    "name": "better-auth: Phone numbers can be claimed before they are verified",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "Unverified numbers. Sign-up and other flows could save a phone number on an account before anyone proved they own it. Phone sign-in then picked whichever account held the number. A one-time code (OTP) proves who controls the phone, not who owns that account. Shared codes. Phone verification codes were stored next to codes from other flows without a separate namespace.",
    "requiredAction": "Upgrade better-auth to version 1.7.16 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q747-mqgr-4gh7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141323"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139876",
    "cveID": "CVE-2026-139876",
    "slug": "cve-2026-139876",
    "vendor": "npm",
    "product": "axios",
    "name": "axios: Prototype-polluted unsubscribe causes an uncaught exception in fetch signal cleanup",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "axios versions 1.7.6 through 1.20.0 contain an unsafe prototype-chain method lookup in fetch-adapter signal cleanup. If another vulnerability has polluted Object.prototype.unsubscribe, axios may treat that inherited value as a signal method when a request uses the fetch adapter with a real AbortSignal.",
    "requiredAction": "Upgrade axios to version 1.21.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6746-99mh-37fc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139876"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137952",
    "cveID": "CVE-2026-137952",
    "slug": "cve-2026-137952",
    "vendor": "Pip",
    "product": "svglib",
    "name": "svglib: Unbounded Recursive Fragment Expansion and Exponential DoS via Internal <image href=\"#...\"> Vector References in SvgRenderer.renderNode()",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "In svglib <= 2.4.0 (HEAD commit b1f78e7), SvgRenderer.renderNode() (src/svglib/svglib.py:1636-1652) allows <image xlink:href=\"#...\"> / <image href=\"#...\"> elements to resolve and recursively render arbitrary internal document fragments (self.renderNode(target)) without enforcing any of the resource limits (MAX_USE_EXPANSIONS = 1000, MAX_USE_CLONED_ELEMENTS = 10000) or cycle-detection...",
    "requiredAction": "Upgrade svglib to version 2.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cmj4-5g24-pp37"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137952"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-112307",
    "cveID": "CVE-2026-112307",
    "slug": "cve-2026-112307",
    "vendor": "Pip",
    "product": "sqlparse",
    "name": "sqlparse: Generated PHP snippets allow code injection through unescaped `$` interpolation",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 6.2,
    "severity": "Medium",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "The fix for GHSA-3496-9g83-7v6x escapes backslashes before quotes in both output filters, and it correctly closes the backslash-neutralisation primitive it was written against. However, the two output languages are not symmetric. A Python single-quoted string can only be escaped from via ' or a raw newline. A PHP double-quoted string additionally performs variable interpolation.",
    "requiredAction": "Upgrade sqlparse to version 0.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xmww-55xg-h3vc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-112307"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-93606",
    "cveID": "CVE-2026-93606",
    "slug": "cve-2026-93606",
    "vendor": "npm",
    "product": "vm2",
    "name": "vm2 host Promise species handling allows sandbox escape",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-693",
    "ransomware": false,
    "description": "When the embedder hands the sandbox a host-realm Promise (the return value of any exposed async host API), vm2 relies on its bridge to sanitize rejection reasons before they reach sandbox code. Two facts combine to bypass that: 1.",
    "requiredAction": "Upgrade vm2 to version 3.12.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6454-5x88-m6jw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-93606"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-93603",
    "cveID": "CVE-2026-93603",
    "slug": "cve-2026-93603",
    "vendor": "npm",
    "product": "vm2",
    "name": "vm2: Sandbox escape to host RCE via nullish this-receiver on non-strict host function",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "If the host exposes an ordinary function into the sandbox and sandboxed code calls it without a receiver, V8 binds this to the host's global object. vm2 passes that global straight back, so the sandbox can read this.process and run arbitrary commands on the host. Exposing functions is vm2's normal use case, so this breaks the sandbox's core guarantee.",
    "requiredAction": "Upgrade vm2 to version 3.12.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j89j-5m6r-cr2q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-93603"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-149638",
    "cveID": "CVE-2026-149638",
    "slug": "cve-2026-149638",
    "vendor": "Java (Maven)",
    "product": "com.vaadin:vaadin",
    "name": "Vaadin Flow does not enforce configured upload limits on non-multipart requests",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "The request size, file size and file count limits that a Vaadin Flow application configures for an upload, on an UploadHandler or on the legacy StreamReceiver, were only enforced for multipart/form-data requests. An upload sent as the raw request body was not checked against them.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g2p2-75pc-2pm6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-149638"
      }
    ],
    "source": "GITHUB"
  }
];
