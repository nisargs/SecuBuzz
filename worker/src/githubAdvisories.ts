export const GITHUB_ADVISORIES = [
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
  },
  {
    "cve": "CVE-2026-140244",
    "cveID": "CVE-2026-140244",
    "slug": "cve-2026-140244",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Symlink containment bypass via nested symlink + '..' (lexical linkpath check)",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "node-tar checks that a symlink's target stays inside cwd, but the check is lexical. It runs path.resolve(dirname, linkpath), which collapses .. without following symlinks. Entry 1 s1 -> . is accepted because its target is cwd. Entry 2 s2 -> s1/../secret.txt resolves lexically to <cwd>/secret.txt and is accepted too.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mhqm-9wj8-w7r4"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140244"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140245",
    "cveID": "CVE-2026-140245",
    "slug": "cve-2026-140245",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Symlink linkpath containment bypass via entry paths ending in '/.'",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "A relative symlink linkpath is validated against path.posix.dirname(entry.path) but created at path.resolve(cwd, entry.path). An entry named 'x/.' shifts the check's base one level shallower, so one '..' is absorbed by the check and the link still escapes the extraction directory, with default options and no warning. Regression in 7.5.5-7.5.22 (introduced by the #450 fix).",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jmj2-9c5q-vw73"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140245"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140246",
    "cveID": "CVE-2026-140246",
    "slug": "cve-2026-140246",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: SymbolicLink extraction escapes the extraction directory on non-Windows hosts via a backslash separator differential",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "On a non-Windows host, extracting a crafted tar with default options makes node-tar (<= 7.5.22, current latest) create a SymbolicLink whose target resolves OUTSIDE the extraction directory, breaking the documented guarantee that \"Link and SymbolicLink entries are not allowed to target locations outside of the extraction folder\".",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hqgx-p3r3-2cfg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140246"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140247",
    "cveID": "CVE-2026-140247",
    "slug": "cve-2026-140247",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Symlink linkpath escape check is lexical: '..' after an in-archive symlink creates symlinks outside the extraction directory",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "With default options, tar.x() / Unpack / UnpackSync can be made to create SymbolicLink entries whose targets resolve outside the extraction directory, although the README states that \"Link and SymbolicLink entries are not allowed to target locations outside of the extraction folder\". The trick is a .. segment that follows a symlink created earlier by the same archive: l1 SymbolicLink -> .",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-gvrf-jx37-rjv5"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140247"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140248",
    "cveID": "CVE-2026-140248",
    "slug": "cve-2026-140248",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Nested symlink target can escape node-tar extraction root",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-59",
    "ransomware": false,
    "description": "With default preservePaths: false, tar 7.5.22 can extract a symbolic link whose effective target is outside the extraction directory. A crafted archive first creates one in-root symlink and then a second symlink whose target contains that symlink followed by ...",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6wwr-g865-f46r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140248"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140249",
    "cveID": "CVE-2026-140249",
    "slug": "cve-2026-140249",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Symlink target escapes the extraction directory through an in-archive symlink chain",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "Summary With default options, tar.x() in tar 7.5.5 through 7.5.23 (the latest release) creates a symbolic link that points outside the extraction directory, and raises no warning. The archive needs only a directory and two symlinks.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4pf9-5fpx-xmr6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140249"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140250",
    "cveID": "CVE-2026-140250",
    "slug": "cve-2026-140250",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar: Symlink containment bypass via chained symlinks lets tar.x() create links that resolve outside the extraction directory (regression since 7.5.5)",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "With default options, tar.x() in tar@7.5.22 (and every release since 7.5.5) extracts a symbolic link that resolves outside the extraction directory when the link target passes through another symlink from the same archive and then uses .. — for example sub/up -> .. followed by esc -> sub/up/... Both symlink-target checks collapse ..",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3wwj-8j6r-q339"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140250"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-140251",
    "cveID": "CVE-2026-140251",
    "slug": "cve-2026-140251",
    "vendor": "npm",
    "product": "tar",
    "name": "node-tar async extraction deadlocks permanently when an entry's linkpath is a hierarchical relative of its own path",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 7.1,
    "severity": "High",
    "cwe": "CWE-667",
    "ransomware": false,
    "description": "An unauthenticated remote-input denial of service allows a crafted tar archive of about 1.5 KB to permanently and silently hang node-tar's default asynchronous extraction. When a Link or SymbolicLink entry has a linkpath that is an ancestor (or descendant) directory of the entry's own path, the internal path-reservation queue enters an unsatisfiable state.",
    "requiredAction": "Upgrade tar to version 8.0.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-98v3-7xjr-fg83"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-140251"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141468",
    "cveID": "CVE-2026-141468",
    "slug": "cve-2026-141468",
    "vendor": "npm",
    "product": "bootstrap",
    "name": "Bootstrap: The Toggler plugin turns sanitizer-approved `data-*` attributes into an executable inline event handler",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Bootstrap's new Toggler plugin (Bootstrap 6) rejects only the attribute name id and then calls setAttribute(attribute, value) for any other attribute named by data-bs-attribute, with the value taken from data-bs-value.",
    "requiredAction": "Upgrade bootstrap to version 6.0.0-alpha.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pj28-6c95-2682"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141468"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141416",
    "cveID": "CVE-2026-141416",
    "slug": "cve-2026-141416",
    "vendor": "npm",
    "product": "bootstrap",
    "name": "Bootstrap: Datepicker data API turns a sanitizer-preserved `data-bs-vcp-options` attribute into executable calendar HTML",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "Bootstrap's new Datepicker plugin (Bootstrap 6) is documented to take any Vanilla Calendar Pro setting through the data attribute data-bs-vcp-options, holding a JSON object. Bootstrap's data API JSON-decodes that attribute, and the Datepicker spreads the decoded object straight into Vanilla Calendar Pro, which renders its layouts option with innerHTML under an identity default sanitizer.",
    "requiredAction": "Upgrade bootstrap to version 6.0.0-alpha.2 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hhp5-vh47-5858"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141416"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141532",
    "cveID": "CVE-2026-141532",
    "slug": "cve-2026-141532",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable URI#origin= takes the host from the userinfo",
    "dateAdded": "2026-12-02",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-436",
    "ransomware": false,
    "description": "Addressable::URI#origin= extracts the host from the assigned origin with a pattern that stops at the first :. When the assigned value contains userinfo with a colon, the host is taken from the userinfo instead of the authority.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cwmp-x65r-27fv"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141532"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141536",
    "cveID": "CVE-2026-141536",
    "slug": "cve-2026-141536",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable URI#request_uri returns control characters unencoded with possible HTTP request splitting",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-93",
    "ransomware": false,
    "description": "Addressable::URI#request_uri returns the path and query as stored, including carriage returns, line feeds, other control characters and spaces. #request_uri was designed to be written into an HTTP request line, so a client that does that with a URI built from untrusted input could have the request line ended early and extra headers, or a second request, added after it.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qg8x-qm93-fw27"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141536"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141535",
    "cveID": "CVE-2026-141535",
    "slug": "cve-2026-141535",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable URI#hostname strips brackets from hosts that aren't IP literals",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "Addressable::URI.parse accepts a host in brackets even when the text inside isn't an IPv6 address or an IPvFuture literal, such as or #host keeps the brackets, but #hostname strips them, so code that checks host and connects to hostname checks one name and connects to another. Net::HTTP connects to hostname when given an Addressable URI.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-c7j3-jq7p-v3pr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141535"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141537",
    "cveID": "CVE-2026-141537",
    "slug": "cve-2026-141537",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable URI normalization takes quadratic time on long runs of combining marks",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Normalizing a URI that contains a long run of combining marks takes time quadratic in the length of the run. A 16 kB path takes about 2 seconds of CPU time. The marks can also be pct-encoded, so a URI with only ASCII characters triggers it.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-v6hg-69pc-4f3f"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141537"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141538",
    "cveID": "CVE-2026-141538",
    "slug": "cve-2026-141538",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable URI userinfo setters store delimiters raw, so the serialized URI names a different host",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-74",
    "ransomware": false,
    "description": "Addressable::URI#user=, #password=, #userinfo= and the matching Addressable::URI.new options store the value they are given without encoding or rejecting delimiters. A value containing /, ? or # ends the userinfo early when the URI is serialized, so #to_s names a different host than #host and #origin report.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qrq6-rcpx-pmm6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141538"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141539",
    "cveID": "CVE-2026-141539",
    "slug": "cve-2026-141539",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable native IDNA backend truncates a host at a pct-encoded NUL when normalizing",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 4.8,
    "severity": "Medium",
    "cwe": "CWE-158",
    "ransomware": false,
    "description": "With the native IDNA backend, which Addressable uses when the idn-ruby gem is installed, a host with a pct-encoded NUL is cut short when it is normalized. Addressable::URI#normalized_host decodes the host and passes each label to libidn, which reads the NUL as the end of the string and drops the rest of the label.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mrrj-5mhw-rcf2"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141539"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141531",
    "cveID": "CVE-2026-141531",
    "slug": "cve-2026-141531",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable display_uri shows a deceptive label boundary for a host label that decodes to U+3002",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.1,
    "severity": "Low",
    "cwe": "CWE-451",
    "ransomware": false,
    "description": "IDNA2003 requires U+3002 IDEOGRAPHIC FULL STOP, U+FF0E FULLWIDTH FULL STOP and U+FF61 HALFWIDTH IDEOGRAPHIC FULL STOP to be recognized as dots, and treats two domain names as the same whichever of these separators they use (Section 3.1 of RFC 3490).",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-x378-rg7m-2c49"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141531"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141529",
    "cveID": "CVE-2026-141529",
    "slug": "cve-2026-141529",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable::Template builds its regexp in quadratic time for patterns with non-ASCII characters or many adjacent expressions",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-407",
    "ransomware": false,
    "description": "Addressable::Template builds a regular expression from its pattern the first time it's needed, by #match, #extract, #to_regexp, #variables (and its aliases #keys and #names), #variable_defaults or #freeze. When the pattern has non-ASCII characters, or a long run of expressions with no literal text between them (such as {a}{b}{c}), building it takes time quadratic in the pattern's length.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-h78h-gj97-g737"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141529"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141528",
    "cveID": "CVE-2026-141528",
    "slug": "cve-2026-141528",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable: Regular Expression Denial of Service in templates with several variables",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "Within the URI template implementation in Addressable, some templates with several variables still generate regular expressions vulnerable to excessive backtracking. GHSA-9f42-57jx-vpp3 reported these templates and listed 2.9.1 as patched, but its fix didn't cover these shapes: 1.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xj9m-f88p-5j38"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141528"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141526",
    "cveID": "CVE-2026-141526",
    "slug": "cve-2026-141526",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable: Regular Expression Denial of Service in templates with exploded variables next to other variables",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "Within the URI template implementation in Addressable, some templates with exploded variables still generate regular expressions vulnerable to excessive backtracking. GHSA-4w5q-wg7v-w6gp reported expressions with several exploded variables and listed 2.9.1 as patched, but its fix didn't cover these shapes: 1.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-xfg6-27c4-wr4r"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141526"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141527",
    "cveID": "CVE-2026-141527",
    "slug": "cve-2026-141527",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable: Regular Expression Denial of Service in templates with literal text between expressions",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "Within the URI template implementation in Addressable, templates with literal text between expressions generate regular expressions vulnerable to excessive backtracking when a variable before the literal text can also match it. Realistic templates are affected: - /{year}-{month}-{day}, where each variable can contain - - /v{major}.{minor}.{patch}, where each variable can contain .",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-grhv-8jgq-r74x"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141527"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141525",
    "cveID": "CVE-2026-141525",
    "slug": "cve-2026-141525",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable: Regular Expression Denial of Service in Addressable templates on MRI Ruby 3.2 and TruffleRuby",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 5.9,
    "severity": "Medium",
    "cwe": "CWE-1333",
    "ransomware": false,
    "description": "Addressable 2.9.1 changed the regular expressions generated for URI templates to fix GHSA-9f42-57jx-vpp3 and GHSA-4w5q-wg7v-w6gp. The new regular expressions contain lookaround assertions for some expressions, such as {a}{b}, {a,b}, {/a,b}, {?a,b} and expressions with an exploded variable followed by unexploded ones.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-jrfq-gw62-2f3j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141525"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-141524",
    "cveID": "CVE-2026-141524",
    "slug": "cve-2026-141524",
    "vendor": "RubyGems",
    "product": "addressable",
    "name": "Addressable::Template#match and #extract take variable names from the URI, so a URI can add or reassign variables",
    "dateAdded": "2026-12-01",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-20",
    "ransomware": false,
    "description": "Addressable::Template#match and #extract take the name of a variable in a ;, ? or & expression from the URI, not from the template, when the variable isn't exploded. The template /search{?q} matches /search?admin=true and gives {\"q\" => nil, \"admin\" => \"true\"}: the mapping has a variable the template doesn't have, and q is missing its value.",
    "requiredAction": "Upgrade addressable to version 2.10.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-q5vw-6v74-fg2g"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-141524"
      }
    ],
    "source": "GITHUB"
  }
];
