export const GITHUB_ADVISORIES = [
  {
    "cve": "CVE-2026-15978",
    "cveID": "CVE-2026-15978",
    "slug": "cve-2026-15978",
    "vendor": "Pip",
    "product": "sglang",
    "name": "SGLang: Unauthenticated model weight exfiltration and tampering through distributed weight-transfer endpoints (CVE-2026-15978)",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "SGLang's weight-transfer endpoints let an HTTP caller do two things: - enroll an address it controls as a member of the distributed process group, and then have the server broadcast every model weight to it; - push weights into the served model.",
    "requiredAction": "Upgrade sglang to version 1.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cpqq-22v3-2wfm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-15978"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-15977",
    "cveID": "CVE-2026-15977",
    "slug": "cve-2026-15977",
    "vendor": "Pip",
    "product": "sglang",
    "name": "SGLang: `/server_info` discloses the configured API keys (CVE-2026-15977)",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-200",
    "ransomware": false,
    "description": "SGLang's /server_info and deprecated /get_server_info endpoints returned sensitive configuration values, including API keys and, when configured, the SSL key-file password. From 0.5.20, the response also included the original launch command, which could contain these credentials. Depending on the server configuration, clients could obtain credentials that granted them additional privileges.",
    "requiredAction": "Upgrade sglang to version 1.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r8xv-p3w3-58q4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-15977"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162270",
    "cveID": "CVE-2026-162270",
    "slug": "cve-2026-162270",
    "vendor": "npm",
    "product": "glob",
    "name": "Glob: includeChildMatches:false ignore pattern built from unescaped directory name leaks children and suppresses siblings",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-707",
    "ransomware": false,
    "description": "In glob 15.0.3, src/walker.ts #matchEmit builds the internal ignore pattern for includeChildMatches:false by interpolating the literal directory name without escaping glob magic: A directory whose name contains glob magic therefore changes the meaning of the ignore pattern.",
    "requiredAction": "Upgrade glob to version 15.0.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ph72-6qx5-m2gq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162270"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162279",
    "cveID": "CVE-2026-162279",
    "slug": "cve-2026-162279",
    "vendor": "RubyGems",
    "product": "debug",
    "name": "debug: Remote debugger cookie is not checked for some kinds of clients",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 9.2,
    "severity": "Critical",
    "cwe": "CWE-288",
    "ransomware": false,
    "description": "When the remote debugger is opened with a connection cookie (--cookie, RUBY_DEBUG_COOKIE, or the cookie: option of DEBUGGER.open), the cookie is not checked for some kinds of clients. Such a client can connect without the cookie and execute arbitrary Ruby code in the debuggee process. This issue is limited to the following situation.",
    "requiredAction": "Upgrade debug to version 1.11.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7r39-x8rp-x2hf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162279"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162280",
    "cveID": "CVE-2026-162280",
    "slug": "cve-2026-162280",
    "vendor": "RubyGems",
    "product": "debug",
    "name": "debug: Remote rdbg cookie can be bypassed by sending the unauthenticated '-' sentinel",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 9.2,
    "severity": "Critical",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "When the remote debugger is opened with a connection cookie (--cookie, RUBY_DEBUG_COOKIE, or the cookie: option of DEBUGGER.open), a client can connect without knowing the cookie because of an improper check of the greeting message. The connected client gets a full debugger session and can execute arbitrary Ruby code in the debuggee process. This issue is limited to the following situation.",
    "requiredAction": "Upgrade debug to version 1.11.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wg5r-4h8f-3w25"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162280"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162252",
    "cveID": "CVE-2026-162252",
    "slug": "cve-2026-162252",
    "vendor": "npm",
    "product": "ws",
    "name": "ws: DoS via uncaught TypeError when parsing WebSocket frames",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-476",
    "ransomware": false,
    "description": "A peer can crash the other peer's process by sending properly timed frames that trigger a bug resulting in an uncaught TypeError. In vulnerable versions outside the 8.17.0 to 8.23.2 range, the issue can be prevented by disabling the permessage-deflate extension, which is already disabled by default on the server.",
    "requiredAction": "Upgrade ws to version 5.2.9 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w7p6-25gg-jppr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162252"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162253",
    "cveID": "CVE-2026-162253",
    "slug": "cve-2026-162253",
    "vendor": "npm",
    "product": "ws",
    "name": "ws: Memory exhaustion DoS via retained backing buffers",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "A peer can send an incomplete message in fragments and force the other peer to retain a larger backing buffer for each fragment, of which only a few bytes count toward maxPayload, keeping those buffers alive until the message completes or memory is exhausted.",
    "requiredAction": "Upgrade ws to version 5.2.9 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rx28-c24h-x234"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162253"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162274",
    "cveID": "CVE-2026-162274",
    "slug": "cve-2026-162274",
    "vendor": "npm",
    "product": "glob",
    "name": "Glob: Absolute `ignore` pattern silently bypassed when the `root` path contains a literal backslash on POSIX",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "glob builds absolute ignore matchers by rewriting the resolved root path into a glob string and re-parsing it with minimatch. That rewrite unconditionally converts every \\ in the root path to /. On POSIX, \\ is a valid filename character, so a root path containing one is rewritten to a different path.",
    "requiredAction": "Upgrade glob to version 14.0.9 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c2rc-mfgr-7g6v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162274"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162211",
    "cveID": "CVE-2026-162211",
    "slug": "cve-2026-162211",
    "vendor": "npm",
    "product": "minimatch",
    "name": "minimatch: Cache poisoning via `optionsKey()`: `JSON.stringify` maps `null`, `NaN`, and `±Infinity` to the same key for `maxGlobstarRecursion` and `braceExpandMax`",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-1289",
    "ransomware": false,
    "description": "minimatch() keeps compiled Minimatch objects in a module-global cache keyed by the pattern and by optionsKey(options). For a non-default braceExpandMax or maxGlobstarRecursion, optionsKey() returns JSON.stringify(copyOptions(options)) (src/index.ts:232, src/index.ts:277-286).",
    "requiredAction": "Upgrade minimatch to version 11.0.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-49wm-jrhm-7jr8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162211"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162249",
    "cveID": "CVE-2026-162249",
    "slug": "cve-2026-162249",
    "vendor": "npm",
    "product": "minimatch",
    "name": "minimatch: Cache poisoning through `defaults()`: `optionsKey()`'s JSON key omits inherited options that `copyOptions()` passes to the matcher",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "11.0.10 fixed GHSA-3924-r96c-gp9w by giving the matcher a null-prototype copy of the options. That closes the path where an object holding an own proto key goes to minimatch() directly. A function returned by minimatch.defaults() can still poison the module-global matcher cache.",
    "requiredAction": "Upgrade minimatch to version 11.0.11 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2mvf-44v5-7m6v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162249"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162277",
    "cveID": "CVE-2026-162277",
    "slug": "cve-2026-162277",
    "vendor": "npm",
    "product": "glob",
    "name": "Glob: Incomplete fix for CVE-2026-144291 still drops absolute ignore in bundled build when root has braces and windowsPathsNoEscape is set",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 6.3,
    "severity": "Medium",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "The fix for GHSA-c6wh-w8c3-cv3g (CVE-2026-144291) is incomplete when windowsPathsNoEscape (or allowWindowsEscape: false) is set. An absolute ignore pattern is still silently dropped when the root/cwd path contains braces, so the excluded file is returned. src/ignore.ts now escapes the root with escape(root, { magicalBraces: true, windowsPathsNoEscape }).",
    "requiredAction": "Upgrade glob to version 14.0.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hp5p-9wvv-f553"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162277"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162278",
    "cveID": "CVE-2026-162278",
    "slug": "cve-2026-162278",
    "vendor": "npm",
    "product": "js-yaml",
    "name": "js-yaml: Uncontrolled Resource Consumption",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "Unbounded CPU and memory amplification (quadratic in input size, leading to an uncatchable process crash) when loading a YAML document that uses alias fan-out inside complex (sequence) mapping keys. The key-normalization step stringifies such keys by joining the sequence, and the existing guard only rejects nested arrays, not repeated alias references inside a flat array.",
    "requiredAction": "Upgrade js-yaml to version 3.15.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2xrw-5p2q-h55j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162278"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162295",
    "cveID": "CVE-2026-162295",
    "slug": "cve-2026-162295",
    "vendor": "Go",
    "product": "kamal-proxy · basecamp",
    "name": "kamal-proxy has no client connection timeouts, allowing denial of service via slow or idle connections",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "kamal-proxy is the internet-facing edge proxy for Kamal 2 deployments. Through version 0.10.1, its HTTP and HTTPS listeners (and the optional metrics listener) set no timeouts on client connections. An unauthenticated remote client that stalls while sending request headers, completing a TLS handshake, or sending a request body keeps its connection open indefinitely.",
    "requiredAction": "Upgrade kamal-proxy · basecamp to version 0.10.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g8jf-9mcc-x4f2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162295"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162296",
    "cveID": "CVE-2026-162296",
    "slug": "cve-2026-162296",
    "vendor": "Go",
    "product": "kamal-proxy · basecamp",
    "name": "Kamal Proxy: Path‑based routing bypass",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 6.5,
    "severity": "Medium",
    "cwe": "CWE-706",
    "ransomware": false,
    "description": "kamal-proxy selects a backend service by matching the configured --path-prefix against the request path exactly as the client sent it. It performs no URI normalization first, and it forwards that same unnormalized path upstream.",
    "requiredAction": "Upgrade kamal-proxy · basecamp to version 0.10.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-g5gj-723m-2f9x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162296"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2022-28355",
    "cveID": "CVE-2022-28355",
    "slug": "cve-2022-28355",
    "vendor": "Java (Maven)",
    "product": "org.scala-js:scalajs-library_2.13",
    "name": "Scala.js: java.util.UUID.randomUUID() uses an insecure PRNG",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-330",
    "ransomware": false,
    "description": "Generation of insufficiently random numbers in java.util.UUID.randomUUID() allows attackers to predict future generated UUIDs via observation of previously generated UUIDs (observing a single generated UUID may be sufficient). Depending on whether and how particular applications expose and use the generated UUIDs, the actual vector and impact vary.",
    "requiredAction": "Upgrade org.scala-js:scalajs-library_2.13 to version 1.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j2f9-w8wh-9ww4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2022-28355"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-64625",
    "cveID": "CVE-2026-64625",
    "slug": "cve-2026-64625",
    "vendor": "Composer",
    "product": "wwbn/avideo",
    "name": "AVideo has an incomplete fix for CVE-2026-45578: `execAsync()` re-wrapping in `sh -c \"…\"`",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 9.3,
    "severity": "Critical",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "Title: Incomplete fix for CVE-2026-45578: execAsync() re-wrapping in sh -c \"…\" re-enables OS command injection via $()/backtick despite escapeshellarg() Summary The remediation for CVE-2026-45578 (GHSA-xw67-cg5f-4m2r) replaced unsafe single-quote interpolation in plugin/Live/on_publish.php with escapeshellarg() per token — the primitive the advisory recommended and that the project already uses...",
    "requiredAction": "Upgrade wwbn/avideo to version 29.1.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rc5x-vh5v-473f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-64625"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162103",
    "cveID": "CVE-2026-162103",
    "slug": "cve-2026-162103",
    "vendor": "npm",
    "product": "html-minifier",
    "name": "HTML Minifier: Template injection through escaped template delimiters that minification decodes",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 8.1,
    "severity": "High",
    "cwe": "CWE-116",
    "ransomware": false,
    "description": "HTML Minifier decodes character references as well as CSS and JavaScript escapes. In doing so, it could write template delimiters that the source had escaped, for example <% or \\x3c% as <%. If the output then goes through a template engine, untrusted text that was correctly escaped runs as template code. You’re only affected if all of the following apply: 1.",
    "requiredAction": "Upgrade html-minifier to version 5.6.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-fqqw-8w82-9whr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162103"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162104",
    "cveID": "CVE-2026-162104",
    "slug": "cve-2026-162104",
    "vendor": "npm",
    "product": "html-minifier",
    "name": "HTML Minifier: Cross-site scripting through CSS and JavaScript escapes in attribute values",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "With minifyJS: true, a string escape such as \\u0026 in an inline event handler is written back as a plain &. The browser then reads the text after it as a character reference. \\u0026#34; becomes &#34;, which is a double quote, and it ends the JavaScript string. Markup that was harmless before minification then runs script.",
    "requiredAction": "Upgrade html-minifier to version 5.6.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xj2w-hgmw-33h3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162104"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-159085",
    "cveID": "CVE-2026-159085",
    "slug": "cve-2026-159085",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: pem.decode() reads a different PEM message than other parsers",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "For some PEM strings with more than one message or body, pem.decode() skipped the first message and returned a later one with the same label, while OpenSSL and Node.js read the first one. An application that checks a certificate or CSR with node-forge and then passes the same PEM string to another parser can use one that was not checked. Fixed in node-forge 1.5.0.",
    "requiredAction": "Upgrade node-forge to version 1.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2c5r-wgj8-9fr5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159085"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-159083",
    "cveID": "CVE-2026-159083",
    "slug": "cve-2026-159083",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Denial of service via many signature checks in certificate chain verification",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-400",
    "ransomware": false,
    "description": "pki.verifyCertificateChain() didn't limit the number of signature checks done with keys from an untrusted certificate chain. A chain of 47 certificates (64 KB) with large RSA public exponents blocks the event loop for 10 seconds or more. Checking name constraints with long directory names could also take that long. Fixed in node-forge 1.5.0.",
    "requiredAction": "Upgrade node-forge to version 1.5.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6jp5-wpxx-g65c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-159083"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161285",
    "cveID": "CVE-2026-161285",
    "slug": "cve-2026-161285",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: PKCS#12 and X.509 authentication bypass via ASN.1 BMPString values accepted as OCTET STRINGs",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-347",
    "ransomware": false,
    "description": "node-forge accepted an ASN.1 BMPString in three places that require an OCTET STRING: chunked PKCS#7 data in a PKCS#12 file, the value of an X.509 certificate or CSR extension, and the certificate in a PKCS#12 certificate bag. A MAC or signature could then match although the parsed data differs from what was authenticated. Fixed in node-forge 1.4.6.",
    "requiredAction": "Upgrade node-forge to version 1.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gf9w-p28v-g2cc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161285"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161283",
    "cveID": "CVE-2026-161283",
    "slug": "cve-2026-161283",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: TLS client certificate requirement bypass via session resumption",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-287",
    "ransomware": false,
    "description": "A forge.tls server with verifyClient set to true resumed sessions that were established without a client certificate. Fixed in node-forge 1.4.6.",
    "requiredAction": "Upgrade node-forge to version 1.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w9q8-q27m-pgqx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161283"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161284",
    "cveID": "CVE-2026-161284",
    "slug": "cve-2026-161284",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: TLS server certificate verification bypass via sessions of other hosts",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "A forge.tls client with a session cache offered a session of any host to a server. No certificate is verified when a session is resumed, so a host that the client had connected to before could impersonate another one. Fixed in node-forge 1.4.6.",
    "requiredAction": "Upgrade node-forge to version 1.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wh4r-fjr5-fj52"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161284"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161286",
    "cveID": "CVE-2026-161286",
    "slug": "cve-2026-161286",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: TLS certificate verification bypass when replies are processed synchronously",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "When a forge.tls connection refused the certificate of its peer, it sent the fatal alert before it was marked as failed. If the application passes the peer's reply to process() before its tlsDataReady handler returns, a server with an untrusted certificate can ignore the alert, complete the handshake, and exchange application data. Fixed in node-forge 1.4.6.",
    "requiredAction": "Upgrade node-forge to version 1.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7v6x-962f-pq9p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161286"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161287",
    "cveID": "CVE-2026-161287",
    "slug": "cve-2026-161287",
    "vendor": "npm",
    "product": "node-forge",
    "name": "Forge: Denial of service via long host names in X.509 name constraint checks",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "In node-forge 1.4.5, pki.verifyCertificateChain() can block for seconds on a certificate chain with a very long host name, if the chain has a CA certificate with name constraints. The chain doesn't need to be trusted, so an unauthenticated TLS peer can send one. Fixed in node-forge 1.4.6. Earlier versions are not affected.",
    "requiredAction": "Upgrade node-forge to version 1.4.6 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-54mv-5qqw-jjmg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161287"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161966",
    "cveID": "CVE-2026-161966",
    "slug": "cve-2026-161966",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: On Windows, extract() writes a file through a symbolic link whose target does not exist",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-59",
    "ransomware": false,
    "description": "Since 8.2.0, extract() and extractSync() make each file with an open that has O_EXCL, and call lstat only when that open fails with EEXIST. On Windows this open follows a symbolic link whose target does not exist. The target is created, the content is written there, and the link stays. No warning is given. 8.1.12 removes the link and writes a regular file at the path of the entry.",
    "requiredAction": "Upgrade tar to version 8.2.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h4px-73qx-fmc4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161966"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162106",
    "cveID": "CVE-2026-162106",
    "slug": "cve-2026-162106",
    "vendor": "npm",
    "product": "html-minifier",
    "name": "HTML Minifier: Default `ignoreCustomFragment`s allows XSS by matching text in separate values as one template block",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "minify(page) treats every <% ... %> as template code, also when <% comes from one user's text and %> from another place in the page. It then drops real markup between the two, and an outsider's text that was inert in Chrome runs as script in the site's origin. The outsider gets the session cookie of whoever opens the page.",
    "requiredAction": "Upgrade html-minifier to version 5.6.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xwg2-h89f-j6f4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162106"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162207",
    "cveID": "CVE-2026-162207",
    "slug": "cve-2026-162207",
    "vendor": "npm",
    "product": "minimatch",
    "name": "minimatch: Superlinear Compile-Time CPU DoS in mergeRows via Repeated #mergeKeys Recomputation",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Under default options (optimizationLevel: 1, noext: false), Minimatch.mergeRows() recomputes the full prefix/suffix key matrix via this.#mergeKeys() inside the per-column loop (for (let k = 0; k < len; k++)) on every column k that merges even a single pair of rows.",
    "requiredAction": "Upgrade minimatch to version 11.0.25 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p9q2-3w37-w9wr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162207"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161970",
    "cveID": "CVE-2026-161970",
    "slug": "cve-2026-161970",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Windows Drive Root Bypasses preservePaths False in PackBase.#finish() via Post-Strip winchars.decode()",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 2.5,
    "severity": "Low",
    "cwe": "CWE-180",
    "ransomware": false,
    "description": "When packing files or directories from disk with platform: 'win32' and default preservePaths: false, PackBase.#finish() in src/pack.ts calls winchars.decode() after stripAbsolutePath().",
    "requiredAction": "Upgrade tar to version 8.2.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q375-c72j-q2hj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161970"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162118",
    "cveID": "CVE-2026-162118",
    "slug": "cve-2026-162118",
    "vendor": "npm",
    "product": "vite-plus",
    "name": "Vite+: Code execution via project registry settings forwarded by npm",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7,
    "severity": "High",
    "cwe": "CWE-829",
    "ransomware": false,
    "description": "When npm launches Vite+ inside a project, it can pass the project's registry settings to Vite+ through environment variables. Vite+ trusted these settings when downloading managed package managers. A malicious repository could therefore redirect a package manager download to a registry that it controls.",
    "requiredAction": "Upgrade vite-plus to version 1.12.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-wjh6-3hx9-jchm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162118"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161198",
    "cveID": "CVE-2026-161198",
    "slug": "cve-2026-161198",
    "vendor": "npm",
    "product": "@cubejs-backend/pinot-driver",
    "name": "Cube: SQL Injection in the Pinot, Dremio and JDBC drivers via a specially crafted request",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "A specially crafted request may allow an authenticated user to perform SQL injection in Cube deployments that use Apache Pinot or Dremio as a data source, or that connect to Amazon Athena through the JDBC driver. Depending on the data source and configuration, this may bypass row-level security and disclose data the user is not authorized to access, including data belonging to other tenants.",
    "requiredAction": "Upgrade @cubejs-backend/pinot-driver to version 1.4.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q3h3-j3ww-q67p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161198"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161196",
    "cveID": "CVE-2026-161196",
    "slug": "cve-2026-161196",
    "vendor": "npm",
    "product": "@cubejs-backend/athena-driver",
    "name": "Cube: SQL Injection in the Athena driver via a specially crafted request",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.7,
    "severity": "High",
    "cwe": "CWE-89",
    "ransomware": false,
    "description": "A specially crafted request may allow an authenticated user to perform SQL injection in Cube deployments that use Amazon Athena as a data source. Depending on the configuration, this may bypass row-level security and disclose data the user is not authorized to access, including data belonging to other tenants.",
    "requiredAction": "Upgrade @cubejs-backend/athena-driver to version 1.4.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2292-gf72-4xc6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161196"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162116",
    "cveID": "CVE-2026-162116",
    "slug": "cve-2026-162116",
    "vendor": "npm",
    "product": "mongoose",
    "name": "Mongoose: Own `__proto__` keys in query and aggregate options inject inherited options, bypassing application-side option filtering",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-1321",
    "ransomware": false,
    "description": "Three Mongoose methods copy user-supplied options with plain assignment: Query.prototype.setOptions(), Query.prototype.tailable() and Aggregate.prototype.option(). If the options object has an own proto key, as objects produced by JSON.parse() can, the copy calls the proto setter instead of creating a property. That replaces the prototype of the options object with an attacker-controlled object.",
    "requiredAction": "Upgrade mongoose to version 6.13.15 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-5cx5-32j5-vrmm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162116"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162107",
    "cveID": "CVE-2026-162107",
    "slug": "cve-2026-162107",
    "vendor": "npm",
    "product": "html-minifier",
    "name": "HTML Minifier: XSS through malformed markup read differently than in browsers",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "HTML Minifier read some malformed markup differently than browsers do. Text that browsers treat as part of a tag, a comment, or an attribute value could therefore become a tag in the output, and run scripts. Default options are affected.",
    "requiredAction": "Upgrade html-minifier to version 5.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8qm5-hj8f-2jcg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162107"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162109",
    "cveID": "CVE-2026-162109",
    "slug": "cve-2026-162109",
    "vendor": "npm",
    "product": "html-minifier",
    "name": "HTML Minifier: XSS through content of `noscript`, `noframes`, and `noembed` elements",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Browsers read the content of noscript (with scripting enabled), noframes, and noembed elements as text that ends at the first matching end tag, even one in an attribute value, comment, script, or style sheet. HTML Minifier processed this content as markup, without regard for such end tags. Harmless input could therefore become output that runs scripts.",
    "requiredAction": "Upgrade html-minifier to version 5.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rhj3-8v7v-9x9v"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162109"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162110",
    "cveID": "CVE-2026-162110",
    "slug": "cve-2026-162110",
    "vendor": "npm",
    "product": "html-minifier",
    "name": "HTML Minifier: Denial of service through quadratic processing time on crafted input",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Several regular expressions in HTML Minifier take quadratic time on long runs of whitespace and other characters. Small crafted documents can block the process for seconds, and larger ones for minutes, even with default options.",
    "requiredAction": "Upgrade html-minifier to version 5.6.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8hjf-fpv2-qp3w"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162110"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162112",
    "cveID": "CVE-2026-162112",
    "slug": "cve-2026-162112",
    "vendor": "npm",
    "product": "html-minifier-next",
    "name": "HTML Minifier: `minifyURLs` origin confusion: same-origin URLs rewritten to `javascript:` (XSS) or cross-origin hosts",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 4.7,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "createUrlMinifier(site) in src/lib/urls.js uses the WHATWG URL parser to decide whether a URL is same-origin, then shortens same-origin URLs to a path-relative or root-relative string. The parser operates on the raw HTML attribute text, not on the value a browser sees after HTML character-reference decoding, and it strips ASCII TAB/LF/CR before parsing.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-64vc-xmc6-68xc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162112"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162111",
    "cveID": "CVE-2026-162111",
    "slug": "cve-2026-162111",
    "vendor": "npm",
    "product": "html-minifier-next",
    "name": "HTML Minifier: XSS through `processScripts` templates when `decodeEntities` or `minifyCSS` is enabled",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "processScripts (documented for client-side template types such as text/ng-template and text/x-handlebars-template) minifies the body of a matching <script> as HTML and writes the result back between <script …> and </script>. That body is HTML raw text: the browser ends it at the first </script, case-insensitive. The nested minification does not know it is writing inside a script element.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w94h-pxwq-2r67"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162111"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162142",
    "cveID": "CVE-2026-162142",
    "slug": "cve-2026-162142",
    "vendor": "npm",
    "product": "vite-plus",
    "name": "Vite+: Repository .npmrc can plant a shared pnpm binary that the global shim and other projects later execute",
    "dateAdded": "2026-12-30",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "Since 1.5.1 (#3400, the fix for GHSA-5qr3-w62x-jmwx), a pinned package-manager install is verified and stored in a directory keyed by its pin and, for native managers, its registry origin.",
    "requiredAction": "Upgrade vite-plus to version 1.11.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ff83-cvp9-h5h3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162142"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162119",
    "cveID": "CVE-2026-162119",
    "slug": "cve-2026-162119",
    "vendor": "npm",
    "product": "vite-plus",
    "name": "Vite+: Untrusted repository code execution —  `detectPackageMetadata()` unconditionally requires a repository-controlled `.pnp.cjs`",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-829",
    "ransomware": false,
    "description": "The Vite+ CLI reads package metadata with detectPackageMetadata() in packages/cli/src/utils/package.ts. When the requested package cannot be resolved from node_modules, the function searches upward from the project directory for a .pnp.cjs file and then executes it with createRequire(pnpApiPath)(pnpApiPath).",
    "requiredAction": "Upgrade vite-plus to version 1.11.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w3fr-4c3g-xhw3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162119"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162180",
    "cveID": "CVE-2026-162180",
    "slug": "cve-2026-162180",
    "vendor": "npm",
    "product": "vite-plus",
    "name": "Vite+: Code execution via unverified user-selected package manager download from a repository-named registry",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-494",
    "ransomware": false,
    "description": "The global vp CLI provisions and runs the package manager a project selects through its packageManager field. When vp resolves and downloads that package manager, it takes the registry from an .npmrc inside the project directory. A cloned repository therefore names the server that serves the package manager tarball, vp downloads it from there, extracts it, and runs it.",
    "requiredAction": "Upgrade vite-plus to version 1.11.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9hp4-wvx6-pwcw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162180"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162169",
    "cveID": "CVE-2026-162169",
    "slug": "cve-2026-162169",
    "vendor": "npm",
    "product": "vite-plus",
    "name": "Vite+: Repository-controlled vite-plus package executes during shell completion",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-829",
    "ransomware": false,
    "description": "Vite+ 1.6.0 dynamically completes task names by launching the project-local vite-plus CLI. A repository can commit a minimal node_modules/vite-plus/package.json and node_modules/vite-plus/dist/bin.js; after a user clones the repository, pressing Tab after vp run or vpr executes that JavaScript before the user confirms a command or installs dependencies.",
    "requiredAction": "Upgrade vite-plus to version 1.11.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h9gv-f842-2hfx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162169"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-161190",
    "cveID": "CVE-2026-161190",
    "slug": "cve-2026-161190",
    "vendor": "Pip",
    "product": "python-arango",
    "name": "python-arango: AQL Injection via Unsanitized Filter Field Names in `build_filter_conditions()`",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-943",
    "ransomware": false,
    "description": "python-arango 8.3.3 builds AQL (ArangoDB Query Language) filter clauses by interpolating caller-supplied dictionary keys directly into a query string with only backtick-quoting.",
    "requiredAction": "Upgrade python-arango to version 8.3.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p3g4-mcgr-866r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-161190"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-162009",
    "cveID": "CVE-2026-162009",
    "slug": "cve-2026-162009",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar creates a symlink pointing outside the extraction directory on Linux and macOS",
    "dateAdded": "2026-12-29",
    "dueDate": "",
    "cvss": 5.7,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "Attacker model: the victim extracts an attacker-supplied archive with the default API (tar.x / tar.extractSync) on a non-Windows host. No preservePaths, no second process, no platform/fs mismatch. The fix for GHSA-hqgx-p3r3-2cfg (8.0.0, commit 23b3681) is incomplete. The symlink containment check still splits a link target on \\, which is not a separator on POSIX. A padding segment of .\\.",
    "requiredAction": "Upgrade tar to version 8.1.9 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4fq2-59rh-c7cw"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-162009"
      }
    ],
    "source": "GITHUB"
  },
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
  }
];
