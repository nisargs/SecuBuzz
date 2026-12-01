export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-140252",
    "cveID": "CVE-2026-140252",
    "slug": "cve-2026-140252",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar UnpackSync never completes sync-stream extraction after any failing entry (PEND/UNPEND imbalance)",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-667",
    "ransomware": false,
    "description": "When node-tar's synchronous stream extraction (tar.x({ sync: true }) without the file option, or a directly-constructed UnpackSync stream) processes any archive entry that fails, the stream never emits end, finish, or close. A single failing entry, for example a hardlink whose target does not exist (one 512-byte entry), emits a TAR_ENTRY_ERROR warning and then hangs the stream.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-25mm-r35j-6hgm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140252"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140015",
    "cveID": "CVE-2026-140015",
    "slug": "cve-2026-140015",
    "vendor": "RubyGems",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A WebSocket server implemented using websocket-driver can be made to buffer data in memory indefinitely by a client that connects, sends a single close frame, and then leaves its side of the connection open while it continues to send more data over the connection.",
    "requiredAction": "Upgrade websocket-driver to version 0.9.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7c6x-34q5-4g2j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140015"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140001",
    "cveID": "CVE-2026-140001",
    "slug": "cve-2026-140001",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by buffering of zero-length fragmented frames",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "A server accepting WebSocket connections using websocket-driver can be made to run out of memory by a client sending an indefinite stream of zero-length fragmented message frames.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7487-9gcw-9w8w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140001"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140002",
    "cveID": "CVE-2026-140002",
    "slug": "cve-2026-140002",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Memory exhaustion triggered by buffering of data received after socket is closed",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-770",
    "ransomware": false,
    "description": "A WebSocket server implemented using websocket-driver can be made to buffer data in memory indefinitely by a client that connects, sends a single close frame, and then leaves its side of the connection open while it continues to send more data over the connection.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v674-7268-hvqh"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140002"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140095",
    "cveID": "CVE-2026-140095",
    "slug": "cve-2026-140095",
    "vendor": "Pip",
    "product": "semver",
    "name": "python-semver: Super-quadratic ReDoS in _LAST_NUMBER via attacker-controlled version strings",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "python-semver/python-semver is the Python Semantic Versioning library published on PyPI as semver. At src/semver/version.py:95 it defines: The pattern is used by bump_build() to find and increment the last numeric component of a version string's build metadata.",
    "requiredAction": "Upgrade semver to version 3.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3qgw-g8j9-rcg4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140095"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140098",
    "cveID": "CVE-2026-140098",
    "slug": "cve-2026-140098",
    "vendor": "npm",
    "product": "vite",
    "name": "Vite [beta only]: files otuside `server.fs.allow` and not included in `server.fs.deny` can be served by two requests using `?worker`",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.9,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "With 8.4.0-beta.1, the contents of files that are outside server.fs.allow and not included in server.fs.deny can be returned to the browser.",
    "requiredAction": "Upgrade vite to version 8.4.0-beta.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qppr-rxr4-jjq2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140098"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140014",
    "cveID": "CVE-2026-140014",
    "slug": "cve-2026-140014",
    "vendor": "Rust (Cargo)",
    "product": "cookie",
    "name": "cookie: Private cookie nonces can repeat in processes that fork",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-323",
    "ransomware": false,
    "description": "Only applications that call fork() and then add private (encrypted) cookies on the thread that forked, in more than one of the resulting processes. This is an uncommon way to deploy a Rust web application. In particular: Rocket is not affected. axum is not affected as normally run. It is affected only when an application forks worker processes itself and runs each on a current-thread runtime.",
    "requiredAction": "Upgrade cookie to version 0.18.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8wcq-xq25-7fhm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140014"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140099",
    "cveID": "CVE-2026-140099",
    "slug": "cve-2026-140099",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: RSA multi-prime private keys are read as two-prime keys, and signatures leak a factor of the modulus",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "pki.privateKeyFromPem() and pki.privateKeyFromAsn1() ignore the RSAPrivateKey version and the otherPrimeInfos field, so a multi-prime RSA key is read with only its first two primes. Signatures made with such a key are invalid, and each one reveals a factor of the modulus to anyone who sees it. Fixed in node-forge 1.4.4.",
    "requiredAction": "Upgrade node-forge to version 1.4.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w73w-hhm4-q25p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140099"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140102",
    "cveID": "CVE-2026-140102",
    "slug": "cve-2026-140102",
    "vendor": "npm",
    "product": "http-proxy-middleware",
    "name": "http-proxy-middleware: Unauthenticated remote gateway crash via an `Upgrade` request to a path outside `pathFilter` followed by a TCP RST (ws: true)",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "1. run gateway.js 2. run client.js 3. gateway process crash A remote unauthenticated attacker can crash the whole gateway process with a single Upgrade request and a TCP RST, even when on.error and the server's error and clientError events are all handled.",
    "requiredAction": "Upgrade http-proxy-middleware to version 2.0.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hvp5-3mrg-q5hg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140102"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-955h-xwp6-26x3",
    "cveID": "GHSA-955h-xwp6-26x3",
    "slug": "ghsa-955h-xwp6-26x3",
    "vendor": "Go",
    "product": "siyuan (kernel) · siyuan-note",
    "name": "SiYuan Publish service exposes block memos to Readers",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 4.3,
    "severity": "Medium",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "The SiYuan Publish service could include editor-authored block memos in rendered block responses sent to Readers. Visitors could also receive those memos when Publish authentication was disabled. This exposed private memo text associated with blocks the visitor could already read. Stable releases through 3.8.11 are affected.",
    "requiredAction": "Upgrade siyuan (kernel) · siyuan-note to version 0.0.0-20261122171300-b54e69e74e63 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-955h-xwp6-26x3"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140012",
    "cveID": "CVE-2026-140012",
    "slug": "cve-2026-140012",
    "vendor": "npm",
    "product": "terser",
    "name": "Terser: Input sourcemap sourcesContent leaks, revealing input source code",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-540",
    "ransomware": false,
    "description": "Leakage of user source code, which may include comments, constants with secret tokens, etc. When using Terser with an input sourcemap (sourceMap.content), and this input sourcemap has original source information (sourcesContent), Terser leaks this sourcesContent into the output, even when the user specified includeSources: false to opt-out.",
    "requiredAction": "Upgrade terser to version 4.8.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6jpm-p5cq-9q44"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140012"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139998",
    "cveID": "CVE-2026-139998",
    "slug": "cve-2026-139998",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Polynomial-time ReDoS in matchPath and matchRoutes trailing-slash handling",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "A vulnerability in React Router’s route matching may cause excessive CPU consumption when processing specially crafted paths, potentially resulting in denial of service. Affected Modes: Declarative, Data, Framework, RSC Data (unstable), and RSC Framework (unstable). Impact may occur in the browser or on the server, depending on where route matching runs.",
    "requiredAction": "Upgrade react-router to version 7.18.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x8j4-g9rr-8j87"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139998"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139999",
    "cveID": "CVE-2026-139999",
    "slug": "cve-2026-139999",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Cross-scheme CSRF bypass in Origin validation",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6,
    "severity": "Medium",
    "cwe": "CWE-352",
    "ransomware": false,
    "description": "A flaw in React Router’s server-side origin validation may allow cross-site request forgery under certain deployment and session configurations, potentially enabling unauthorized actions on behalf of authenticated users. Affected Modes: Framework, RSC Data (unstable), and RSC Framework (unstable).",
    "requiredAction": "Upgrade react-router to version 7.18.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8wpx-2pj4-ggvx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139999"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139997",
    "cveID": "CVE-2026-139997",
    "slug": "cve-2026-139997",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Open redirect via tab character in redirect() paths — bypass of the CVE-2026-53669 / CVE-2026-40181 normalization",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-601",
    "ransomware": false,
    "description": "Improper redirect URL handling in React Router may allow applications using untrusted redirect destinations to send users to attacker-controlled websites, potentially facilitating phishing attacks. Affected Modes: Data, Framework, RSC Data (unstable), and RSC Framework (unstable). Exploitation requires an application to use attacker-controlled input as a redirect destination.",
    "requiredAction": "Upgrade react-router to version 7.18.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7m2v-44vx-v55w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139997"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140003",
    "cveID": "CVE-2026-140003",
    "slug": "cve-2026-140003",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Denial of service triggered by malformed Sec-WebSocket-Key1 header",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "An unauthenticated remote client can trigger an instant crash and denial of service by sending a WebSocket draft76 handshake with specially crafted headers.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c4gv-fww2-jp3r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140003"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140016",
    "cveID": "CVE-2026-140016",
    "slug": "cve-2026-140016",
    "vendor": "RubyGems",
    "product": "websocket-driver",
    "name": "websocket-driver: Message corruption and denial of service triggered by crafted client message",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "An unauthenticated remote client can trigger message corruption and denial of service by starting a draft75 or draft76 WebSocket connection and sending a brief sequence of bytes. The byte sequence is parsed incorrectly and can lead to duplicate messages or server crash.",
    "requiredAction": "Upgrade websocket-driver to version 0.9.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pf93-24xc-xgxc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140016"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140004",
    "cveID": "CVE-2026-140004",
    "slug": "cve-2026-140004",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Message corruption and denial of service triggered by crafted client message",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "An unauthenticated remote client can trigger message corruption and denial of service by starting a draft75 or draft76 WebSocket connection and sending a brief sequence of bytes. The byte sequence is parsed incorrectly and can lead to duplicate messages or server crash.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v36f-rjg3-3v46"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140004"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140005",
    "cveID": "CVE-2026-140005",
    "slug": "cve-2026-140005",
    "vendor": "npm",
    "product": "websocket-driver",
    "name": "websocket-driver: Denial of service triggered by client sending a single pong frame",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "An unauthenticated remote client can trigger an instant crash and denial of service by sending a WebSocket pong frame with specific content.",
    "requiredAction": "Upgrade websocket-driver to version 0.8.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9g4r-f5gq-qjrr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140005"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140011",
    "cveID": "CVE-2026-140011",
    "slug": "cve-2026-140011",
    "vendor": "RubyGems",
    "product": "permessage_deflate",
    "name": "permessage-deflate-ruby: Memory exhaustion triggered by message decompression",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-409",
    "ransomware": false,
    "description": "An unauthenticated remote client can cause a server to allocate memory with a much larger size than the message sent over the wire, potentially bypassing configured message size limits. This may cause the server to run out of memory and crash.",
    "requiredAction": "Upgrade permessage_deflate to version 0.2.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5qm2-87xf-x3ff"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140011"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140103",
    "cveID": "CVE-2026-140103",
    "slug": "cve-2026-140103",
    "vendor": "npm",
    "product": "http-proxy-middleware",
    "name": "http-proxy-middleware smuggles a second request when fixRequestBody runs before body arrival",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-444",
    "ransomware": false,
    "description": "fixRequestBody treats req.readableLength === 0 as proof that a body parser consumed the request body. The same value is observed before any body byte has arrived. An unauthenticated client can therefore send the request headers first, wait one event-loop turn, and then send a body containing a complete second HTTP request.",
    "requiredAction": "Upgrade http-proxy-middleware to version 4.2.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vp89-2qrg-8fwc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140103"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140009",
    "cveID": "CVE-2026-140009",
    "slug": "cve-2026-140009",
    "vendor": "npm",
    "product": "ws",
    "name": "ws: Memory exhaustion DoS via unbounded automatic pong responses",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "A malicious peer can flood the other peer with Ping frames while stopping reads, forcing it to buffer Pong frames that are automatically sent in response until memory is exhausted, leading to process termination due to OOM.",
    "requiredAction": "Upgrade ws to version 5.2.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-37g9-w4hg-h9qr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140009"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140006",
    "cveID": "CVE-2026-140006",
    "slug": "cve-2026-140006",
    "vendor": "npm",
    "product": "minimatch",
    "name": "minimatch: minimatch.escape() output matches more or less than the literal input",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-116",
    "ransomware": false,
    "description": "minimatch.escape() is documented to \"Escape all magic characters in a glob pattern, so that it will only ever match literal strings.\" (README, section minimatch.escape(pattern, options = {})). In minimatch 11.0.5 (latest release; main is at the v11.0.5 tag, commit ea0a4a6) four classes of input break that contract: 1. A leading ! is left unescaped.",
    "requiredAction": "Upgrade minimatch to version 11.0.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c859-jr93-m5j4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140006"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140007",
    "cveID": "CVE-2026-140007",
    "slug": "cve-2026-140007",
    "vendor": "npm",
    "product": "minimatch",
    "name": "minimatch: Global pattern cache retains large expansions, enabling memory exhaustion",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "minimatch 11.0.3 through 11.0.7 retain the 256 most recent compiled Minimatch objects in a module-level cache. The cache is bounded only by entry count; each object can retain up to 100,000 expanded pattern rows. An application that passes untrusted, unique patterns to the top-level minimatch() function can therefore be terminated with a few very small inputs.",
    "requiredAction": "Upgrade minimatch to version 11.0.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hqmv-qgp3-jx75"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140007"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140008",
    "cveID": "CVE-2026-140008",
    "slug": "cve-2026-140008",
    "vendor": "npm",
    "product": "minimatch",
    "name": "minimatch: Quadratic compile time for long wildcard patterns (regression in 11.0.0 `mergeRows`)",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Summary. mergeRows() (src/index.ts ~813-852, introduced in 2e1d896) iterates every part position and, for each row with a wildcard there, copies and joins the whole row to build a Map key. For a pattern made of many wildcard-only path parts this is quadratic in the number of parts, even with a single row. It runs in new Minimatch, so any uncached pattern pays it.",
    "requiredAction": "Upgrade minimatch to version 11.0.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cf2h-pxjq-68xw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140008"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140010",
    "cveID": "CVE-2026-140010",
    "slug": "cve-2026-140010",
    "vendor": "npm",
    "product": "html-minifier-next",
    "name": "HTML Minifier Next: Regular expressions in `minify()` cause O(n²) backtracking on ignored and custom-fragment content",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "html-minifier-next finds the last HTML tag inside htmlmin:ignore blocks with the expression /[\\s\\S]<(\\/?[a-zA-Z][\\w:-])/. A large ignore block without a matching tag makes the greedy prefix rescan the content, so the public minify() API takes about 89 seconds for 256 KB. A second expression with the same flaw, /^(\\s*)[\\s\\S]?(\\s)$/, splits whitespace off matches of ignoreCustomFragments.",
    "requiredAction": "Upgrade html-minifier-next to version 9.1.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9wmg-23wv-h297"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140010"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-85393",
    "cveID": "CVE-2026-85393",
    "slug": "cve-2026-85393",
    "vendor": "npm",
    "product": "node-forge",
    "name": "node-forge: RSA PKCS#1 v1.5 signature forgery via extra elements in nested DigestAlgorithm",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-347",
    "ransomware": false,
    "description": "RSASSA-PKCS1-v1_5 signature verification (publicKey.verify() with the default scheme, also used by X.509 certificate and PKCS#7 verification) ignored extra elements inside the nested DigestAlgorithm SEQUENCE of the DigestInfo. For RSA keys with a low public exponent (e=3) this allows signatures to be forged for an arbitrary message without the private key.",
    "requiredAction": "Upgrade node-forge to version 1.4.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2g46-22mc-6gwp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-85393"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-f858-585q-v7xp",
    "cveID": "GHSA-f858-585q-v7xp",
    "slug": "ghsa-f858-585q-v7xp",
    "vendor": "Pip",
    "product": "flexviz",
    "name": "FlexViz: Cross-site scripting through a map style in a shared or imported dashboard spec",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "FlexViz 0.1.0b1 to 0.1.0b4 load plotly.js 3.0.0, which bundles maplibre-gl 4.7.1. This maplibre-gl version has CVE-2026-85061: its attribution sanitizer can let an HTML event handler through. FlexViz passes the layout of each figure in a spec to Plotly unchanged. A crafted spec with a map figure can set an inline map style whose source attribution holds HTML.",
    "requiredAction": "Upgrade flexviz to version 0.1.0b5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f858-585q-v7xp"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63194",
    "cveID": "CVE-2026-63194",
    "slug": "cve-2026-63194",
    "vendor": "Java (Maven)",
    "product": "org.bahmni.module:bahmnicore-omod",
    "name": "Bahmni-Core: Path traversal enables arbitrary file write via admin CSV import",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "Insufficient validation of input paths during the admin CSV import process allows for potential arbitrary file write. Patches should be applied to bahmnicore-omod versions 0.93 and above. 1. On the ingress-controller or proxy block/restrict access to /openmrs/ws/rest/v1/bahmnicore/admin/upload/* onto trusted IP addresses. 2.",
    "requiredAction": "Upgrade org.bahmni.module:bahmnicore-omod to version 0.93.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pmw7-2mfv-4592"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63194"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-63192",
    "cveID": "CVE-2026-63192",
    "slug": "cve-2026-63192",
    "vendor": "Java (Maven)",
    "product": "org.bahmni.module:bahmnicore-omod",
    "name": "Bahmni-Core: High Risk Patient Search is Vulnerable to SQL Injection",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "An attacker with authenticated access could potentially exfiltrate sensitive data from the database. Attack demonstrates read-only access to sensitive data. Although no data is returned, attacker can use techniques like boolean blind and error based exfil to identify patient data. Should be applied to bahmnicore-omod 0.93 and above. 1.",
    "requiredAction": "Upgrade org.bahmni.module:bahmnicore-omod to version 0.93.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cg9w-r5g6-cxq5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-63192"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137199",
    "cveID": "CVE-2026-137199",
    "slug": "cve-2026-137199",
    "vendor": "npm",
    "product": "cross-spawn",
    "name": "cross-spawn: Command injection on Windows when spawning batch files",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 9.2,
    "severity": "Critical",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "On Windows, cross-spawn runs commands that aren't executables (.exe or .com), such as batch files (.bat or .cmd), through cmd.exe, and escapes the command and its arguments for it. A batch file that forwards its arguments, e.g. with %*, makes cmd.exe parse them a second time. cross-spawn only accounted for that second parse when the batch file was an npm cmd-shim located in node_modules/.bin.",
    "requiredAction": "Upgrade cross-spawn to version 7.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ghv9-86vm-4v8m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137199"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137200",
    "cveID": "CVE-2026-137200",
    "slug": "cve-2026-137200",
    "vendor": "npm",
    "product": "engine.io",
    "name": "Socket.IO: Engine.IO DoS via unhandled upgrade error",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "A Denial-of-Service (DoS) vulnerability exists in Engine.IO server due to unhandled socket errors when processing invalid upgrade requests.",
    "requiredAction": "Upgrade engine.io to version 6.6.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v775-f652-7rv6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137200"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137181",
    "cveID": "CVE-2026-137181",
    "slug": "cve-2026-137181",
    "vendor": "Go",
    "product": "openfga · openfga",
    "name": "OpenFGA: Request timeouts can cause OpenFGA to grant unauthorized access",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "In OpenFGA, the Check or BatchCheck APIs, as well as ListObjects or StreamedListObjects with --listObjects-pipeline-enabled=false, could return incorrect results. This applies if all of the following are true: 1. An application uses Check, BatchCheck, or ListObjects/StreamedListObjects with --listObjects-pipeline-enabled=false to enforce access, and 2.",
    "requiredAction": "Upgrade openfga · openfga to version 1.23.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-637h-v79h-mvqf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137181"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139995",
    "cveID": "CVE-2026-139995",
    "slug": "cve-2026-139995",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Unauthenticated denial of service via unbounded route-manifest path expansion during SSR document rendering",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "React Router applications performing server-side route discovery may consume excessive server resources when processing specially crafted requests, potentially resulting in denial of service. Affected Modes: Framework, RSC Data (unstable), and RSC Framework (unstable). In Framework Mode, exposure requires server-side rendering with lazy route discovery enabled.",
    "requiredAction": "Upgrade react-router to version 7.18.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2rq8-3rm6-2w8f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139995"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139996",
    "cveID": "CVE-2026-139996",
    "slug": "cve-2026-139996",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Prototype Pollution via Vendored turbo-stream Deserializer",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "A prototype pollution vulnerability in React Router’s data deserialization may allow attacker-controlled serialized data to interfere with application behavior, potentially compromising application integrity or availability. Affected Modes: Framework. Exploitation requires attacker influence over serialized data processed by the affected decoder.",
    "requiredAction": "Upgrade react-router to version 7.18.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qhgm-jj2j-75wj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139996"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-139994",
    "cveID": "CVE-2026-139994",
    "slug": "cve-2026-139994",
    "vendor": "npm",
    "product": "react-router",
    "name": "React Router: Cross-site Scripting due to escapeHtml use in meta refresh HTML attributes",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "React Router’s unstable React Server Components support contains a cross-site scripting vulnerability when rendering redirects containing untrusted input, potentially allowing JavaScript execution in the application’s origin. Affected Modes: RSC Data (unstable) and RSC Framework (unstable).",
    "requiredAction": "Upgrade react-router to version 8.4.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mjj8-rxh9-q8f5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-139994"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-4whp-jx7j-xvrm",
    "cveID": "GHSA-4whp-jx7j-xvrm",
    "slug": "ghsa-4whp-jx7j-xvrm",
    "vendor": "Go",
    "product": "hugo · gohugoio",
    "name": "Hugo highlight wrapperClass option allows stored cross-site scripting",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 4.6,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "The wrapperClass option of the built-in highlight shortcode (and the transform.Highlight template function) was written unescaped into the wrapping , allowing a content author to inject arbitrary HTML/JavaScript into the rendered page.",
    "requiredAction": "Upgrade hugo · gohugoio to version 0.170.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4whp-jx7j-xvrm"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-r48v-r4vw-h9v8",
    "cveID": "GHSA-r48v-r4vw-h9v8",
    "slug": "ghsa-r48v-r4vw-h9v8",
    "vendor": "Go",
    "product": "hugo · gohugoio",
    "name": "Hugo: Build-host file disclosure through path traversal in vendored module metadata",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.7,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "A theme or module can ship a _vendor/modules.txt with an import path containing .. segments. Hugo used this path as the module's root directory without checking that it stays inside _vendor, so a malicious theme can make Hugo treat any directory on the build host (up to /) as its module root and read files from it.",
    "requiredAction": "Upgrade hugo · gohugoio to version 0.170.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r48v-r4vw-h9v8"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-cx3c-rmcx-ff35",
    "cveID": "GHSA-cx3c-rmcx-ff35",
    "slug": "ghsa-cx3c-rmcx-ff35",
    "vendor": "Go",
    "product": "go.opentelemetry.io/collector/exporter/exporterhelper",
    "name": "OpenTelemetry Collector: exporterhelper metadata partition-key collisions allow cross-tenant telemetry mixture",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-172",
    "ransomware": false,
    "description": "The exporter queue-batching code builds its per-tenant partition key without clear boundaries between values. Two different sets of client metadata can therefore produce the same key. Their telemetry is then batched together and exported under the first request's metadata. This can misattribute telemetry data across tenants.",
    "requiredAction": "Upgrade go.opentelemetry.io/collector/exporter/exporterhelper to version 0.164.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cx3c-rmcx-ff35"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137196",
    "cveID": "CVE-2026-137196",
    "slug": "cve-2026-137196",
    "vendor": "npm",
    "product": "glob",
    "name": "Glob : `ignore` patterns lack the braceExpandMax limit applied to `pattern`",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "glob sets braceExpandMax: 10_000 when it parses pattern patterns, but the Ignore class builds its own minimatch options and omits braceExpandMax entirely, so ignore patterns fall back to minimatch's default of 100_000.",
    "requiredAction": "Upgrade glob to version 14.0.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qxr8-q827-836c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137196"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137190",
    "cveID": "CVE-2026-137190",
    "slug": "cve-2026-137190",
    "vendor": "npm",
    "product": "vite-plus",
    "name": "Vite+: Shell Command Injection via an Unvalidated Registry Version String",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7,
    "severity": "High",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "vp env use changes the active runtime for the current terminal by printing shell statements that a wrapper in the user's profile evaluates, so anything in that output is shell code.",
    "requiredAction": "Upgrade vite-plus to version 1.5.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p79r-mf8q-r78h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137190"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137191",
    "cveID": "CVE-2026-137191",
    "slug": "cve-2026-137191",
    "vendor": "npm",
    "product": "vite-plus",
    "name": "Vite+: Code Execution via an Unverified Package Manager Download from a Repository-Named Registry",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-494",
    "ransomware": false,
    "description": "A newly installed or upgraded Vite+ downloads the pnpm build it pins for internal use and executes it without comparing any digest (CWE-494). That happens before anything else, because Vite+ installs its own dependencies first, and it takes its registry from configuration inside the project directory.",
    "requiredAction": "Upgrade vite-plus to version 1.5.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5qr3-w62x-jmwx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137191"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-8r27-mm5g-38ww",
    "cveID": "GHSA-8r27-mm5g-38ww",
    "slug": "ghsa-8r27-mm5g-38ww",
    "vendor": "Go",
    "product": "ar · blakesmith",
    "name": "blakesmith/ar: Denial of service through negative archive-member size",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-129",
    "ransomware": false,
    "description": "Reader.Next parses the 10-byte decimal size field of an archive member header with strconv.ParseInt without rejecting negative values. A header with a negative size leaves the reader with a negative remaining byte count, causing the subsequent call to Reader.Read to panic with a slice bounds out of range error when slicing the caller's buffer.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8r27-mm5g-38ww"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-q8r2-h7c5-29vp",
    "cveID": "GHSA-q8r2-h7c5-29vp",
    "slug": "ghsa-q8r2-h7c5-29vp",
    "vendor": "Go",
    "product": "go-eventlog · google",
    "name": "Go Event Log: Denial of service through unknown event types",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-248",
    "ransomware": false,
    "description": "In github.com/google/go-eventlog/tcg, Event exposes UntrustedType, which returns the raw event type header from the TCG event log without verifying that the event data matches its digest. Callers that dispatch on Event.UntrustedType after ParseAndReplay can be tricked by a modified event type field for events whose digests are not verified against EventData.",
    "requiredAction": "Upgrade go-eventlog · google to version 0.0.3-0.20261001001437-1991f15bc4b0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q8r2-h7c5-29vp"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137188",
    "cveID": "CVE-2026-137188",
    "slug": "cve-2026-137188",
    "vendor": "npm",
    "product": "@pinepaper.studio/mcp-server",
    "name": "PinePaper MCP: Server-side request forgery in URL fetching",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "In @pinepaper.studio/mcp-server 1.6.13 through 1.6.21, tools that fetch a URL taken from their arguments did so from the MCP server process without checking the destination. Internal, loopback and link-local addresses were not refused, redirects were followed without re-checking each hop, and the NAT64 local-use prefix 64:ff9b:1::/48 was not treated as internal.",
    "requiredAction": "Upgrade @pinepaper.studio/mcp-server to version 1.6.22 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r32g-3hfv-h4jj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137188"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137187",
    "cveID": "CVE-2026-137187",
    "slug": "cve-2026-137187",
    "vendor": "npm",
    "product": "@zereight/mcp-gitlab",
    "name": "@zereight/mcp-gitlab gitlab_api_request: Project allowlist is silently skipped for any GitLab API path that has no parseable project ID",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.4,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "gitlab_api_request (tools/gitlab-api-request.ts) is gated by an operator-configured per-project allowlist (allowedProjectIds) intended to restrict which GitLab projects this MCP server's caller can reach via arbitrary /api/v4 paths.",
    "requiredAction": "Upgrade @zereight/mcp-gitlab to version 2.3.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5xhm-p3jx-2fmc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137187"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-114499",
    "cveID": "CVE-2026-114499",
    "slug": "cve-2026-114499",
    "vendor": "npm",
    "product": "codebase-memory-mcp",
    "name": "codebase-memory-mcp: Catastrophic backtracking in .gitignore glob matching lets a repository stall the indexer",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.5,
    "severity": "Medium",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "The indexer's own .gitignore matcher implemented and * by backtracking without a bound. A pattern crafted with many wildcards, matched against a long path, made the matcher's work grow exponentially, so a repository could stall discovery indefinitely with a single ignore rule.",
    "requiredAction": "Upgrade codebase-memory-mcp to version 0.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cjhf-76h2-4hwg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-114499"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-114497",
    "cveID": "CVE-2026-114497",
    "slug": "cve-2026-114497",
    "vendor": "npm",
    "product": "codebase-memory-mcp",
    "name": "codebase-memory-mcp: UI process-kill route skipped the ownership check on Windows, allowing termination of arbitrary processes",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.5,
    "severity": "Medium",
    "cwe": "CWE-862",
    "ransomware": false,
    "description": "The optional graph UI exposed a POST /api/process-kill route to stop indexing jobs it had spawned. On POSIX the handler verified that the target PID belonged to one of its own jobs; on Windows that check was compiled out, so any PID could be passed to TerminateProcess.",
    "requiredAction": "Upgrade codebase-memory-mcp to version 0.9.1-rc.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r2qv-x3rg-p49m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-114497"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-114496",
    "cveID": "CVE-2026-114496",
    "slug": "cve-2026-114496",
    "vendor": "npm",
    "product": "codebase-memory-mcp",
    "name": "codebase-memory-mcp: git option injection through base_branch in detect_changes allows writing a file outside the project",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.5,
    "severity": "Medium",
    "cwe": "CWE-88",
    "ransomware": false,
    "description": "Before 0.9.0 the base_branch argument of the detect_changes tool was checked for shell metacharacters but not for a leading dash. The value was placed in the revision position of a git diff invocation, so a value shaped like a git option was honoured by git. An option such as --output=<path> made git write its diff to a caller-chosen file.",
    "requiredAction": "Upgrade codebase-memory-mcp to version 0.9.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2vj2-hwgx-6f23"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-114496"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-114495",
    "cveID": "CVE-2026-114495",
    "slug": "cve-2026-114495",
    "vendor": "npm",
    "product": "codebase-memory-mcp",
    "name": "codebase-memory-mcp: Heap buffer overflow on artifact import via int-truncated decompression capacity",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-190",
    "ransomware": false,
    "description": "When a repository contains a .codebase-memory/ artifact, indexing it imports the artifact automatically. Before 0.9.0 the decompression buffer was allocated with the 64-bit original_size from the attacker-controlled artifact.json, but the capacity handed to the Zstandard decompressor was truncated to int.",
    "requiredAction": "Upgrade codebase-memory-mcp to version 0.9.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8xwq-xv2x-853r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-114495"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-114494",
    "cveID": "CVE-2026-114494",
    "slug": "cve-2026-114494",
    "vendor": "npm",
    "product": "codebase-memory-mcp",
    "name": "codebase-memory-mcp: Stack out-of-bounds write in query_graph via a RETURN or WITH clause with more than 32 items",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-121",
    "ransomware": false,
    "description": "Before 0.9.0 the Cypher parser did not bound the number of projection items in a RETURN or WITH clause, while the projection executors indexed fixed 32-element stack arrays with a loop bounded by the parsed count. A query with more than 32 projection items written through the query_graph tool wrote past those arrays.",
    "requiredAction": "Upgrade codebase-memory-mcp to version 0.9.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-vpgh-g3jg-ggx9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-114494"
      }
    ],
    "source": "GITHUB"
  }
];
