export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-9147",
    "cveID": "CVE-2026-9147",
    "slug": "cve-2026-9147",
    "vendor": "Pip",
    "product": "uproot",
    "name": "Uproot: Code Injection via TStreamerInfo Metadata",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 8.5,
    "severity": "High",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "Uproot dynamically generates Python class source from ROOT TStreamerInfo records and compiles it at runtime. Some file-controlled streamer metadata fields are interpolated into generated Python source without safe quoting, such as repr() / !r. An attacker who can provide a crafted ROOT file can place Python expression-breaking content into streamer metadata, such as a crafted element name.",
    "requiredAction": "Upgrade uproot to version 5.7.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6946-mq52-g438"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-9147"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161964",
    "cveID": "CVE-2026-161964",
    "slug": "cve-2026-161964",
    "vendor": "Composer",
    "product": "librenms/librenms",
    "name": "LibreNMS: Stored XSS in device SLAs list view via IP SLA tag/owner",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 4.4,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "The device SLAs list view (includes/html/pages/device/slas.inc.php) renders the SNMP-sourced IP SLA tag and owner values without HTML escaping. Anyone who can set an IP SLA tag/owner on a monitored device can inject HTML/JavaScript that runs in the browser of any LibreNMS user (including admins) who opens that device's SLAs tab.",
    "requiredAction": "Upgrade librenms/librenms to version 26.11.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c6fm-453r-fqww"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161964"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162048",
    "cveID": "CVE-2026-162048",
    "slug": "cve-2026-162048",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: extract() from a gzip stream that fails partway throws from codecStream's 'data' handler and exits the process",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "In codecStream, the zlib 'data' handler pushes into the output ReadableStream controller without checking whether it's already finished. When the input of a gzip archive errors partway (an upload cut short and reset, or an origin that resets mid-download), the error path closes the output and destroys the zlib stream, but zlib can still emit one more 'data' event.",
    "requiredAction": "Upgrade tar to version 8.1.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qxp6-2fh7-hvwj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162048"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162021",
    "cveID": "CVE-2026-162021",
    "slug": "cve-2026-162021",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: A header with a checksum of 8 digits fails, so the parser reads the body of the entry as headers and shows entries that other tar programs do not show",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 2,
    "severity": "Low",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "The parser reads the 8-byte checksum field of a tar header as 12 bytes. A checksum of 8 octal digits with no end byte is valid for bsdtar, GNU tar, and Python tarfile. This package reads the digits and then the type byte after the field. If the type is a digit, such as 0 for a file, the value is 8 times too large, and the header fails with a checksum failure warning.",
    "requiredAction": "Upgrade tar to version 8.1.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2h56-6pjq-xv8m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162021"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162093",
    "cveID": "CVE-2026-162093",
    "slug": "cve-2026-162093",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Quadratic splitPrefix() on header re-encode (delete / create @archive) enables O(N^2) CPU-amplification DoS from untrusted archive bytes",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "node-tar re-encodes tar entry headers without any bound on path length or depth. Header.encode() unconditionally calls splitPrefix(), whose component-splitting loop re-normalizes the entire growing path string on every iteration, giving O(N^2) CPU cost in the path length.",
    "requiredAction": "Upgrade tar to version 8.1.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5vw7-xqq4-x9hg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162093"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162092",
    "cveID": "CVE-2026-162092",
    "slug": "cve-2026-162092",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: ReadEntry.arrayBuffer() returns the whole zlib output buffer or shared Buffer pool behind a small entry, disclosing other process memory",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "In tar 8.x, ReadEntry.arrayBuffer() (and bytes()) can return the whole memory block behind the input chunk instead of a copy of the entry body. For gzip, brotli and zstd archives that's zlib's 64 KiB output buffer. For a small Buffer input it's Node's shared Buffer pool.",
    "requiredAction": "Upgrade tar to version 8.1.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q6pp-gp3x-fc7h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162092"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162095",
    "cveID": "CVE-2026-162095",
    "slug": "cve-2026-162095",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar does not consume GNU oldgnu sparse (typeflag 'S') continuation blocks, causing an entry-framing differential",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 2,
    "severity": "Low",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "Affected package: npm tar (node-tar). Runtime-tested: 4.4.19, 5.0.11, 6.1.15, 8.1.0 (HEAD d91968321ecaed7a2d014465a919a16898beb627).",
    "requiredAction": "Upgrade tar to version 8.1.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hjrx-998g-jwmr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162095"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162094",
    "cveID": "CVE-2026-162094",
    "slug": "cve-2026-162094",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: PAX record key with leading whitespace is honored by GNU tar but ignored by node-tar, causing an entry-name differential",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 2,
    "severity": "Low",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "node-tar matches PAX record keys with an exact switch(k) after stripping only a SCHILY.(dev|ino|nlink) prefix; it never trims surrounding whitespace. A record 19 path=LEADSPACE\\n (key = \" path\", leading space) matches no case and is ignored, so node-tar (and Python tarfile) fall back to the ustar name, while GNU tar 1.35 trims the keyword and applies LEADSPACE.",
    "requiredAction": "Upgrade tar to version 8.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9pfw-68pj-348w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162094"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161312",
    "cveID": "CVE-2026-161312",
    "slug": "cve-2026-161312",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Prototype pollution in forge.form.serialize() via form field names",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 4.2,
    "severity": "Medium",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "forge.form.serialize() built its result object from form field names without own-property checks, so a field named proto[x] or constructor[prototype][x] set x on Object.prototype. Someone who can add a named input to a form that a page serializes with forge.form can change the page's application logic. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c2f4-jhh5-6jxf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161312"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161314",
    "cveID": "CVE-2026-161314",
    "slug": "cve-2026-161314",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: TLS crash on resuming a session whose handshake did not complete",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "A forge.tls connection with a sessionCache saves its session to the cache when it is closed, even if the handshake did not complete. Resuming such a session makes connection.process() throw an uncaught TypeError. A TLS client can use this to terminate a Node.js process that runs a forge.tls server, before any authentication. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7748-3pxh-4r6r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161314"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161315",
    "cveID": "CVE-2026-161315",
    "slug": "cve-2026-161315",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: TLS client crash on a TLS 1.1 record shorter than the explicit IV",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "A forge.tls client on a TLS 1.1 connection throws an uncaught Error from connection.process() when it receives an encrypted record shorter than 16 bytes, before the record's MAC is checked. A malicious server or an on-path attacker can use this to terminate a Node.js process. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mvv2-m5qf-cfcc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161315"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161316",
    "cveID": "CVE-2026-161316",
    "slug": "cve-2026-161316",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: AES-GCM accepts an empty IV and reads unsupported IV types as empty",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "The AES-GCM mode of forge.cipher accepted an empty IV, and read IVs of unsupported types (such as arrays of bytes, numbers or undefined) as an empty IV. With an empty IV, the tag of an empty message is the GHASH key, which allows tags to be forged under that key, and all such messages share one keystream. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x728-49rf-gm68"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161316"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161317",
    "cveID": "CVE-2026-161317",
    "slug": "cve-2026-161317",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: X.509 name constraints bypass via directoryName string types",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() compared directoryName attribute values without decoding them by their ASN.1 string type, so a name in a UniversalString, or a non-ASCII name in a BMPString or TeletexString, never matched a name constraint for the same name in a UTF8String, and was not excluded.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fx9c-v7fv-x2gr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161317"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161318",
    "cveID": "CVE-2026-161318",
    "slug": "cve-2026-161318",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: X.509 name constraints bypass via the deprecated subjectAltName extension OID",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() checks only the names in subjectAltName extensions with the OID 2.5.29.17 against name constraints, but node-forge also parses the deprecated OID 2.5.29.7 as subjectAltName, and cert.getExtension('subjectAltName') can return it. A name-constrained CA can issue a certificate whose subjectAltName, as applications read it, was never checked. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3749-gxg9-4qm7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161318"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161319",
    "cveID": "CVE-2026-161319",
    "slug": "cve-2026-161319",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: X.509 name constraints of a trust anchor not applied when the chain ends in a self-issued certificate",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() applies the nameConstraints of the trust anchor that issued the last certificate in the chain only if that certificate is not self-issued. A chain that ends in a certificate with the anchor's name, signed by the anchor, is accepted without the anchor's constraints. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m29p-c7xq-xwj3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161319"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161320",
    "cveID": "CVE-2026-161320",
    "slug": "cve-2026-161320",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: basicConstraints bypass via duplicate extensions in verifyCertificateChain()",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() accepts certificates that contain the same extension more than once and uses only the first copy. A certificate whose first basicConstraints and keyUsage extensions allow it to act as a CA is accepted as one, even if later copies added by the issuing CA say it is not a CA or set a pathLenConstraint. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4f2g-8g52-xpr2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161320"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161188",
    "cveID": "CVE-2026-161188",
    "slug": "cve-2026-161188",
    "vendor": "Go",
    "product": "Nginx-UI · 0xJacky",
    "name": "Nginx UI: Debug request-trace endpoints leak plaintext credentials to read-only (api:read) personal access tokens",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "Nginx UI mounted the cosy debug router under /api/debug, which any authenticated caller could reach, including api:read service tokens. It served an in-memory trace store of audited requests and responses, and pprof. The audit sanitizer only redacted login and second-factor bodies.",
    "requiredAction": "Upgrade Nginx-UI · 0xJacky to version 1.9.10-0.20261105023258-e9c97f2e470c or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r7jh-phfh-fm3q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161188"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161201",
    "cveID": "CVE-2026-161201",
    "slug": "cve-2026-161201",
    "vendor": "Rust (Cargo)",
    "product": "smallvec",
    "name": "SmallVec: Safe Cow::Owned conversion leaves SmallVec owning freed memory",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-415",
    "ransomware": false,
    "description": "From<Cow<'_, [Item]>> for SmallVec<Item, INLINE, Global> adopts the pointer, length, and capacity of the Cow::Owned Vec, then returns. It does not stop that Vec from being dropped. The Vec frees the allocation and drops its elements before the returned SmallVec can be used or dropped. Ordinary use of the returned SmallVec can read freed memory; dropping it can free the same allocation again.",
    "requiredAction": "Upgrade smallvec to version 2.0.0-rc.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q7pr-3hx6-cgc4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161201"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161965",
    "cveID": "CVE-2026-161965",
    "slug": "cve-2026-161965",
    "vendor": "npm",
    "product": "rnrun",
    "name": "ReactNative Run: Untrusted npm lifecycle scripts executed server-side and service bound to all interfaces in reactnative-esm",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 8.6,
    "severity": "High",
    "cwe": "CWE-829",
    "ransomware": false,
    "description": "reactnative-esm ran npm install and bun install of user-requested packages without --ignore-scripts, so a malicious package's lifecycle scripts (preinstall/postinstall) executed on the server. Separately, the service listened on 0.0.0.0:5200, making it reachable directly from the internet and bypassing the reverse proxy and any edge filtering in front of it.",
    "requiredAction": "Upgrade rnrun to version 0.4.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g8j9-wcpg-fwqf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161965"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161194",
    "cveID": "CVE-2026-161194",
    "slug": "cve-2026-161194",
    "vendor": "npm",
    "product": "@cubejs-backend/prestodb-driver",
    "name": "Cube: SQL Injection in database drivers via a specially crafted request",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "A specially crafted request may allow an authenticated user to perform SQL injection in Cube deployments using an affected database driver. Depending on the data source and configuration, this may bypass row-level security and disclose data the user is not authorized to access, including data belonging to other tenants.",
    "requiredAction": "Upgrade @cubejs-backend/prestodb-driver to version 1.4.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hfjj-rfm5-6x53"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161194"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-73246",
    "cveID": "CVE-2026-73246",
    "slug": "cve-2026-73246",
    "vendor": "Java (Maven)",
    "product": "io.kestra:kestra",
    "name": "Kestra: Unauthenticated management `/worker` endpoint exposes live task configuration and plaintext credentials",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "Kestra's management endpoint on port 8081 exposes the complete configuration of every currently running task through unauthenticated GET /worker. This remains unauthenticated when Kestra OSS Basic Auth (kestra.server.basic-auth) is enabled and correctly protects the main API on port 8080.",
    "requiredAction": "Upgrade io.kestra:kestra to version 2.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-m65f-q5gj-hg46"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-73246"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-159116",
    "cveID": "CVE-2026-159116",
    "slug": "cve-2026-159116",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Restrictions of an issuer in the CA store are not enforced by verifyCertificateChain()",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() ignored the basicConstraints and keyUsage extensions of a certificate in the CA store if it issued the last certificate of a chain and was not in the chain itself. Certificates issued by a certificate that is not a CA, or below a CA whose pathLenConstraint was exceeded, were accepted. Fixed in node-forge 1.5.0.",
    "requiredAction": "Upgrade node-forge to version 1.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j9p8-jr9h-jf4f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159116"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-159117",
    "cveID": "CVE-2026-159117",
    "slug": "cve-2026-159117",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Host name check of forge.http ignores the names in subjectAltName",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-297",
    "ransomware": false,
    "description": "The default certificate check of forge.http compared the host of a URL only with the subject's common name (CN), and ignored subjectAltName. A CA with name constraints could issue a certificate that was accepted for a host outside of its constraints. Fixed in node-forge 1.5.0.",
    "requiredAction": "Upgrade node-forge to version 1.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9qhm-wq3j-j774"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159117"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161164",
    "cveID": "CVE-2026-161164",
    "slug": "cve-2026-161164",
    "vendor": "npm",
    "product": "node-forge",
    "name": " Forge: Certificates can be changed without invalidating their signature through a misplaced \"=\" in base64 data",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "util.decode64() decoded a misplaced \"=\" to a character that is not a byte. By changing the PEM data of a certificate, without any key, an attacker could change what node-forge reads while the signature still verified. Fixed in node-forge 1.4.6.",
    "requiredAction": "Upgrade node-forge to version 1.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q5xr-2c22-5qfr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161164"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-159118",
    "cveID": "CVE-2026-159118",
    "slug": "cve-2026-159118",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: X.509 name constraints bypass via multi-valued RDNs in directory names",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() compared directory names with name constraints without the boundaries of their relative distinguished names (RDNs). A certificate with a name outside of a permitted subtree, or inside of an excluded one, could be accepted. Fixed in node-forge 1.4.6.",
    "requiredAction": "Upgrade node-forge to version 1.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cr65-7wx4-q5vw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159118"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-159119",
    "cveID": "CVE-2026-159119",
    "slug": "cve-2026-159119",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Certificates can be issued for a different name if a name has characters above 0xFF",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "If a subject, issuer or alternative name had a character above 0xFF, node-forge wrote only the low byte of that character to a certificate. For example, a certificate for \"adm\\u0169n\" was issued for \"admin\". Fixed in node-forge 1.4.6.",
    "requiredAction": "Upgrade node-forge to version 1.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v27q-xm59-5w47"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159119"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161183",
    "cveID": "CVE-2026-161183",
    "slug": "cve-2026-161183",
    "vendor": "npm",
    "product": "@tapflowio/relay",
    "name": "Tapflow: Unauthenticated relay crash from a truncated multipart upload",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "A client that can reach the relay port can stop the relay process without signing in, ending every session on it.",
    "requiredAction": "Upgrade @tapflowio/relay to version 0.27.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9q7f-p82q-6r7x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161183"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161175",
    "cveID": "CVE-2026-161175",
    "slug": "cve-2026-161175",
    "vendor": "Pip",
    "product": "python-arango-async",
    "name": "python-arango-async: AQL injection via unsanitized filter field names in find, update_match, replace_match and delete_match",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-943",
    "ransomware": false,
    "description": "Fixed in python-arango-async 1.2.4. Affected: python-arango-async 0.0.1 through 1.2.3. This is the same defect as GHSA-p3g4-mcgr-866r in python-arango (affected 7.6.1 through 8.3.3, fixed in 8.3.4).",
    "requiredAction": "Upgrade python-arango-async to version 1.2.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x376-cmxx-85c7"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161175"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161173",
    "cveID": "CVE-2026-161173",
    "slug": "cve-2026-161173",
    "vendor": "Composer",
    "product": "mantisbt/mantisbt",
    "name": "MantisBT: Authorization bypass in mc_issue_note_update due to boolean coercion of Integer threshold",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "The mc_issue_note_update() function in the SOAP API has a broken authorization check. The code retrieves _bugnote_user_edit_threshold_ using config_get() as an integer, then uses it in a boolean context with !$t_user_can_update_own_bugnote, which always evaluates to false so the access denial condition never triggers. This is similar to CVE-2026-42070 (GHSA-pq86-j2c2-47f6).",
    "requiredAction": "Upgrade mantisbt/mantisbt to version 2.29.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6x7h-hm8p-xch9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161173"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161167",
    "cveID": "CVE-2026-161167",
    "slug": "cve-2026-161167",
    "vendor": "Composer",
    "product": "mantisbt/mantisbt",
    "name": "MantisBT: Private Bugnote Files Disclosure via Issue Cloning or Bulk Copying",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "A low-privileged user can clone a public issue, copying attachments linked to private notes on the parent issue that they do not have access to. These copied attachments lose their association with the private note and become public.",
    "requiredAction": "Upgrade mantisbt/mantisbt to version 2.29.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jpf2-wjmq-x6cf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161167"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161172",
    "cveID": "CVE-2026-161172",
    "slug": "cve-2026-161172",
    "vendor": "Composer",
    "product": "mantisbt/mantisbt",
    "name": "MantisBT: Unauthorized attachments deletion by owner without access to the Issue",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 2.3,
    "severity": "Low",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "Because of incorrect access checks, when $g_allow_delete_own_attachments configuration is ON, an attachment's owner (i.e. the user who uploaded it) is able to delete their file, even after having lost access to the parent Issue (e.g. if it has been made private or moved to another project).",
    "requiredAction": "Upgrade mantisbt/mantisbt to version 2.29.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9p8q-vwgp-hx32"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161172"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161168",
    "cveID": "CVE-2026-161168",
    "slug": "cve-2026-161168",
    "vendor": "Composer",
    "product": "mantisbt/mantisbt",
    "name": "MantisBT: Custom-field write-access control bypass via group actions",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-284",
    "ransomware": false,
    "description": "The bulk group-action handler bug_actiongroup.php processes custom field update action (CUSTOM) without verifying that the actor has write access to the targeted custom field, allowing any user to overwrite the value of any custom field attached to any issue they have read access to, including those restricted to higher access levels. Loss of data integrity.",
    "requiredAction": "Upgrade mantisbt/mantisbt to version 2.29.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5xh9-366r-7965"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161168"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161176",
    "cveID": "CVE-2026-161176",
    "slug": "cve-2026-161176",
    "vendor": "npm",
    "product": "tapflow",
    "name": "Tapflow: Unauthenticated memory exhaustion via POST /api/v1/auth/login: the request body has no size limit",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "POST /api/v1/auth/login reads the complete request body into memory before checking credentials, without a body size limit. In a test with a 768 MiB memory limit, an unauthenticated request caused the relay process to be killed and its HTTP endpoint to stop responding.",
    "requiredAction": "Upgrade tapflow to version 0.33.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3rhv-q43w-vpjg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161176"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161177",
    "cveID": "CVE-2026-161177",
    "slug": "cve-2026-161177",
    "vendor": "npm",
    "product": "@tapflowio/relay",
    "name": "Tapflow: Authenticated users can exhaust relay disk space through unbounded recording uploads",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "Any signed-in user, including a Viewer, can upload recordings of unlimited size to the relay, and no upload route checks the free space left on the data volume. Repeated uploads can fill the volume that also holds the SQLite database, after which writes such as creating an app or uploading a recording fail until the files are removed.",
    "requiredAction": "Upgrade @tapflowio/relay to version 0.33.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jj96-5xwq-j8mx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161177"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-159084",
    "cveID": "CVE-2026-159084",
    "slug": "cve-2026-159084",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: X.509 name constraints are not applied to SmtpUTF8Mailbox names",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() didn't apply rfc822Name name constraints to mail addresses in SmtpUTF8Mailbox names in subjectAltName. A CA that is constrained to some mail domains could issue certificates for addresses in others. Fixed in node-forge 1.5.0.",
    "requiredAction": "Upgrade node-forge to version 1.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8vcw-c7rf-mfwq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159084"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-159115",
    "cveID": "CVE-2026-159115",
    "slug": "cve-2026-159115",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Certificates can be changed without invalidating their signature through another encoding",
    "dateAdded": "2026-12-28",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-347",
    "ransomware": false,
    "description": "node-forge verified the signature of a certificate over a new DER encoding of the parsed certificate instead of the received bytes. Without any key, an attacker could change the encoding of a certificate, including its serialNumber, while the signature still verified. Fixed in node-forge 1.5.0.",
    "requiredAction": "Upgrade node-forge to version 1.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4f24-j528-49r3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159115"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-55560",
    "cveID": "CVE-2026-55560",
    "slug": "cve-2026-55560",
    "vendor": "Pip",
    "product": "wsgidav",
    "name": "WsgiDAV: Intermediate-symlink escape bypasses FilesystemProvider containment",
    "dateAdded": "2026-12-23",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-59",
    "ransomware": false,
    "description": "WsgiDAV is a generic and extendable WebDAV server based on WSGI. Prior to 4.3.5, FilesystemProvider in wsgidav/fs_dav_provider.py performs a lexical root-containment check with os.path.abspath and, when follow_symlinks is false, checks only whether the leaf path component is a symbolic link.",
    "requiredAction": "Upgrade wsgidav to version 4.3.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wm65-64rq-rh8r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-55560"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-f37j-mqhm-fvh9",
    "cveID": "GHSA-f37j-mqhm-fvh9",
    "slug": "ghsa-f37j-mqhm-fvh9",
    "vendor": "npm",
    "product": "@novu/application-generic",
    "name": "Novu: Environment-scoped API keys can read sibling-environment workflows",
    "dateAdded": "2026-12-23",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-639",
    "ransomware": false,
    "description": "An environment-scoped API key can read a workflow that belongs to a different environment in the same organization by passing that environment's id in a query parameter. The workflow read path checks only that the environment belongs to the caller's organization, and does not apply the environment-scope guard that the integrations endpoints enforce.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f37j-mqhm-fvh9"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-112148",
    "cveID": "CVE-2026-112148",
    "slug": "cve-2026-112148",
    "vendor": "npm",
    "product": "@line/liff",
    "name": "line/liff: DOM-based cross-site scripting",
    "dateAdded": "2026-12-23",
    "dueDate": "",
    "cvss": 5.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "LIFF SDK versions 2.20.0 through 2.31.0 contain a DOM-based cross-site scripting (XSS) vulnerability. If a user opens a specially crafted URL in an external browser, arbitrary JavaScript may execute in the origin of the affected LIFF application's endpoint.",
    "requiredAction": "Upgrade @line/liff to version 2.31.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wppr-qmp4-w627"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-112148"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-59261",
    "cveID": "CVE-2026-59261",
    "slug": "cve-2026-59261",
    "vendor": "npm",
    "product": "openclaw",
    "name": "OpenClaw : Workspace dotenv files could override provider credentials",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-184",
    "ransomware": false,
    "description": "Workspace dotenv files could override provider credentials. In affected versions, a lower-trust caller or configured input path could expose data or credentials that should have remained within the trusted boundary. This advisory is scoped to the named feature and configuration.",
    "requiredAction": "Upgrade openclaw to version 2026.5.28 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4pqj-3c56-5fqq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-59261"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-100597",
    "cveID": "CVE-2026-100597",
    "slug": "cve-2026-100597",
    "vendor": "npm",
    "product": "openclaw",
    "name": "OpenClaw : OpenShell filesystem mutations could race path validation",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-367",
    "ransomware": false,
    "description": "OpenShell filesystem mutations could race path validation. In affected versions, remove, mkdir, or rename could act on a different filesystem target after OpenClaw completed its sandbox path-safety check. This advisory is scoped to OpenShell local mirror mutations during a concurrent path change. It does not rely on an operator intentionally granting host filesystem access outside the sandbox.",
    "requiredAction": "Upgrade openclaw to version 2026.7.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-crg9-c62w-j2p5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-100597"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-100593",
    "cveID": "CVE-2026-100593",
    "slug": "cve-2026-100593",
    "vendor": "npm",
    "product": "openclaw",
    "name": "OpenClaw: Group activation changes could omit owner authorization",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "Group activation changes could omit owner authorization. In affected versions, an authorized non-owner channel sender could change whether a group required mention-based activation. This advisory is scoped to persistent /activation policy changes.",
    "requiredAction": "Upgrade openclaw to version 2026.7.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q9j5-4xr6-xqqw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-100593"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-100580",
    "cveID": "CVE-2026-100580",
    "slug": "cve-2026-100580",
    "vendor": "npm",
    "product": "openclaw",
    "name": "OpenClaw : Cron tool could accept mixed-case command payloads",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-178",
    "ransomware": false,
    "description": "Cron tool could accept mixed-case command payloads. In affected versions, a mixed-case payload kind could pass the agent-facing shell-execution guard and later normalize into a command job. This advisory is scoped to cron jobs created or edited through the model-facing cron tool. Direct CLI and authorized Gateway scheduling surfaces remain trusted operator controls.",
    "requiredAction": "Upgrade openclaw to version 2026.7.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8xxh-v4vc-qvm4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-100580"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-100579",
    "cveID": "CVE-2026-100579",
    "slug": "cve-2026-100579",
    "vendor": "npm",
    "product": "openclaw",
    "name": "OpenClaw : message.action could trust spoofed requester provenance",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.6,
    "severity": "High",
    "cwe": "CWE-639",
    "ransomware": false,
    "description": "message.action could trust spoofed requester provenance. In affected versions, a write-scoped caller in an identity-bearing Gateway deployment could supply another sender's identifier to channel authorization checks. This advisory is scoped to Gateway authentication modes that honor caller identity and narrower operator scopes.",
    "requiredAction": "Upgrade openclaw to version 2026.7.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4wvr-f35r-f8w4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-100579"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-100574",
    "cveID": "CVE-2026-100574",
    "slug": "cve-2026-100574",
    "vendor": "npm",
    "product": "openclaw",
    "name": "OpenClaw: Trusted-host DNS checks could admit unspecified addresses",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "Trusted-host DNS checks could admit unspecified addresses. In affected versions, a trusted hostname that resolved to 0.0.0.0 or :: could connect to a loopback service despite OpenClaw's SSRF destination checks. This advisory is scoped to fetches that use the trusted-host DNS recheck.",
    "requiredAction": "Upgrade openclaw to version 2026.8.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-72p2-79fg-pvph"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-100574"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-100570",
    "cveID": "CVE-2026-100570",
    "slug": "cve-2026-100570",
    "vendor": "npm",
    "product": "openclaw",
    "name": "OpenClaw: Workspace Cloud SDK arguments could execute code during Gmail setup",
    "dateAdded": "2026-12-22",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-88",
    "ransomware": false,
    "description": "Workspace Cloud SDK arguments could execute code during Gmail setup. In affected versions, an untrusted workspace .env could set CLOUDSDK_PYTHON_ARGS. Gmail setup inherited that value when starting gcloud, whose launcher passed it as arguments to Python. This advisory is scoped to operators who started OpenClaw in attacker-controlled workspace content and then invoked the Gmail setup flow.",
    "requiredAction": "Upgrade openclaw to version 2026.8.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5mrc-77hj-xjxv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-100570"
      }
    ],
    "source": "GITHUB"
  },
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
  }
];
