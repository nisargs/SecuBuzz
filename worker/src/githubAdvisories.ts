export const GITHUB_ADVISORIES = [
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
  },
  {
    "cve": "GHSA-hrpp-p4fc-wwf8",
    "cveID": "GHSA-hrpp-p4fc-wwf8",
    "slug": "ghsa-hrpp-p4fc-wwf8",
    "vendor": "Go",
    "product": "traefik (v2) · traefik",
    "name": "Traefik: ForwardAuth authentication-server connection reuse allows cross-client NTLM/Negotiate impersonation",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7,
    "severity": "High",
    "cwe": "CWE-488",
    "ransomware": false,
    "description": "There is a high severity authentication vulnerability in Traefik's ForwardAuth middleware when the authentication server uses a connection-bound scheme such as NTLM or SPNEGO/Kerberos \"Negotiate\" (for example IIS Windows Authentication).",
    "requiredAction": "Upgrade traefik (v2) · traefik to version 2.11.60 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hrpp-p4fc-wwf8"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-135388",
    "cveID": "CVE-2026-135388",
    "slug": "cve-2026-135388",
    "vendor": "Go",
    "product": "dtls (v3) · pion",
    "name": "Pion DTLS: DTLS handshake signature scheme confusion allows peer impersonation",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 9.1,
    "severity": "Critical",
    "cwe": "CWE-347",
    "ransomware": false,
    "description": "Pion DTLS did not consistently validate that a handshake signature scheme matched the certificate's public key type and required hash algorithm. An attacker could exploit this mismatch to bypass proof of possession of a certificate's private key and impersonate that certificate's owner. Discovered by Anthropic's OSS Scanner, tracking ID 0Q4PYECH.",
    "requiredAction": "Upgrade dtls (v3) · pion to version 3.1.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7c2r-jhm9-43vf"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-135388"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "GHSA-r73q-gwx2-fpxm",
    "cveID": "GHSA-r73q-gwx2-fpxm",
    "slug": "ghsa-r73q-gwx2-fpxm",
    "vendor": "Go",
    "product": "hugo · gohugoio",
    "name": "Hugo theme-defined module replacements bypass mount restrictions and widen the Node.js read sandbox",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 6.7,
    "severity": "Medium",
    "cwe": "CWE-863",
    "ransomware": false,
    "description": "A theme or module could define its own module.replacements and mount directories anywhere on the host.",
    "requiredAction": "Upgrade hugo · gohugoio to version 0.168.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-r73q-gwx2-fpxm"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-134019",
    "cveID": "CVE-2026-134019",
    "slug": "cve-2026-134019",
    "vendor": "Pip",
    "product": "tables",
    "name": "PyTables: Remote code execution via auto-unpickled HDF5 attributes",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 9.8,
    "severity": "Critical",
    "cwe": "CWE-502",
    "ransomware": false,
    "description": "PyTables stores non-primitive Python objects as pickled HDF5 attributes and, on read, auto-unpickles them using a heuristic (a numpy.bytes_ scalar whose value ends in b'.' is treated as a pickle) with no allowlist and no safe unpickler. As a result, merely opening a malicious .h5 file and reading a metadata attribute can execute attacker-controlled code.",
    "requiredAction": "No patched release available yet. Check advisory mitigations and workarounds.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3r7g-mq96-7hhc"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134019"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94599",
    "cveID": "CVE-2026-94599",
    "slug": "cve-2026-94599",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: Reflected XSS in news module search via double URL decoding of the q parameter",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 6.1,
    "severity": "Medium",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "This is a reflected Cross-Site Scripting (XSS) vulnerability in the search function of the news module. It is caused by the search keyword being URL-decoded after it has already been sanitized (CWE-174: Double Decoding of the Same Data). The q parameter is read with $nv_Request->get_title(), which neutralizes ', \", < and >.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.5.13 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-3q6c-wfxw-7hj6"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94599"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94598",
    "cveID": "CVE-2026-94598",
    "slug": "cve-2026-94598",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: Stored XSS via internal marker injection in iframe srcdoc sanitization",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "A stored cross-site scripting (XSS) vulnerability exists in the HTML sanitizer of NukeViet\\Core\\Request (filterTags() and filterAttr()). When an attribute contains HTML content (the srcdoc attribute of <iframe>), the sanitizer decodes its value and filters it again with filterTags().",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.5.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-p7cw-whjw-crcm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94598"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94597",
    "cveID": "CVE-2026-94597",
    "slug": "cve-2026-94597",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: Remote Code Execution via image-upload bypass chain (PHP short-tag detection bypass + double-extension filename)",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-184",
    "ransomware": false,
    "description": "This is a Remote Code Execution (RCE) vulnerability (CWE-434) reachable through NukeViet's file-upload pipeline (NukeViet\\Files\\Upload::save_file()). The pipeline is used by the admin uploader and by user-facing endpoints: avatar, banner, and comment attachments (when enabled).",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.5.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-2cvj-x8hg-6wcq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94597"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94567",
    "cveID": "CVE-2026-94567",
    "slug": "cve-2026-94567",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: Stored XSS via internal DTD entities in SVG uploads",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 9.3,
    "severity": "Critical",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "This is a stored cross-site scripting (XSS) vulnerability. An uploaded SVG can carry a <script> element hidden inside an internal DTD entity; the server-side sanitizer never sees it, stores the file byte-for-byte, and serves it as image/svg+xml, so the script executes in the site's own origin when the file URL is opened in a browser.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.5.12 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-cp55-wmv6-wxpp"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94567"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-134024",
    "cveID": "CVE-2026-134024",
    "slug": "cve-2026-134024",
    "vendor": "Composer",
    "product": "tastyigniter/core",
    "name": "TastyIgniter: Unrestricted outbound URL fetch in Media::addFromUrl() is a latent SSRF gadget",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 6.8,
    "severity": "Medium",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "The framework-level media-attachment helper Media::addFromUrl() performs an outbound HTTP GET against a caller-supplied URL with no host/scheme validation — no protection against loopback, link-local/cloud-metadata, or private-network targets.",
    "requiredAction": "Upgrade tastyigniter/core to version 4.4.4 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-rfq9-vxwf-vmg8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134024"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-134023",
    "cveID": "CVE-2026-134023",
    "slug": "cve-2026-134023",
    "vendor": "Composer",
    "product": "tastyigniter/ti-ext-user",
    "name": "TastyIgniter: Password reset code comparison is not constant-time (timing side-channel)",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7.4,
    "severity": "High",
    "cwe": "CWE-208",
    "ransomware": false,
    "description": "The password-reset code verification compares the submitted code to the stored value using PHP's != operator instead of a constant-time comparison function, creating a theoretical timing side-channel on a security-sensitive token comparison.",
    "requiredAction": "Upgrade tastyigniter/ti-ext-user to version 4.2.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-46f8-hgf3-9p6m"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134023"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-134022",
    "cveID": "CVE-2026-134022",
    "slug": "cve-2026-134022",
    "vendor": "Composer",
    "product": "tastyigniter/ti-ext-user",
    "name": "TastyIgniter: Password-reset request endpoint leaks account existence via response-time side channel",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 3.7,
    "severity": "Low",
    "cwe": "CWE-204",
    "ransomware": false,
    "description": "While the \"forgot password\" endpoint returns an identical response body regardless of whether an account exists, it performs measurably more work (a database write plus sending an email) on the \"account exists\" path than on the \"no such account\" path, allowing account enumeration via response timing under a real mail configuration.",
    "requiredAction": "Upgrade tastyigniter/ti-ext-user to version 4.2.0 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-w5x6-r6v9-m8mg"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134022"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-134021",
    "cveID": "CVE-2026-134021",
    "slug": "cve-2026-134021",
    "vendor": "Composer",
    "product": "tastyigniter/ti-ext-payregister",
    "name": "TastyIgniter: Mollie payment confirmation does not verify payment-to-order binding or amount, allowing order status forgery",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-345",
    "ransomware": false,
    "description": "The Mollie payment gateway's server-to-server payment confirmation endpoint marks an order as paid based solely on whether a Mollie payment ID is \"paid,\" without verifying that the payment actually belongs to that order or that its amount matches the order total. This allows a customer to mark an order as fully paid without paying its actual price.",
    "requiredAction": "Upgrade tastyigniter/ti-ext-payregister to version 4.3.1 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-whc7-2g23-hfwj"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-134021"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137184",
    "cveID": "CVE-2026-137184",
    "slug": "cve-2026-137184",
    "vendor": "npm",
    "product": "@imrrd/powershell-mcp",
    "name": "PowerShell MCP: WinRM credentials exposed in spawned PowerShell command line",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7.8,
    "severity": "High",
    "cwe": "CWE-214",
    "ransomware": false,
    "description": "The winrm_exec tool constructed a PowerShell script containing the caller-supplied WinRM username and plaintext password, then passed that full script as the literal value of the PowerShell -Command process argument.",
    "requiredAction": "Upgrade @imrrd/powershell-mcp to version 0.5.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-mf4q-589h-8gwx"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137184"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-137189",
    "cveID": "CVE-2026-137189",
    "slug": "cve-2026-137189",
    "vendor": "Pip",
    "product": "jupyter-mcp-server",
    "name": "Jupyter MCP Server: Host-header spoof bypasses the CVE-2026-77359/GHSA-9x8x-crjq-g64h fix",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 9.3,
    "severity": "Critical",
    "cwe": "CWE-346",
    "ransomware": false,
    "description": "The fix for CVE-2026-77359/CVE-2026-77318 (GHSA-9x8x-crjq-g64h) added a middleware that checks whether request.url.hostname is localhost/127.0.0.1/::1 before allowing access to the /api/connect, /api/stop, and /api/healthz management routes. That check reads Starlette's parsed URL, which is built from the client-supplied Host header whenever one is present - not from the actual TCP peer address.",
    "requiredAction": "Upgrade jupyter-mcp-server to version 2.1.3 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-f8rf-rcrx-h6r9"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-137189"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94564",
    "cveID": "CVE-2026-94564",
    "slug": "cve-2026-94564",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: Unauthenticated Stored XSS in the Contact Module via HTML Sanitizer Bypass",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 8.2,
    "severity": "High",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "An unauthenticated stored Cross-Site Scripting (XSS) vulnerability exists in the Contact module of NukeViet CMS. An anonymous visitor can submit crafted HTML through the message content (fcon) field.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.6.01 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-7pv3-g7fw-7xhq"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94564"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94565",
    "cveID": "CVE-2026-94565",
    "slug": "cve-2026-94565",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: Unauthenticated Stored XSS in the Contact Module",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 9.3,
    "severity": "Critical",
    "cwe": "CWE-79",
    "ransomware": false,
    "description": "A stored-XSS vulnerability in the Contact module allows any unauthenticated user to inject malicious Javascript.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.6.01 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-662q-v5rm-78gm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94565"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94562",
    "cveID": "CVE-2026-94562",
    "slug": "cve-2026-94562",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: Remote Code Execution via unrestricted custom field validation callback in the `users` module",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-94",
    "ransomware": false,
    "description": "_What kind of vulnerability is it? Who is impacted?_ The users module lets an administrator define custom profile fields. When a field uses the callback validation type, the supplied function name (func_callback) was accepted after only a function_exists() check — with no allow-list and no restriction on which functions may be used.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.6.01 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-hjxg-4v29-j33c"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94562"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94566",
    "cveID": "CVE-2026-94566",
    "slug": "cve-2026-94566",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet: Login Lockout Bypass via Untrusted Forwarded-IP Headers",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 5.3,
    "severity": "Medium",
    "cwe": "CWE-307",
    "ransomware": false,
    "description": "NukeViet 4.6.00 unconditionally trusts client-controlled proxy headers, including X-Forwarded-For, when determining the client IP. It does not verify that the request came from a trusted reverse proxy. An unauthenticated attacker can therefore rotate the header to bypass the built-in login-attempt blocker.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.6.01 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-ccf2-6mf6-j78j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94566"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94561",
    "cveID": "CVE-2026-94561",
    "slug": "cve-2026-94561",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet: Pre-authentication SSRF via incomplete X-Forwarded-Host fix",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7.2,
    "severity": "High",
    "cwe": "CWE-918",
    "ransomware": false,
    "description": "NukeViet 4.6.00 remains vulnerable to pre-authentication SSRF despite the fix for CVE-2026-55372 / GHSA-4chg-4752-w88r. The fix validates the host derived from X-Forwarded-Host, but NukeViet separately retains the ordinary Host header as NV_SERVER_NAME.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.6.01 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-8xch-674f-grqr"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94561"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-94563",
    "cveID": "CVE-2026-94563",
    "slug": "cve-2026-94563",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: Authenticated path traversal to arbitrary file write via S/MIME certificate CN in SMTP settings",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 5.5,
    "severity": "Medium",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "When an authenticated non-super administrator (settings-module admin) adds an S/MIME signing certificate via the smimeadd handler (admin/settings/smtp.php:220-296), the on-disk output filename is derived entirely from the certificate's X.509 Subject CN with only str_replace('@','__') applied.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.6.01 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-j79f-jrwm-2f2h"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-94563"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-129995",
    "cveID": "CVE-2026-129995",
    "slug": "cve-2026-129995",
    "vendor": "npm",
    "product": "mcp-ssh-manager",
    "name": "mcp-ssh-manager: Remote code execution (RCE) via command injection in the backup subsystem",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "src/backup-manager.js builds shell command strings for the ssh_backup_ tools by concatenating caller-controlled tool arguments (database, dbUser, dbPassword, dbHost, backupDir, paths, exclude, …) directly into the string with no shell escaping. The resulting string is passed to ssh.execCommand(), which runs it through the remote server's login shell.",
    "requiredAction": "Upgrade mcp-ssh-manager to version 3.8.5 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-qwwm-vrm9-4mw8"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-129995"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-86017",
    "cveID": "CVE-2026-86017",
    "slug": "cve-2026-86017",
    "vendor": "npm",
    "product": "isomorphic-git",
    "name": "isomorphic-git: Arbitrary File Write via Symlink",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 8,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "There is an arbitrary file write vulnerability in isomorphic-git (verified on v1.38.7). When applying tree changes during git cherry-pick, the helper applyTreeChanges materializes files by joining the worktree root with the entry path and writing the blob contents, but it never checks whether any leading path component is a symbolic link.",
    "requiredAction": "Upgrade isomorphic-git to version 1.38.8 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-pvh8-4vwp-j58p"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-86017"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-61832",
    "cveID": "CVE-2026-61832",
    "slug": "cve-2026-61832",
    "vendor": "Composer",
    "product": "nukeviet/nukeviet",
    "name": "NukeViet CMS: PHP Object Injection to RCE in extension store via unverified HTTP response",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 7.5,
    "severity": "High",
    "cwe": "CWE-295",
    "ransomware": false,
    "description": "PHP Object Injection leading to Remote Code Execution (RCE). The extension/store management handlers deserialize an HTTP response body with an unrestricted unserialize() (no allowed_classes restriction), while the bundled HTTP client disables TLS certificate verification by default.",
    "requiredAction": "Upgrade nukeviet/nukeviet to version 4.6.00 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-9xfw-vx6g-wpmm"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-61832"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77383",
    "cveID": "CVE-2026-77383",
    "slug": "cve-2026-77383",
    "vendor": "npm",
    "product": "mcp-ssh-manager",
    "name": "mcp-ssh-manager: Command injection in database helpers (ssh_db_list / ssh_db_dump / ssh_db_import)",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 8.7,
    "severity": "High",
    "cwe": "CWE-78",
    "ransomware": false,
    "description": "Every ssh_db_ tool argument — database, table, collection, output/input file paths, and the user / host / port / password connection fields — arrives from tool-call parameters and was interpolated directly into a shell-evaluated command string in src/database-manager.js.",
    "requiredAction": "Upgrade mcp-ssh-manager to version 3.6.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-4jx9-2fwj-pg4j"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77383"
      }
    ],
    "source": "GITHUB"
  },
  {
    "cve": "CVE-2026-77355",
    "cveID": "CVE-2026-77355",
    "slug": "cve-2026-77355",
    "vendor": "npm",
    "product": "isomorphic-git",
    "name": "isomorphic-git: NTFS .git::$INDEX_ALLOCATION alias bypass writes into the active gitdir",
    "dateAdded": "2026-11-30",
    "dueDate": "",
    "cvss": 8.8,
    "severity": "High",
    "cwe": "CWE-22",
    "ransomware": false,
    "description": "isomorphic-git@1.38.6 incompletely implements Git's reserved .git pathname validation. Its tree parser rejects literal and normalized .git names and selected NTFS 8.3 aliases, but it does not reject a colon after .git. On Windows NTFS, the directory name: aliases the real .git directory.",
    "requiredAction": "Upgrade isomorphic-git to version 1.38.7 or later.",
    "references": [
      {
        "label": "GitHub Advisory",
        "url": "https://github.com/advisories/GHSA-6fxm-h49m-4fg3"
      },
      {
        "label": "NVD CVE entry",
        "url": "https://nvd.nist.gov/vuln/detail/CVE-2026-77355"
      }
    ],
    "source": "GITHUB"
  },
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
  }
];
