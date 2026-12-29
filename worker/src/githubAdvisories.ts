export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-161993",
    "cveID": "CVE-2026-161993",
    "slug": "cve-2026-161993",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Archive paths of repeated `c:` roots cost quadratic CPU on extraction",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Extraction strips leading roots from each entry path. Up to 7.5.24, stripAbsolutePath re-parses the whole remaining path for every 1-2 character root it removes, so a PAX path of repeated c: roots costs time quadratic in its length. On 7.5.22 a 414-byte gzipped archive blocked the event loop for 23 s.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fv35-hr65-fh5c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161993"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161290",
    "cveID": "CVE-2026-161290",
    "slug": "cve-2026-161290",
    "vendor": "npm",
    "product": "node-forge",
    "name": " Forge: Name constraints bypass via a trailing dot in host names in verifyCertificateChain()",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() compares host names with name constraints literally. A fully qualified host name with a trailing dot, such as evil.com., is the same host as evil.com for host name matching, but it was not matched by an excluded subtree for evil.com. A name-constrained CA could therefore issue a certificate for a host it is not allowed to certify. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g43v-85q5-vxpx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161290"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161288",
    "cveID": "CVE-2026-161288",
    "slug": "cve-2026-161288",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Name constraints bypass via wildcard dNSNames in verifyCertificateChain()",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() compares a wildcard dNSName such as .example.com with excluded name constraint subtrees as written. Under a CA whose excluded subtrees contain bank.example.com, a certificate for .example.com was accepted, although host name matching accepts it for bank.example.com.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v534-89xw-5wvm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161288"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161291",
    "cveID": "CVE-2026-161291",
    "slug": "cve-2026-161291",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: ASN.1 quadratic parsing time via BIT STRING decoding",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "asn1.fromDer() bounded its speculative decode of BIT STRING contents by the bytes left in the enclosing structure instead of by the BIT STRING's own length.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hvfg-x766-5wj9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161291"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161292",
    "cveID": "CVE-2026-161292",
    "slug": "cve-2026-161292",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Denial of service via unbounded PBE iteration counts in PKCS#12 and encrypted private keys",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "pkcs12.pkcs12FromAsn1() and pki.decryptPrivateKeyInfo() ran key derivation with the iteration count found in the data, with no upper bound. Key derivation is synchronous, so a crafted PKCS#12 file or encrypted private key of a few hundred bytes blocks the process for hours, and a PKCS#12 MAC count too long for a JavaScript number never finishes.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6pgf-8pq2-6hv6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161292"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161305",
    "cveID": "CVE-2026-161305",
    "slug": "cve-2026-161305",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: ASN.1 OID arcs not validated as decimal numbers in asn1.oidToDer",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "asn1.oidToDer() read each arc of an OID string with parseInt(), so arcs with trailing characters, a minus sign, spaces, leading zeros or no digits were encoded as a different OID, e.g. 2.5.29.19abc as basicConstraints (2.5.29.19). This can bypass OID-based decisions an application makes on the string before node-forge encodes it.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c8g7-6j84-27x3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161305"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161304",
    "cveID": "CVE-2026-161304",
    "slug": "cve-2026-161304",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: RSA public-key operations accept keys of any size",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "RSA public-key operations in node-forge (verify() and encrypt()) took time that grows with the sizes of the key's public exponent and modulus, with no limit, and the keys often come from untrusted input.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fmgx-xj44-xhxr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161304"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161308",
    "cveID": "CVE-2026-161308",
    "slug": "cve-2026-161308",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Incomplete PKCS#7 padding validation in RC2 decryption",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "RC2 decryption (forge.rc2) accepted malformed PKCS#7 padding: only a count larger than the output was rejected, so a zero count, counts larger than a block and mismatched padding bytes were accepted, and up to 255 bytes of plaintext could be silently removed. This affects encrypted private keys and PKCS#12 files that use RC2. The fix for GHSA-2vgq-wchc-25w7 in 1.4.1 covered AES and DES only.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2j99-9xr9-8qvj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161308"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-764j-84wf-2r33",
    "cveID": "GHSA-764j-84wf-2r33",
    "slug": "ghsa-764j-84wf-2r33",
    "vendor": "Rust (Cargo)",
    "product": "brotlic-sys",
    "name": "brotlic-sys has out-of-bounds write in bundled brotli C decoder",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 0,
    "severity": "Critical",
    "cwe": "CWE-787",
    "ransomware": false,
    "description": "brotlic-sys bundles and compiles Google's brotli C library. All releases before 0.2.3 bundle a brotli version affected by CVE-2026-111497, an out-of-bounds write in the decoder's block-switch handling. A crafted brotli stream can corrupt memory, potentially leading to a crash or code execution in applications that decompress untrusted data.",
    "requiredAction": "Upgrade brotlic-sys to version 0.2.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-764j-84wf-2r33"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-c9gr-gmg4-2vqv",
    "cveID": "GHSA-c9gr-gmg4-2vqv",
    "slug": "ghsa-c9gr-gmg4-2vqv",
    "vendor": "Go",
    "product": "brotli · andybalholm",
    "name": "github.com/andybalholm/brotli has a panic when decoding malformed brotli-compressed data",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 0,
    "severity": "Low",
    "cwe": "—",
    "ransomware": false,
    "description": "This is the same bug as CVE-2026-111497, but since Go does bounds checking, it is just a panic or infinite loop (potential denial of service) instead of a buffer overflow and RCE.",
    "requiredAction": "Upgrade brotli · andybalholm to version 1.2.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c9gr-gmg4-2vqv"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-fqv4-87wh-p5jg",
    "cveID": "GHSA-fqv4-87wh-p5jg",
    "slug": "ghsa-fqv4-87wh-p5jg",
    "vendor": "npm",
    "product": "blink-server",
    "name": "blink-server: Agent-authenticated OTLP requests reach the Node.js Brotli decoder (CVE-2026-111497)",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-787",
    "ransomware": false,
    "description": "This advisory covers blink-server's exposure to CVE-2026-111497, an out-of-bounds write in the Brotli decoder bundled with Node.js. The vulnerable code is part of Node.js, not blink-server. blink-server is affected for two reasons: its Docker images bundle a vulnerable Node.js version, and it passes data controlled by agents to that decoder.",
    "requiredAction": "Upgrade blink-server to version 0.1.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fqv4-87wh-p5jg"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-jc59-wq3q-r794",
    "cveID": "GHSA-jc59-wq3q-r794",
    "slug": "ghsa-jc59-wq3q-r794",
    "vendor": "npm",
    "product": "@coder/xum",
    "name": "@coder/xum and mux have nauthenticated request bodies and server responses reach the Node.js Brotli decoder (CVE-2026-111497)",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-787",
    "ransomware": false,
    "description": "This advisory covers Xum's (formerly Mux) exposure to CVE-2026-111497, an out-of-bounds write in the Brotli decoder bundled with Node.js. The vulnerable code is part of Node.js, not Xum. Xum is affected for two reasons: the ghcr.io/coder/mux Docker image and the desktop app bundle an affected Node.js, and Xum passes data from the network to that decoder on two paths. Request bodies.",
    "requiredAction": "Upgrade @coder/xum to version 0.31.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jc59-wq3q-r794"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-gcvg-jpfh-4xm8",
    "cveID": "GHSA-gcvg-jpfh-4xm8",
    "slug": "ghsa-gcvg-jpfh-4xm8",
    "vendor": "npm",
    "product": "code-server",
    "name": "code-server has unauthenticated remote code execution through the bundled Node.js Brotli decoder (CVE-2026-111497)",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-787",
    "ransomware": false,
    "description": "This advisory covers code-server's exposure to CVE-2026-111497, an out-of-bounds write in the Brotli decoder bundled with Node.js. The vulnerable code is part of Node.js, not code-server. code-server is affected for two reasons: its standalone releases and Docker images bundle a vulnerable Node.js version, and its request handling lets unauthenticated requests reach that decoder.",
    "requiredAction": "Upgrade code-server to version 4.141.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gcvg-jpfh-4xm8"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-x524-jrqf-vwq6",
    "cveID": "GHSA-x524-jrqf-vwq6",
    "slug": "ghsa-x524-jrqf-vwq6",
    "vendor": "Java (Maven)",
    "product": "com.aayushatharva.brotli4j:brotli4j",
    "name": "Brotli4j has out-of-bounds write in bundled Brotli decoder (CVE-2026-111497)",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 9.2,
    "severity": "Critical",
    "cwe": "CWE-787",
    "ransomware": false,
    "description": "Brotli4j bundles its own native build of the Brotli C library. Every release up to and including 1.23.0 ships a decoder from Brotli 1.0.9, 1.1.0 or 1.2.0. All of them contain CVE-2026-111497, an out-of-bounds write in the decoder. A crafted compressed stream can corrupt memory in the process that decodes it. Upstream rates this as critical and states it can lead to remote code execution.",
    "requiredAction": "Upgrade com.aayushatharva.brotli4j:brotli4j to version 1.24.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x524-jrqf-vwq6"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161306",
    "cveID": "CVE-2026-161306",
    "slug": "cve-2026-161306",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Denial of service in RSA key generation with an even public exponent or an invalid key size",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 2.9,
    "severity": "Low",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "pki.rsa.generateKeyPair() did not validate the public exponent e. With an even exponent, key generation never finishes and blocks the calling thread at 100% CPU; other invalid exponents (negative, 1, non-integer, strings) loop the same way or return unusable key pairs. Small or non-integer key sizes (bits) also loop forever. Fixed in node-forge 1.4.5.",
    "requiredAction": "Upgrade node-forge to version 1.4.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ch2x-r546-f75q"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161306"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-663w-cv8g-jj2p",
    "cveID": "GHSA-663w-cv8g-jj2p",
    "slug": "ghsa-663w-cv8g-jj2p",
    "vendor": "npm",
    "product": "bun",
    "name": "Bun's bundled brotli decoder has an out-of-bounds write (CVE-2026-111497)",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 0,
    "severity": "High",
    "cwe": "CWE-787",
    "ransomware": false,
    "description": "Bun bundles Google's brotli library. CVE-2026-111497 is an out-of-bounds write in the brotli decoder. The brotli project states that it permits remote code execution. Bun 1.4.3 and earlier bundle an affected version of brotli, and they decode brotli data from untrusted sources. Bun 1.4.4 updates brotli to 1.2.1, which contains the fix. This is a bug in the brotli library, not in Bun's own code.",
    "requiredAction": "Upgrade bun to version 1.4.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-663w-cv8g-jj2p"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162117",
    "cveID": "CVE-2026-162117",
    "slug": "cve-2026-162117",
    "vendor": "npm",
    "product": "ua-parser-js",
    "name": "UAParser.js: Polynomial ReDoS (Regular-Expression Denial-of-Service) in Naver and Archos detection",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "The regular expression patterns used to recognize the Naver InApp browser and Archos devices can take a very long time to process certain specially crafted User-Agent strings, which can keep a server busy for a long time. Only server-side use of UAParser.js is affected, and the impact is availability only. When UAParser.js runs in a browser, an attacker can only slow down their own page.",
    "requiredAction": "Upgrade ua-parser-js to version 0.7.42 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xmcr-vgrj-vxj8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162117"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162188",
    "cveID": "CVE-2026-162188",
    "slug": "cve-2026-162188",
    "vendor": "Go",
    "product": "go.opentelemetry.io/otel/exporters/otlp/otlpmetric/otlpmetricgrpc",
    "name": "OpenTelemetry-Go: Malformed HTTP input can cause loss of unrelated spans in an OTLP export batch",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-176",
    "ransomware": false,
    "description": "The OpenTelemetry Go OTLP exporters can place a string containing invalid UTF-8 into a protobuf string field. Protobuf marshaling then rejects the entire export request. In a reproduced trace configuration, an unauthenticated HTTP request supplies the malformed string through its User-Agent header.",
    "requiredAction": "Upgrade go.opentelemetry.io/otel/exporters/otlp/otlpmetric/otlpmetricgrpc to version 1.48.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-49pp-h3pg-v763"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162188"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162186",
    "cveID": "CVE-2026-162186",
    "slug": "cve-2026-162186",
    "vendor": "Go",
    "product": "go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc",
    "name": "OpenTelemetry-Go: OTLP retry budget bypass on saturated throttle can block exports",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-190",
    "ransomware": false,
    "description": "A retryable OTLP response can make the exporter retry loop bypass RetryConfig.MaxElapsedTime. In current HTTP exporter releases, a parseable Retry-After value of at least 9,223,372,037 seconds, or a sufficiently distant HTTP date, becomes math.MaxInt64 as a time.Duration.",
    "requiredAction": "Upgrade go.opentelemetry.io/otel/exporters/otlp/otlptrace/otlptracegrpc to version 1.48.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fjhj-hvgg-j937"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162186"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162195",
    "cveID": "CVE-2026-162195",
    "slug": "cve-2026-162195",
    "vendor": "Go",
    "product": "go.opentelemetry.io/otel/exporters/otlp/otlplog/otlploggrpc",
    "name": "OpenTelemetry Go: Malformed OTLP exporter headers can disclose credentials in application logs",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.7,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "During OTLP exporter configuration, malformed header settings can place credentials in diagnostic output. In otlploggrpc and otlploghttp, one malformed entry in OTEL_EXPORTER_OTLP_HEADERS or OTEL_EXPORTER_OTLP_LOGS_HEADERS causes an error containing the entire raw header setting, including otherwise valid credential headers. The default OpenTelemetry error handler writes that error to stderr.",
    "requiredAction": "Upgrade go.opentelemetry.io/otel/exporters/otlp/otlplog/otlploggrpc to version 0.24.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g3pw-h497-xqr9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162195"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162115",
    "cveID": "CVE-2026-162115",
    "slug": "cve-2026-162115",
    "vendor": "npm",
    "product": "html-minifier",
    "name": "HTML Minifier: Cross-site scripting via decoded CSS escapes in minified `style` elements",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "With minifyCSS enabled (including the comprehensive preset and the CLI’s --zero mode), CSS escapes in strings and url() values are decoded by Lightning CSS and the result is written back into style elements unchecked. CSS that spells </style> only through escapes (e.g., \\3c /style>) ends the element early after minification, letting following text be parsed as markup.",
    "requiredAction": "Upgrade html-minifier to version 5.5.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-82cr-xv6r-xmmx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162115"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162097",
    "cveID": "CVE-2026-162097",
    "slug": "cve-2026-162097",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar ignores the ustar path prefix when the version field isn't '00', unlike GNU tar and Python",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.7,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "node-tar joins the 155-byte ustar prefix field onto the entry name only when the magic+version bytes exactly equal ustar\\0 + ASCII 00.",
    "requiredAction": "Upgrade tar to version 8.0.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8282-h5g3-523j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162097"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162099",
    "cveID": "CVE-2026-162099",
    "slug": "cve-2026-162099",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar prefers a PAX path over a preceding GNU long name, unlike Python tarfile",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.7,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "node-tar aborts only when a GNU long-name/long-link entry follows a PAX header (the direction fixed in commit e14c074). The symmetric order — a GNU L/K entry then a PAX x header for the same entry — is not guarded. node-tar prefers the PAX value (agreeing with GNU tar), but Python tarfile (3.13/3.14) prefers the GNU-long value, producing a clean entry-name and symlink-linkpath differential.",
    "requiredAction": "Upgrade tar to version 8.0.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-844h-fxvq-x544"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162099"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162100",
    "cveID": "CVE-2026-162100",
    "slug": "cve-2026-162100",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Trailing-slash regular-file header coerced to Directory discards native size, smuggling body bytes as extra entries past GNU tar",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.7,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "When a ustar header declares typeflag 0 (regular file) but has a name ending in /, node-tar reclassifies it to a Directory and then force-zeros its size, discarding the non-zero native ustar size field. The parser then interprets the bytes the header declared as its body as the NEXT header blocks, surfacing entries that both GNU tar and Python tarfile hide.",
    "requiredAction": "Upgrade tar to version 8.0.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p4w4-63wp-74wq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162100"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162101",
    "cveID": "CVE-2026-162101",
    "slug": "cve-2026-162101",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Oversized PAX header is silently ignored, causing a parser differential that hides archive entries from other tar implementations",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.7,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "When a PAX extended header (x) is larger than maxMetaEntrySize (1 MiB by default), node-tar silently ignores it and continues. If that header carried a size record for the next entry, node-tar uses the ustar size field instead, so it frames the archive differently from GNU tar and Python tarfile.",
    "requiredAction": "Upgrade tar to version 8.0.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5mp5-f8vr-fwgg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162101"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162102",
    "cveID": "CVE-2026-162102",
    "slug": "cve-2026-162102",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: After a header the parser refuses, its body is read as headers and its PAX fields go to the next entry",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "The README says that the parser reads archives in the same way as GNU tar and bsdtar, \"Thus an archive cannot show different entries to this package than to GNU tar or bsdtar\" (README.md, \"What extract() does\"). There is one exception in the code. When the parser refuses a header as TAR_ENTRY_INVALID (\"linkpath forbidden\" or \"linkpath required\"), it moves on by one 512-byte block.",
    "requiredAction": "Upgrade tar to version 8.0.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qm2x-gh7j-rqqf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162102"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2021-32790",
    "cveID": "CVE-2021-32790",
    "slug": "cve-2021-32790",
    "vendor": "Composer",
    "product": "woocommerce/woocommerce",
    "name": "WooCommerce: Blind SQL Injection in Authenticated Webhook Search API",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "This vulnerability impacts all WooCommerce sites running 3.3.0 or later of the WooCommerce plugin. Malicious actors (already) having admin access, or API keys to the WooCommerce site can exploit vulnerable endpoints of /wp-json/wc/v3/webhooks, /wp-json/wc/v2/webhooks and other webhook listing API.",
    "requiredAction": "Upgrade woocommerce/woocommerce to version 3.3.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7vx5-x39w-q24g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2021-32790"
      }
    ],
    "source": "GITHUB"
  },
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
  }
];
