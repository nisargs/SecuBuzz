export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-88991",
    "cveID": "CVE-2026-88991",
    "slug": "cve-2026-88991",
    "vendor": "Composer",
    "product": "silverstripe/userforms",
    "name": "silverstripe/userforms allows server-side template injection in email subjects",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-1336",
    "ransomware": false,
    "description": "The email subject of a user-defined form email recipient was rendered as a template when the form was submitted. A CMS author who can edit user defined forms could use template code in this field to run code on the server. This vulnerability has no commit of its own to resolve it. Instead, the fix for SS-2026-001 also fixes it. Jack Wallace from Bastion Security",
    "requiredAction": "Upgrade silverstripe/userforms to version 6.4.10 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8f3c-h6mw-83ch"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-88991"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-88990",
    "cveID": "CVE-2026-88990",
    "slug": "cve-2026-88990",
    "vendor": "Composer",
    "product": "symbiote/silverstripe-advancedworkflow",
    "name": "symbiote/silverstripe-advancedworkflow allows server-side code execution through Notify Users email templates",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-1336",
    "ransomware": false,
    "description": "The email template of an advanced workflow \"Notify Users\" action was rendered as a template when the action ran. A CMS user who can edit workflow definitions could use template code in this field to run code on the server. This vulnerability has no commit of its own to resolve it. Instead, the fix for SS-2026-002 also fixes it. Jack Wallace from Bastion Security",
    "requiredAction": "Upgrade symbiote/silverstripe-advancedworkflow to version 6.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-32cf-mp5x-gv7j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-88990"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-65840",
    "cveID": "CVE-2026-65840",
    "slug": "cve-2026-65840",
    "vendor": "Go",
    "product": "fider · getfider",
    "name": "Fider: Multi-tenant verification-key bypass enables cross-tenant account takeover",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 9.6,
    "severity": "Critical",
    "cwe": "CWE-639",
    "ransomware": false,
    "description": "In multi-tenant mode (HOST_MODE=multi), an attacker can use an email verification key issued by Tenant A to authenticate as the same email address on Tenant B. This completely bypasses tenant isolation and allows unauthorized account takeover across tenants. Single-host deployments (HOST_MODE=single, the default) are NOT affected.",
    "requiredAction": "Upgrade fider · getfider to version 0.36.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vxjw-gv4f-vq58"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-65840"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140000",
    "cveID": "CVE-2026-140000",
    "slug": "cve-2026-140000",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by small fragment frames holding long-lived references to TCP reads",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "With the default configuration options, an unauthenticated remote client is able to force the server to retain large Buffer objects in memory far longer than necessary, by sending it a series of small fragment frames embedded in larger chunks of TCP input. This can cause substantial memory inflation and lead to the server running out of memory and crashing.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j7r2-xppq-m353"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140000"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141556",
    "cveID": "CVE-2026-141556",
    "slug": "cve-2026-141556",
    "vendor": "Pip",
    "product": "lxml-html-clean",
    "name": "lxml_html_clean: Cleaner(safe_attrs_only=False) keeps javascript: in iframe srcdoc and SVG animation values",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "When safe_attrs_only=False, the Cleaner still tries to remove JavaScript (javascript=True is the default): it deletes on* attributes (lxml_html_clean/clean.py:381-389 in 0.4.6) and blanks javascript: URLs through doc.rewrite_links(self._remove_javascript_link) (clean.py:390).",
    "requiredAction": "Upgrade lxml-html-clean to version 0.4.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5gvf-7wqf-r4cv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141556"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141555",
    "cveID": "CVE-2026-141555",
    "slug": "cve-2026-141555",
    "vendor": "Pip",
    "product": "lxml-html-clean",
    "name": "lxml_html_clean: Cleaner(comments=False) keeps a comment that closes <noscript> in the browser, which allows XSS",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "With comments=False, the Cleaner removes only IE conditional comments (lxml_html_clean/clean.py:363-366, kill_conditional_comments at 599-607) and keeps every other comment (421-422, 511-513). libxml2 parses the content of <noscript> as markup, so <!--</noscript> --> is a single comment node and is returned unchanged.",
    "requiredAction": "Upgrade lxml-html-clean to version 0.4.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vfhw-gfwp-vxfj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141555"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-14534",
    "cveID": "CVE-2026-14534",
    "slug": "cve-2026-14534",
    "vendor": "Pip",
    "product": "fickling",
    "name": "Fickling safety checks can miss dangerous standard-library imports",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.4,
    "severity": "High",
    "cwe": "CWE-184",
    "ransomware": false,
    "description": "The fix adds _posixsubprocess, site and atexit to the blocklist ( _posixsubprocess, site, and atexit are missing from UNSAFE_IMPORTS in fickle.py. This shares the same root cause as CVE-2026-22607 and GHSA-5cxw-w2xg-2m8h. _posixsubprocess.fork_exec: C-level process spawner. check_safety() returns LIKELY_SAFE with 0 findings on 0.1.10.",
    "requiredAction": "Upgrade fickling to version 0.1.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m6fh-58r7-x697"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-14534"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141553",
    "cveID": "CVE-2026-141553",
    "slug": "cve-2026-141553",
    "vendor": "Pip",
    "product": "termux-sync",
    "name": "termux-sync: Restore extracts archive members outside the backed-up directory because the extraction jail is the parent of each backup root",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.5,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "termux-sync restore extracts each archive into the parent of the directory that archive is supposed to hold. The containment check then compares members against that wider directory, so an archive declared as usr_etc or usr_lib can write anywhere under $PREFIX, including $PREFIX/bin. This is a residual gap in the fix for GHSA-259w-wmqg-fp76 / CVE-2026-86046.",
    "requiredAction": "Upgrade termux-sync to version 1.3.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x9x8-xcv7-5x5g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141553"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141546",
    "cveID": "CVE-2026-141546",
    "slug": "cve-2026-141546",
    "vendor": "Pip",
    "product": "kicad-mcp-pro",
    "name": "KiCad MCP Pro: Variant export tools write outside KICAD_MCP_WORKSPACE_ROOT via unvalidated variant and output_name arguments",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "The three variant export tools build their output path by joining an unvalidated tool argument onto the output directory, so the write lands wherever that argument points. KICAD_MCP_WORKSPACE_ROOT does not contain it. Both variant and output_name work.",
    "requiredAction": "Upgrade kicad-mcp-pro to version 4.20.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wfmg-598x-58c5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141546"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135390",
    "cveID": "CVE-2026-135390",
    "slug": "cve-2026-135390",
    "vendor": "Go",
    "product": "dtls (v2) · pion",
    "name": "Pion DTLS: Client authentication bypass when client and server connections share a session store",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "Pion DTLS does not distinguish sessions created by a client from sessions created by a server. When an application shares a SessionStore between its outbound connections and its listener, a malicious server previously contacted by the application can reuse the outbound session to bypass the listener's authentication requirements. This doesn't affect webrtc users.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cqhp-ggp7-58qj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135390"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135389",
    "cveID": "CVE-2026-135389",
    "slug": "cve-2026-135389",
    "vendor": "Go",
    "product": "dtls (v2) · pion",
    "name": "Pion DTLS: Client authentication bypass through premature DTLS 1.2 session caching",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "Pion DTLS saves resumable sessions before the original handshake has completed client authentication. An unauthenticated attacker can create an unfinished session and then resume it to bypass required client-certificate authentication. This doesn't affect webrtc users. Discovered by Anthropic's OSS Scanner ANT-2026-8ECSI13S",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hhpj-h56m-9f2p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135389"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-92542",
    "cveID": "CVE-2026-92542",
    "slug": "cve-2026-92542",
    "vendor": "Go",
    "product": "moby (v2) · moby",
    "name": "Moby allows unprivileged local users to inject frames into encrypted Swarm overlay networks",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-290",
    "ransomware": false,
    "description": "The firewall rules which mark VXLAN datagrams for encryption indiscriminately match both authentic VXLAN datagrams sent from the kernel and forged datagrams sent by user processes.",
    "requiredAction": "Upgrade moby (v2) · moby to version 2.0.0-beta.25 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6m9p-4h64-m6vh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-92542"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-q5pw-pp6j-mvfc",
    "cveID": "GHSA-q5pw-pp6j-mvfc",
    "slug": "ghsa-q5pw-pp6j-mvfc",
    "vendor": "Actions",
    "product": "Samsung/CredSweeper",
    "name": "CredSweeper GitHub Action argument injection allows arbitrary command execution via --log_config",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-15",
    "ransomware": false,
    "description": "The CredSweeper GitHub Action passes user-controlled inputs into the CredSweeper CLI as raw arguments. An attacker who can influence those action inputs can inject --log_config <malicious.yml>, which makes CredSweeper load attacker-chosen logging configuration and pass it into Python's logging.config.dictConfig(...).",
    "requiredAction": "Upgrade Samsung/CredSweeper to version 1.17.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q5pw-pp6j-mvfc"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-10055",
    "cveID": "CVE-2026-10055",
    "slug": "cve-2026-10055",
    "vendor": "npm",
    "product": "@theia/core",
    "name": "Eclipse Theia: SSRF and internal response disclosure via request-service RPC",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.5,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "A client that can reach the standard browser-facing /services messaging endpoint can invoke the /services/request-service RPC with an attacker-controlled URL. The Theia backend performs the HTTP request server-side via BackendRequestFacade (packages/core/src/node/request/backend-request-facade.ts) and returns the full response body, base64-encoded via RequestContext.compress, back to the caller.",
    "requiredAction": "Upgrade @theia/core to version 1.73.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2m57-xxmh-v696"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-10055"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-10054",
    "cveID": "CVE-2026-10054",
    "slug": "cve-2026-10054",
    "vendor": "npm",
    "product": "@theia/core",
    "name": "Theia WebSocket Origin Validation Bypass Enables Terminal Command Execution",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "The Theia browser backend exposes privileged terminal RPC services over WebSocket (/services/shell-terminal, /services/terminals/:id) without service-level authentication or authorization. WebSocket origin validation in @theia/core is fail-open: connections are accepted when the Origin header is missing or when no THEIA_HOSTS allowlist is configured (the default).",
    "requiredAction": "Upgrade @theia/core to version 1.73.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-78g8-vm3p-97c6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-10054"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77132",
    "cveID": "CVE-2026-77132",
    "slug": "cve-2026-77132",
    "vendor": "Composer",
    "product": "typo3/cms-backend",
    "name": "TYPO3 CMS backend exposes restricted page information through the localization wizard",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "It has been discovered that several AJAX routes used for the backend localization wizard failed to perform authorization checks. This allowed authenticated, low-privileged backend users to access information about records and content elements that fall outside of their permitted range. Exploiting this vulnerability requires a low-privileged backend user account.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x5pg-547h-6r2p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77132"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69180",
    "cveID": "CVE-2026-69180",
    "slug": "cve-2026-69180",
    "vendor": "Composer",
    "product": "tastyigniter/ti-ext-payregister",
    "name": "TastyIgniter: Forged Webhook Payload Leads to Order Fraud Without Payment",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "| Field | Details | |---|---| | Package | tastyigniter/ti-ext-payregister | | Affected File | src/Payments/Stripe.php — getWebhookPayload() (lines 741–754) | | Affected Versions | All current versions (tested on v4.2.1) | | CWE | CWE-345 — Insufficient Verification of Data Authenticity | | Reported | 2026-04-20 | ---",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v7c9-gjc9-fv7g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69180"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-14535",
    "cveID": "CVE-2026-14535",
    "slug": "cve-2026-14535",
    "vendor": "Pip",
    "product": "fickling",
    "name": "Fickling MLAllowlist analysis can miss non-allowlisted imports",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 8.4,
    "severity": "High",
    "cwe": "CWE-1023",
    "ransomware": false,
    "description": "The issue was confirmed and resolved in Users are affected when running the MLAllowlist analysis pass _after_ another pass within the same analysis context, in which case it would fail to flag non-allowlisted imports. This fix makes MLAllowlist functional again, and opt-in as originally intended, after upgrading to fix.",
    "requiredAction": "Upgrade fickling to version 0.1.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cffv-grgg-g429"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-14535"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142608",
    "cveID": "CVE-2026-142608",
    "slug": "cve-2026-142608",
    "vendor": "npm",
    "product": "mongoose",
    "name": "Mongoose: Plain objects with a forged _bsontype bypass ObjectId and String casting, leaking and replaying data from other command",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 0,
    "severity": "Low",
    "cwe": "CWE-843",
    "ransomware": false,
    "description": "From 6.3.5-6.13.12, Mongoose 6 decides whether a value is a BSON type by checking only its _bsontype property. A plain object such as {\"_bsontype\":\"ObjectID\",\"id\":\"\"} therefore passes the ObjectId cast. bson 4.x then writes no id bytes but still advances 12 bytes in its serialization buffer, so the value sent to MongoDB is whatever the previous command left at that offset.",
    "requiredAction": "Upgrade mongoose to version 6.13.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rxm2-55pg-68q6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142608"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142611",
    "cveID": "CVE-2026-142611",
    "slug": "cve-2026-142611",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Empty array key validation bypass",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-186",
    "ransomware": false,
    "description": "When validated input contains an array element whose key is an empty string, such as {\"items\": {\"\": {\"name\": \"...\"}}} in a JSON request, the rules attached to items. are never applied to that element.",
    "requiredAction": "Upgrade laravel/framework to version 13.43.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cq3g-fj94-c8p3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142611"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142612",
    "cveID": "CVE-2026-142612",
    "slug": "cve-2026-142612",
    "vendor": "Composer",
    "product": "laravel/framework",
    "name": "Laravel: Denial of service via crafted JSON request body",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A specially crafted JSON request of ordinary size can make a Laravel application use far too much CPU and memory while it handles the request. An unauthenticated attacker can send a small number of these requests at once to use up every PHP worker and take the application offline.",
    "requiredAction": "Upgrade laravel/framework to version 13.38.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8h64-cpq2-9h2g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142612"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142594",
    "cveID": "CVE-2026-142594",
    "slug": "cve-2026-142594",
    "vendor": "RubyGems",
    "product": "rack",
    "name": "Rack: `Rack::Multipart` extracts the boundary by substring match rather than parameter parsing, allowing parser differentials and WAF bypass",
    "dateAdded": "2026-12-03",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "Rack::Multipart::Parser.parse_boundary locates the multipart boundary by matching boundary= anywhere in the Content-Type header with a regular expression, rather than parsing the header's parameters. The matched value is also cut at the first \", ;, or , even inside a quoted-string, and surrounding whitespace is kept.",
    "requiredAction": "Upgrade rack to version 2.2.26 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r243-pfwh-7rpx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142594"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141554",
    "cveID": "CVE-2026-141554",
    "slug": "cve-2026-141554",
    "vendor": "Pip",
    "product": "ag2",
    "name": "AG2 SandboxShellTool: files hidden with `ignore` are still readable through recursive `grep` / `diff` in readonly mode",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "SandboxShellTool(ignore=[...]) refuses a command when a path written in the command matches an ignore pattern. It does not look at files a program finds by itself. readonly=True allows grep and diff, and with -r they open every file under a directory, so grep -r KEY . prints the contents of .env, .key and secrets/ while cat .env is refused. The docs cover part of this.",
    "requiredAction": "Upgrade ag2 to version 1.3.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xhqj-2fcc-8vf7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141554"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142590",
    "cveID": "CVE-2026-142590",
    "slug": "cve-2026-142590",
    "vendor": "RubyGems",
    "product": "rack",
    "name": "Rack: `Rack::Multipart::Parser` preserves CRLF from multipart part headers in parsed parameter names (incomplete fix for CVE-2026-26962)",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-93",
    "ransomware": false,
    "description": "The fix for CVE-2026-26962 was incomplete. Rack::Multipart::Parser can still place a raw carriage return or line feed from a multipart part header into a parameter name in the application's params hash: In Rack 3.1.16+ and 3.2, the parser unfolds folded (obs-fold) Content-Type and Content-Disposition values but not Content-ID.",
    "requiredAction": "Upgrade rack to version 2.2.26 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-frgv-948x-h96g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142590"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135393",
    "cveID": "CVE-2026-135393",
    "slug": "cve-2026-135393",
    "vendor": "Go",
    "product": "dtls · pion",
    "name": "Pion DTLS: Repeated client certificate verification allows excessive CPU consumption during DTLS handshakes",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Pion DTLS could repeatedly process a client's certificate flight while waiting for the client's Finished message. A malicious client could withhold Finished and send additional handshake traffic, causing the server to repeat certificate processing and cryptographic verification for the same handshake.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qpgj-64qg-5m4r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135393"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135391",
    "cveID": "CVE-2026-135391",
    "slug": "cve-2026-135391",
    "vendor": "Go",
    "product": "dtls (v3) · pion",
    "name": "Pion DTLS: Oversized peer RSA keys allow excessive CPU consumption during DTLS handshakes",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Pion DTLS did not limit the size of RSA public keys in peer certificates before performing signature verification. A remote peer could provide a certificate containing an unusually large RSA modulus and trigger expensive cryptographic operations, causing excessive CPU consumption. Discovered by Anthropic's OSS Scanner, tracking ID 3X1BUF5Y.",
    "requiredAction": "Upgrade dtls (v3) · pion to version 3.1.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jp25-wc3w-p9xp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135391"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-64671",
    "cveID": "CVE-2026-64671",
    "slug": "cve-2026-64671",
    "vendor": "npm",
    "product": "@waline/client",
    "name": "Waline: UserList stored XSS via unescaped commenter fields",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "The @waline/client UserList widget builds its DOM by concatenating server-returned commenter fields directly into root.innerHTML with no HTML escaping. The commenter nick and link are stored and returned verbatim by the server (only the comment body is sanitized), and the link field is never sent to the spam filter.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7w94-hxwm-gg99"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64671"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-vf52-ppm4-c35w",
    "cveID": "GHSA-vf52-ppm4-c35w",
    "slug": "ghsa-vf52-ppm4-c35w",
    "vendor": "Go",
    "product": "go.opentelemetry.io/collector/config/confighttp",
    "name": "OpenTelemetry Collector gRPC zstd decoder permits pre-authentication memory exhaustion",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-789",
    "ransomware": false,
    "description": "The OTLP/HTTP and OTLP/gRPC receive paths decode zstd-compressed requests without limiting the decoder's history window. A sender declares that window in a single header byte, and the decoder allocates it before producing any output. A tiny (about 10-byte) request can therefore make the collector allocate about 0.5 GiB of memory. Repeated requests can exhaust memory and crash the collector.",
    "requiredAction": "Upgrade go.opentelemetry.io/collector/config/confighttp to version 1.71.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vf52-ppm4-c35w"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142550",
    "cveID": "CVE-2026-142550",
    "slug": "cve-2026-142550",
    "vendor": "Swift",
    "product": "jwt-kit · vapor",
    "name": "JWTKit: Unauthenticated denial of service when parsing malicious JWT headers",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-681",
    "ransomware": false,
    "description": "JWTKit can crash while parsing a JWT header containing an extremely large integer value. When decoding header fields, the library parses JSON numbers as Double and converts integral values to Int without checking whether the value fits into the valid Int range. A header containing a value such as 1e300 causes a Swift runtime trap.",
    "requiredAction": "Upgrade jwt-kit · vapor to version 5.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hfm2-66rr-3mcf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142550"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142549",
    "cveID": "CVE-2026-142549",
    "slug": "cve-2026-142549",
    "vendor": "Swift",
    "product": "jwt-kit · vapor",
    "name": "JWTKit: X.509 validation time controlled by unauthenticated JWT payload (certificate expiration bypass)",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 4.9,
    "severity": "Medium",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "X5CVerifier.verifyJWS() decodes ValidationTimePayload.signedDate before verifying the JWS signature and uses it as fixedExpiryValidationTime during X.509 certificate validation. Since signedDate originates from an unauthenticated payload, an attacker can backdate certificate validation and bypass certificate expiration if they possess the private key of an expired, previously trusted certificate.",
    "requiredAction": "Upgrade jwt-kit · vapor to version 5.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pfgx-7g34-46fm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142549"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-142551",
    "cveID": "CVE-2026-142551",
    "slug": "cve-2026-142551",
    "vendor": "Swift",
    "product": "jwt-kit · vapor",
    "name": "JWTKit: Missing aud validation in Apple/Google/Microsoft identity tokens can enable cross-client authentication bypass",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "AppleIdentityToken, GoogleIdentityToken, and MicrosoftIdentityToken validate a signed ID token's issuer and expiry, but do not validate that the aud claim is intended for the current application. This allows cross-client ID token reuse when an application relies on JWTKit's built-in vendor token verification as complete authentication.",
    "requiredAction": "Upgrade jwt-kit · vapor to version 5.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gxx9-vxm7-hgrq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-142551"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135392",
    "cveID": "CVE-2026-135392",
    "slug": "cve-2026-135392",
    "vendor": "Go",
    "product": "dtls (v3) · pion",
    "name": "Pion DTLS: Unbounded handshake cache allows remote memory exhaustion",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "Pion DTLS retained handshake messages in an append-only cache without a limit on entry count or total memory consumption. The cache continued accepting entries after handshake completion. Discovered by Anthropic's OSS Scanner, tracking ID AMMUN4CQ.",
    "requiredAction": "Upgrade dtls (v3) · pion to version 3.1.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jm57-r6vj-mwg9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135392"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85400",
    "cveID": "CVE-2026-85400",
    "slug": "cve-2026-85400",
    "vendor": "Composer",
    "product": "typo3/cms-lowlevel",
    "name": "TYPO3 CMS Lowlevel permits unauthorized configuration changes through Scheduler",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-266",
    "ransomware": false,
    "description": "Backend administrators without system maintainer privileges were able to schedule any of the configuration:remove, configuration:set, and configuration:show commands. This allowed them to modify arbitrary system configuration, which is normally limited to system maintainers. As a consequence, this allowed them, for example, to gain system maintainer privileges or cause a denial of service.",
    "requiredAction": "Upgrade typo3/cms-lowlevel to version 14.3.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8jw7-8qw5-gqr3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85400"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141544",
    "cveID": "CVE-2026-141544",
    "slug": "cve-2026-141544",
    "vendor": "npm",
    "product": "@convex-dev/auth",
    "name": "Convex Auth: Sign-in rate limiting bypass allows verification code brute force",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-307",
    "ransomware": false,
    "description": "Apps using an Email or Phone OTP provider could allow an unauthenticated caller unlimited attempts at guessing a verification code. Exposure depends on the length of the code the provider generates. Short numeric codes (fewer than 8 digits) are reachable by brute force within their lifetime; longer ones are much less so.",
    "requiredAction": "Upgrade @convex-dev/auth to version 0.0.95 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c3rg-jwq9-3233"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141544"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-14967",
    "cveID": "CVE-2026-14967",
    "slug": "cve-2026-14967",
    "vendor": "Pip",
    "product": "bbot",
    "name": "BBOT workflow downloads can write outside of the configured output directory",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "BBOT's github_workflows module could be induced to write a downloaded artifact outside its configured output directory: its path-containment check did not resolve .., so a crafted CODE_REPOSITORY URL could traverse out of the intended folder. The write is bounded to two directory levels above the output location and its target is determined by the operator's configuration, not the attacker.",
    "requiredAction": "Upgrade bbot to version 3.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h359-45mw-f872"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-14967"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-64858",
    "cveID": "CVE-2026-64858",
    "slug": "cve-2026-64858",
    "vendor": "Go",
    "product": "vulnerability-operator · ckotzbauer",
    "name": "vulnerability-operator IDOR exposes vulnerability reports via unauthenticated Report Handler",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "An unauthenticated information-disclosure vulnerability exposes all vulnerability scan reports served by the operator. The /report/ HTTP endpoint mounts a raw http.FileServer over the reports directory (default /reports) with no authentication, authorization, or middleware.",
    "requiredAction": "Upgrade vulnerability-operator · ckotzbauer to version 0.0.0-20260703063738-b083ab0146e7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6v6c-4cxg-cc93"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64858"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-m6xr-c2x3-g93f",
    "cveID": "GHSA-m6xr-c2x3-g93f",
    "slug": "ghsa-m6xr-c2x3-g93f",
    "vendor": "Pip",
    "product": "mrbios",
    "name": "Malicious code in mrbios (PyPI)",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 8.5,
    "severity": "High",
    "cwe": "CWE-506",
    "ransomware": false,
    "description": "Part of the \"Hades\" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of mrbios were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully characterized here.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m6xr-c2x3-g93f"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-298x-3jqf-3wvc",
    "cveID": "GHSA-298x-3jqf-3wvc",
    "slug": "ghsa-298x-3jqf-3wvc",
    "vendor": "Pip",
    "product": "magique-ai",
    "name": "Malicious code in magique-ai (PyPI)",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 8.5,
    "severity": "High",
    "cwe": "CWE-506",
    "ransomware": false,
    "description": "Part of the \"Hades\" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of magique-ai were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully characterized here.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-298x-3jqf-3wvc"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-qmjc-65wp-7v34",
    "cveID": "GHSA-qmjc-65wp-7v34",
    "slug": "ghsa-qmjc-65wp-7v34",
    "vendor": "Pip",
    "product": "magique",
    "name": "Malicious code in magique (PyPI)",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 8.5,
    "severity": "High",
    "cwe": "CWE-506",
    "ransomware": false,
    "description": "Part of the \"Hades\" wave of the Shai-Hulud supply-chain campaign. On 2026-06-08, malicious phantom releases of magique were published to PyPI using stolen credentials. The package executes a bundled JavaScript payload (via the Bun runtime) on import that harvests and exfiltrates credentials and attempts self-propagation. This entry is a summary; behavior may not be fully characterized here.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qmjc-65wp-7v34"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140230",
    "cveID": "CVE-2026-140230",
    "slug": "cve-2026-140230",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar PathReservations.getDirs() quadratic memory amplification via unbounded symlink linkpath depth — uncatchable OOM process kill",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "node-tar's PathReservations.getDirs() materializes every parent-directory prefix of a given path as individual strings — an O(N²) operation. The existing maxDepth guard applies only to entry.path, not to entry.linkpath. A crafted archive with a shallow entry.path and a deeply-nested linkpath bypasses the guard entirely, forcing a catastrophic heap allocation.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xm6h-2993-3ch9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140230"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140231",
    "cveID": "CVE-2026-140231",
    "slug": "cve-2026-140231",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Decompression within the ratio limit is buffered in memory without backpressure, and zero-size entries queue without bound",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-409",
    "ransomware": false,
    "description": "The GHSA-23hp-3jrh-7fp fix (7.5.19, commit 2812e93) aborts when the total decompressed size exceeds maxDecompressionRatio times the compressed size. That limits total work, not how much is held in memory at once. When reading from a file, each read chunk is inflated synchronously and its output is buffered in a paused ReadEntry, so memory use isn't bounded while staying under the ratio.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9hmx-4f52-v64x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140231"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140234",
    "cveID": "CVE-2026-140234",
    "slug": "cve-2026-140234",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Incomplete NUL-byte truncation in ustar, GNU, and PAX names causes name differentials and async crashes",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-158",
    "ransomware": false,
    "description": "Names are cut at the first NUL with .replace(/\\0.*/, ''). Without the s flag, . doesn't match \\n, \\r, U+2028 or U+2029. If one of these follows the NUL, only part of the name is removed, and the NUL remains. The GHSA-gvwx-54wh-qm9j fix (7.5.17, commit 7a635c2) added this regex for PAX values on the assumption that PAX lines can't contain line terminators.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wpwg-r92p-fjjh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140234"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140235",
    "cveID": "CVE-2026-140235",
    "slug": "cve-2026-140235",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar parses PAX extended headers by newline-splitting instead of length-delimiting, causing record dropping and forged-field injection",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "node-tar parses POSIX pax extended headers by splitting the header body on every newline and validating each resulting line's length prefix, instead of consuming length-delimited records as the format specifies.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rgjp-p5j7-w36x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140235"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140236",
    "cveID": "CVE-2026-140236",
    "slug": "cve-2026-140236",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Archive framing differential from PAX size still being applied to GNU/PAX meta entries via ReadEntry and related size/precedence inconsistencies",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "The GHSA-vmf3 fix (7.5.16, commit 21a8220) stopped Header.decode from applying extended-header values to non-file blocks. ReadEntry, however, still copies the PAX size onto meta entries (GNU long-name/long-link and PAX headers), and the parser uses that value to decide how many bytes belong to the meta entry. node-tar can therefore frame an archive differently from other tar implementations.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qv2w-fc3h-pm27"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140236"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140237",
    "cveID": "CVE-2026-140237",
    "slug": "cve-2026-140237",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: ReadEntry pending PAX size reapplication permits metadata-body file smuggling ",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "A crafted tar archive containing consecutive PAX headers can make node-tar interpret a block inside a PAX metadata body as a real filesystem entry. Under default options, both tar.list() and tar.extract() expose the hidden entry, and extraction can truncate an existing file inside the destination directory.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p96f-8xj2-g85p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140237"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140238",
    "cveID": "CVE-2026-140238",
    "slug": "cve-2026-140238",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Newline injection in PAX extended-header records enables entry-attribute forgery (path overwrite → npm postinstall RCE on Windows)",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "node-tar's PAX extended-header record framing is not enforced by byte length, so a newline embedded in any PAX value is reinterpreted on extraction as a record boundary. This lets an attacker forge arbitrary PAX records (path, linkpath, size, uid, ...) for an entry, overriding its real header-derived attributes.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mpg7-vg3p-wc3m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140238"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140239",
    "cveID": "CVE-2026-140239",
    "slug": "cve-2026-140239",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Global PAX extended header injects attacker-controlled linkpath into tar.Parser entries, bypassing strict-mode validation",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "A tar archive with a Global Extended Header (PAX type g) with a linkpath field injects that value into every entry returned by tar.Parser , including plain File and Directory entries, with zero warnings under strict: true. This happens because header.js's #slurp() correctly excludes linkpath from global headers, but read-entry.js's #slurp() does not apply the same filter.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ffhw-4r4q-5cwv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140239"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140240",
    "cveID": "CVE-2026-140240",
    "slug": "cve-2026-140240",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: A small archive exhausts memory or CPU through path-reservation bookkeeping",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-401",
    "ransomware": false,
    "description": "The GHSA-f5x3-32g6-xq36 fix bounded the depth (component count) of entry.path with maxDepth. The path-reservation code still computes every ancestor prefix of each reserved path, and its cost grows with the number of components multiplied by the path length. That bound doesn't apply to linkpath, nor to long components within the depth limit.",
    "requiredAction": "Upgrade tar to version 8.0.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7c32-79xj-j3jp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140240"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140241",
    "cveID": "CVE-2026-140241",
    "slug": "cve-2026-140241",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar crashes the process with an uncaught exception on a 4-byte zstd magic header when the Node runtime lacks native zstd",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "An unauthenticated remote-input denial of service allows a four-byte file to crash any process that lists or extracts it with node-tar's asynchronous file API, on any Node runtime without native zlib zstd support (Node 18.x, 20.x, 21.x, 22.0-22.14, 23.0-23.7, all of which satisfy the package's declared engines: node >= 18).",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-72fp-85cc-g945"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140241"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140242",
    "cveID": "CVE-2026-140242",
    "slug": "cve-2026-140242",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Non-finite PAX size (Infinity) bypasses validation, causing extraction entry loss and an uncaught exception when re-packing",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-1284",
    "ransomware": false,
    "description": "tar (node-tar) does not validate that a numeric size value supplied through a PAX extended header (typeflag x) is finite before it is applied to the following archive entry. A PAX record such as 17 size=Infinity\\n is coerced to the JavaScript number Infinity and accepted, because the only guard on the value is a >= 0 check and Infinity >= 0 is true.",
    "requiredAction": "Upgrade tar to version 7.5.24 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ph3c-p786-j4rp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140242"
      }
    ],
    "source": "GITHUB"
  }
];
