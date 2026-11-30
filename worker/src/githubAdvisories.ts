export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-69217",
    "cveID": "CVE-2026-69217",
    "slug": "cve-2026-69217",
    "vendor": "Java (Maven)",
    "product": "org.http4s:http4s-ember-core_2.12",
    "name": "http4s: Ember Server Accepts Duplicate Content-Length Headers",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-444",
    "ransomware": false,
    "description": "Ember's HTTP/1.1 parser accepts a request that carries two Content-Length headers with differing values, accepting the latter value. RFC 9112 §6.3 requires a recipient to respond 400 (Bad Request) and close the connection. When an Ember server is deployed behind a intermediary that frames on a different occurrence of the header, HTTP request smuggling (CL.CL desync) is possible.",
    "requiredAction": "Upgrade org.http4s:http4s-ember-core_2.12 to version 0.23.35 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p83c-4wj9-p6w9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69217"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69212",
    "cveID": "CVE-2026-69212",
    "slug": "cve-2026-69212",
    "vendor": "Java (Maven)",
    "product": "org.http4s:http4s-client_2.12",
    "name": "http4s: FollowRedirect exposes sensitive headers on same-authority HTTPS-to-HTTP redirects",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "The FollowRedirect client middleware strips sensitive headers (e.g., Authorization, Cookie) headers only when the redirect target has a different authority. Because authority excludes the scheme, a redirect from to (same authority) is treated as same-origin, and the sensitive headers are propagated over the plaintext hop where a network observer can capture them.",
    "requiredAction": "Upgrade org.http4s:http4s-client_2.12 to version 0.23.35 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2rgg-r783-mrx4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69212"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69211",
    "cveID": "CVE-2026-69211",
    "slug": "cve-2026-69211",
    "vendor": "Java (Maven)",
    "product": "org.http4s:http4s-core_2.12",
    "name": "http4s: Set-Cookie rendering does not escape attribute delimiters",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-113",
    "ransomware": false,
    "description": "ResponseCookie.render writes the cookie name, content, domain, path, and extension fields verbatim, with no sanitization of ; or control characters. An application that places attacker-controlled data into any of these fields lets the attacker inject additional cookie attributes (Domain=, Path=, SameSite=None, etc.) by embedding ; , widening a cookie's scope or downgrading its protections.",
    "requiredAction": "Upgrade org.http4s:http4s-core_2.12 to version 0.23.35 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7qh7-rghh-698h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69211"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69210",
    "cveID": "CVE-2026-69210",
    "slug": "cve-2026-69210",
    "vendor": "Java (Maven)",
    "product": "org.http4s:http4s-core_2.12",
    "name": "http4s WebSocket decoder accepts negative length, causing infinite decode loop",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-835",
    "ransomware": false,
    "description": "WebSocket's FrameTranscoder.bodyLength reads a 64-bit extended payload length and rejects only values greater than Integer.MAX_VALUE. A negative length passes validation. This makes the decoder return an empty frame without advancing the buffer, and drives the decode loop into an uninterruptible infinite loop. This pins a CPU and grows an ArrayBuffer unbounded.",
    "requiredAction": "Upgrade org.http4s:http4s-core_2.12 to version 0.23.35 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3j86-pj9g-jchr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69210"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137182",
    "cveID": "CVE-2026-137182",
    "slug": "cve-2026-137182",
    "vendor": "Go",
    "product": "tinyauth · tinyauthapp",
    "name": "Tinyauth: Nginx authentication bypass via spoofed X-Original-URL header",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-807",
    "ransomware": false,
    "description": "Summary Tinyauth's Nginx forward-auth endpoint trusts the client-supplied X-Original-URL header when determining which application's access controls to enforce. This allows an attacker to bypass authentication by referencing another application's public path or bypass application-specific access restrictions by referencing an application they are authorized to access.",
    "requiredAction": "Upgrade tinyauth · tinyauthapp to version 1.0.1-0.20260825140756-847d8325c70b or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vx8c-f5hh-c8pf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137182"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69200",
    "cveID": "CVE-2026-69200",
    "slug": "cve-2026-69200",
    "vendor": "npm",
    "product": "node-opcua-client",
    "name": "node-opcua-client is vulnerable to prototype pollution via fieldsToJson()",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "A Prototype Pollution vulnerability exists in node-opcua-client@2.144.0 due to an unsafe internal implementation of the fieldsToJson() function, which allows attackers to inject malicious properties into the global prototype chain via unsanitized field names.",
    "requiredAction": "Upgrade node-opcua-client to version 2.139.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cv5q-7543-48q4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69200"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69181",
    "cveID": "CVE-2026-69181",
    "slug": "cve-2026-69181",
    "vendor": "Composer",
    "product": "tastyigniter/tastyigniter",
    "name": "TastyIgniter permits Path Traversal in Media Upload",
    "dateAdded": "2026-11-25",
    "dueDate": "",
    "cvss": 7.6,
    "severity": "High",
    "cwe": "CWE-23",
    "ransomware": false,
    "description": "Arbitrary file write outside media/uploads/",
    "requiredAction": "Upgrade tastyigniter/tastyigniter to version 4.3.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rj59-9f77-mvg5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69181"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69179",
    "cveID": "CVE-2026-69179",
    "slug": "cve-2026-69179",
    "vendor": "Composer",
    "product": "tastyigniter/tastyigniter",
    "name": "TastyIgniter allows Remote Code Execution (RCE) via Unrestricted file upload in Media Manager",
    "dateAdded": "2026-11-25",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-434",
    "ransomware": false,
    "description": "Media manager accepts .htaccess file which can be used to perform RCE.",
    "requiredAction": "Upgrade tastyigniter/tastyigniter to version 4.3.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7wwv-x6mc-pxqx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69179"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69178",
    "cveID": "CVE-2026-69178",
    "slug": "cve-2026-69178",
    "vendor": "Composer",
    "product": "tastyigniter/tastyigniter",
    "name": "TastyIgniter mail template editor allows remote code execution via server-side template injection",
    "dateAdded": "2026-11-25",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-1336",
    "ransomware": false,
    "description": "Where: POST /admin/mail_templates/edit/{id} → body field Who can trigger: Any admin user with Admin.MailTemplates permission Impact: Arbitrary PHP execution on the server — full RCE",
    "requiredAction": "Upgrade tastyigniter/tastyigniter to version 4.3.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-743w-g9pf-8p94"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69178"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-69177",
    "cveID": "CVE-2026-69177",
    "slug": "cve-2026-69177",
    "vendor": "Composer",
    "product": "tastyigniter/tastyigniter",
    "name": "TastyIgniter allows stored XSS via file upload",
    "dateAdded": "2026-11-25",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "—",
    "ransomware": false,
    "description": "Stored XSS via uploading SVG files",
    "requiredAction": "Upgrade tastyigniter/tastyigniter to version 4.3.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mqg7-fw3f-mhp7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-69177"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-68539",
    "cveID": "CVE-2026-68539",
    "slug": "cve-2026-68539",
    "vendor": "Rust (Cargo)",
    "product": "fulgur",
    "name": "fulgur allows Unbounded string-set value accumulation causes memory/CPU exhaustion (denial of service)",
    "dateAdded": "2026-11-25",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "fulgur converts untrusted HTML/CSS into PDF, commonly on a server that processes input supplied by many tenants. In versions from 0.4.4 up to (but not including) the patched release, the CSS string-set named-string values resolved from a document were accumulated per element with no memory budget, letting a small crafted document amplify into large retained memory (and the CPU to copy it) — a...",
    "requiredAction": "Upgrade fulgur to version 0.28.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vw2v-g4x7-xcqg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-68539"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-65971",
    "cveID": "CVE-2026-65971",
    "slug": "cve-2026-65971",
    "vendor": "Composer",
    "product": "power-components/livewire-powergrid",
    "name": "livewire-powergrid: SQL injection via sortDirection in naturalSort queries",
    "dateAdded": "2026-11-25",
    "dueDate": "",
    "cvss": 7.6,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "The public Livewire property sortDirection is interpolated verbatim into a raw SQL ORDER BY clause and is not restricted to asc/desc, allowing arbitrary SQL injection through POST /livewire/update.",
    "requiredAction": "Upgrade power-components/livewire-powergrid to version 6.10.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7fgc-3h6c-698r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-65971"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-65973",
    "cveID": "CVE-2026-65973",
    "slug": "cve-2026-65973",
    "vendor": "Composer",
    "product": "petebishwhip/laradocs",
    "name": "laradocs  Command injection via unescaped Node.js binary path in KaTeX SSR",
    "dateAdded": "2026-11-25",
    "dueDate": "",
    "cvss": 6.4,
    "severity": "Medium",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "Local command injection (CWE-78) in server-side KaTeX rendering via an unescaped Node.js binary path in a proc_open() command string.",
    "requiredAction": "Upgrade petebishwhip/laradocs to version 1.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h746-qpxh-ph7g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-65973"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-64670",
    "cveID": "CVE-2026-64670",
    "slug": "cve-2026-64670",
    "vendor": "npm",
    "product": "@waline/client",
    "name": "@waline/client vulnerable to stored XSS through unsanitized comment edit previews",
    "dateAdded": "2026-11-25",
    "dueDate": "",
    "cvss": 9.3,
    "severity": "Critical",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "@waline/client renders the comment editor's live preview with marked and no sanitizer (utils/markdown.ts), and the preview is injected with v-html. When a comment is edited, the editor is seeded with the comment's raw, un-sanitized body (orig). Only administrators and the comment owner can edit.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-crj3-q72p-ggqm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64670"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-64855",
    "cveID": "CVE-2026-64855",
    "slug": "cve-2026-64855",
    "vendor": "Pip",
    "product": "soapbar",
    "name": "soapbar: verify_envelope_bsp accepts an unauthenticated embedded certificate (signature forgery / authentication bypass)",
    "dateAdded": "2026-11-24",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "verify_envelope_bsp() derived its trust anchor from the message it was verifying. It read the X.509 certificate out of the caller-untrusted wsse:BinarySecurityToken, validated only that certificate's not-before / not-after dates, and then verified the signature against that same certificate. There was no CA-chain validation, no issuer/subject allowlist, and no pinning.",
    "requiredAction": "Upgrade soapbar to version 0.13.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-859w-52fx-hcm6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64855"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59191",
    "cveID": "CVE-2026-59191",
    "slug": "cve-2026-59191",
    "vendor": "Composer",
    "product": "cakephp/twig-view",
    "name": "TwigView FileLoader may allow arbitrary file reads through user-controlled template paths",
    "dateAdded": "2026-11-24",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "If FileLoader::findTemplate() is supplied un-validated user controlled data, arbitrary files can be read. 1.3.3 and 2.1.2 contain a fix for this issue. Don't supply user controlled data to include and extends tags.",
    "requiredAction": "Upgrade cakephp/twig-view to version 1.3.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hq9r-72jq-2pxp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59191"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59831",
    "cveID": "CVE-2026-59831",
    "slug": "cve-2026-59831",
    "vendor": "Go",
    "product": "cli (v2) · cli",
    "name": "GitHub CLI gh codespace jupyter may allow code execution via unvalidated URLs from malicious Codespaces",
    "dateAdded": "2026-11-24",
    "dueDate": "",
    "cvss": 4.4,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "A security vulnerability has been identified in GitHub CLI that could allow remote code execution when users connect to a malicious Codespace using the gh codespace jupyter command. The command opens JupyterLab by launching a URL in the user's browser, but that URL is supplied by a process running inside the Codespace and the CLI opens it without validating it.",
    "requiredAction": "Upgrade cli (v2) · cli to version 2.96.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8cg3-r6g9-fpg2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59831"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-jp3c-6v3g-mpxv",
    "cveID": "GHSA-jp3c-6v3g-mpxv",
    "slug": "ghsa-jp3c-6v3g-mpxv",
    "vendor": "Go",
    "product": "dhcp · insomniacslk",
    "name": "github.com/insomniacslk/dhcp permits denial of service through a malformed IPv4 payload length",
    "dateAdded": "2026-11-24",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-1284",
    "ransomware": false,
    "description": "In github.com/insomniacslk/dhcp/dhcpv4/nclient4, BroadcastRawUDPConn.ReadFrom does not validate that the IPv4 payload length is sufficient to hold a UDP header before calculating the DHCP payload length. A frame with an IPv4 total-length field specifying fewer than eight payload bytes results in a negative DHCP length, causing a panic in buf.Consume due to a negative slice bound.",
    "requiredAction": "Upgrade dhcp · insomniacslk to version 0.0.0-20260719225207-c76316d4aa82 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jp3c-6v3g-mpxv"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59818",
    "cveID": "CVE-2026-59818",
    "slug": "cve-2026-59818",
    "vendor": "Go",
    "product": "go.etcd.io/etcd/v3",
    "name": "etcd: CRL enforcement bypass on gRPC listener when `--listen-client-http-urls` is configured",
    "dateAdded": "2026-11-24",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "_What kind of vulnerability is it? Who is impacted?_ When etcd is configured with --listen-client-http-urls to split the HTTP and gRPC client endpoints onto separate listeners, the --client-crl-file Certificate Revocation List is not enforced on the gRPC listener.",
    "requiredAction": "Upgrade go.etcd.io/etcd/v3 to version 3.5.32 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3wh4-j44w-pg92"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59818"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59726",
    "cveID": "CVE-2026-59726",
    "slug": "cve-2026-59726",
    "vendor": "npm",
    "product": "ruflo",
    "name": "ruflo MCP bridge allows unauthenticated remote code execution in default Docker Compose deployments",
    "dateAdded": "2026-11-24",
    "dueDate": "",
    "cvss": 10,
    "severity": "Critical",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "The MCP bridge shipping in ruflo/docker-compose.yml exposed POST /mcp with no authentication. The docker-compose defaults bound the bridge and MongoDB to all interfaces.",
    "requiredAction": "Upgrade ruflo to version 3.16.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c4hm-4h84-2cf3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59726"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63305",
    "cveID": "CVE-2026-63305",
    "slug": "cve-2026-63305",
    "vendor": "Composer",
    "product": "wwbn/avideo",
    "name": "AVideo API FFmpeg process permits OS command injection via notifyCode/callback",
    "dateAdded": "2026-11-24",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "The standalone FFmpeg execution endpoint plugin/API/standAlone/ffmpeg.json.php builds a shell command string that is passed to execAsync() and run via nohup sh -c \"<command>\".",
    "requiredAction": "Upgrade wwbn/avideo to version 29.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g9x9-q7qj-6mv5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63305"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59192",
    "cveID": "CVE-2026-59192",
    "slug": "cve-2026-59192",
    "vendor": "Composer",
    "product": "cakephp/twig-view",
    "name": "Cakephp twig-view unserialize Twig filter allows arbitrary object deserialization",
    "dateAdded": "2026-11-24",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-502",
    "ransomware": false,
    "description": "The unserialize filter has no restriction on which classes are allowed. This can be used as a deserialization remote-code-execution gadget. 1.3.3 and 2.1.2 contain a fix for this issue. The fix may impact backwards compatibility if you are relying on deserializing PHP objects in your templates. Don't use the unserialize filter.",
    "requiredAction": "Upgrade cakephp/twig-view to version 1.3.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-48qj-5wxh-m8hc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59192"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63304",
    "cveID": "CVE-2026-63304",
    "slug": "cve-2026-63304",
    "vendor": "Composer",
    "product": "wwbn/avideo",
    "name": "AVideo API vulnerable to OS command injection through an unescaped FFmpeg process keyword",
    "dateAdded": "2026-11-23",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "The helper listFFmpegProcesses($keyword) in plugin/API/standAlone/functions.php builds a shell pipeline by interpolating $keyword inside single quotes and running it with exec(): The two callers in plugin/API/standAlone/ffmpeg.json.php (the list mode and the isKeywordRunning mode) pass the RAW decrypted codeToExec field, not the sanitized $keyword variable that the endpoint allowlists elsewhere.",
    "requiredAction": "Upgrade wwbn/avideo to version 29.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j44m-77cc-p3cc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63304"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63476",
    "cveID": "CVE-2026-63476",
    "slug": "cve-2026-63476",
    "vendor": "npm",
    "product": "isomorphic-git",
    "name": "isomorphic-git allows unbounded memory allocation from attacker-controlled delta target size (DoS)",
    "dateAdded": "2026-11-23",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "When applying a delta object from a packfile, isomorphic-git reads a server-controlled targetSize and calls Buffer.alloc(targetSize) with no upper bound. A single malicious HTTP response to git.clone()/git.fetch() can force a ~2 GB allocation → memory exhaustion / DoS (process killed on memory-constrained hosts).",
    "requiredAction": "Upgrade isomorphic-git to version 1.38.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9x82-4j54-863h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63476"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77423",
    "cveID": "CVE-2026-77423",
    "slug": "cve-2026-77423",
    "vendor": "Java (Maven)",
    "product": "org.jline:jline-builtins",
    "name": "jline3 leads to ReDoS in Built-in Less Viewer Search",
    "dateAdded": "2026-11-23",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "The JLine3 built-in less pager compiles user-supplied search patterns directly as Java regular expressions with no sanitization, timeout, or backtracking bound. A malicious pattern such as (a+)+b can trigger catastrophic backtracking and hang the session thread at 100% CPU.",
    "requiredAction": "Upgrade org.jline:jline-builtins to version 3.30.15 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2v9w-34q6-wpqx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77423"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63410",
    "cveID": "CVE-2026-63410",
    "slug": "cve-2026-63410",
    "vendor": "RubyGems",
    "product": "secp256k1-native",
    "name": "secp256k1-native has a compiler-induced timing side channel in scalar multiplication",
    "dateAdded": "2026-11-23",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-208",
    "ransomware": false,
    "description": "Point#mul — the default, constant-time scalar multiplication and the library's headline secret-scalar operation — could leak timing information about the secret scalar (a private key or ECDSA-style nonce in a downstream consumer) not because of a source-level bug, but because the compiler reconstructed a branch from branchless source.",
    "requiredAction": "Upgrade secp256k1-native to version 0.18.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vp2j-gqfm-r3cf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63410"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-58262",
    "cveID": "CVE-2026-58262",
    "slug": "cve-2026-58262",
    "vendor": "Go",
    "product": "klever-go · klever-io",
    "name": "Klever Go counts bitmap padding bits toward BLS quorum, allowing blocks with insufficient signatures",
    "dateAdded": "2026-11-23",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "When validating an incoming block header, HeaderSigVerifier.verifyConsensusSize counts every set bit in PubKeysBitmap — including bits that correspond to no validator (the padding bits of the final byte, which exist whenever the consensus group size is not a multiple of 8).",
    "requiredAction": "Upgrade klever-go · klever-io to version 1.7.20 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f9h7-4mmq-vgcq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58262"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63402",
    "cveID": "CVE-2026-63402",
    "slug": "cve-2026-63402",
    "vendor": "npm",
    "product": "i18next",
    "name": "i18next deepExtend recurses into inherited built-ins, allowing corruption of shared built-in objects (DoS)",
    "dateAdded": "2026-11-23",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-471",
    "ransomware": false,
    "description": "deepExtend in src/utils.js (reached via the public addResourceBundle(lng, ns, data, deep, overwrite) API) checked key existence with the in operator, which walks the prototype chain. A source key matching an inherited built-in (e.g. hasOwnProperty, toString, valueOf) therefore caused the function to recurse into the shared object on Object.prototype.",
    "requiredAction": "Upgrade i18next to version 26.3.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6jcc-5g8w-32mx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63402"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-22865",
    "cveID": "CVE-2026-22865",
    "slug": "cve-2026-22865",
    "vendor": "Java (Maven)",
    "product": "org.gradle:gradle-core",
    "name": "Gradle causes failure to disable repositories exposing builds to malicious artifacts",
    "dateAdded": "2026-11-23",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-494",
    "ransomware": false,
    "description": "When resolving dependencies, Gradle searches repositories in declaration order. If it encounters connection errors, Gradle will disable the repository and fail dependency resolution. This is necessary for both reproducibility and security reasons to prevent dependencies from being resolved from other repositories without warning.",
    "requiredAction": "Upgrade org.gradle:gradle-core to version 8.14.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mqwm-5m85-gmcv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-22865"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-22816",
    "cveID": "CVE-2026-22816",
    "slug": "cve-2026-22816",
    "vendor": "Java (Maven)",
    "product": "org.gradle:gradle-core",
    "name": "Gradle causes Failure to disable repositories can expose builds to malicious artifacts",
    "dateAdded": "2026-11-23",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-494",
    "ransomware": false,
    "description": "When resolving dependencies, Gradle searches repositories in declaration order. If it encounters connection errors, Gradle will disable the repository and fail dependency resolution. This is necessary for both reproducibility and security reasons to prevent dependencies from being resolved from other repositories without warning.",
    "requiredAction": "Upgrade org.gradle:gradle-core to version 8.14.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w78c-w6vf-rw82"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-22816"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-122247",
    "cveID": "CVE-2026-122247",
    "slug": "cve-2026-122247",
    "vendor": "npm",
    "product": "@budibase/server",
    "name": "Budibase: Unauthenticated global-admin & database creation via tenant-confusion bypass of the one-time init guard (`POST /api/global/users/init`)",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "On a self-hosted, single-tenant Budibase instance (multiTenancy:false), the public bootstrap endpoint POST /api/global/users/init remains fully exploitable after the instance has been provisioned. Its \"already initialised\" guard (checkAnyUserExists()) is evaluated inside a tenant-scoped database context derived from an attacker-controlled tenantId in the request body.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-25qc-m4pw-2w8r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-122247"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-122244",
    "cveID": "CVE-2026-122244",
    "slug": "cve-2026-122244",
    "vendor": "npm",
    "product": "@budibase/server",
    "name": "Budibase: Cross-privilege Stored XSS in the Budibase Builder via broken HTML-escaping in `jsonFormatter.format()` rendered through `{@html}` in the CSP-less Builder origin",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "A low-privileged application end-user (role BASIC - not a builder or admin, and on a public data-collection form, an unauthenticated visitor) can store an HTML/JavaScript payload in ordinary row data.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r2q3-7m4h-63qg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-122244"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-132276",
    "cveID": "CVE-2026-132276",
    "slug": "cve-2026-132276",
    "vendor": "Pip",
    "product": "wcmatch",
    "name": "wcmatch: Polynomial-time ReDoS when matching untrusted names against multi-star patterns (default flags)",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "With default flags, a pattern that contains several wildcards takes polynomial time, O(n^k) for k stars, to reject a crafted file name. The pattern is an ordinary developer constant such as ____.csv; only the string being matched comes from the attacker. A 255-byte file name (the maximum on common filesystems) takes 73 s with fnmatch.fnmatch() and 86 s with glob.globmatch().",
    "requiredAction": "Upgrade wcmatch to version 11.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-53pm-wgxf-c6qf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-132276"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-132277",
    "cveID": "CVE-2026-132277",
    "slug": "cve-2026-132277",
    "vendor": "Pip",
    "product": "inscriptis",
    "name": "Inscriptis: Quadratic memory growth from sibling <table> elements in get_text()",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Every sibling adds another level of the parent's indentation, so the size of get_text() output grows quadratically with the number of tables. In the measurements below, a 240 KB HTML document produces about 1 billion characters and uses about 1 GB of memory.",
    "requiredAction": "Upgrade inscriptis to version 2.7.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q87h-c5m7-659j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-132277"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-132275",
    "cveID": "CVE-2026-132275",
    "slug": "cve-2026-132275",
    "vendor": "Pip",
    "product": "svglib",
    "name": "svglib: Exponential resource consumption via nested <use> references in svg2rlg",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "svg2rlg() expands <use> references without any limit on the total number of expansions. Only direct cycles are rejected (CircularRefError). A group containing N <use> elements that point to another such group multiplies the work by N per nesting level, so an SVG of about 1.4 KB makes svglib clone and render over 100,000 nodes, taking tens of seconds of CPU time and hundreds of MiB of memory.",
    "requiredAction": "Upgrade svglib to version 2.3.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-555j-qj3j-c8jv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-132275"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104884",
    "cveID": "CVE-2026-104884",
    "slug": "cve-2026-104884",
    "vendor": "Composer",
    "product": "contao/core-bundle",
    "name": "contao/core-bundle: Cross-site scripting in the frontend search results",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Commit 23e8cca3136a hardened the search-result title against insert-tag/XSS by setting $objTemplate->title = StringUtil::specialchars(StringUtil::stripInsertTags($arrResult[$i]['title'])). But the legacy HTML5 template does not use that title variable - it prints the raw link variable, which is assigned without escaping.",
    "requiredAction": "Upgrade contao/core-bundle to version 5.3.50 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h57j-5f5m-789v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104884"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104883",
    "cveID": "CVE-2026-104883",
    "slug": "cve-2026-104883",
    "vendor": "Composer",
    "product": "contao/core-bundle",
    "name": "contao/core-bundle: Non-admin users can self-grant permissions that implicitly make them administrators",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "Commit 2b83a60f7763 (5.7.3) hardened the template editor: it added TemplateEditorModuleVoter + CheckTemplateEditorSaveListener so a non-admin cannot self-grant the tpl_editor backend module (editable PHP-capable templates permit server-side code execution). That voter supports only the modules field and the literal value tpl_editor.",
    "requiredAction": "Upgrade contao/core-bundle to version 5.3.50 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r9qp-pqx5-8369"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104883"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104882",
    "cveID": "CVE-2026-104882",
    "slug": "cve-2026-104882",
    "vendor": "Composer",
    "product": "contao/core-bundle",
    "name": "contao/core-bundle: Improper access control in the CSV import wizard",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-639",
    "ransomware": false,
    "description": "Custom backend module \"key\" actions are dispatched in Backend::getBackendModule() (Backend.php:322-327) after only the module-level USER_CAN_ACCESS_MODULE check - no per-record voter runs. A non-admin editor scoped to certain pages/forms can overwrite the tableitems/listitems/options of arbitrary tl_content / tl_form_field records outside their scope, defeating the per-record access control.",
    "requiredAction": "Upgrade contao/core-bundle to version 5.3.50 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-23w9-4pg3-xwm3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104882"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104881",
    "cveID": "CVE-2026-104881",
    "slug": "cve-2026-104881",
    "vendor": "Composer",
    "product": "contao/newsletter-bundle",
    "name": "contao/newsletter-bundle: Contao newsletter custom actions bypass channel-scoped authorization",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-639",
    "ransomware": false,
    "description": "Channel access is enforced only by the DataContainer voters (NewsletterChannelAccessVoter / NewsletterRecipientsAccessVoter, requiring USER_CAN_EDIT_CHANNEL), whose supportsType() fires exclusively for Create/Read/Update/DeleteAction subjects dispatched inside DC_Table's create/edit/delete methods.",
    "requiredAction": "Upgrade contao/newsletter-bundle to version 5.3.50 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3r9g-pfhv-3228"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104881"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77331",
    "cveID": "CVE-2026-77331",
    "slug": "cve-2026-77331",
    "vendor": "Pip",
    "product": "memtomem-stm",
    "name": "memtomem-stm: Concurrent LTM recovery can duplicate reconnects or reuse a cancelled transport session",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 2,
    "severity": "Low",
    "cwe": "CWE-362",
    "ransomware": false,
    "description": "Concurrent surfacing RPC failures can trigger more than one reconnect for the same dirty session, and cancellation during a post-reconnect retry can leave the replacement session reusable despite an interrupted protocol exchange.",
    "requiredAction": "Upgrade memtomem-stm to version 0.1.34 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-72jh-722p-rqr3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77331"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77332",
    "cveID": "CVE-2026-77332",
    "slug": "cve-2026-77332",
    "vendor": "Pip",
    "product": "memtomem-stm",
    "name": "memtomem-stm: Surfaced memory data can escape the Markdown compatibility boundary",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-116",
    "ransomware": false,
    "description": "Untrusted long-term and working-memory fields can introduce Markdown or HTML-compatible structure into the surfaced-memory envelope. A crafted memory may create misleading structural boundaries or visually conceal content. The private fix serializes every untrusted field as inert single-line data, validates copyable memory identifiers, and pins an explicit untrusted-data preamble.",
    "requiredAction": "Upgrade memtomem-stm to version 0.1.34 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-43hx-xm7w-3mhj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77332"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77309",
    "cveID": "CVE-2026-77309",
    "slug": "cve-2026-77309",
    "vendor": "Pip",
    "product": "ait-gui",
    "name": "AIT-GUI route chain allows unauthenticated Python execution in server process",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "A security issue exists where unauthenticated callers can instruct the AIT-GUI server to execute arbitrary Python scripts. The attack vector involves obtaining a session cookie through GET /, followed by a malicious POST /script/run request containing an absolute file path that bypasses the configured script directory restrictions.",
    "requiredAction": "Upgrade ait-gui to version 2.5.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jrjx-9jjw-747m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77309"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-61725",
    "cveID": "CVE-2026-61725",
    "slug": "cve-2026-61725",
    "vendor": "Rust (Cargo)",
    "product": "sevenz-rust2",
    "name": "sevenz-rust2: decompress builds each output path as dest.join(entry.name()) with no traversal guard, allowing a crafted .7z to write files outside the destination (Zip-Slip)",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "Extracting an attacker-supplied 7z archive can write files outside the destination directory. The 7z header stores each entry's path as a UTF-16 name with nothing constraining it to a relative, in-tree path.",
    "requiredAction": "Upgrade sevenz-rust2 to version 0.21.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qh76-45cr-8xrc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-61725"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63341",
    "cveID": "CVE-2026-63341",
    "slug": "cve-2026-63341",
    "vendor": "npm",
    "product": "aedes",
    "name": "Aedes has Uncaught Exception and Uncontrolled Resource Consumption",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "A remote Denial of Service (DoS) vulnerability, allows any remote client to cause a complete crash of the Aedes MQTT broker process. This is achieved by sending a specially crafted MQTT message (via PUBLISH or SUBSCRIBE), or by setting a Will message with such a topic, containing a highly recursive topic string (e.g., with thousands of '/' delimiters).",
    "requiredAction": "Upgrade aedes to version 1.1.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xxqp-5qx8-gj5q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63341"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-58254",
    "cveID": "CVE-2026-58254",
    "slug": "cve-2026-58254",
    "vendor": "Go",
    "product": "nats-server (v2) · nats-io",
    "name": "nats-server Leaf node connections bypass Nats-Trace-Dest permission check",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "NATS.io is a high performance open source pub-sub distributed communication technology, built for the cloud, on-premise, IoT and edge computing. The NATS Server supports leafnode connections between servers and message tracing through NATS headers. Message trace destination checks were applied to ordinary client connections but not consistently to messages arriving through leafnode connections.",
    "requiredAction": "Upgrade nats-server (v2) · nats-io to version 2.12.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p3j5-5hrq-p75h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-58254"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-35376",
    "cveID": "CVE-2026-35376",
    "slug": "cve-2026-35376",
    "vendor": "Rust (Cargo)",
    "product": "uu_chcon",
    "name": "chcon: recursive relabel not anchored to traversal dirfd (TOCTOU)",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 4.5,
    "severity": "Medium",
    "cwe": "CWE-59",
    "ransomware": false,
    "description": "chcon resolved recursive targets from fts_accpath with a fresh path lookup, so traversal and the SELinux get/set were not bound to traversal directory state. A privileged recursive relabel can be redirected to unintended objects under rename/symlink races. Fix opens targets with openat against the traversal cwd fd before the SELinux operation.",
    "requiredAction": "Upgrade uu_chcon to version 0.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9rv8-9hvg-92mq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-35376"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-35377",
    "cveID": "CVE-2026-35377",
    "slug": "cve-2026-35377",
    "vendor": "Rust (Cargo)",
    "product": "uu_env",
    "name": " uu_env incorrectly rejects backslashes within single-quoted strings accepted by GNU env",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "In env -S, GNU keeps backslashes literal inside single quotes (except \\\\ and \\'); uutils errors on sequences like \\a. This is the backslash-handling issue of the broader -S/--split-string parsing divergence. --- _Zellic private finding (zellic-ext/coreutils-private PR #117).",
    "requiredAction": "Upgrade uu_env to version 0.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xhrc-7f76-vh96"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-35377"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-35374",
    "cveID": "CVE-2026-35374",
    "slug": "cve-2026-35374",
    "vendor": "Rust (Cargo)",
    "product": "uu_split",
    "name": "split: TOCTOU output-open allows truncating a swapped file",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-59",
    "ransomware": false,
    "description": "split checks input/output identity by path before opening the output, then opens with truncation, leaving a race window on mutable path components. GNU opens first and compares the opened output inode against the input before truncating. The race can cause split to truncate/write a file different from the one validated — including the input file or another file the process can access.",
    "requiredAction": "Upgrade uu_split to version 0.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fjjq-8hw5-cf9f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-35374"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104773",
    "cveID": "CVE-2026-104773",
    "slug": "cve-2026-104773",
    "vendor": "Pip",
    "product": "ckan",
    "name": "CKAN: Session Fixation in Registration View",
    "dateAdded": "2026-11-20",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-384",
    "ransomware": false,
    "description": "Web user registration form is vulnerable to session fixation if the site is configured with server-side session storage (CKAN uses cookie-based session storage by default). The attacker would need to either set a cookie on the victim's browser or steal the victim's currently valid session. Session identifiers are now regenerated after registration.",
    "requiredAction": "Upgrade ckan to version 2.10.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6499-jgj4-2wpf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104773"
      }
    ],
    "source": "GITHUB"
  }
];
