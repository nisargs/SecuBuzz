export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-97379",
    "cveID": "CVE-2026-97379",
    "slug": "cve-2026-97379",
    "vendor": "RubyGems",
    "product": "dragonfly",
    "name": "Dragonfly: Content-Disposition CRLF Header Injection",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-113",
    "ransomware": false,
    "description": "Malicious users could potentially upload files with filenames containing \\r\\n characters. If Dragonfly happens to be running in a server that is not checking/sanitizing headers for CRLF characters then it could be used to inject new headers, given that responses from Dragonfly include the header Content-Disposition: filename=\"FILENAME\".",
    "requiredAction": "Upgrade dragonfly to version 1.4.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m823-94r5-rmmj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-97379"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-84991",
    "cveID": "CVE-2026-84991",
    "slug": "cve-2026-84991",
    "vendor": "npm",
    "product": "whatsapp-api-js",
    "name": "whatsapp-api-js: Pre-auth Unbounded Webhook Body Buffering DoS",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "The whatsapp-api-js library's built-in node:http and vercel webhook middlewares buffer the entire HTTP POST body into server memory before verifying the WhatsApp x-hub-signature-256 signature. An unauthenticated remote attacker can POST an arbitrarily large body to the webhook endpoint, exhausting the server process's memory and causing a denial of service.",
    "requiredAction": "Upgrade whatsapp-api-js to version 6.2.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-647v-fx48-f595"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-84991"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85281",
    "cveID": "CVE-2026-85281",
    "slug": "cve-2026-85281",
    "vendor": "npm",
    "product": "express-restify-mongoose",
    "name": "express-restify-mongoose: NoSQL injection via unfiltered $where/$function/$accumulator in user-supplied query parameter",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-943",
    "ransomware": false,
    "description": "express-restify-mongoose accepts arbitrary MongoDB query operators from HTTP query parameters without sanitization. An unauthenticated remote attacker can inject $where (or $function/$accumulator in aggregate contexts) to execute server-side JavaScript on the MongoDB instance, enabling denial of service via sleep(), boolean-based data exfiltration of any field value, and authentication bypass.",
    "requiredAction": "Upgrade express-restify-mongoose to version 9.0.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5r4m-2pw8-7gvw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85281"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-81492",
    "cveID": "CVE-2026-81492",
    "slug": "cve-2026-81492",
    "vendor": "Go",
    "product": "phonenumbers · nyaruka",
    "name": "phonenumbers: Unbounded allocation in Format()/IsValidNumber() via untrusted PhoneNumber.NumberOfLeadingZeros",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "GetNationalSignificantNumber() allocates a byte slice whose length is taken directly from the number_of_leading_zeros field of the PhoneNumber protobuf message, with no upper bound. This function is called transitively by Format, FormatByPattern, IsValidNumber, GetNumberType, GetRegionCodeForNumber, IsPossibleNumber, GetTimezonesForNumber and others.",
    "requiredAction": "Upgrade phonenumbers · nyaruka to version 1.8.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4h7c-rcfg-mqmw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81492"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-81193",
    "cveID": "CVE-2026-81193",
    "slug": "cve-2026-81193",
    "vendor": "Go",
    "product": "phonenumbers · nyaruka",
    "name": "phonenumbers: Remote panic in Parse() via crafted RFC3966 input with `tel:` after `;phone-context=`",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "phonenumbers.Parse() panics with slice bounds out of range when given an RFC3966-style string in which the literal tel: appears after the ;phone-context= parameter.",
    "requiredAction": "Upgrade phonenumbers · nyaruka to version 1.8.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-374v-j3m9-frpm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-81193"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77284",
    "cveID": "CVE-2026-77284",
    "slug": "cve-2026-77284",
    "vendor": "Pip",
    "product": "morgan",
    "name": "Morgan: Path traversal via attacker-controlled filenames and URLs from a package index",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "Morgan's mirror command trusts the filename and url fields returned by a package index without validation. A malicious or compromised index — or a network attacker able to tamper with index responses — can supply a filename containing path separators or .., or a non-HTTP download URL, causing Morgan to write attacker-controlled content to arbitrary locations outside the index directory.",
    "requiredAction": "Upgrade morgan to version 0.15.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c57w-9q2x-54pc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77284"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63008",
    "cveID": "CVE-2026-63008",
    "slug": "cve-2026-63008",
    "vendor": "Composer",
    "product": "kimai/kimai",
    "name": "Kimai: DQL Injection via unsanitized search term meta-field name in SearchHelper",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "The SearchHelper class in Kimai interpolates user-controlled meta-field names from search terms directly into DQL (Doctrine Query Language) queries without sanitization. When a search term is formatted as FIELDNAME:VALUE, the FIELDNAME portion is parsed by SearchTermPart and used as-is to construct DQL subquery aliases via string concatenation in sprintf().",
    "requiredAction": "Upgrade kimai/kimai to version 2.60.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9cxw-hp3c-637x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63008"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62970",
    "cveID": "CVE-2026-62970",
    "slug": "cve-2026-62970",
    "vendor": "Pip",
    "product": "nextcloud-mcp-server",
    "name": "Nextcloud MCP Server: Unauthenticated cross-user scope tampering & disclosure on the user-management API (`/users/{id}/scopes` & `/access`)",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-306",
    "ransomware": false,
    "description": "The management endpoints PATCH /api/v1/users/{user_id}/scopes and GET /api/v1/users/{user_id}/access authenticate via _extract_basic_auth, which validates only that the Basic-auth username equals the {user_id} path segment — the password is never checked.",
    "requiredAction": "Upgrade nextcloud-mcp-server to version 0.126.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x88r-fhx7-52h6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62970"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-64854",
    "cveID": "CVE-2026-64854",
    "slug": "cve-2026-64854",
    "vendor": "Go",
    "product": "versitygw · versity",
    "name": "Versity Gateway: Pre-auth LDAP filter injection via access-key-id allows blind extraction of user secret keys",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 9.8,
    "severity": "Critical",
    "cwe": "CWE-90",
    "ransomware": false,
    "description": "A pre-authentication LDAP filter injection in the LDAP IAM backend allows any unauthenticated network attacker to extract the S3 secret key of any LDAP-backed user (including admin-role users) via a blind boolean oracle, and subsequently authenticate to the gateway as that user with full privileges.",
    "requiredAction": "Upgrade versitygw · versity to version 1.7.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h9jm-vfr6-ppcp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64854"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-64853",
    "cveID": "CVE-2026-64853",
    "slug": "cve-2026-64853",
    "vendor": "Go",
    "product": "versitygw · versity",
    "name": "Versity Gateway: CopyObject/UploadPartCopy object-key path traversal",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "versitygw validates the X-Amz-Copy-Source header with one parser (utils.ValidateCopySource) but the POSIX/ScoutFS storage backend re-parses the very same header with a different parser (backend.ParseCopySource) before joining it onto the on-disk path.",
    "requiredAction": "Upgrade versitygw · versity to version 1.7.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4j3m-92w4-89g3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64853"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62375",
    "cveID": "CVE-2026-62375",
    "slug": "cve-2026-62375",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.opendj:opendj-server-legacy",
    "name": "OpenDJ Unbounded VLV offset array allocation → memory-exhaustion DoS",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-190",
    "ransomware": false,
    "description": "A VLV by-offset request carries attacker-controlled beforeCount, afterCount and offset integers. VLVRequestControl.decode reads them with no range validation, and the by-offset evaluation computes count = 1 + beforeCount + afterCount and allocates new long[count] without clamping it to the actual list size.",
    "requiredAction": "Upgrade org.openidentityplatform.opendj:opendj-server-legacy to version 5.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q4wx-wj4j-4657"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62375"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-62373",
    "cveID": "CVE-2026-62373",
    "slug": "cve-2026-62373",
    "vendor": "Java (Maven)",
    "product": "org.openidentityplatform.opendj:opendj-server-legacy",
    "name": "OpenDJ: OpenAM JMX MBean-argument deserialization without a serial filter",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 6.6,
    "severity": "Medium",
    "cwe": "CWE-502",
    "ransomware": false,
    "description": "The CVE-2026-46495 fix scoped its JEP 290 deserialization filter to the JMX authentication credentials only (jmx.remote.rmi.server.credentials.filter.pattern). No connector-wide jmx.remote.rmi.server.serial.filter.pattern and no JVM-wide jdk.serialFilter are configured.",
    "requiredAction": "Upgrade org.openidentityplatform.opendj:opendj-server-legacy to version 5.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qj63-3vrg-vcfx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-62373"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77304",
    "cveID": "CVE-2026-77304",
    "slug": "cve-2026-77304",
    "vendor": "Pip",
    "product": "llm-council-core",
    "name": "LLM Council: verify() transmits committed credential files (.env, .npmrc, .yarnrc) to third-party LLM providers",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "llm-council-core's verify() assembles a prompt from file contents read out of a git snapshot and sends it to the configured third-party LLM provider(s) (OpenRouter, Anthropic, OpenAI, …). Two independent defects caused committed credential files to be included in that prompt, and therefore transmitted off-machine (CWE-200). 1. target_paths=None bypassed all filtering (#543).",
    "requiredAction": "Upgrade llm-council-core to version 0.39.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fpxw-qr53-pxfp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77304"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59972",
    "cveID": "CVE-2026-59972",
    "slug": "cve-2026-59972",
    "vendor": "npm",
    "product": "unzipper",
    "name": "unzipper: Zip Slip Arbitrary File Write via Sibling-Prefix Path Validation Bypass",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "A path traversal vulnerability exists in unzipper (latest version 0.12.3) that allows ZIP archive entries to be written outside the intended extraction directory. Although CVE-2018-1002203 addressed classic ../../ traversal attacks, the current protection relies on a string-prefix check that does not enforce directory boundaries.",
    "requiredAction": "Upgrade unzipper to version 0.12.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2756-j7rr-9464"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59972"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-115875",
    "cveID": "CVE-2026-115875",
    "slug": "cve-2026-115875",
    "vendor": "Pip",
    "product": "everos",
    "name": "EverOS: Path traversal in the knowledge document upload via unvalidated filename",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "Action: upgrade to everos 1.2.1. Every release except 1.1.4 is affected — see the table below for the exact ranges. The knowledge document upload used the client-supplied filename to build the path where the original file is stored, without validating it. A filename containing ..",
    "requiredAction": "Upgrade everos to version 1.1.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-grm3-hcqf-hm28"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-115875"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-104088",
    "cveID": "CVE-2026-104088",
    "slug": "cve-2026-104088",
    "vendor": "Go",
    "product": "openbao · openbao",
    "name": "OpenBao - Internal Operation Dispatching Leads to Token Creation",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 9.2,
    "severity": "Critical",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "OpenBao's request handling mechanism did not validate operation type when non-HTTP API requests were created, such as with inline authentication and workflows. Certain internal operation types would result in token issues when handled as a login request.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rh46-vc3j-w2w3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-104088"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140119",
    "cveID": "CVE-2026-140119",
    "slug": "cve-2026-140119",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar async extract: deep symlink linkpath reaches quadratic getDirs, causing uncatchable heap-exhaustion DoS",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "node-tar's default asynchronous extractor (tar.extract({file}) and the Unpack stream) serializes overlapping filesystem operations through a PathReservations system.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5qxq-cgm8-6j7r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140119"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140118",
    "cveID": "CVE-2026-140118",
    "slug": "cve-2026-140118",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Uncapped linkpath drives quadratic getDirs in async path reservation causing uncatchable OOM DoS",
    "dateAdded": "2026-12-07",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "tar's asynchronous extract path (tar.x, tar.extract, new Unpack()) runs an uncapped, quadratic PathReservations.getDirs() over entry.linkpath.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-343g-5v7x-x325"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140118"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140229",
    "cveID": "CVE-2026-140229",
    "slug": "cve-2026-140229",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Denial of service via unbounded memory allocation bypassing maxDecompressionRatio",
    "dateAdded": "2026-12-05",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "The maxDecompressionRatio guard tar added for GHSA-23hp-3jrh-7fpw is evaluated after node zlib has already materialized the inflated output, so it observes an allocation rather than bounding one. A remote, unauthenticated party who can hand tar.t()/tar.x() an archive can deny service with 65,608 bytes, at stock settings.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9239-v992-p74f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140229"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145366",
    "cveID": "CVE-2026-145366",
    "slug": "cve-2026-145366",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: Workload identity impersonation via a mis-encoded SAN when using an external certificate signer",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "A URI SAN is a context-specific, primitive GeneralName with tag number 6 (identifier octet 0x86). ExtractIDsFromSAN (san.go) matched on the tag number alone, ignoring the ASN.1 class and the constructed bit, and an unmapped tag fell through to a DNS identity.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261202212950-4c5fb90c6cb8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jjv7-h974-mjch"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145366"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145367",
    "cveID": "CVE-2026-145367",
    "slug": "cve-2026-145367",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: ztunnel does not enforce AuthorizationPolicy trust domain restrictions",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-636",
    "ransomware": false,
    "description": "In ambient mode, istiod does not correctly convert the trustDomains and notTrustDomains source fields, or the source.trustDomain condition, of an AuthorizationPolicy into the policy that ztunnel enforces. As a result, a DENY rule that relies on them can have no effect, and an ALLOW rule that combines them with other source fields can admit callers that it is meant to exclude.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261202191158-a07a301441fc or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2crx-44xc-8wq7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145367"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145371",
    "cveID": "CVE-2026-145371",
    "slug": "cve-2026-145371",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: istiod crash (DoS) via an endpointless DNS ServiceEntry attached to a waypoint",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "In ambient mode, a DNS or DNS_ROUND_ROBIN ServiceEntry that is enrolled in a waypoint but resolves to no endpoints makes istiod panic with a nil pointer dereference while generating the waypoint's inbound clusters.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261203004151-e22a6713da06 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g435-phf9-7g5m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145371"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145368",
    "cveID": "CVE-2026-145368",
    "slug": "cve-2026-145368",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: istiod crash (DoS) on an xDS NACK for an unsubscribed resource type",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "A discovery request with error_detail set (an xDS NACK) for a resource type the stream never subscribed to makes istiod dereference a nil pointer and exit. Both the state-of-the-world and delta ADS paths are affected. The plaintext xDS port 15010 requires no authentication, so any workload that can reach istiod can crash the control plane, and repeating the request keeps it down.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261203004201-f36614deb086 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r567-vfff-9c27"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145368"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145372",
    "cveID": "CVE-2026-145372",
    "slug": "cve-2026-145372",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "istiod crash-loop (DoS) via the gateway-name pod label when Gateway API is disabled",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "When Kubernetes Gateway API support is disabled (PILOT_ENABLE_GATEWAY_API=false), istiod can be made to panic with a nil pointer dereference through either of two paths: 1. adding the gateway.networking.k8s.io/gateway-name label to an injected workload pod (panic while generating the pod's inbound listeners), or 2.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261203004201-f36614deb086 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vwc3-94w5-r373"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145372"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145369",
    "cveID": "CVE-2026-145369",
    "slug": "cve-2026-145369",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio Gateway can bypass strict gateway merging via internal annotations",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 6.4,
    "severity": "Medium",
    "cwe": "CWE-807",
    "ransomware": false,
    "description": "Istio validation rejects the internal annotations internal.istio.io/parent-namespace and internal.istio.io/parents when users set them, but it does not reject internal.istio.io/gateway-semantics and internal.istio.io/service-account-name.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261202224500-02f27003a69d or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-94hp-7c48-x2x3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145369"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-145370",
    "cveID": "CVE-2026-145370",
    "slug": "cve-2026-145370",
    "vendor": "Go",
    "product": "istio.io/istio",
    "name": "Istio: Control-plane DoS via unbounded JWKS fetch in `RequestAuthentication`",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "istiod's JWKS resolver reads remote JWKS and OpenID discovery HTTP responses with no size limit. A principal able to create or update a RequestAuthentication can point jwksUri (or issuer, for OpenID discovery) at an endpoint that returns an arbitrarily large response, causing istiod to buffer the entire body in memory and be OOMKilled.",
    "requiredAction": "Upgrade istio.io/istio to version 0.0.0-20261202224451-323fcd3afbb9 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7vw6-2xxx-fch6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-145370"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144342",
    "cveID": "CVE-2026-144342",
    "slug": "cve-2026-144342",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Read-only local account can stall strict lock acquisition on Windows",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "On Windows, a local account with read access to a shared strict-lock claims directory can delay a later StrictSoftFileLock acquisition beyond its timeout. This requires an aged private record left by an interrupted acquisition. The observed effect was a delayed acquisition. Confirmed affected: = 4.2.12. Upgrade to 4.3.0. Windows acquisitions now validate private records and leave them in place.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jcqr-c9r9-vgjh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144342"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144338",
    "cveID": "CVE-2026-144338",
    "slug": "cve-2026-144338",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Shared-directory entries delay read-write locks beyond timeout",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "On POSIX, another account with write access to the parent directory of a SQLite lock database can make ReadWriteLock initialization and acquisition run past their requested timeout, even when the lock is free. AsyncReadWriteLock constructs the same backend on the event-loop thread, so a slow initialization can also delay other tasks. Confirmed affected: = 4.2.12. Upgrade to 4.3.0.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5qxg-3g64-7g62"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144338"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144334",
    "cveID": "CVE-2026-144334",
    "slug": "cve-2026-144334",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Planted Windows path prevents private soft-lock recovery",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-427",
    "ransomware": false,
    "description": "On Windows, a local account allowed to create drive-root directories can influence the owner identity recorded by SoftFileLock and MarkerSoftFileLock, including for locks in a private directory. If the holder dies, later processes can mistake the dead owner's marker for a remote hold and leave the lock unavailable. Confirmed affected: = 4.2.12. Upgrade to 4.3.0.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fmp2-7mgr-gp5h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144334"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144341",
    "cveID": "CVE-2026-144341",
    "slug": "cve-2026-144341",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Readable database oplock delays async cancellation on Windows",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-834",
    "ransomware": false,
    "description": "On Windows, another local account with read access to a SQLite lock database can delay cancellation of an AsyncReadWriteLock acquisition. The task and application shutdown can wait past the task deadline, up to the lock's own timeout. Older databases and deliberately shared databases may grant the necessary access. Confirmed affected: = 4.2.12. Upgrade to 4.3.0.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x9cq-qqfm-8972"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144341"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144382",
    "cveID": "CVE-2026-144382",
    "slug": "cve-2026-144382",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Linux overflow UID can admit attacker-owned lock trees",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-283",
    "ransomware": false,
    "description": "A Linux user namespace can report the same overflow UID for unrelated host accounts. When the namespace shares a sticky lock directory with the host, SoftReadWriteLock can accept another account's protocol tree as trusted and admit a reader while a writer holds the lock. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7mx6-8qvh-pvc4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144382"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144381",
    "cveID": "CVE-2026-144381",
    "slug": "cve-2026-144381",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Strict soft lock can chmod unrelated directory",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-732",
    "ransomware": false,
    "description": "In a group-writable directory without the sticky bit, StrictSoftFileLock can mistake an unrelated directory owned by the locking account for its coordination directory. It can change that directory's permissions and create a claims directory inside it, disrupting access for other users. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gqj6-5294-r46r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144381"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144353",
    "cveID": "CVE-2026-144353",
    "slug": "cve-2026-144353",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: ReadWriteLock can delete a private file from a leftover SQLite journal",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-73",
    "ransomware": false,
    "description": "A ReadWriteLock database can retain an untrusted SQLite journal after its directory changes from shared to private. Opening the database can delete an unrelated file that the locking account has permission to read and remove. Changing directory permissions does not remove existing journals. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hjx8-83j4-9x3q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144353"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144386",
    "cveID": "CVE-2026-144386",
    "slug": "cve-2026-144386",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftReadWriteLock heartbeat overwrites victim-owned files after inode reuse",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "A SoftReadWriteLock heartbeat can overwrite the beginning of an unrelated file with holder-record data. This requires a shared directory where another account can rename entries and a filesystem that reuses inode numbers. The overwrite was confirmed on ext4. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x3f4-g3q6-f985"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144386"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144351",
    "cveID": "CVE-2026-144351",
    "slug": "cve-2026-144351",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftFileLock recovery can admit two holders through a foreign-owned record",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "During stale-marker recovery, SoftFileLock can admit two holders if another account can create entries in a shared sticky lock directory. This requires a POSIX filesystem that supports atomic name exchange. An affected caller can enter a critical section while its peer still holds the lock. Versions 4.2.1 through 4.2.12 are affected. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-69rv-9gxw-r2jh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144351"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144350",
    "cveID": "CVE-2026-144350",
    "slug": "cve-2026-144350",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftFileLock recovery can admit two holders through a live break name",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "On POSIX filesystems with atomic name exchange, SoftFileLock can misidentify an active recovery record as abandoned. If another local account can create markers in the shared sticky lock directory, racing recoveries can let two holders enter the same critical section. Versions 4.2.1 through 4.2.12 are affected. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gvhc-qmqx-22pq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144350"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144385",
    "cveID": "CVE-2026-144385",
    "slug": "cve-2026-144385",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: ReadWriteLock write holds overlap after WAL header race",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "Two ReadWriteLock callers can both enter write critical sections if another account can modify their shared SQLite lock database. The overlap can occur when the database changes to write-ahead logging (WAL) while acquisition is waiting. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vggp-mrgc-7g8j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144385"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144387",
    "cveID": "CVE-2026-144387",
    "slug": "cve-2026-144387",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftReadWriteLock timeout overrun on growing generation log",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-835",
    "ransomware": false,
    "description": "An account with write access to a SoftReadWriteLock generation directory can keep an acquisition scanning beyond its timeout and consume CPU. The overrun was confirmed during write acquisition. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later. Each generation scan now has a work limit so acquisition can check its deadline between scans.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j77v-qg7h-37qr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144387"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144352",
    "cveID": "CVE-2026-144352",
    "slug": "cve-2026-144352",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: ReadWriteLock write holds overlap on read-only SQLite header",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-413",
    "ransomware": false,
    "description": "Two ReadWriteLock callers can both acquire a write lock if the shared SQLite database advertises a write format that SQLite treats as read-only. Another account needs write access to the lock database. The confirmed affected version is 4.2.12. Upgrade to filelock 4.3.0 or later. The lock rejects an unsupported SQLite write format before granting a hold.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v72p-9mx4-gh3c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144352"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144384",
    "cveID": "CVE-2026-144384",
    "slug": "cve-2026-144384",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Soft locks admit overlapping holders with a foreign procfs mount",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-667",
    "ransomware": false,
    "description": "On Linux, a soft lock can mistake a live holder for a stale one when the locking processes see a /proc mount from a different PID namespace. If the same numeric PID identifies an unrelated process in that namespace, changes to that process can allow two holders into the protected section at the same time. The confirmed affected release is filelock 4.2.12.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h4mc-mqxc-5vrm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144384"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144389",
    "cveID": "CVE-2026-144389",
    "slug": "cve-2026-144389",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Windows read-handle oplock holds stale soft-lock recovery past timeout",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-412",
    "ransomware": false,
    "description": "On Windows, a local account with read access to a stale soft-lock marker can delay recovery beyond the caller’s acquisition timeout. This affects SoftFileLock, MarkerSoftFileLock and SoftFileLease when another process holds a read-handle opportunistic lock on the stale marker. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6hxh-7x44-pwfg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144389"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144388",
    "cveID": "CVE-2026-144388",
    "slug": "cve-2026-144388",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Temporary-directory exhaustion can expose files through strict lock publication",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-59",
    "ransomware": false,
    "description": "On Unix, temporary-directory exhaustion during filelock import can disable a safeguard in StrictSoftFileLock publication. A local account with rename access to entries in a shared, non-sticky lock directory can gain read access to a file on the same filesystem. The confirmed case involved a world-readable file whose enclosing directory prevented access.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8f2v-28m2-26xx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144388"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144392",
    "cveID": "CVE-2026-144392",
    "slug": "cve-2026-144392",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Read-only oplock can hold strict lock acquisition past its timeout",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-412",
    "ransomware": false,
    "description": "On Windows, a local account with read access to an idle StrictSoftFileLock sentinel can delay acquisition beyond the requested timeout. A Windows opportunistic lock (oplock) on the sentinel can keep the caller’s thread waiting inside the operating system, including during a nonblocking acquisition. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f37p-fqrx-f498"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144392"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144391",
    "cveID": "CVE-2026-144391",
    "slug": "cve-2026-144391",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Writable strict sentinel can admit a soft lock beside its holder",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-732",
    "ransomware": false,
    "description": "On POSIX, a new StrictSoftFileLock sentinel can inherit group or other write permission. An account with that access can change the sentinel so that a SoftFileLock client enters the protected section while the strict lock remains held. This affects applications sharing a path between strict and legacy soft locks. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q5j8-xrw5-8mhf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144391"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144383",
    "cveID": "CVE-2026-144383",
    "slug": "cve-2026-144383",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Failed async release can unlock under a later holder",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.6,
    "severity": "Low",
    "cwe": "CWE-460",
    "ransomware": false,
    "description": "An async lock can lose mutual exclusion after executor submission raises during release. A thread pool may already have queued the release. If the application reuses the same lock instance, that release can run during a later hold and allow another process to enter. On Linux, a local account sharing the application’s process and thread quota could trigger the submission failure.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8gxc-gmm5-cjc4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144383"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144393",
    "cveID": "CVE-2026-144393",
    "slug": "cve-2026-144393",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftReadWriteLock admits overlapping writers through a moved writable tree",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-283",
    "ransomware": false,
    "description": "On POSIX, SoftReadWriteLock can accept a protocol directory whose owner it trusts but whose permissions allow another account to write. In a shared sticky lock location, an account with control over such a directory can cause two processes to hold write locks concurrently without a compromise notification. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jw9g-h6rh-jp8v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144393"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144403",
    "cveID": "CVE-2026-144403",
    "slug": "cve-2026-144403",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Mixed strict and soft locks can overlap after foreign sentinel removal",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-283",
    "ransomware": false,
    "description": "On POSIX, a StrictSoftFileLock holder and a soft-lock client using the same path could both enter their critical sections if another account owned the sentinel in a shared sticky directory. This compromises mutual exclusion during a mixed-client migration. The report established overlapping holds. Confirmed affected: = 4.2.12. Upgrade to 4.3.0.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6w8w-m5rc-xhvp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144403"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144394",
    "cveID": "CVE-2026-144394",
    "slug": "cve-2026-144394",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: SoftReadWriteLock admits overlapping writers after directory inode reuse",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 2.2,
    "severity": "Low",
    "cwe": "CWE-283",
    "ransomware": false,
    "description": "On Linux, two processes can both hold a SoftReadWriteLock write lock after its protocol directory is removed while a lock instance remains alive. This requires another account able to replace directories in the shared location and filesystem reuse of a previously trusted inode number. The overlap was confirmed on ext4, without a compromise notification.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fff3-xpx8-wvvv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144394"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144395",
    "cveID": "CVE-2026-144395",
    "slug": "cve-2026-144395",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: ReadWriteLock can overwrite victim-owned files through a directory swap",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 4.4,
    "severity": "Medium",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "On POSIX, another account with rename access in a shared, non-sticky lock directory can redirect a SQLite-backed ReadWriteLock operation to a file writable by the locking process. A cross-account overwrite was confirmed on Linux. The affected setup also required a victim-owned directory that the other account could previously read. The confirmed affected release is filelock 4.2.12.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-22wc-j8c9-7gxg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144395"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-144404",
    "cveID": "CVE-2026-144404",
    "slug": "cve-2026-144404",
    "vendor": "Pip",
    "product": "filelock",
    "name": "filelock: Read-only handles can strand strict lock claims on Windows",
    "dateAdded": "2026-12-04",
    "dueDate": "",
    "cvss": 3.3,
    "severity": "Low",
    "cwe": "CWE-755",
    "ransomware": false,
    "description": "On Windows, a process with read access to strict-lock claims can cause StrictSoftFileLock.release() to fail. A published claim can continue blocking later acquisitions after the reader closes its handle. The handle behavior was confirmed on Windows 11. The confirmed affected release is filelock 4.2.12. Upgrade to 4.3.0 or later.",
    "requiredAction": "Upgrade filelock to version 4.3.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qhq2-c99f-cqjv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-144404"
      }
    ],
    "source": "GITHUB"
  }
];
